// THE FIRST 100 — pirámide 3D de seis niveles que se enciende al hacer scroll.
// three.js fijado a una versión exacta desde jsDelivr. Solo se carga si hay WebGL y no se pide
// movimiento reducido; si no, la página usa la pirámide estática en HTML/CSS.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);

// De abajo (instinto) a arriba (identidad): del violeta al amarillo, como el calor que sube.
const COLORS = ['#8f2cff', '#c23bd4', '#ff3b5c', '#ff6a2a', '#ffa62e', '#ffd23f'];
const N = 6;
const H = 4.4;
const BASE = 2.7;
const GAP = 0.12;
const DARK = new THREE.Color('#15131d');

export function createPyramid(canvas, { light = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !light, alpha: true, powerPreference: light ? 'low-power' : 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 2.2, 11);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xfff1ea, 0x1a0a22, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xff3b5c, 1.4);
  rim.position.set(5, 1, -4);
  scene.add(rim);

  const stage = new THREE.Group();
  scene.add(stage);
  const pyr = new THREE.Group();
  pyr.position.y = -H / 2 + 0.1;
  stage.add(pyr);

  /* ---- Los seis niveles ---- */
  const hw = (y) => BASE * (1 - y / H);
  const slabs = [];
  for (let i = 0; i < N; i++) {
    const y0 = (i * H) / N + (i ? GAP / 2 : 0);
    const y1 = ((i + 1) * H) / N - (i < N - 1 ? GAP / 2 : 0);
    const geo = new THREE.CylinderGeometry(hw(y1) * Math.SQRT2, hw(y0) * Math.SQRT2, y1 - y0, 4, 1);
    geo.rotateY(Math.PI / 4);
    const color = new THREE.Color(COLORS[i]);
    const mat = new THREE.MeshStandardMaterial({ color: DARK.clone(), emissive: color, emissiveIntensity: 0.04, roughness: 0.45, metalness: 0.25, flatShading: true });
    const edgeMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.25 });
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, mat));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));
    g.position.y = (y0 + y1) / 2;
    g.userData.baseY = g.position.y;
    pyr.add(g);
    slabs.push({ g, mat, edgeMat, color, lit: 0 });
  }

  /* ---- Halo de la cima (nivel 6) ---- */
  const haloMat = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0 });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 8, 64), haloMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = H + 0.45;
  pyr.add(halo);

  /* ---- Resplandor del suelo ---- */
  const glowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const glowMat = new THREE.MeshBasicMaterial({ map: glowTex, color: '#8f2cff', transparent: true, opacity: 0.25, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -0.02;
  pyr.add(glow);

  /* ---- Brasas que suben ---- */
  const EMBERS = light ? 60 : 140;
  const emberPos = new Float32Array(EMBERS * 3);
  const emberVel = new Float32Array(EMBERS);
  for (let i = 0; i < EMBERS; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.6, 3.6);
    emberPos[i * 3] = Math.cos(a) * r;
    emberPos[i * 3 + 1] = rand(0, H + 1.5);
    emberPos[i * 3 + 2] = Math.sin(a) * r;
    emberVel[i] = rand(0.15, 0.55);
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberMat = new THREE.PointsMaterial({ color: '#ff3b5c', size: light ? 0.07 : 0.05, transparent: true, opacity: 0.2, depthWrite: false });
  pyr.add(new THREE.Points(emberGeo, emberMat));

  /* ---- Estado ---- */
  const target = { lit: new Array(N).fill(0), side: 1, fy: 0.5 };
  const cur = { side: 1, fy: 0.5, tiltX: 0, tiltY: 0 };
  const pointer = { x: 0, y: 0 };
  let W = 1, H2 = 1, world = { w: 1, h: 1 }, mobile = light;
  let faded = false, running = true, disposed = false, celebrateT = 0;

  function resize() {
    W = innerWidth; H2 = innerHeight;
    mobile = W < 960;
    renderer.setSize(W, H2, false);
    camera.aspect = W / H2;
    camera.updateProjectionMatrix();
    const h = 2 * camera.position.length() * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    world = { h, w: h * camera.aspect };
  }
  let lastW = 0, lastH = 0;
  function maybeResize() {
    if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 120) { lastW = innerWidth; lastH = innerHeight; resize(); }
  }
  addEventListener('resize', maybeResize);
  maybeResize();

  function step(dt, t) {
    const a = 1 - Math.pow(0.002, dt);
    cur.side = lerp(cur.side, target.side, a);
    cur.fy = lerp(cur.fy, target.fy, a);

    // Encaje en pantalla
    const sH = (world.h * (mobile ? 0.4 : 0.6)) / (H + 1);
    const sW = (world.w * (mobile ? 0.86 : 0.34)) / (2 * BASE * 1.25);
    const s = Math.min(sH, sW);
    stage.scale.setScalar(s);
    stage.position.set(mobile ? 0 : cur.side * world.w * 0.26, (0.5 - cur.fy) * world.h * 0.92, 0);

    // Giro lento + inclinación hacia el puntero
    pyr.rotation.y += dt * (0.16 + celebrateT * 4);
    cur.tiltX = lerp(cur.tiltX, pointer.y * 0.12, a);
    cur.tiltY = lerp(cur.tiltY, pointer.x * 0.25, a);
    stage.rotation.set(cur.tiltX, cur.tiltY, 0);
    if (celebrateT > 0) celebrateT = Math.max(0, celebrateT - dt * 0.8);

    // Niveles
    let top = -1;
    for (let i = 0; i < N; i++) {
      const sl = slabs[i];
      sl.lit = lerp(sl.lit, Math.max(target.lit[i], celebrateT > 0 ? 1 : 0), a);
      if (sl.lit > 0.5) top = i;
    }
    for (let i = 0; i < N; i++) {
      const sl = slabs[i];
      const isTop = i === top;
      const pulse = isTop ? 0.18 + 0.12 * Math.sin(t * 3.2) : 0;
      sl.mat.emissiveIntensity = 0.04 + sl.lit * 0.62 + pulse * sl.lit;
      sl.mat.color.copy(DARK).lerp(sl.color, sl.lit * 0.35);
      sl.edgeMat.opacity = 0.25 + sl.lit * 0.75;
      const lift = isTop ? sl.lit * 0.12 : 0;
      sl.g.position.y = lerp(sl.g.position.y, sl.g.userData.baseY + lift, a);
      const sc = isTop ? 1 + 0.035 * sl.lit : 1;
      sl.g.scale.setScalar(lerp(sl.g.scale.x, sc, a));
    }
    const capLit = slabs[N - 1].lit;
    haloMat.opacity = 0.9 * capLit;
    halo.scale.setScalar(1 + 0.06 * Math.sin(t * 2.4));
    halo.position.y = H + 0.45 + Math.sin(t * 1.6) * 0.06;
    const lead = top >= 0 ? slabs[top].color : slabs[0].color;
    glowMat.color.lerp(lead, a);
    glowMat.opacity = 0.18 + 0.22 * ((top + 1) / N);

    // Brasas
    const intensity = (top + 1) / N;
    emberMat.opacity = 0.15 + 0.55 * intensity;
    emberMat.color.lerp(lead, a);
    const p = emberGeo.attributes.position.array;
    for (let i = 0; i < EMBERS; i++) {
      p[i * 3 + 1] += emberVel[i] * dt * (0.6 + intensity * 1.4);
      if (p[i * 3 + 1] > H + 1.5) p[i * 3 + 1] = 0;
    }
    emberGeo.attributes.position.needsUpdate = true;
  }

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
    setState({ lit, side, fy }) {
      if (lit) for (let i = 0; i < N; i++) target.lit[i] = clamp(lit[i] ?? 0);
      if (typeof side === 'number') target.side = side;
      if (typeof fy === 'number') target.fy = fy;
    },
    setPointer(x, y) { pointer.x = clamp((x / W) * 2 - 1, -1, 1); pointer.y = clamp((y / H2) * 2 - 1, -1, 1); },
    setFaded(v) { if (v !== faded) { faded = v; canvas.classList.toggle('is-faded', v); kick(); } },
    setRunning(v) { running = v; kick(); },
    celebrate() { celebrateT = 1; },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      removeEventListener('resize', maybeResize);
      renderer.dispose();
      canvas.classList.add('is-faded');
    },
  };
}
