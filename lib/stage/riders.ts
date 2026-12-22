import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clubs } from "@/lib/clubs";

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const load = (n: string) => loader.loadAsync(`/models/${n}.glb`);

/** The game's kit dye: only the blue cloth takes the club color. */
const DYE = /* glsl */ `
  vec3 src = diffuseColor.rgb;
  float chroma = src.b - max(src.g, src.r);
  float dye = smoothstep(.024, .14, chroma / max(.035, src.b)) * smoothstep(.012, .04, src.b);
  diffuseColor.rgb = mix(src, KIT * clamp(src.b / .41, .06, 1.5), dye);`;

export type Hero = {
  root: THREE.Group;
  rider: THREE.Object3D;
  setClub(i: number): void;
  /** Right hand target in rider space; also returns where the ball sits. */
  pose(t: number, throwing: number, lean: number): THREE.Vector3;
};

export async function loadHero(): Promise<Hero> {
  const [gltf, first] = await Promise.all([load("rider"), load(clubs[0].broom)]);
  const root = new THREE.Group();
  const rider = gltf.scene;
  const kit = { value: new THREE.Color(clubs[0].main) };
  const bones = new Map<string, THREE.Bone>();
  const light: THREE.MeshStandardMaterial[] = [], dark: THREE.MeshStandardMaterial[] = [];

  rider.traverse((o) => {
    if ((o as THREE.Bone).isBone) bones.set(o.name, o as THREE.Bone);
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.frustumCulled = false;
    if (o.name.startsWith("Icosphere")) { m.visible = false; return; }
    const mat = (m.material as THREE.MeshStandardMaterial).clone();
    m.material = mat;
    mat.envMapIntensity = 0.55;
    if (/^(Chest|Away)/.test(o.name)) (o.name.includes("Bone") ? light : dark).push(mat);
    else if (mat.map) {
      mat.onBeforeCompile = (s) => {
        s.uniforms.uKit = kit;
        s.fragmentShader = "uniform vec3 uKit;\n" + s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n" + DYE.replace("KIT", "uKit"));
      };
    }
  });
  root.add(rider);

  const brooms = new Map<string, THREE.Object3D>();
  let wanted = 0;
  const mount = (g: THREE.Object3D, name: string) => {
    g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) (m.material as THREE.MeshStandardMaterial).envMapIntensity = 0.8; });
    brooms.set(name, g);
    root.add(g);
  };
  mount(first.scene, clubs[0].broom);

  const setClub = (i: number) => {
    wanted = i;
    const c = clubs[i];
    kit.value.set(c.main);
    light.forEach((m) => m.color.set(c.darkNumber ? "#071c38" : "#fffbee"));
    dark.forEach((m) => m.color.set(c.darkNumber ? "#fffbee" : "#071c38"));
    const show = () => brooms.forEach((b, n) => (b.visible = n === clubs[wanted].broom));
    if (brooms.has(c.broom)) show();
    else load(c.broom).then((g) => { if (!brooms.has(c.broom)) mount(g.scene, c.broom); show(); }).catch(() => {});
  };

  // Rest pose, so every frame starts clean.
  const rest = new Map([...bones].map(([n, b]) => [n, b.quaternion.clone()]));
  const v = () => new THREE.Vector3();
  const A = v(), B = v(), C = v(), T = v(), F = v(), E = v(), P = v(), hand = v(), fingers = v();
  const q = new THREE.Quaternion(), qp = new THREE.Quaternion(), inv = new THREE.Matrix4(), e = new THREE.Euler();

  const turn = (b: THREE.Bone, from: THREE.Vector3, to: THREE.Vector3) => {
    // Rotate a bone so that direction `from` (world) becomes `to` (world).
    q.setFromUnitVectors(from.normalize(), to.normalize());
    b.parent!.getWorldQuaternion(qp);
    b.quaternion.premultiply(qp).premultiply(q).premultiply(qp.invert());
    b.updateWorldMatrix(false, true);
  };
  const reach = (side: "l" | "r", target: THREE.Vector3) => {
    const up = bones.get("upperarm_" + side), lo = bones.get("lowerarm_" + side), ha = bones.get("hand_" + side);
    if (!up || !lo || !ha) return;
    up.getWorldPosition(A); lo.getWorldPosition(B); ha.getWorldPosition(C);
    T.copy(target).applyMatrix4(rider.matrixWorld);
    const l1 = A.distanceTo(B), l2 = B.distanceTo(C);
    F.copy(T).sub(A);
    const d = Math.min(F.length(), (l1 + l2) * 0.985);
    F.normalize();
    P.copy(B).sub(A).addScaledVector(F, -B.clone().sub(A).dot(F)).normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    E.copy(A).addScaledVector(F, along).addScaledVector(P, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
    turn(up, B.clone().sub(A), E.clone().sub(A));
    lo.getWorldPosition(B); ha.getWorldPosition(C);
    turn(lo, C.clone().sub(B), A.clone().addScaledVector(F, d).sub(B));
  };
  const nudge = (name: string, x: number, y: number, z: number) => {
    const b = bones.get(name);
    if (b) b.quaternion.multiply(q.setFromEuler(e.set(x, y, z)));
  };

  const carry = new THREE.Vector3(0.36, 0.31, -0.405), cocked = new THREE.Vector3(0.66, 0.66, 0.06), release = new THREE.Vector3(0.24, 0.62, -0.62);
  const goal = v();
  const pose = (t: number, throwing: number, lean: number) => {
    rest.forEach((r, n) => bones.get(n)!.quaternion.copy(r));
    nudge("spine_01", -lean * 0.1, 0, Math.sin(t * 1.1) * 0.02);
    nudge("spine_03", 0, Math.sin(t * 0.8) * 0.05 - throwing * 0.12, 0);
    nudge("head", Math.sin(t * 0.9) * 0.03, Math.sin(t * 0.55) * 0.12, 0);
    root.updateWorldMatrix(true, true);
    const wind = THREE.MathUtils.smoothstep(throwing, 0, 0.6), fire = THREE.MathUtils.smoothstep(throwing, 0.72, 1);
    goal.copy(carry).lerp(cocked, wind).lerp(release, fire);
    goal.y += Math.cos(t * 1.6) * 0.012;
    reach("r", goal);
    bones.get("hand_r")?.getWorldPosition(hand);
    bones.get("middle_01_r")?.getWorldPosition(fingers);
    root.updateWorldMatrix(true, true);
    inv.copy(root.matrixWorld).invert();
    // Ball sits just past the knuckles, on the palm side.
    return fingers.clone().addScaledVector(fingers.clone().sub(hand).normalize(), 0.05).applyMatrix4(inv).add(new THREE.Vector3(-0.055, 0.03, -0.03));
  };
  setClub(0);
  return { root, rider, setClub, pose };
}

/** The compressed models store small integers; unpack them before baking a transform in, or large values wrap. */
function toFloat(g: THREE.BufferGeometry, keys = ["position", "normal", "uv"]) {
  const out = new THREE.BufferGeometry();
  if (g.index) out.setIndex(g.index.clone());
  for (const k of keys) {
    const a = g.attributes[k];
    if (!a) continue;
    const n = a.itemSize, f = new Float32Array(a.count * n);
    for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) f[i * n + c] = a.getComponent(i, c);
    out.setAttribute(k, new THREE.BufferAttribute(f, n));
  }
  return out;
}

/** The other riders: one light model, instanced, each wearing its club's kit. */
export async function loadFlock(count: number) {
  const [body, b0, b1] = await Promise.all([load("rider-lite"), load("sport_foil"), load("race1")]);
  const root = new THREE.Group();
  const kits = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  let geo: THREE.BufferGeometry | null = null, map: THREE.Texture | null = null;
  body.scene.updateMatrixWorld(true);
  body.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && !geo) { geo = toFloat(m.geometry).applyMatrix4(m.matrixWorld); map = (m.material as THREE.MeshStandardMaterial).map; }
  });
  geo!.setAttribute("kit", kits);
  const mat = new THREE.MeshStandardMaterial({ map, roughness: 0.8, envMapIntensity: 0.5 });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = "attribute vec3 kit; varying vec3 vKit;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vKit = kit;");
    s.fragmentShader = "varying vec3 vKit;\n" + s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n" + DYE.replace("KIT", "vKit"));
  };
  const riders = new THREE.InstancedMesh(geo!, mat, count);
  const half = Math.ceil(count / 2);
  const broom = (g: { scene: THREE.Group }) => {
    // Flatten the broom's materials into vertex colors so each team is one draw call.
    const parts: THREE.BufferGeometry[] = [];
    g.scene.updateMatrixWorld(true);
    g.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const full = toFloat(m.geometry, ["position", "normal"]);
      const out = (full.index ? full.toNonIndexed() : full).applyMatrix4(m.matrixWorld);
      const mm = m.material as THREE.MeshStandardMaterial, n = out.attributes.position.count, col = new Float32Array(n * 3);
      const c = mm.map ? new THREE.Color("#1b2027") : mm.color;
      for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
      out.setAttribute("color", new THREE.BufferAttribute(col, 3));
      parts.push(out);
    });
    return new THREE.InstancedMesh(mergeGeometries(parts)!, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.1, envMapIntensity: 0.7 }), half);
  };
  const home = broom(b0), away = broom(b1);
  for (const m of [riders, home, away]) { m.frustumCulled = false; root.add(m); }
  const c = new THREE.Color();
  return {
    root, count,
    setKits(a: string, b: string) {
      for (let i = 0; i < count; i++) { c.set(i % 2 ? b : a); kits.setXYZ(i, c.r, c.g, c.b); }
      kits.needsUpdate = true;
    },
    place(i: number, m: THREE.Matrix4) {
      riders.setMatrixAt(i, m);
      (i % 2 ? away : home).setMatrixAt(i >> 1, m);
    },
    commit() { for (const m of [riders, home, away]) m.instanceMatrix.needsUpdate = true; },
  };
}
