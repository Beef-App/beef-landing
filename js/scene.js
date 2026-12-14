// BEEF landing — escena 3D ligera (three.js fijado a una versión exacta desde jsDelivr).
// Un filete (el logo en 3D) y objetos que se tiran: caen, rebotan y huyen del puntero.
// La escena cambia con el scroll: CLEAN se cocina, BATTLE (A|B), EL RING (turno de palabra),
// EL SOBRE (el sello se rompe), reglas (escudo) y COOK STUDIO (barras).
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const rand = (a, b) => a + Math.random() * (b - a);

/* ---------- Pose de cada sección ----------
   side: -1 izquierda / 0 centro / +1 derecha (escritorio). fy: altura en pantalla (móvil, 0 = arriba).
   aX..aCook y bX..bCook: filetes A y B. env: sobre. bars: barras de Studio. ropes: cuerdas del ring. div: divisoria A|B.
   shield: escudo de reglas. rain: ritmo de lanzamientos. mode: a quién se tira. */
const BASE = { side: 1, fy: 0.38, s: 1, ms: 1, mx: 0, aX: 0, aY: 0, aS: 1, aRot: 0.35, aCook: 0, bX: 1.6, bS: 0, bCook: 0, env: 0, bars: 0, ropes: 0, div: 0, shield: 0, rain: 0, mode: 'rain', speaker: 0, seal: 0, grow: 0 };
const POSES = {
  hero: (p) => ({ side: 1, fy: 0.15, s: 1.12, ms: 0.52, aRot: 0.3, rain: 1, mode: 'rain' }),
  // Portada THE FIRST 100 (una sola pantalla): filete a la derecha; en móvil solo lluvia de objetos de fondo.
  first100: (p) => (innerWidth < 960
    ? { side: 0, fy: 0.5, ms: 0.6, aS: 0, rain: 1.4, mode: 'rain' }
    : { side: 1, s: 1.08, aRot: 0.3, rain: 0.9, mode: 'a' }),
  intro: (p) => ({ side: 1, s: 1, aRot: 0.9 + p * 1.2, rain: 0.35, mode: 'rain' }),
  clean: (p) => ({ side: -1, s: 1.05, aRot: 0.25, aCook: clamp((p - 0.12) / 0.7), rain: 1.2, mode: 'a' }),
  battle: (p) => ({ side: 1, s: 0.95, aX: -1.55, aS: 0.72, bX: 1.55, bS: 0.72, aRot: 0.35, aCook: 0.12 + 0.3 * p, bCook: 0.15 + 0.55 * p, div: 1, rain: 1.4, mode: 'ab' }),
  ring: (p) => {
    const step = p < 0.42 ? 0 : p < 0.72 ? 1 : 2;
    return { side: -1, s: 0.95, aX: -1.45, aS: 0.68, bX: 1.45, bS: 0.68, aRot: 0.6, aCook: 0.15 + 0.2 * p, bCook: 0.2 + 0.25 * p, ropes: 1, rain: 1.1, mode: 'speaker', speaker: step === 1 ? 1 : 0 };
  },
  sobre: (p) => ({ side: 1, s: 1, aS: 0, env: 1, seal: clamp((p - 0.1) / 0.45), rain: p < 0.55 ? 1.1 : 0, mode: 'env' }),
  reglas: (p) => ({ side: -1, s: 1, aS: 0.9, aRot: 0.2, shield: 1, rain: 0, mode: 'rain' }),
  studio: (p) => ({ side: 1, s: 1, aX: 0, aY: 1.55, aS: 0.42, aRot: 0.4, bars: 1, grow: clamp(p * 2.2), rain: 0, mode: 'rain' }),
  final: (p) => ({ side: 0, fy: 0.3, s: 1, aY: 1.2, aS: 0, rain: 0.45, mode: 'rain' }),
  none: (p) => ({ side: 0, s: 1, aS: 0, rain: 0, mode: 'rain' }),
};

function pose(name, p) { return { ...BASE, ...(POSES[name] || POSES.none)(p) }; }

/* ---------- Geometría del filete (contorno del logo) ---------- */
const OUTLINE = [
  [300, 420], [360, 345], [450, 305], [560, 295], [660, 320], [740, 385], [765, 470], [752, 560],
  [702, 632], [620, 680], [522, 694], [455, 684], [405, 694], [340, 704], [292, 690], [270, 640], [268, 560], [278, 480],
];
const toXY = ([x, y]) => new THREE.Vector2((x - 515) / 220, -(y - 495) / 220);

function makeShape(scale = 1, cx = 0, cy = 0) {
  const pts = OUTLINE.map(toXY).map((v) => new THREE.Vector2(cx + (v.x - cx) * scale, cy + (v.y - cy) * scale));
  const shape = new THREE.Shape();
  shape.moveTo(pts[0].x, pts[0].y);
  shape.splineThru([...pts.slice(1), pts[0]]);
  return shape;
}

function gradient3(stops, t) {
  // stops: [[t, THREE.Color], ...]
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t <= t1) return c0.clone().lerp(c1, clamp((t - t0) / (t1 - t0)));
  }
  return stops[stops.length - 1][1].clone();
}
const MEAT = [[0, new THREE.Color('#e8405c')], [0.35, new THREE.Color('#c8323f')], [0.6, new THREE.Color('#8f3a2a')], [0.85, new THREE.Color('#4a2418')], [1, new THREE.Color('#22120d')]];
const FAT = [[0, new THREE.Color('#f6e7c8')], [0.5, new THREE.Color('#d9b27a')], [0.85, new THREE.Color('#7a5232')], [1, new THREE.Color('#3a2416')]];

export function createScene(canvas, { light = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !light, alpha: true, powerPreference: light ? 'low-power' : 'high-performance' });
  const DPR_MAX = 1.5;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, DPR_MAX));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.HemisphereLight(0xfff1ea, 0x2a0d18, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-3, 4, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xff3b5c, 2.2);
  rim.position.set(4, -1, -3);
  scene.add(rim);
  const violet = new THREE.DirectionalLight(0x8f2cff, 1.2);
  violet.position.set(-5, -3, 2);
  scene.add(violet);

  const stage = new THREE.Group();
  scene.add(stage);

  /* ---- Filete ---- */
  const seg = light ? 18 : 30;
  const fatGeo = new THREE.ExtrudeGeometry(makeShape(1), { depth: 0.26, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.09, bevelSegments: light ? 2 : 4, curveSegments: seg });
  fatGeo.center();
  const meatGeo = new THREE.ExtrudeGeometry(makeShape(0.8, 0.06, -0.02), { depth: 0.36, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.06, bevelSegments: light ? 2 : 3, curveSegments: seg });
  meatGeo.center();
  meatGeo.translate(0.05, -0.02, 0);
  const boneGeo = new THREE.TorusGeometry(0.17, 0.065, 10, 24);
  const marrowGeo = new THREE.CircleGeometry(0.11, 20);
  const marbleCurves = [
    [[485, 490], [560, 462], [645, 495]],
    [[555, 410], [598, 403], [632, 430]],
    [[445, 578], [520, 588], [595, 558]],
  ].map((c) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c.map((p) => { const v = toXY(p); return new THREE.Vector3(v.x, v.y, 0); })), 16, 0.032, 6, false));

  function makeSteak() {
    const g = new THREE.Group();
    const fatMat = new THREE.MeshStandardMaterial({ color: '#f6e7c8', roughness: 0.55, metalness: 0 });
    const meatMat = new THREE.MeshStandardMaterial({ color: '#e8405c', roughness: 0.42, metalness: 0, emissive: new THREE.Color('#ff3b5c'), emissiveIntensity: 0 });
    const boneMat = new THREE.MeshStandardMaterial({ color: '#f3e2c0', roughness: 0.5 });
    const marrowMat = new THREE.MeshStandardMaterial({ color: '#d8bf94', roughness: 0.7 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: '#f6b3bd', roughness: 0.5, transparent: true, opacity: 0.9 });
    g.add(new THREE.Mesh(fatGeo, fatMat));
    g.add(new THREE.Mesh(meatGeo, meatMat));
    const front = 0.31;
    for (const z of [front, -front]) {
      const bone = new THREE.Mesh(boneGeo, boneMat);
      bone.position.set(-0.41, 0.15, z);
      g.add(bone);
      const marrow = new THREE.Mesh(marrowGeo, marrowMat);
      marrow.position.set(-0.41, 0.15, z + (z > 0 ? 0.01 : -0.01));
      if (z < 0) marrow.rotation.y = Math.PI;
      g.add(marrow);
    }
    for (const geo of marbleCurves) {
      const m = new THREE.Mesh(geo, marbleMat);
      m.position.z = front - 0.005;
      g.add(m);
    }
    g.userData = { fatMat, meatMat, marbleMat, wobble: 0, heat: 0, radii: new THREE.Vector3(1.25, 1.08, 0.5) };
    return g;
  }

  // sombra suave (textura radial generada)
  const shadowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(0,0,0,0.55)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  const FLOOR = -2.15;
  function makeShadow() {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.7), shadowMat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = FLOOR;
    return m;
  }

  const steakA = makeSteak();
  const steakB = makeSteak();
  const shadowA = makeShadow();
  const shadowB = makeShadow();
  stage.add(steakA, steakB, shadowA, shadowB);

  /* ---- Halo del que tiene la palabra (EL RING) ---- */
  const haloMat = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0 });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.03, 8, 64), haloMat);
  stage.add(halo);

  /* ---- Cuerdas del ring ---- */
  const ropes = new THREE.Group();
  const ropeGeo = new THREE.CylinderGeometry(0.035, 0.035, 6.2, 8);
  const ropeMats = [new THREE.MeshStandardMaterial({ color: '#ff3b5c', roughness: 0.6 }), new THREE.MeshStandardMaterial({ color: '#f4f2ee', roughness: 0.6 })];
  [-0.9, -0.1, 0.7].forEach((y, i) => {
    const r = new THREE.Mesh(ropeGeo, ropeMats[i % 2]);
    r.rotation.z = Math.PI / 2;
    r.position.set(0, y, -1.3);
    ropes.add(r);
  });
  const postGeo = new THREE.CylinderGeometry(0.09, 0.09, 2.6, 10);
  const postMat = new THREE.MeshStandardMaterial({ color: '#2c2936', roughness: 0.5, metalness: 0.4 });
  for (const x of [-3.1, 3.1]) {
    const p = new THREE.Mesh(postGeo, postMat);
    p.position.set(x, -0.6, -1.3);
    ropes.add(p);
  }
  stage.add(ropes);

  /* ---- Divisoria A|B (BATTLE) ---- */
  const divider = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.2, 0.05), new THREE.MeshBasicMaterial({ color: '#ff3b5c' }));
  divider.position.y = -0.05;
  stage.add(divider);

  /* ---- Escudo (reglas) ---- */
  const shieldMat = new THREE.MeshBasicMaterial({ color: '#2ee59d', transparent: true, opacity: 0, wireframe: true });
  const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 1), shieldMat);
  stage.add(shield);

  /* ---- El Sobre ---- */
  const env = new THREE.Group();
  const envMat = new THREE.MeshStandardMaterial({ color: '#8f2cff', roughness: 0.6 });
  const envInMat = new THREE.MeshStandardMaterial({ color: '#5b17ad', roughness: 0.7, side: THREE.DoubleSide });
  const envBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.8, 0.08), envMat);
  env.add(envBody);
  const flapShape = new THREE.Shape();
  flapShape.moveTo(-1.4, 0); flapShape.lineTo(1.4, 0); flapShape.lineTo(0, -1.05); flapShape.closePath();
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, 0.9, 0.05);
  const flap = new THREE.Mesh(new THREE.ShapeGeometry(flapShape), envInMat);
  flapPivot.add(flap);
  env.add(flapPivot);
  const card = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 0.02), new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.5 }));
  card.position.set(0, 0, -0.02);
  env.add(card);
  const sealMat = new THREE.MeshStandardMaterial({ color: '#ff3b5c', roughness: 0.35, metalness: 0.1 });
  const sealGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.08, 20, 1, false, 0, Math.PI);
  const sealL = new THREE.Mesh(sealGeo, sealMat);
  const sealR = new THREE.Mesh(sealGeo, sealMat);
  for (const [m, rot] of [[sealL, Math.PI / 2], [sealR, -Math.PI / 2]]) {
    m.rotation.x = Math.PI / 2;
    m.rotation.y = rot;
    m.position.set(0, -0.12, 0.1);
    env.add(m);
  }
  stage.add(env);

  /* ---- Barras (COOK STUDIO) ---- */
  const bars = new THREE.Group();
  const barColors = ['#ff3b5c', '#8f2cff', '#ffd23f', '#2ee59d', '#ff3b5c', '#8f2cff'];
  const barH = [1.1, 1.9, 1.4, 2.5, 2.0, 2.9];
  const barGeo = new THREE.BoxGeometry(0.62, 1, 0.62);
  barGeo.translate(0, 0.5, 0);
  barColors.forEach((c, i) => {
    const b = new THREE.Mesh(barGeo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
    b.position.set(-2.0 + i * 0.8, FLOOR, 0);
    b.userData.h = barH[i];
    bars.add(b);
  });
  bars.rotation.y = -0.35;
  bars.scale.setScalar(0.85);
  stage.add(bars);

  /* ---- Objetos que se tiran ---- */
  const G = {
    tomato: new THREE.IcosahedronGeometry(0.27, 1),
    leaf: new THREE.ConeGeometry(0.1, 0.12, 5),
    egg: new THREE.SphereGeometry(0.2, 12, 10),
    pie: new THREE.CylinderGeometry(0.32, 0.27, 0.14, 16),
    cream: new THREE.CylinderGeometry(0.27, 0.27, 0.05, 16),
    coin: new THREE.CylinderGeometry(0.24, 0.24, 0.06, 22),
  };
  const M = {
    tomato: new THREE.MeshStandardMaterial({ color: '#ff3b3b', roughness: 0.35, flatShading: true }),
    leaf: new THREE.MeshStandardMaterial({ color: '#2ee59d', roughness: 0.6, flatShading: true }),
    egg: new THREE.MeshStandardMaterial({ color: '#f7f0e3', roughness: 0.4 }),
    pie: new THREE.MeshStandardMaterial({ color: '#e0a458', roughness: 0.7 }),
    cream: new THREE.MeshStandardMaterial({ color: '#ffb3c4', roughness: 0.5 }),
    coin: new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.35, metalness: 0.15, emissive: new THREE.Color('#ffb800'), emissiveIntensity: 0.15 }),
  };
  const KINDS = {
    tomato: () => { const g = new THREE.Group(); g.add(new THREE.Mesh(G.tomato, M.tomato)); const l = new THREE.Mesh(G.leaf, M.leaf); l.position.y = 0.27; g.add(l); return [g, 0.28]; },
    egg: () => { const g = new THREE.Group(); const e = new THREE.Mesh(G.egg, M.egg); e.scale.set(1, 1.3, 1); g.add(e); return [g, 0.24]; },
    pie: () => { const g = new THREE.Group(); g.add(new THREE.Mesh(G.pie, M.pie)); const c = new THREE.Mesh(G.cream, M.cream); c.position.y = 0.09; g.add(c); return [g, 0.3]; },
    coin: () => { const g = new THREE.Group(); g.add(new THREE.Mesh(G.coin, M.coin)); return [g, 0.24]; },
    steak: () => { const g = new THREE.Group(); const s = new THREE.Group(); s.add(new THREE.Mesh(fatGeo, M.egg), new THREE.Mesh(meatGeo, M.tomato)); s.scale.setScalar(0.22); g.add(s); return [g, 0.28]; },
  };
  const KIND_LIST = ['tomato', 'tomato', 'egg', 'pie', 'coin', 'steak'];
  const MAX = light ? 9 : 18;
  const GRAV = -11;
  const items = [];

  function spawn(kind, pos, vel) {
    if (items.length >= MAX) { const old = items.shift(); stage.remove(old.obj); }
    const [obj, r] = KINDS[kind]();
    obj.position.copy(pos);
    obj.rotation.set(rand(0, 6), rand(0, 6), rand(0, 6));
    stage.add(obj);
    const it = { obj, r, v: vel, w: new THREE.Vector3(rand(-4, 4), rand(-4, 4), rand(-4, 4)), age: 0, life: rand(5, 7), hit: false };
    items.push(it);
    return it;
  }

  function aimAt(target, kind = KIND_LIST[(Math.random() * KIND_LIST.length) | 0], from) {
    const start = from || new THREE.Vector3(target.x + rand(-1.8, 1.8), FLOOR - 0.6, 4.2);
    const T = rand(0.5, 0.65);
    const v = new THREE.Vector3((target.x - start.x) / T, (target.y - start.y) / T - 0.5 * GRAV * T, (target.z - start.z) / T);
    return spawn(kind, start, v);
  }

  /* ---- Estado ---- */
  let cur = pose('hero', 0);
  let scrollPos = 0;
  let scrollLocal = {};
  let sceneNames = ['hero'];
  let faded = false;
  let running = true;
  let disposed = false;
  let W = 1, H = 1, world = { w: 1, h: 1 }, mobile = light;
  const pointer = { x: 0, y: 0, has: false, world: new THREE.Vector3(999, 999, 0) };
  let spawnClock = 0;
  let throwToggle = 0;
  let celebrateT = 0;

  function resize() {
    W = innerWidth; H = innerHeight;
    mobile = W < 960;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    const h = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    world = { h, w: h * camera.aspect };
  }
  let lastW = 0, lastH = 0;
  function maybeResize() {
    if (Math.abs(innerWidth - lastW) > 0 || Math.abs(innerHeight - lastH) > 120) { lastW = innerWidth; lastH = innerHeight; resize(); }
  }
  addEventListener('resize', maybeResize);
  maybeResize();

  function target() {
    const i = Math.floor(scrollPos);
    const f = scrollPos - i;
    const nA = sceneNames[clamp(i, 0, sceneNames.length - 1)] || 'hero';
    const nB = sceneNames[clamp(i + 1, 0, sceneNames.length - 1)] || nA;
    const pa = pose(nA, scrollLocal[nA] ?? 0);
    const pb = pose(nB, 0);
    const m = smooth(clamp((f - 0.7) / 0.3));
    const out = {};
    for (const k of Object.keys(pa)) out[k] = typeof pa[k] === 'number' ? lerp(pa[k], pb[k], m) : (m < 0.5 ? pa[k] : pb[k]);
    return out;
  }

  const tmpV = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  function screenToStage(x, y) {
    raycaster.setFromCamera(new THREE.Vector2((x / W) * 2 - 1, -(y / H) * 2 + 1), camera);
    const hit = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(plane, hit)) return null;
    return stage.worldToLocal(hit);
  }

  function steakTargets() {
    const t = [];
    if (cur.aS > 0.2) t.push(steakA);
    if (cur.bS > 0.2) t.push(steakB);
    return t;
  }

  function collideSteak(it, steak, s) {
    const R = steak.userData.radii;
    const rx = R.x * s + it.r * 0.6, ry = R.y * s + it.r * 0.6, rz = R.z * s + it.r * 0.6;
    const d = tmpV.copy(it.obj.position).sub(steak.position);
    const q = (d.x / rx) ** 2 + (d.y / ry) ** 2 + (d.z / rz) ** 2;
    if (q >= 1) return false;
    const n = new THREE.Vector3(d.x / (rx * rx), d.y / (ry * ry), d.z / (rz * rz)).normalize();
    const k = 1 / Math.sqrt(q);
    it.obj.position.copy(steak.position).add(d.multiplyScalar(k * 1.001));
    const vn = it.v.dot(n);
    if (vn < 0) {
      it.v.addScaledVector(n, -1.55 * vn);
      it.v.multiplyScalar(0.8);
      if (!it.hit && vn < -3) {
        it.hit = true;
        steak.userData.wobble = Math.min(1, steak.userData.wobble + 0.7);
        steak.userData.heat = Math.min(1, steak.userData.heat + 0.12);
      }
    }
    return true;
  }

  function updateSteak(steak, shadow, x, y, s, rotY, cook, t, dt, idx) {
    const u = steak.userData;
    u.wobble = Math.max(0, u.wobble - dt * 1.8);
    u.heat = Math.max(0, u.heat - dt * 0.05);
    const wob = Math.sin(t * 26) * u.wobble;
    const visible = s > 0.01;
    steak.visible = visible;
    shadow.visible = visible;
    if (!visible) return;
    const float = Math.sin(t * 1.3 + idx) * 0.08;
    steak.position.set(x, y + float, 0);
    let ry = rotY + Math.sin(t * 0.6 + idx) * 0.12;
    let rx = -0.12 + Math.sin(t * 0.8 + idx) * 0.05;
    if (pointer.has && !mobile && idx === 0) {
      ry += clamp((pointer.world.x - x) / 6, -0.5, 0.5);
      rx += clamp(-(pointer.world.y - y) / 8, -0.35, 0.35);
    }
    steak.rotation.y = lerp(steak.rotation.y, ry + wob * 0.15, 0.12);
    steak.rotation.x = lerp(steak.rotation.x, rx, 0.12);
    steak.rotation.z = wob * 0.08;
    steak.scale.set(s * (1 + wob * 0.06), s * (1 - wob * 0.05), s);
    const c = clamp(cook + u.heat * 0.35);
    u.meatMat.color.copy(gradient3(MEAT, c));
    u.fatMat.color.copy(gradient3(FAT, c));
    u.marbleMat.opacity = 0.9 * (1 - c * 0.85);
    u.meatMat.emissiveIntensity = c > 0.8 && c < 0.98 ? 0.18 + 0.12 * Math.sin(t * 6) : 0;
    shadow.position.set(x, FLOOR, 0.2);
    shadow.scale.setScalar(s * (1 - float * 0.6));
  }

  function step(dt, t) {
    const tg = target();
    // suavizado hacia la pose objetivo
    const a = 1 - Math.pow(0.0015, dt);
    for (const k of Object.keys(tg)) cur[k] = typeof tg[k] === 'number' ? lerp(cur[k], tg[k], a) : tg[k];

    // colocación del escenario
    const s = mobile ? clamp(world.w / 6.2, 0.42, 0.85) * cur.ms : clamp(world.w / 11.5, 0.62, 1.1) * cur.s;
    stage.scale.setScalar(s);
    if (mobile) {
      stage.position.set(cur.mx * world.w, (0.5 - cur.fy) * world.h - 0.2, 0);
    } else {
      const sx = cur.side * world.w * 0.235;
      const fy = cur.side === 0 ? cur.fy : 0.5;
      stage.position.set(sx, (0.5 - fy) * world.h - 0.1, 0);
    }

    // filetes
    const speakerA = cur.ropes > 0.5 && cur.speaker < 0.5;
    updateSteak(steakA, shadowA, cur.aX, cur.aY, cur.aS, cur.aRot, cur.aCook, t, dt, 0);
    updateSteak(steakB, shadowB, cur.bX, 0, cur.bS, -cur.aRot, cur.bCook, t, dt, 1);
    if (cur.ropes > 0.05) {
      const sp = speakerA ? steakA : steakB;
      halo.position.set(sp.position.x, sp.position.y, -0.6);
      haloMat.opacity = 0.85 * cur.ropes;
      halo.scale.setScalar(sp.scale.x * (1 + Math.sin(t * 4) * 0.03));
      halo.visible = true;
      steakA.userData.meatMat.emissiveIntensity = speakerA ? 0.12 : 0;
      steakB.userData.meatMat.emissiveIntensity = speakerA ? 0 : 0.12;
    } else halo.visible = false;
    if (celebrateT > 0) {
      celebrateT -= dt;
      steakA.rotation.y += dt * 9 * Math.min(1, celebrateT);
    }

    ropes.visible = cur.ropes > 0.02;
    ropes.scale.set(1, cur.ropes, 1);
    divider.visible = cur.div > 0.02;
    divider.scale.set(1, cur.div, 1);
    shield.visible = cur.shield > 0.02;
    shieldMat.opacity = 0.28 * cur.shield;
    shield.scale.setScalar(0.6 + 0.4 * cur.shield);
    shield.rotation.y += dt * 0.25;
    shield.rotation.x = Math.sin(t * 0.3) * 0.2;
    shield.position.copy(steakA.position);

    // sobre
    env.visible = cur.env > 0.02;
    if (env.visible) {
      env.scale.setScalar(cur.env);
      env.position.set(0, 0.1 + Math.sin(t * 1.2) * 0.06, 0);
      env.rotation.y = Math.sin(t * 0.5) * 0.25 + (pointer.has && !mobile ? clamp(pointer.world.x / 8, -0.3, 0.3) : 0);
      env.rotation.x = -0.08;
      const seal = cur.seal;
      const crack = seal * seal;
      sealL.position.x = -crack * 0.25; sealR.position.x = crack * 0.25;
      sealL.rotation.z = crack * 0.4; sealR.rotation.z = -crack * 0.4;
      const open = smooth(clamp((seal - 0.97) / 0.03));
      sealL.visible = sealR.visible = open < 0.6;
      flapPivot.rotation.x = -open * 2.6;
      card.position.y = open * 1.05;
      card.position.z = open > 0 ? 0.06 : -0.02;
    }

    // barras
    bars.visible = cur.bars > 0.02;
    if (bars.visible) {
      bars.children.forEach((b, i) => {
        const g = smooth(clamp(cur.grow * 1.4 - i * 0.08)) * cur.bars;
        b.scale.set(1, Math.max(0.001, b.userData.h * g), 1);
      });
      bars.rotation.y = -0.35 + Math.sin(t * 0.4) * 0.12;
    }

    // lanzamientos automáticos
    spawnClock -= dt * cur.rain * (mobile && scrollPos < 0.8 ? 0.35 : 1);
    if (cur.rain > 0.05 && spawnClock <= 0) {
      spawnClock = light ? rand(1.3, 2.0) : rand(0.75, 1.25);
      launch(cur.mode);
    }

    // física de los objetos
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.age += dt;
      it.v.y += GRAV * dt;
      // el puntero aparta los objetos
      if (pointer.has && !mobile) {
        const dx = it.obj.position.x - pointer.world.x;
        const dy = it.obj.position.y - pointer.world.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 1.6) {
          const f = (1.6 - d2) * 14 * dt;
          it.v.x += dx * f; it.v.y += Math.abs(dy) * f + 2 * f;
        }
      }
      it.obj.position.addScaledVector(it.v, dt);
      it.obj.rotation.x += it.w.x * dt; it.obj.rotation.y += it.w.y * dt; it.obj.rotation.z += it.w.z * dt;
      for (const st of steakTargets()) collideSteak(it, st, st.scale.x);
      if (env.visible && cur.env > 0.5) {
        const p = it.obj.position;
        if (Math.abs(p.x - env.position.x) < 1.4 && Math.abs(p.y - env.position.y) < 0.9 && Math.abs(p.z) < 0.25 + it.r && it.v.z < 0) {
          it.v.z = Math.abs(it.v.z) * 0.35; it.v.y *= 0.5; it.v.x *= 0.5;
        }
      }
      // suelo y paredes
      const fl = FLOOR + it.r;
      if (it.obj.position.y < fl) {
        it.obj.position.y = fl;
        if (it.v.y < 0) it.v.y *= -0.42;
        it.v.x *= 0.86; it.v.z *= 0.86; it.w.multiplyScalar(0.8);
      }
      const lim = mobile ? 3.4 : 5.2;
      if (Math.abs(it.obj.position.x) > lim) { it.obj.position.x = Math.sign(it.obj.position.x) * lim; it.v.x *= -0.5; }
      if (it.obj.position.z < -2) { it.obj.position.z = -2; it.v.z *= -0.4; }
      // desaparición
      const fade = clamp((it.life - it.age) / 0.6);
      it.obj.scale.setScalar(Math.max(0.001, fade));
      if (it.age > it.life) { stage.remove(it.obj); items.splice(i, 1); }
    }
  }

  function launch(mode, from) {
    if (mode === 'rain' || (mode === 'a' && cur.aS < 0.2)) {
      const span = mobile ? 2.6 : 4.2;
      spawn(KIND_LIST[(Math.random() * KIND_LIST.length) | 0], new THREE.Vector3(rand(-span, span), world.h / stage.scale.x * 0.5 + 1, rand(-0.8, 1.4)), new THREE.Vector3(rand(-0.6, 0.6), rand(-1, 0), rand(-0.2, 0.2)));
      return;
    }
    let tgt;
    if (mode === 'a') tgt = steakA.position;
    else if (mode === 'ab') tgt = (throwToggle++ % 2 ? steakB : steakA).position;
    else if (mode === 'speaker') tgt = (cur.speaker > 0.5 ? steakB : steakA).position;
    else if (mode === 'env') { aimAt(new THREE.Vector3(rand(-0.5, 0.5), env.position.y + rand(-0.2, 0.3), 0.2), 'coin', from); return; }
    else tgt = steakA.position;
    aimAt(new THREE.Vector3(tgt.x + rand(-0.25, 0.25), tgt.y + rand(-0.2, 0.3), 0.3), undefined, from);
  }

  /* ---- Bucle ---- */
  const clock = new THREE.Clock();
  let raf = 0;
  function frame() {
    raf = 0;
    if (disposed || !running || faded) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    step(dt, clock.elapsedTime);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && running && !faded && !disposed) { clock.getDelta(); raf = requestAnimationFrame(frame); } }
  kick();

  return {
    setScroll(pos, local, names) { scrollPos = pos; scrollLocal = local; sceneNames = names; },
    setFaded(v) { if (v !== faded) { faded = v; canvas.classList.toggle('is-faded', v); kick(); } },
    setRunning(v) { running = v; kick(); },
    setPointer(x, y) {
      const p = screenToStage(x, y);
      if (p) { pointer.world.copy(p); pointer.has = true; }
    },
    throwAt(x, y) {
      const p = screenToStage(x, y);
      if (!p) return;
      const targets = steakTargets();
      let tgt = null;
      for (const st of targets) if (p.distanceTo(st.position) < 1.8 * st.scale.x + 0.4) tgt = st.position;
      if (cur.env > 0.5 && Math.abs(p.x) < 1.6 && Math.abs(p.y - env.position.y) < 1.1) { launch('env'); return; }
      const aim = tgt ? new THREE.Vector3(tgt.x + rand(-0.2, 0.2), tgt.y + rand(-0.15, 0.2), 0.3) : new THREE.Vector3(p.x, p.y, 0);
      aimAt(aim, KIND_LIST[(Math.random() * KIND_LIST.length) | 0], new THREE.Vector3(clamp(p.x, -4, 4) * 0.4, FLOOR - 0.8, 4.4));
    },
    celebrate() {
      celebrateT = 1.2;
      for (let i = 0; i < (light ? 4 : 8); i++) setTimeout(() => launch('rain'), i * 90);
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      removeEventListener('resize', maybeResize);
      renderer.dispose();
      canvas.classList.add('is-faded');
    },
  };
}
