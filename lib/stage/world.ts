import * as THREE from "three";

/** The stadium: pitch, stands, crowd, gates, big screen. Units are roughly metres. */
export const PITCH = { rx: 34, rz: 54 };
export const GATE_Z = -42;
export const GATES = [
  { x: -7.5, y: 6.4, points: 2 },
  { x: 0, y: 9.2, points: 3 },
  { x: 7.5, y: 6.4, points: 2 },
] as const;

// Outlines from the game's gate_geometry, scaled to the riders.
const S = 0.36;
const WIDE = [[-4.8, -4.7], [4.8, -4.7], [7.3, -1.4], [7.3, 1.4], [4.8, 4.7], [-4.8, 4.7], [-7.3, 1.4], [-7.3, -1.4]];
const HIGH = [[-1.6, -5.3], [1.6, -5.3], [4.7, -2.2], [4.7, 2.2], [1.6, 5.3], [-1.6, 5.3], [-4.7, 2.2], [-4.7, -2.2]];

export function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

let glowTex: THREE.Texture | null = null;
export function glow(color: THREE.ColorRepresentation, size: number, opacity = 1) {
  glowTex ??= canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.2, "rgba(255,255,255,.5)");
    g.addColorStop(0.5, "rgba(255,255,255,.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, opacity, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
  s.scale.setScalar(size);
  return s;
}

function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material, seg = 8) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b) + r, seg), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}

/** One octagonal ring in the XY plane, centred on the origin. */
export function gateRing(high: boolean, mat: THREE.Material, bandMat: THREE.Material, thick = 0.13) {
  const g = new THREE.Group();
  const pts = (high ? HIGH : WIDE).map(([x, y]) => new THREE.Vector3(x * S, y * S, 0));
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    g.add(rod(p, q, thick, mat));
    if (i % 2) g.add(rod(p.clone().lerp(q, 0.38), p.clone().lerp(q, 0.62), thick * 1.12, bandMat));
  });
  return g;
}

/** A strip swept around the stadium ellipse. profile: [offset from pitch edge, height] pairs. */
function sweep(profile: [number, number][], seg: number, uRepeat = 1) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const n = profile.length;
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    profile.forEach(([o, y], k) => {
      pos.push(Math.sin(a) * (PITCH.rx + o), y, Math.cos(a) * (PITCH.rz + o));
      uv.push((i / seg) * uRepeat, k / (n - 1));
    });
  }
  for (let i = 0; i < seg; i++) for (let k = 0; k < n - 1; k++) {
    const a = i * n + k, b = a + n;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function pitch() {
  const W = 1024, H = 1626, k = W / (PITCH.rx * 2);
  const tex = canvasTexture(W, H, (c) => {
    for (let i = 0; i < 18; i++) {
      c.fillStyle = i % 2 ? "#2c9440" : "#217a33";
      c.fillRect(0, (i * H) / 18, W, H / 18 + 1);
    }
    for (let i = 0; i < 16000; i++) {
      c.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,20,0,.07)";
      c.fillRect(Math.random() * W, Math.random() * H, 2, 5);
    }
    c.strokeStyle = "rgba(244,250,255,.92)"; c.lineWidth = 4;
    c.beginPath(); c.ellipse(W / 2, H / 2, W / 2 - 26, H / 2 - 26, 0, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(26, H / 2); c.lineTo(W - 26, H / 2); c.stroke();
    c.beginPath(); c.arc(W / 2, H / 2, 8 * k, 0, 7); c.stroke();
    for (const z of [GATE_Z, -GATE_Z]) {
      c.beginPath(); c.arc(W / 2, H / 2 + z * k, 13 * k, 0, 7); c.stroke();
    }
  });
  const m = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ map: tex, color: "#9fb2a6" }));
  m.rotation.x = -Math.PI / 2;
  m.scale.set(PITCH.rx, PITCH.rz, 1);
  return m;
}

const crowdVert = /* glsl */ `
attribute vec3 seat; attribute vec3 tint; attribute vec4 rnd; attribute float ang;
uniform float uTime, uHype; varying vec2 vUv; varying vec3 vTint; varying float vFlash; varying float vSkin; varying float vFog;
void main(){
  vUv = uv; vTint = tint; vSkin = rnd.w;
  float wave = pow(max(0., cos(ang - uTime * .9)), 24.);
  float bob = abs(sin(uTime * (3. + rnd.x * 3.) + rnd.y * 6.28)) * (.06 + .34 * uHype) + wave * .5;
  float flick = sin(uTime * (.7 + rnd.x) + rnd.y * 90.);
  vFlash = smoothstep(.9985, 1., flick) * step(.8, rnd.z);
  vec3 side = vec3(cos(ang), 0., -sin(ang));
  vec3 p = seat + side * position.x * (.8 + rnd.x * .25) + vec3(0., position.y * (.9 + rnd.y * .25) + bob, 0.);
  vec4 mv = viewMatrix * vec4(p, 1.);
  vFog = smoothstep(40., 150., -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const crowdFrag = /* glsl */ `
uniform vec3 uFog; varying vec2 vUv; varying vec3 vTint; varying float vFlash; varying float vSkin; varying float vFog;
void main(){
  vec2 p = vUv * vec2(1., 1.7);
  float head = 1. - step(.24, length((p - vec2(.5, 1.38)) * vec2(1., .85)));
  float body = step(abs(p.x - .5), .42 - .5 * max(0., p.y - .82)) * step(p.y, 1.12);
  if (head + body < .5) discard;
  vec3 skin = mix(vec3(.2,.1,.06), vec3(.62,.38,.26), vSkin);
  vec3 c = mix(vTint * (.3 + .6 * vUv.y), skin, head);
  c = mix(c, uFog, vFog * .75);
  c += vFlash * 2.5;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;

function crowd(count: number) {
  const g = new THREE.InstancedBufferGeometry();
  const plane = new THREE.PlaneGeometry(0.74, 1.2);
  g.index = plane.index; g.attributes.position = plane.attributes.position; g.attributes.uv = plane.attributes.uv;
  const seat = new Float32Array(count * 3), tint = new Float32Array(count * 3), rnd = new Float32Array(count * 4), ang = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const tier = Math.floor(Math.random() * 4), row = Math.floor(Math.random() * 6);
    const a = Math.random() * Math.PI * 2;
    const o = 4.6 + tier * 6.4 + row * 1.02, y = 2.7 + tier * 5 + row * 0.62;
    seat.set([Math.sin(a) * (PITCH.rx + o), y, Math.cos(a) * (PITCH.rz + o)], i * 3);
    rnd.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    ang[i] = a;
  }
  g.setAttribute("seat", new THREE.InstancedBufferAttribute(seat, 3));
  const tintAttr = new THREE.InstancedBufferAttribute(tint, 3);
  g.setAttribute("tint", tintAttr);
  g.setAttribute("rnd", new THREE.InstancedBufferAttribute(rnd, 4));
  g.setAttribute("ang", new THREE.InstancedBufferAttribute(ang, 1));
  g.instanceCount = count;
  const mat = new THREE.ShaderMaterial({
    vertexShader: crowdVert, fragmentShader: crowdFrag, side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uHype: { value: 0 }, uFog: { value: new THREE.Color("#0b2140") } },
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  const c = new THREE.Color();
  const paint = (home: string, away: string) => {
    for (let i = 0; i < count; i++) {
      const r = rnd[i * 4 + 2];
      // The away fans sit together behind the far gates.
      const isAway = Math.abs(ang[i] - Math.PI) < 0.55;
      c.set(r < 0.62 ? (isAway ? away : home) : r < 0.78 ? "#e8edf5" : r < 0.9 ? "#26354d" : "#7d8ea6");
      c.offsetHSL(0, 0, (rnd[i * 4] - 0.5) * 0.1);
      tint.set([c.r, c.g, c.b], i * 3);
    }
    tintAttr.needsUpdate = true;
  };
  return { mesh, mat, paint };
}

export function buildWorld(mobile: boolean) {
  const root = new THREE.Group();
  root.add(pitch());

  const apron = new THREE.Mesh(sweep([[-0.05, 0], [3, 0]], 96), new THREE.MeshStandardMaterial({ color: "#0b2a1c", roughness: 1, side: THREE.DoubleSide }));
  root.add(apron);

  // Stands
  const concrete = new THREE.MeshStandardMaterial({ color: "#0b1728", roughness: 0.95, side: THREE.DoubleSide });
  const ribbon = new THREE.MeshBasicMaterial({ color: "#2f7bff", side: THREE.DoubleSide });
  for (let t = 0; t < 4; t++) {
    const o = 3.9 + t * 6.4, y = 2 + t * 5;
    root.add(new THREE.Mesh(sweep([[o, y - 1.6], [o, y], [o + 6.4, y + 3.9]], 96), concrete));
    if (t) root.add(new THREE.Mesh(sweep([[o - 0.06, y - 1.25], [o - 0.06, y - 0.65]], 96), ribbon));
  }

  // Advertising boards
  const adTex = canvasTexture(2048, 64, (c) => {
    const cells = ["JETCOURT", "SEVEN RIDERS", "JETCOURT", "THREE GATES", "JETCOURT", "ONE LAST PASS"];
    cells.forEach((s, i) => {
      const x = (i * 2048) / 6;
      c.fillStyle = i % 2 ? "#0e2f63" : "#ffce59"; c.fillRect(x, 0, 2048 / 6, 64);
      c.fillStyle = i % 2 ? "#f4f8ff" : "#061222"; c.font = "italic 900 42px Arial Narrow, Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(s, x + 1024 / 6, 35);
    });
  });
  adTex.wrapS = THREE.RepeatWrapping;
  adTex.repeat.x = -1; // read correctly from inside the bowl
  const boards = new THREE.Mesh(sweep([[2.9, 0.05], [3, 1.35]], 128, 7), new THREE.MeshBasicMaterial({ map: adTex, side: THREE.DoubleSide, color: "#c9d3e2" }));
  root.add(boards);

  // Roof edge and floodlights
  root.add(new THREE.Mesh(sweep([[30, 24.5], [14, 27.5], [14, 28.2], [31, 26]], 96), new THREE.MeshStandardMaterial({ color: "#dfe7f2", roughness: 0.6, side: THREE.DoubleSide, envMapIntensity: 0.4 })));
  root.add(new THREE.Mesh(sweep([[13.9, 27.45], [13.9, 28.1]], 96), ribbon));
  const lamps = new THREE.Group();
  for (let i = 0; i < 20; i++) {
    const a = ((i + 0.5) / 20) * Math.PI * 2;
    const s = glow("#dcebff", 9, 0.75);
    s.position.set(Math.sin(a) * (PITCH.rx + 13.5), 27.2, Math.cos(a) * (PITCH.rz + 13.5));
    lamps.add(s);
  }
  root.add(lamps);

  // Night sky dome
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(240, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      vertexShader: "varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
      fragmentShader: "varying float h; void main(){ vec3 a=vec3(.045,.17,.36), b=vec3(.006,.02,.055); gl_FragColor=vec4(mix(a,b,smoothstep(.02,.5,h)),1.); \n#include <colorspace_fragment>\n}",
    })
  );
  root.add(sky);

  // Gates at both ends
  const flash: THREE.MeshBasicMaterial[] = [];
  const halos: THREE.Sprite[] = [];
  const dark = new THREE.MeshStandardMaterial({ color: "#12233c", roughness: 0.6 });
  for (const end of [1, -1]) {
    GATES.forEach((g, i) => {
      const white = new THREE.MeshBasicMaterial({ color: "#eef3fa" });
      const grp = new THREE.Group();
      grp.position.set(g.x, 0, GATE_Z * end);
      const ring = gateRing(i === 1, white, new THREE.MeshBasicMaterial({ color: i === 1 ? "#ff8a2a" : "#1b2d49" }));
      ring.position.y = g.y;
      const bottom = g.y - (i === 1 ? 5.3 : 4.7) * S;
      const pole = rod(new THREE.Vector3(0, 1.1, 0), new THREE.Vector3(0, bottom, 0), 0.1, white);
      const foot = rod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.1, 0), 0.2, dark);
      const halo = glow(i === 1 ? "#ffce59" : "#7fb4ff", 9, 0);
      halo.position.y = g.y;
      grp.add(ring, pole, foot, halo);
      root.add(grp);
      if (end === 1) { flash.push(white); halos.push(halo); }
    });
  }

  // Big screen above the far gates
  const screenMat = new THREE.MeshBasicMaterial({ color: "#16345c" });
  const screen = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(20, 10.06), screenMat);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(21, 11, 0.6), dark);
  frame.position.z = -0.35;
  screen.add(frame, face);
  screen.position.set(0, 20.5, -58);
  screen.rotation.x = 0.1;
  root.add(screen);

  const fans = crowd(mobile ? 8000 : 19000);
  root.add(fans.mesh);
  return { root, fans, ribbon, adTex, flash, halos, screenMat };
}

/** Ball with the game's pale panels and amber seams. */
export function buildBall() {
  const tex = canvasTexture(256, 128, (c) => {
    c.fillStyle = "#fbf3e2"; c.fillRect(0, 0, 256, 128);
    c.strokeStyle = "#e88a2c"; c.lineWidth = 9;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.bezierCurveTo(i * 64 + 60, 40, i * 64 - 40, 90, i * 64 + 20, 128); c.stroke(); }
    c.beginPath(); c.moveTo(0, 64); c.lineTo(256, 64); c.stroke();
  });
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.115, 24, 16), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, emissive: "#ffce59", emissiveIntensity: 0.12 }));
  const halo = glow("#ffb84d", 0.9, 0.55);
  g.add(m, halo);
  return { group: g, mesh: m, halo };
}
