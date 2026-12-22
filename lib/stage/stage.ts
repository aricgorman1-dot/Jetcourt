import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clubs } from "@/lib/clubs";
import { bus, type Slot } from "./bus";
import { loadFlock, loadHero } from "./riders";
import { GATES, GATE_Z, buildBall, buildWorld, gateRing, glow } from "./world";

/**
 * One stadium behind the whole site. Every section carries data-shot="name";
 * scrolling flies the camera from one shot to the next. An element marked
 * data-focus inside a section says where on the page the subject should sit.
 */
const { smoothstep, lerp, damp, clamp } = THREE.MathUtils;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

type Ctx = { t: number; p: number; lap: THREE.Matrix4 };
type Shot = {
  look: THREE.Vector3;
  /** Camera direction from the look point; distance is worked out to fit w × h into the focus box. */
  dir?: THREE.Vector3; w?: number; h?: number;
  /** Or an exact camera position. */
  cam?: THREE.Vector3;
  hero: THREE.Matrix4;
  speed: number;     // streaks and trails
  rider?: number;    // 0 hides the rider and leaves the broom
  ball?: number;
  lock?: number;     // privacy page: rings locked around the ball
  roll?: number;
};

const place = (x: number, y: number, z: number, yaw: number, pitch = 0, roll = 0) =>
  new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, "YXZ")), V(1, 1, 1));

/** A lap of the stadium. The rider faces along the path and banks into the curve. */
function lapMatrix(t: number, out = new THREE.Matrix4()) {
  const at = (a: number) => V(Math.sin(a) * 22, 8.5 + Math.sin(a * 2) * 1.6, Math.cos(a) * 37);
  const a = t * 0.42;
  const pos = at(a), z = at(a - 0.02).sub(at(a + 0.02)).normalize();
  const up = UP.clone().addScaledVector(V(-Math.sin(a), 0, -Math.cos(a)), 0.32).normalize();
  const x = up.clone().cross(z).normalize();
  return out.makeBasis(x, z.clone().cross(x), z).setPosition(pos);
}
const inLap = (c: Ctx, x: number, y: number, z: number) => V(x, y, z).applyMatrix4(c.lap);
const dirLap = (c: Ctx, x: number, y: number, z: number) => V(x, y, z).transformDirection(c.lap);

const SHOTS: Record<string, (c: Ctx) => Shot> = {
  hero: (c) => ({ look: inLap(c, 0.05, 0.1, 0.1), dir: dirLap(c, -0.8, 0.14, -1), w: 2.5, h: 2.1, hero: c.lap.clone(), speed: 1, ball: 1 }),
  chase: (c) => ({ look: inLap(c, 0, 0.5, -5), cam: inLap(c, 1.7, 1.9, 5.2), hero: c.lap.clone(), speed: 1.25, ball: 1 }),
  side: (c) => ({ look: inLap(c, 0, 0.05, 0), dir: dirLap(c, 1, 0.08, -0.35), w: 2.9, h: 2.1, hero: c.lap.clone(), speed: 1.1, ball: 1 }),
  head: (c) => ({ look: inLap(c, 0.1, 0.25, -0.1), dir: dirLap(c, -0.3, 0.02, -1), w: 1.9, h: 1.9, hero: c.lap.clone(), speed: 1, ball: 1 }),
  gates: () => ({ look: V(0, 7.6, GATE_Z), dir: V(0.0, -0.02, 1), w: 21, h: 9.5, hero: place(-16, 9, GATE_Z - 6, 2.6), speed: 0 }),
  club: (c) => ({
    look: V(0, 5.02, 14), dir: V(0, 0.12, 1), w: 2.4, h: 2.25,
    hero: place(0, 5 + Math.sin(c.t * 1.35) * 0.05, 14, 2.45 + Math.sin(c.t * 0.45) * 0.55, 0.12, Math.cos(c.t * 0.83) * 0.05), speed: 0, ball: 1,
  }),
  crowd: (c) => ({ look: V(-10, 13, -40), cam: V(20 - c.p * 14, 10 + c.p * 5, 26), hero: place(3, 11, -8, 0.6), speed: 0.2 }),
  flock: (c) => ({ look: V(0, 6, -8 - c.p * 8), cam: V(-25 + c.p * 16, 8.5, 22), hero: c.lap.clone(), speed: 0.2, ball: 1 }),
  through: (c) => ({
    look: V(0, 9.2, GATE_Z - 8), cam: V(0, 9.2 - Math.sin(c.p * 3.1) * 0.4, lerp(GATE_Z + 16, GATE_Z + 1.2, smoothstep(c.p, 0.08, 0.95))),
    hero: place(0, 9, GATE_Z - 4, 0), speed: 0.9, roll: (c.p - 0.5) * 0.25,
  }),
  sky: (c) => ({ look: V(0, 4, -20), cam: V(Math.sin(c.t * 0.05) * 20, 23, 44), hero: c.lap.clone(), speed: 0 }),
  screen: (c) => ({ look: V(0, 20.5, -58), dir: V(-0.42 + c.p * 0.3, -0.16, 1), w: 22, h: 12, hero: c.lap.clone(), speed: 0.2 }),
  keeper: (c) => {
    const s = Math.sin(c.t * 1.1) * 0.55;
    return { look: V(0, 9.15, GATE_Z + 3), dir: V(-0.24, -0.1, 1), w: 3.6, h: 2.7, hero: place(s, 9.1 + Math.abs(Math.cos(c.t * 1.1)) * 0.22, GATE_Z + 3, Math.PI + 0.42, 0.1, -Math.cos(c.t * 1.1) * 0.22), speed: 0, ball: 1 };
  },
  broom: (c) => ({ look: V(0, 7, 6), dir: V(0, 0.16, 1), w: 2.7, h: 1.8, hero: place(0, 7.2 + Math.sin(c.t) * 0.05, 6, c.t * 0.5, 0.1, -0.28), speed: 0, rider: 0 }),
  lock: () => ({ look: V(0, 13, 0), dir: V(0.1, 0.05, 1), w: 3.9, h: 3.7, hero: place(0, 40, 90, 0), speed: 0, ball: 1, lock: 1 }),
  wide: (c) => ({ look: V(-9.6, 8, GATE_Z), dir: V(0.25, -0.04, 1), w: 9, h: 7, hero: place(-3.6, 7.6 + Math.sin(c.t) * 0.1, GATE_Z + 3, 0.4), speed: 0, ball: 0 }),
};

export type Stage = { route(): void; dispose(): void };

export function createStage(canvas: HTMLCanvasElement, onReady: () => void): Stage {
  const mobile = window.innerWidth < 820 || window.matchMedia("(pointer: coarse)").matches;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.98;
  let dpr = Math.min(window.devicePixelRatio, mobile ? 1.6 : 1.75);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#061222");
  scene.fog = new THREE.Fog("#0b2140", 45, 190);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  pm.dispose();
  scene.environmentIntensity = 0.5;
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 500);

  scene.add(new THREE.HemisphereLight("#b9d4ff", "#14502c", 0.75));
  const sun = new THREE.DirectionalLight("#fff3df", 2.5);
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight("#6fa8ff", 1.9);
  scene.add(rim, rim.target);

  const world = buildWorld(mobile);
  scene.add(world.root);

  // ── Ball, trail, burst ──
  const ball = buildBall();
  scene.add(ball.group);
  const trail = Array.from({ length: 14 }, (_, i) => {
    const s = glow("#ffce59", 0.7 * (1 - i / 15), 0.5 * (1 - i / 14));
    s.visible = false; scene.add(s); return s;
  });
  const N = 90;
  const bits = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.16, 0.3), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N);
  bits.frustumCulled = false; bits.visible = false;
  const bitV = Array.from({ length: N }, () => V());
  const bitP = Array.from({ length: N }, () => V());
  scene.add(bits);
  let burstAt = -9;
  const burst = (at: THREE.Vector3, palette: string[]) => {
    burstAt = clock; bits.visible = true;
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      bitP[i].copy(at);
      bitV[i].set(Math.random() - 0.5, Math.random() - 0.25, Math.random() - 0.1).normalize().multiplyScalar(4 + Math.random() * 9);
      bits.setColorAt(i, c.set(palette[i % palette.length]));
    }
    bits.instanceColor!.needsUpdate = true;
  };

  // ── Speed streaks, in the rider's own space ──
  const streakN = mobile ? 60 : 110;
  const streaks = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.012, 1),
    new THREE.MeshBasicMaterial({ color: "#cfe4ff", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }),
    streakN
  );
  streaks.frustumCulled = false;
  const streakSeed = Array.from({ length: streakN }, () => ({ a: Math.random() * 6.283, r: 1.5 + Math.random() * 3.4, o: Math.random(), l: 1 + Math.random() * 3 }));
  scene.add(streaks);

  // ── Twin vapor trails behind the broom ──
  const wakeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uAmt: { value: 0 }, uCol: { value: new THREE.Color("#2f7bff") } },
    vertexShader: "uniform float uTime; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position; p.y+=sin(uv.y*9.-uTime*9.)*.09*(1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
    fragmentShader: "uniform float uTime,uAmt; uniform vec3 uCol; varying vec2 vUv; void main(){ float e=1.-abs(vUv.x*2.-1.); float a=pow(e,1.6)*pow(vUv.y,1.7)*uAmt*(.75+.25*sin(vUv.y*30.+uTime*22.)); gl_FragColor=vec4(mix(uCol,vec3(1.),pow(e,5.)*vUv.y),a*smoothstep(1.,.94,vUv.y)); }",
  });
  const wake = new THREE.Group();
  for (const [x, rz] of [[-0.13, 0], [0.13, 0], [0, Math.PI / 2]] as const) {
    const g = new THREE.PlaneGeometry(0.34, 7, 1, 32);
    g.rotateX(-Math.PI / 2); g.translate(0, 0, 3.5);
    const m = new THREE.Mesh(g, wakeMat);
    m.rotation.z = rz; m.position.set(x, -0.38, 1.25);
    wake.add(m);
  }

  // ── Privacy: three gate rings locked around the ball ──
  const lock = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: "#ffce59", roughness: 0.25, metalness: 0.75, emissive: "#ffb02e", emissiveIntensity: 0.35 });
  const pale = new THREE.MeshStandardMaterial({ color: "#f4f8ff", roughness: 0.3, metalness: 0.2 });
  const mint = new THREE.MeshStandardMaterial({ color: "#55f0b0", roughness: 0.3, emissive: "#55f0b0", emissiveIntensity: 0.4 });
  const rings = [gateRing(true, pale, gold, 0.1), gateRing(true, gold, pale, 0.08), gateRing(true, pale, mint, 0.06)];
  rings.forEach((r, i) => { r.scale.setScalar(0.92 - i * 0.24); lock.add(r); });
  const lockGlow = glow("#55f0b0", 5, 0.35);
  lock.add(lockGlow);
  lock.position.set(0, 13, 0);
  scene.add(lock);

  // ── Models arrive after the stadium is already up ──
  const heroRoot = new THREE.Group();
  heroRoot.matrixAutoUpdate = false;
  heroRoot.add(wake);
  scene.add(heroRoot);
  let hero: Awaited<ReturnType<typeof loadHero>> | null = null;
  let flock: Awaited<ReturnType<typeof loadFlock>> | null = null;
  let club = 0, disposed = false;
  const col = new THREE.Color(clubs[0].glow);
  const setClub = (i: number) => {
    club = i;
    const c = clubs[i], other = clubs[i === 1 ? 0 : 1];
    hero?.setClub(i);
    flock?.setKits(c.main, other.main);
    world.fans.paint(c.id === "eclipse" ? c.glow : c.main, other.main);
    col.set(c.glow);
    dirty = true;
  };
  const crew = mobile ? 8 : 13;
  let dirty = true;
  loadHero().then((h) => {
    if (disposed) return;
    hero = h; heroRoot.add(h.root); h.setClub(club); dirty = true; onReady();
    return loadFlock(crew).then((f) => { if (disposed) return; flock = f; scene.add(f.root); setClub(club); });
  }).catch(() => onReady());
  setClub(0);

  // ── Big screen footage, only fetched when a page shows it ──
  let video: HTMLVideoElement | null = null;
  const showOnScreen = (tex: THREE.Texture) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    world.screenMat.map = tex; world.screenMat.color.set("#ffffff"); world.screenMat.needsUpdate = true; dirty = true;
  };
  new THREE.TextureLoader().load("/media/hero-poster.jpg", (tex) => { if (!world.screenMat.map) showOnScreen(tex); });
  const wantVideo = (on: boolean) => {
    if (still.matches && !video) return; // Reduced motion keeps the still picture on the screen.
    if (on && !video) {
      video = document.createElement("video");
      Object.assign(video, { src: "/media/hero.mp4", muted: true, loop: true, playsInline: true, preload: "auto" });
      video.addEventListener("loadeddata", () => {
        showOnScreen(new THREE.VideoTexture(video!));
      });
    }
    if (!video) return;
    if (on && !still.matches) video.play().catch(() => {}); else video.pause();
  };

  // ── Page layout → shots ──
  type Sec = { name: string; top: number; h: number; focus: { x: number; y: number; w: number; h: number } | null };
  let secs: Sec[] = [];
  let W = 1, H = 1, sy = window.scrollY, vel = 0;
  const measure = () => {
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const y0 = window.scrollY;
    secs = [...document.querySelectorAll<HTMLElement>("[data-shot]")].map((el) => {
      const r = el.getBoundingClientRect();
      const f = el.querySelector<HTMLElement>("[data-focus]")?.getBoundingClientRect();
      return {
        name: el.dataset.shot!, top: r.top + y0, h: r.height,
        focus: f && f.width > 40 ? { x: f.left + f.width / 2, y: f.top + y0 + f.height / 2, w: f.width, h: f.height } : null,
      };
    });
    wantVideo(secs.some((s) => s.name === "screen"));
    dirty = true;
  };
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  window.addEventListener("resize", measure);

  // ── Penalty mini-game ──
  let shot: { at: number; slot: Slot; keeper: Slot; done: boolean } | null = null;
  const offs = [
    bus.on("club", setClub),
    bus.on("shoot", (d) => { shot = { ...d, at: clock, done: false }; dirty = true; }),
  ];

  const mouse = new THREE.Vector2(), aim = new THREE.Vector2();
  const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") aim.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1); };
  window.addEventListener("pointermove", onMove, { passive: true });

  // ── Frame ──
  let clock = 0, last = performance.now(), raf = 0, slow = 0, frames = 0, hype = 0, boost = 1;
  type Solved = { cam: THREE.Vector3; look: THREE.Vector3; hp: THREE.Vector3; hq: THREE.Quaternion; ox: number; oy: number; speed: number; rider: number; ball: number; lock: number; roll: number };
  const tan = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

  const solve = (s: Sec, lap: THREE.Matrix4): Solved => {
    const p = clamp((sy + H - s.top) / (s.h + H), 0, 1);
    const def = (SHOTS[s.name] ?? SHOTS.sky)({ t: clock, p, lap });
    let ox = 0, oy = 0, cam = def.cam;
    if (!cam) {
      const f = s.focus;
      const fw = f ? Math.min(f.w, W) : W * 0.8, fh = f ? Math.min(f.h, H) : H * 0.8;
      const d = Math.max(def.h! / ((fh / H) * 2 * tan()), def.w! / ((fw / W) * 2 * tan() * camera.aspect));
      cam = def.look.clone().addScaledVector(def.dir!.clone().normalize(), d);
      if (f) { ox = f.x - W / 2; oy = clamp(f.y - sy - H / 2, -H * 0.75, H * 0.75); }
    }
    const hp = V(), hq = new THREE.Quaternion();
    def.hero.decompose(hp, hq, V());
    return { cam, look: def.look, hp, hq, ox, oy, speed: def.speed, rider: def.rider ?? 1, ball: def.ball ?? 0, lock: def.lock ?? 0, roll: def.roll ?? 0 };
  };
  const mix = (a: Solved, b: Solved, w: number): Solved => {
    a.cam.lerp(b.cam, w); a.look.lerp(b.look, w); a.hp.lerp(b.hp, w); a.hq.slerp(b.hq, w);
    for (const k of ["ox", "oy", "speed", "rider", "ball", "lock", "roll"] as const) a[k] = lerp(a[k], b[k], w);
    return a;
  };

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = V(), SC = V(), tmp = V();
  const flightPos = (i: number, t: number, out: THREE.Vector3) => {
    const k = i * 1.713, s = 0.16 + (i % 5) * 0.018;
    return out.set(Math.sin(t * s * 2 + k) * (12 + (i % 4) * 4), 4.6 + (i % 5) * 1.5 + Math.sin(t * 0.7 + k * 2) * 1.2, Math.sin(t * s * 1.37 + k * 1.9) * (25 + (i % 3) * 6));
  };
  const gateWhite = new THREE.Color("#eef3fa");
  const trailPts: THREE.Vector3[] = [];

  const render = (dt: number) => {
    const t = clock;
    const target = window.scrollY;
    const before = sy;
    sy = still.matches ? target : damp(sy, target, 7.5, dt);
    vel = damp(vel, clamp(Math.abs(sy - before) / Math.max(dt, 0.008) / 2600, 0, 1), 6, dt);
    boost = damp(boost, 0, 2.2, dt);
    if (!secs.length) return;

    const lap = lapMatrix(t);
    const c = sy + H * 0.55;
    // Find the newest section we are fully in, then blend toward the next.
    const w = secs.map((s, i) => (i === 0 ? 1 : smoothstep(c, s.top - H * 0.42, s.top + H * 0.12)));
    let i0 = 0;
    for (let i = 0; i < w.length; i++) if (w[i] >= 1) i0 = i;
    let s = solve(secs[i0], lap);
    for (let i = i0 + 1; i < w.length && w[i] > 0; i++) s = mix(s, solve(secs[i], lap), w[i]);

    const rush = still.matches ? 0 : Math.max(vel, boost);
    camera.fov = 38 + rush * 13;
    camera.position.copy(s.cam);
    if (camera.position.y < 0.8) camera.position.y = 0.8;
    mouse.lerp(aim, still.matches ? 0 : 1 - Math.exp(-4 * dt));
    camera.up.set(0, 1, 0);
    camera.lookAt(s.look);
    const dist = camera.position.distanceTo(s.look);
    camera.translateX(mouse.x * dist * 0.05);
    camera.translateY(-mouse.y * dist * 0.03);
    camera.lookAt(s.look);
    camera.rotateZ(s.roll + mouse.x * 0.012);
    camera.setViewOffset(W, H, -s.ox, -s.oy, W, H);

    // Rider
    heroRoot.matrix.compose(s.hp, s.hq, V(1, 1, 1));
    heroRoot.matrixWorldNeedsUpdate = true;
    const speed = s.speed * (still.matches ? 0.5 : 1) + rush * 0.6;
    if (hero) {
      const cyc = (t % 7) / 7;
      // The support page rider holds the ball high, clear of the face.
      const windup = secs[i0].name === "keeper" ? 0.62 : s.speed > 0.5 ? smoothstep(cyc, 0.55, 0.68) * (1 - smoothstep(cyc, 0.86, 0.96)) * 0.62 : 0;
      hero.rider.visible = s.rider > 0.5;
      const at = hero.pose(t, windup, speed);
      if (!(shot && t - shot.at < 1.5)) {
        if (s.lock > 0.02) ball.group.position.lerpVectors(at.applyMatrix4(heroRoot.matrix), lock.position, smoothstep(s.lock, 0, 0.6));
        else ball.group.position.copy(at.applyMatrix4(heroRoot.matrix));
      }
    }
    ball.group.visible = s.ball > 0.4 || !!shot;
    ball.group.scale.setScalar(lerp(1, 3.2, s.lock));
    ball.halo.material.opacity = 0.4 + Math.sin(t * 5) * 0.08;
    ball.mesh.rotation.set(t * 1.2, t * 0.7, 0);

    sun.position.copy(s.look).add(V(8, 14, 9)); sun.target.position.copy(s.look);
    rim.position.copy(s.look).add(V(-10, 5, -10)); rim.target.position.copy(s.look);

    // Wake and streaks
    wakeMat.uniforms.uTime.value = t;
    wakeMat.uniforms.uAmt.value = damp(wakeMat.uniforms.uAmt.value, clamp(speed, 0, 1.3) * 0.6 * s.rider, 6, dt || 1);
    wakeMat.uniforms.uCol.value.lerp(col, 0.08);
    (world.ribbon.color as THREE.Color).lerp(col, 0.06);
    const sm = streaks.material as THREE.MeshBasicMaterial;
    sm.opacity = clamp(speed - 0.4, 0, 1) * 0.34;
    streaks.visible = sm.opacity > 0.01;
    if (streaks.visible) {
      const follow = speed > 0.4 && s.hp.distanceTo(camera.position) < 12;
      const base = follow ? heroRoot.matrix : camera.matrixWorld;
      camera.updateMatrixWorld();
      streakSeed.forEach((k, i) => {
        const z = (((k.o + t * (1.3 + (k.l % 1))) % 1) - 0.5) * 26;
        const r = follow ? k.r : k.r + 1.6;
        P.set(Math.cos(k.a) * r, Math.sin(k.a) * r, z);
        Q.setFromEuler(new THREE.Euler(Math.PI / 2, 0, k.a + Math.PI / 2, "ZXY"));
        M.compose(P, Q, SC.set(1, k.l * (1 + rush * 2), 1)).premultiply(base);
        streaks.setMatrixAt(i, M);
      });
      streaks.instanceMatrix.needsUpdate = true;
    }

    // Everyone else
    if (flock) {
      const inGates = secs[i0].name === "gates" || secs[i0].name === "wide";
      for (let i = 0; i < flock.count; i++) {
        flightPos(i, t, P); flightPos(i, t + 0.12, tmp);
        const f = tmp.sub(P).normalize();
        const z = f.clone().negate(), x = UP.clone().cross(z).normalize();
        const bank = clamp(x.dot(flightPos(i, t + 0.5, V()).sub(P).normalize()) * -2, -0.7, 0.7);
        x.applyAxisAngle(z, bank);
        M.makeBasis(x, z.clone().cross(x), z).setPosition(P);
        // The last rider keeps goal in the penalty section.
        if (i === flock.count - 1) {
          let kx = Math.sin(t * 1.3) * 2.2, ky = 7 + Math.sin(t * 2.1) * 0.4, lean = -Math.cos(t * 1.3) * 0.2;
          if (shot) {
            const g = GATES[shot.keeper], k = smoothstep(t - shot.at, 0.12, 0.62) * (1 - smoothstep(t - shot.at, 1.3, 2));
            kx = lerp(kx, g.x, k); ky = lerp(ky, g.y - 0.1, k); lean = lerp(lean, -Math.sign(g.x) * 0.7, k);
          }
          M.copy(place(kx, ky, GATE_Z + 1.1, Math.PI, 0, -lean)).scale(SC.setScalar(secs.some((x) => x.name === "keeper") ? 0.001 : 1.45));
        } else if (inGates && P.z < GATE_Z + 24) M.setPosition(P.x, P.y, P.z + 30);
        // Never let a passing rider fill the lens.
        const near = smoothstep(P.setFromMatrixPosition(M).distanceTo(camera.position), 4.5, 9);
        if (near < 1) M.scale(SC.setScalar(Math.max(near, 0.001)));
        flock.place(i, M);
      }
      flock.commit();
    }

    // Shot at the gates
    world.flash.forEach((m) => m.color.lerp(gateWhite, 0.06));
    world.halos.forEach((h) => (h.material.opacity = damp(h.material.opacity, 0, 2.4, dt)));
    if (secs[i0].name === "through") world.halos[1].material.opacity = Math.max(world.halos[1].material.opacity, 0.5);
    trail.forEach((x) => (x.visible = false));
    if (shot) {
      const age = t - shot.at, g = GATES[shot.slot], saved = shot.slot === shot.keeper;
      const k = clamp(age / 0.72, 0, 1), from = V(1.2, 4.4, GATE_Z + 17), to = V(g.x, g.y, GATE_Z + (saved ? 1.4 : 0));
      const b = ball.group.position;
      ball.group.scale.setScalar(2.6);
      if (k < 1) { b.lerpVectors(from, to, k); b.y += Math.sin(k * Math.PI) * 1.5; b.x += Math.sin(k * Math.PI) * g.x * 0.12; }
      else {
        if (!shot.done) {
          shot.done = true;
          if (saved) burst(to, ["#cfe4ff", "#ffffff"]);
          else {
            world.flash[shot.slot].color.set("#ffce59"); world.halos[shot.slot].material.opacity = 1;
            burst(to, ["#ffce59", "#ffffff", clubs[club].glow]); hype = 1;
          }
        }
        const a = age - 0.72;
        if (saved) b.set(to.x - g.x * 0.1 + a * (g.x > 0 ? 5 : -5), to.y + 3 * a - 7 * a * a, to.z + a * 7);
        else b.set(to.x, to.y - 3 * a * a, to.z - a * 16);
      }
      trailPts.unshift(b.clone()); trailPts.length = Math.min(trailPts.length, 28);
      trail.forEach((x, i) => { const q = trailPts[i * 2]; if (q) { x.visible = true; x.position.copy(q); x.scale.setScalar(1.8 * (1 - i / 15)); } });
      if (age > 2) { shot = null; trailPts.length = 0; }
    }
    if (bits.visible) {
      const a = t - burstAt;
      if (a > 2.2) bits.visible = false;
      for (let i = 0; i < N; i++) {
        P.copy(bitP[i]).addScaledVector(bitV[i], (1 - Math.exp(-2.2 * a)) / 2.2); P.y -= 2.2 * a * a;
        Q.setFromEuler(new THREE.Euler(a * 6 + i, a * 4 + i * 2, i));
        bits.setMatrixAt(i, M.compose(P, Q, SC.setScalar(Math.max(0, 1.6 - a * 0.72))));
      }
      bits.instanceMatrix.needsUpdate = true;
    }
    hype = damp(hype, 0.12, 0.8, dt);

    lock.visible = s.lock > 0.02;
    if (lock.visible) {
      rings[0].rotation.set(0.35 + Math.sin(t * 0.4) * 0.2, t * 0.5, 0);
      rings[1].rotation.set(t * 0.62, 0.6, t * 0.2);
      rings[2].rotation.set(1.2, -t * 0.8, t * 0.45);
      lockGlow.material.opacity = 0.3 + Math.sin(t * 2) * 0.08;
    }

    world.fans.mat.uniforms.uTime.value = t;
    world.fans.mat.uniforms.uHype.value = Math.max(hype, vel * 0.7);
    world.adTex.offset.x = t * 0.012;
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.06);
    last = now;
    if (still.matches) {
      // Reduced motion: hold time still and redraw only when something changed.
      if (shot) clock += dt; else if (Math.abs(window.scrollY - sy) < 0.5 && !dirty) return;
      dirty = false; render(dt || 0.016); return;
    }
    clock += dt;
    render(dt);
    // Lower the resolution if the device can't hold the frame rate.
    if (++frames > 40) { slow = lerp(slow, dt > 0.024 ? 1 : 0, 0.04); if (slow > 0.6 && dpr > 0.9) { dpr = Math.max(0.9, dpr - 0.25); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); slow = 0; frames = 0; } }
  };
  const onVis = () => {
    cancelAnimationFrame(raf);
    if (document.hidden) { video?.pause(); return; }
    last = performance.now(); raf = requestAnimationFrame(tick);
    wantVideo(secs.some((s) => s.name === "screen"));
  };
  document.addEventListener("visibilitychange", onVis);
  clock = 2.2;
  measure();
  raf = requestAnimationFrame(tick);

  return {
    route() {
      shot = null; sy = window.scrollY; boost = 1;
      const want = document.querySelector<HTMLElement>("[data-club]")?.dataset.club;
      setClub(want ? Number(want) : 0);
      measure();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); offs.forEach((f) => f());
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      video?.pause();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        for (const x of [m.material].flat()) (x as THREE.Material | undefined)?.dispose?.();
      });
      env.dispose(); renderer.dispose();
    },
  };
}
