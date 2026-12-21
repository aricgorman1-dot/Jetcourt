"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const NAVY = 0x081a31;
const GOLD = 0xffce59;
const RED = 0xd8262f;
const BLUE = 0x1f6bff;

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}

function glowSprite(color: number, size: number) {
  const tex = canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })
  );
  s.scale.setScalar(size);
  return s;
}

function buildGate(radius: number, height: number, accent: number) {
  const g = new THREE.Group();
  const white = new THREE.MeshBasicMaterial({ color: 0xf4f7fb, fog: false });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, height - radius, 10), white);
  pole.position.y = (height - radius) / 2;
  g.add(pole);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.22, 8, 8), white);
  ring.position.y = height;
  ring.rotation.z = Math.PI / 8;
  g.add(ring);
  const trim = new THREE.Mesh(
    new THREE.TorusGeometry(radius - 0.32, 0.09, 6, 8),
    new THREE.MeshBasicMaterial({ color: accent, fog: false })
  );
  trim.position.copy(ring.position);
  trim.rotation.z = Math.PI / 8;
  g.add(trim);
  const halo = glowSprite(accent, radius * 5);
  halo.position.y = height;
  (halo.material as THREE.SpriteMaterial).opacity = 0.4;
  g.add(halo);
  g.userData.halo = halo;
  g.userData.center = new THREE.Vector3(0, height, 0);
  return g;
}

function buildBroom(pelvis: THREE.Vector3, handL: THREE.Vector3, handR: THREE.Vector3, footL: THREE.Vector3, footR: THREE.Vector3) {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.32, metalness: 0.25 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf6f6f2, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.6, metalness: 0.3 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9c4d2, roughness: 0.3, metalness: 0.8 });

  const hands = handL.clone().add(handR).multiplyScalar(0.5);
  const bodyY = pelvis.y - 0.26;
  const tailZ = pelvis.z - 1.15;
  const noseZ = hands.z + 0.75;

  // Tapered carbon body (lathe profile along the flight axis).
  const len = noseZ - tailZ;
  const profile: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = 0.012 + 0.092 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.62);
    profile.push(new THREE.Vector2(r, t * len));
  }
  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 20), red);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, bodyY, tailZ);
  body.scale.set(1, 1, 0.82);
  g.add(body);

  // White piping along the top edge and a pair of stripes near the nose.
  const pipe = rod(new THREE.Vector3(0, bodyY + 0.078, tailZ + len * 0.12), new THREE.Vector3(0, bodyY + 0.07, noseZ - len * 0.1), 0.012, white);
  g.add(pipe);
  for (const dz of [0.0, 0.05, 0.1]) {
    const s = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.008, 6, 24), steel);
    s.position.set(0, bodyY, hands.z + 0.18 + dz);
    s.scale.set(1, 0.82, 1);
    g.add(s);
  }

  // Tail fin.
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-0.62, 0.2);
  finShape.lineTo(-0.5, 0.02);
  finShape.lineTo(-0.66, -0.1);
  finShape.lineTo(0, -0.05);
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.03, bevelEnabled: false }), black);
  fin.rotation.y = -Math.PI / 2;
  fin.position.set(0.015, bodyY, tailZ + 0.5);
  g.add(fin);

  // Seat.
  const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.36, 6, 14), black);
  seat.rotation.x = Math.PI / 2;
  seat.scale.set(1.25, 1, 0.5);
  seat.position.set(0, bodyY + 0.1, pelvis.z - 0.06);
  g.add(seat);

  // Handlebar: stem up from the body, crossbar between the hands, white grips.
  const stemBase = new THREE.Vector3(0, bodyY + 0.05, hands.z - 0.16);
  g.add(rod(stemBase, hands, 0.028, black));
  const dir = handR.clone().sub(handL).normalize();
  const barL = handL.clone().addScaledVector(dir, -0.07);
  const barR = handR.clone().addScaledVector(dir, 0.07);
  g.add(rod(barL, barR, 0.02, steel));
  for (const p of [barL, barR]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), white);
    cap.position.copy(p);
    g.add(cap);
  }

  // Foot struts and pegs.
  const hub = new THREE.Vector3(0, bodyY - 0.04, pelvis.z + 0.12);
  for (const f of [footL, footR]) {
    const peg = f.clone();
    peg.y -= 0.07;
    g.add(rod(hub, peg, 0.018, steel));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), white);
    cap.position.copy(peg);
    g.add(cap);
  }
  const rearHub = new THREE.Vector3(0, bodyY - 0.04, pelvis.z - 0.25);
  const low = footL.clone().add(footR).multiplyScalar(0.5);
  low.y -= 0.07;
  g.add(rod(rearHub, low, 0.022, black));

  // Thruster glow at the tail.
  const jet = glowSprite(0x8fd8ff, 0.5);
  jet.position.set(0, bodyY, tailZ - 0.05);
  g.add(jet);
  g.userData.jet = jet;
  return g;
}

export default function HeroScene() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      el.dataset.fallback = "1";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(NAVY);
    scene.fog = new THREE.FogExp2(NAVY, 0.0052);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 600);

    // ── Lights ────────────────────────────────────────────────
    scene.add(new THREE.HemisphereLight(0xbcd6ff, 0x0b2a1a, 0.9));
    const key = new THREE.DirectionalLight(0xfff1d6, 2.6);
    key.position.set(-6, 12, 14);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4f9bff, 2.2);
    rim.position.set(8, 6, -12);
    scene.add(rim);

    // ── Pitch ─────────────────────────────────────────────────
    const pitchTex = canvasTexture(1024, 2048, (c) => {
      for (let i = 0; i < 16; i++) {
        c.fillStyle = i % 2 ? "#0f6b34" : "#0c5f2e";
        c.fillRect(0, i * 128, 1024, 128);
      }
      c.strokeStyle = "rgba(255,255,255,.85)";
      c.lineWidth = 6;
      c.strokeRect(40, 40, 944, 1968);
      c.beginPath();
      c.moveTo(40, 1024);
      c.lineTo(984, 1024);
      c.stroke();
      c.beginPath();
      c.arc(512, 1024, 150, 0, Math.PI * 2);
      c.stroke();
      for (const y of [40, 2008]) {
        c.beginPath();
        c.arc(512, y, 330, 0, Math.PI * 2);
        c.stroke();
      }
    });
    const pitch = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 240),
      new THREE.MeshStandardMaterial({ map: pitchTex, roughness: 0.95 })
    );
    pitch.rotation.x = -Math.PI / 2;
    pitch.position.z = -40;
    scene.add(pitch);
    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900),
      new THREE.MeshStandardMaterial({ color: 0x08301a, roughness: 1 })
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(0, -0.05, -40);
    scene.add(apron);

    // ── Stands: a curved wall of crowd, lit from above ─────────
    const crowdTex = canvasTexture(2048, 512, (c) => {
      c.fillStyle = "#132a47";
      c.fillRect(0, 0, 2048, 512);
      const cols = ["#ff4a55", "#ff4a55", "#4f93ff", "#ffffff", "#ffd978", "#1b3a63"];
      for (let row = 0; row < 3; row++) {
        const y0 = 40 + row * 150;
        for (let i = 0; i < 9000; i++) {
          c.fillStyle = cols[(Math.random() * cols.length) | 0];
          c.globalAlpha = 0.6 + Math.random() * 0.4;
          c.fillRect(Math.random() * 2048, y0 + Math.random() * 110, 4, 6);
        }
        c.globalAlpha = 1;
        c.fillStyle = row % 2 ? "#b3232d" : "#1d55ad";
        c.fillRect(0, y0 + 118, 2048, 10);
      }
    });
    crowdTex.wrapS = THREE.RepeatWrapping;
    crowdTex.repeat.x = 3;
    const stands = new THREE.Mesh(
      new THREE.CylinderGeometry(150, 132, 46, 96, 1, true),
      new THREE.MeshBasicMaterial({ map: crowdTex, side: THREE.BackSide, fog: true })
    );
    stands.position.set(0, 21, -40);
    stands.scale.z = 1.25;
    scene.add(stands);

    const floods: THREE.Sprite[] = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const s = glowSprite(0xdfeaff, 44);
      s.position.set(Math.cos(a) * 138, 47, -40 + Math.sin(a) * 170);
      (s.material as THREE.SpriteMaterial).opacity = 0.75;
      scene.add(s);
      floods.push(s);
    }

    // ── Gates: two outside (2 points), one high (3 points) ─────
    const gateZ = -46;
    const portraitNow = () => window.innerWidth <= 900 || window.innerWidth / window.innerHeight < 1.1;
    const GX = portraitNow() ? 0 : 8;
    const gates = [
      { g: buildGate(3.1, 8.5, 0x55f0b0), x: GX - 7.5 },
      { g: buildGate(2.2, 14.5, GOLD), x: GX },
      { g: buildGate(3.1, 8.5, 0x55f0b0), x: GX + 7.5 },
    ];
    for (const { g, x } of gates) {
      g.position.set(x, 0, gateZ);
      scene.add(g);
    }
    const highGate = gates[1].g;
    const highCenter = new THREE.Vector3(GX, 14.5, gateZ);

    // ── Distant riders: streaks of team colour circling the pitch ──
    const flyers: { m: THREE.Mesh; r: number; s: number; p: number; y: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.07, 2.2, 4, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff5a63 : 0x5a9bff, transparent: true, opacity: 0.85 })
      );
      m.rotation.z = Math.PI / 2;
      scene.add(m);
      flyers.push({ m, r: 20 + Math.random() * 26, s: 0.18 + Math.random() * 0.22, p: Math.random() * 6.28, y: 5 + Math.random() * 9 });
    }

    // ── Speed streaks ─────────────────────────────────────────
    const N = 160;
    const streakPos = new Float32Array(N * 6);
    const seeds: { x: number; y: number; z: number; l: number; v: number }[] = [];
    for (let i = 0; i < N; i++) {
      seeds.push({
        x: (Math.random() - 0.5) * 46,
        y: 0.5 + Math.random() * 16,
        z: -70 + Math.random() * 90,
        l: 0.8 + Math.random() * 3.2,
        v: 16 + Math.random() * 26,
      });
    }
    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute("position", new THREE.BufferAttribute(streakPos, 3));
    const streaks = new THREE.LineSegments(
      streakGeo,
      new THREE.LineBasicMaterial({ color: 0x9fc8ff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    scene.add(streaks);

    // ── The ball and its trail ────────────────────────────────
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xf3e2c0, roughness: 0.5, emissive: GOLD, emissiveIntensity: 0.9 })
    );
    const ballGlow = glowSprite(GOLD, 1.9);
    ball.add(ballGlow);
    scene.add(ball);
    const ballLight = new THREE.PointLight(GOLD, 14, 14);
    ball.add(ballLight);
    const TRAIL = 44;
    const trailPos = new Float32Array(TRAIL * 3);
    const trailCol = new Float32Array(TRAIL * 3);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
    trailGeo.setAttribute("color", new THREE.BufferAttribute(trailCol, 3));
    const trail = new THREE.Line(
      trailGeo,
      new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    trail.frustumCulled = false;
    scene.add(trail);

    // ── Rider #23 on the broom ────────────────────────────────
    const rig = new THREE.Group(); // world placement + heading
    const sway = new THREE.Group(); // bob / bank
    rig.add(sway);
    scene.add(rig);
    const throwFrom = new THREE.Vector3();
    let riderReady = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load("/models/rider.glb", (gltf) => {
      const wrap = new THREE.Group();
      wrap.add(gltf.scene);
      wrap.updateMatrixWorld(true);
      const bone = (n: string, fallback?: string) => {
        const o = gltf.scene.getObjectByName(n) ?? (fallback ? gltf.scene.getObjectByName(fallback) : undefined);
        return o ? o.getWorldPosition(new THREE.Vector3()) : null;
      };
      // Turn the model so "hands ahead of hips" points down +Z.
      let pelvis = bone("pelvis", "spine_01");
      let hl = bone("middle_01_l", "hand_l");
      let hr = bone("middle_01_r", "hand_r");
      if (pelvis && hl && hr) {
        const f = hl.clone().add(hr).multiplyScalar(0.5).sub(pelvis);
        wrap.rotation.y = -Math.atan2(f.x, f.z);
        wrap.updateMatrixWorld(true);
        pelvis = bone("pelvis", "spine_01")!;
        hl = bone("middle_01_l", "hand_l")!;
        hr = bone("middle_01_r", "hand_r")!;
        const fl = bone("ball_l", "foot_l") ?? new THREE.Vector3(pelvis.x + 0.18, pelvis.y - 0.85, pelvis.z);
        const fr = bone("ball_r", "foot_r") ?? new THREE.Vector3(pelvis.x - 0.18, pelvis.y - 0.85, pelvis.z);
        const broom = buildBroom(pelvis, hl, hr, fl, fr);
        const inner = new THREE.Group();
        inner.add(wrap, broom);
        inner.position.set(-pelvis.x, -pelvis.y, -pelvis.z); // pivot at the hips
        sway.add(inner);
        sway.userData.jet = broom.userData.jet;
      } else {
        sway.add(wrap);
      }
      gltf.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.frustumCulled = false;
      });
      riderReady = true;
      el.dataset.ready = "1";
      if (reduced) draw(0);
    });

    // ── Interaction state ─────────────────────────────────────
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let wide = true;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      wide = !portraitNow();
      camera.fov = wide ? 36 : 40;
      camera.updateProjectionMatrix();
      if (reduced) draw(0);
    };

    const tmp = new THREE.Vector3();
    const ctrl = new THREE.Vector3();
    const draw = (t: number) => {
      const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Rider: sits right of the headline on wide screens, low-centre on phones.
      const baseX = wide ? 2.95 : 0.9;
      const baseY = wide ? 4.75 : 4.3;
      rig.position.set(baseX + scroll * 3.5, baseY + scroll * 1.6, 3.2 - scroll * 10);
      rig.rotation.y = Math.PI + 0.62 + pointer.x * 0.16 - scroll * 0.7;
      rig.scale.setScalar(wide ? 1.3 : 1.25);
      sway.position.y = Math.sin(t * 1.5) * 0.09;
      sway.rotation.z = Math.sin(t * 0.9) * 0.05 - pointer.x * 0.08;
      sway.rotation.x = -0.08 + Math.sin(t * 1.2 + 1) * 0.025 + pointer.y * 0.05;
      const jet = sway.userData.jet as THREE.Sprite | undefined;
      if (jet) jet.scale.setScalar(0.5 + Math.sin(t * 22) * 0.07);

      // Camera: slow drift, pointer parallax, dolly forward on scroll.
      camera.position.set(
        pointer.x * 0.7 + Math.sin(t * 0.22) * 0.35,
        5.1 - pointer.y * 0.4 + scroll * 2.5,
        12.5 - scroll * 9
      );
      camera.lookAt(wide ? -0.6 : 0, (wide ? 5.6 : 6.4) + scroll * 3, -20);

      // Ball: thrown from the rider through the high gate, on a loop.
      const cycle = 5.2;
      const u = ((t + 1.2) % cycle) / cycle;
      throwFrom.set(0.35, 0.55, 0.5).applyMatrix4(sway.matrixWorld);
      const k = Math.min(1, u / 0.62);
      const e = k * k * (3 - 2 * k);
      ctrl.copy(throwFrom).lerp(highCenter, 0.5);
      ctrl.y += 7;
      const end = tmp.copy(highCenter);
      end.z -= 6;
      const a = 1 - e;
      ball.position.set(
        a * a * throwFrom.x + 2 * a * e * ctrl.x + e * e * end.x,
        a * a * throwFrom.y + 2 * a * e * ctrl.y + e * e * end.y,
        a * a * throwFrom.z + 2 * a * e * ctrl.z + e * e * end.z
      );
      ball.visible = riderReady && u < 0.66;
      trail.visible = ball.visible;
      if (u < 0.02 || !ball.visible) {
        for (let i = 0; i < TRAIL; i++) trailPos.set([ball.position.x, ball.position.y, ball.position.z], i * 3);
      } else {
        trailPos.copyWithin(3, 0, (TRAIL - 1) * 3);
        trailPos.set([ball.position.x, ball.position.y, ball.position.z], 0);
      }
      for (let i = 0; i < TRAIL; i++) {
        const f = Math.pow(1 - i / TRAIL, 2);
        trailCol.set([1.0 * f, 0.78 * f, 0.3 * f], i * 3);
      }
      trailGeo.attributes.position.needsUpdate = true;
      trailGeo.attributes.color.needsUpdate = true;
      // The high gate flares as the ball goes through.
      const flare = Math.max(0, 1 - Math.abs(u - 0.6) / 0.14);
      const halo = highGate.userData.halo as THREE.Sprite;
      (halo.material as THREE.SpriteMaterial).opacity = 0.28 + flare * 0.7;
      halo.scale.setScalar(11 + flare * 9);

      for (const f of flyers) {
        const ang = f.p + t * f.s;
        f.m.position.set(Math.cos(ang) * f.r, f.y + Math.sin(ang * 2) * 1.5, -52 + Math.sin(ang) * f.r * 0.7);
        f.m.rotation.y = -ang;
      }
      const dt = 1 / 60;
      for (let i = 0; i < N; i++) {
        const s = seeds[i];
        s.z += s.v * dt;
        if (s.z > 20) s.z = -70;
        streakPos.set([s.x, s.y, s.z, s.x, s.y, s.z - s.l], i * 6);
      }
      streakGeo.attributes.position.needsUpdate = true;
      for (let i = 0; i < floods.length; i++) {
        (floods[i].material as THREE.SpriteMaterial).opacity = 0.65 + Math.sin(t * 3 + i * 1.7) * 0.08;
      }

      renderer.render(scene, camera);
    };

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      draw(clock.getElapsedTime());
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(el);
    if (reduced) draw(0);
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        for (const mt of mats) {
          const map = (mt as THREE.MeshStandardMaterial).map;
          if (map) map.dispose();
          mt.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="hero-canvas" aria-hidden="true" />;
}
