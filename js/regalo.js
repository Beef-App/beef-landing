// Demo «Un regalo de BEEF»: todo ocurre en el navegador. Sin registro, sin cookies y sin enviar nada a ningún sitio.
// Se juega UNA vez: la partida se guarda en este navegador (localStorage). Si se deja a medias, sigue donde estaba; con el CLEAN a 0, se acabó.
import { FxEngine, splatSprite, IMPACTS, sfx, audioContext, busFor, getThrowable, BEEF_MEAT_SVG_INNER } from './vendor/beef-fx.js?v=2';
import { CARA } from './regalo-cara.js';
import { propagateUtm, readUtm } from './utm.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage'), cam = $('cam'), video = $('video'), stains = $('stains'), bubble = $('bubble');
const FPS = 24, VW = 720, VH = 1280;
const FACE = 0.082;                        // medio alto de la cabeza, en fracción del alto del vídeo
const RED = matchMedia('(prefers-reduced-motion: reduce)');

// golpe = cuánto CLEAN quita · desde = con qué CLEAN se desbloquea · espera = recarga en ms
const OBJETOS = [
  { id: 'tomato', nombre: 'Tomate', golpe: 1.2, desde: 100, espera: 90 },
  { id: 'egg', nombre: 'Huevo', golpe: 1.6, desde: 90, espera: 140 },
  { id: 'water_balloon', nombre: 'Globo de agua', golpe: 2, desde: 78, espera: 220 },
  { id: 'turkey_leg', nombre: 'Muslo de pavo', golpe: 2.8, desde: 64, espera: 500 },
  { id: 'fish', nombre: 'Pescado', golpe: 3.2, desde: 50, espera: 700 },
  { id: 'trash', nombre: 'Basura', golpe: 5, desde: 34, espera: 1300 },
  { id: 'ultimate', nombre: 'Ultimate Beef', golpe: 7, desde: 20, espera: 2800 },
];
const REMATE = 7;                          // por debajo solo vale el BEEF MEAT

const FRASES = {
  empezar: ['Venga. A ver ese brazo.'],
  alto: ['¿Un tomate? Qué miedo.', 'Este abrigo no se mancha.', 'Y sigo bailando.', '¿Eso es todo?'],
  medio: ['Vale. El abrigo sí se mancha.', 'Me da igual. Mira qué paso.', 'Ahora viene lo bueno.', 'Tienes puntería. Qué rabia.'],
  bajo: ['Oye, que era Navidad.', 'No pienso parar.', 'Huelo fatal, ¿verdad?', 'Este paso no te lo esperabas.'],
  parado: ['¿Ya te has cansado?', 'Aprovecho y me limpio.', 'Te estoy viendo no hacer nada.'],
  remate: ['No serás capaz.'],
  oreja: ['¿Eh? No te oigo.'], callar: ['Shhh. Estoy bailando.'],
  egg: ['¿Huevos? Qué clásico.'], water_balloon: ['Gracias por la ducha.'], turkey_leg: ['¡El pavo no, que es la cena!'], fish: ['¿Quién ha traído pescado?'], trash: ['Eso ya es personal.'], ultimate: ['No. Eso no. ESO NO.'],
};

let clean = 100, sel = OBJETOS[0], tiros = 0, inicio = 0, ultimo = 0, estado = 'gift', racha = 0, sonido = true;
let manchas = [], box = { s: 1, ox: 0, oy: 0, w: 0, h: 0, dpr: 1 }, golpe = { x: 0, y: 0, r: 0, z: 0 }, media = 0;
const listo = {}, abiertos = new Set(['tomato']);

/* ---------- partida guardada ---------- */
const CLAVE = 'beef-regalo-2026';
function leer() { try { const p = JSON.parse(localStorage.getItem(CLAVE)); return p && Number.isFinite(p.clean) ? p : null; } catch (e) { return null; } }
function guardar(fin = false) {
  const p = { fin, clean: fin ? 0 : Math.round(clean * 10) / 10, tiros, seg: segundos(), t: video.currentTime, m: manchas.filter((m) => !m.fuera).map((m) => [m.id, m.v, +m.dx.toFixed(2), +m.dy.toFixed(2), +m.t.toFixed(2), +m.g.toFixed(2), +m.max.toFixed(2)]) };
  try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) { /* navegador sin almacenamiento: se juega igual, pero no se recuerda */ }
}
let antesSeg = 0; const segundos = () => antesSeg + (inicio ? Math.round((performance.now() - inicio) / 1000) : 0);
const fx = new FxEngine();

/* ---------- vídeo → pantalla ---------- */
function medir() {
  const r = stage.getBoundingClientRect(); const s = Math.max(r.width / VW, r.height / VH);
  box = { s, w: r.width, h: r.height, ox: (r.width - VW * s) / 2, oy: (r.height - VH * s) / 2, dpr: Math.min(devicePixelRatio || 1, 2) };
  stains.width = Math.round(r.width * box.dpr); stains.height = Math.round(r.height * box.dpr);
}
function cara() {
  const f = CARA[Math.min(CARA.length - 1, Math.max(0, Math.floor((media || video.currentTime) * FPS + 0.01)))];
  return { x: box.ox + f[0] * VW * box.s, y: box.oy + f[1] * VH * box.s, r: FACE * VH * box.s };
}
if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
  const cada = (_, m) => { media = m.mediaTime; video.requestVideoFrameCallback(cada); }; video.requestVideoFrameCallback(cada);
}

/* ---------- manchas pegadas a mí ---------- */
function dibujo(id, v) {
  const imp = IMPACTS[getThrowable(id).impactPreset];
  if (id === 'trash') return splatSprite('goo', 'rgba(96, 88, 52, ', v, ['#60583a', '#7d7348']);
  if (id === 'fish') return splatSprite('splat', 'rgba(92, 122, 58, ', v, ['#5c7a3a', '#86a24e']);
  return splatSprite('splat', imp.decal, v, imp.palette);
}
function manchar(def, x, y, fuerte) {
  if (def.id === 'water_balloon') { manchas.slice(0, 4).forEach((m) => { m.a *= 0.7; }); return; }
  const c = cara();
  const dx = Math.max(-1.7, Math.min(1.7, (x - c.x) / c.r)), dy = Math.max(-0.9, Math.min(6, (y - c.y) / c.r)), v = Math.floor(Math.random() * 4);
  const enCara = (m) => Math.hypot(m.dx, m.dy + m.cae) < 0.95; // la cara nunca queda tapada del todo: la mancha más vieja se va cayendo
  if (estado === 'play') { const f = manchas.filter((m) => !m.fuera && enCara(m)); if (f.length > 2) f[0].fuera = true; }
  manchas.push({ id: def.id, v, spr: dibujo(def.id, v), dx, dy, t: fuerte ? 2.4 : 1.25 + Math.random() * 0.7, g: Math.random() * 6.28, a: 0.94, cae: 0, max: 0.15 + Math.random() * 0.35 });
  if (manchas.length > 30) manchas.shift();
}
function pintarManchas(dt) {
  const ctx = stains.getContext('2d'); ctx.setTransform(box.dpr, 0, 0, box.dpr, 0, 0); ctx.clearRect(0, 0, box.w, box.h);
  const c = cara();
  for (const m of manchas) {
    m.cae += (m.max - m.cae) * Math.min(1, dt * 0.5);
    if (m.fuera) { m.a -= dt * 0.9; m.cae += dt * 0.5; }
    const s = c.r * m.t; ctx.globalAlpha = Math.max(0, m.a); ctx.save(); ctx.translate(c.x + m.dx * c.r, c.y + (m.dy + m.cae) * c.r); ctx.rotate(m.g); ctx.drawImage(m.spr, -s / 2, -s / 2, s, s); ctx.restore();
  }
  ctx.globalAlpha = 1; manchas = manchas.filter((m) => m.a > 0.01);
}

/* ---------- lo que digo ---------- */
let hablaHasta = 0, proxima = 0, gesto = '';
function decir(clave, ms = 2100, prisa = false) {
  const t = performance.now(); if (!prisa && t < hablaHasta) return; const l = FRASES[clave]; if (!l) return;
  bubble.textContent = l[Math.floor(Math.random() * l.length)]; bubble.hidden = false; hablaHasta = t + ms; proxima = t + ms + 2600 + Math.random() * 1800;
}
function colocarBocadillo(t) {
  if (bubble.hidden) return; if (t > hablaHasta) { bubble.hidden = true; return; }
  const c = cara(), w = bubble.offsetWidth, h = bubble.offsetHeight; const x = Math.max(10, Math.min(box.w - w - 10, c.x - w * 0.3)); const y = Math.max(92, c.y - c.r * 1.25 - h - 8);
  bubble.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; bubble.style.setProperty('--tail', `${Math.max(12, Math.min(w - 30, c.x - x - 9)).toFixed(0)}px`);
}

/* ---------- marcador y objetos ---------- */
const fill = $('fill'), ghost = $('ghost'), num = $('num'), meter = $('clean');
function pintarClean() {
  const v = Math.max(0, clean) / 100; fill.style.transform = ghost.style.transform = `scaleX(${v})`;
  const n = clean <= 0 ? 0 : Math.max(1, Math.round(clean)); num.textContent = n; meter.setAttribute('aria-valuenow', n); meter.dataset.zone = clean > 60 ? 'high' : clean > 25 ? 'mid' : 'low';
}
function crearObjetos() {
  $('tiles').textContent = '';
  for (const o of OBJETOS) {
    const b = document.createElement('button'), s = document.createElement('span'), n = document.createElement('small'), i = document.createElement('i');
    b.type = 'button'; b.className = 'tile'; s.textContent = getThrowable(o.id).emoji; n.textContent = o.desde; b.append(s, n, i); o.b = b; o.i = i;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); elegir(o, true); });
    b.addEventListener('click', (e) => { if (e.detail === 0) elegir(o, true); });
    $('tiles').append(b);
  }
  refrescar();
}
function refrescar() {
  for (const o of OBJETOS) { const ok = abiertos.has(o.id); o.b.setAttribute('aria-disabled', String(!ok)); o.b.setAttribute('aria-pressed', String(ok && o === sel)); o.b.setAttribute('aria-label', ok ? `Lanzar ${o.nombre}` : `${o.nombre}: se desbloquea con el CLEAN a ${o.desde}`); }
}
function elegir(o, lanzarYa) {
  if (!abiertos.has(o.id)) { decir('alto'); return; }
  sel = o; refrescar(); if (lanzarYa) lanzar();
}
function desbloquear() {
  for (const o of OBJETOS) if (clean <= o.desde && !abiertos.has(o.id)) {
    abiertos.add(o.id); o.b.classList.add('is-new'); sel = o; if (sonido) sfx.unlock(); $('live').textContent = `Nuevo objeto: ${o.nombre}`;
  }
  refrescar();
  if (clean <= REMATE && $('finisher').hidden) { $('tiles').hidden = true; $('hint').hidden = true; $('finisher').hidden = false; decir('remate', 2600, true); }
}

/* ---------- lanzar ---------- */
function lanzar(punto) {
  if (estado !== 'play') return;
  const t = performance.now(), remate = clean <= REMATE;
  if (remate) { rematar(); return; }
  const o = sel; if ((listo[o.id] || 0) > t) return; listo[o.id] = t + o.espera;
  if (o.espera >= 500 && !RED.matches) o.i.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: o.espera });
  racha = t - ultimo < 700 ? racha + 1 : 1; ultimo = t; tiros++; $('hint').classList.add('is-off');
  const def = getThrowable(o.id), c = cara(), r = o.b.getBoundingClientRect(), q = stage.getBoundingClientRect();
  const p = punto || { x: c.x + (Math.random() - 0.5) * c.r * 1.5, y: c.y + (Math.random() < 0.45 ? Math.random() * 1.1 - 0.45 : 1.4 + Math.random() * 2.6) * c.r };
  const crit = Math.random() < 0.1;
  if (sonido) sfx.swish();
  fx.spawnThrowable({ def, isCrit: crit, targetPoint: p, startPoint: punto ? null : { x: r.left - q.left + r.width / 2, y: r.top - q.top }, own: true, dmg: Math.round(o.golpe * (crit ? 2 : 1)), labels: { crit: 'EN TODA LA CARA' }, onLand: (info) => {
    if (estado !== 'play') return;
    clean = Math.max(Math.min(clean, REMATE), clean - o.golpe * (crit ? 2 : 1)); ultimo = performance.now();
    if (sonido) sfx.throwImpact(def.soundPreset, { crit, streak: racha });
    manchar(def, p.x, p.y, o.golpe >= 7); empujar(p, 4 + o.golpe * 2.2); pintarClean(); desbloquear(); guardar();
    if (navigator.vibrate) navigator.vibrate(Math.min(60, 10 + o.golpe * 6));
    if (FRASES[o.id] && !o.dicho) { o.dicho = true; decir(o.id, 2200, true); }
  } });
}
const tope = (v, m) => Math.max(-m, Math.min(m, v));
function empujar(p, k) { if (RED.matches) return; const d = Math.sign(box.w / 2 - p.x) || 1; golpe.x += d * k; golpe.y += k * 0.55; golpe.r += d * k * 0.055; golpe.z += k * 0.0022;
  golpe.x = tope(golpe.x, 15); golpe.y = tope(golpe.y, 11); golpe.r = tope(golpe.r, 1.5); golpe.z = Math.min(golpe.z, 0.035); }
fx.onImpact = ({ shakePx, x }) => { if (shakePx) empujar({ x }, shakePx * 0.8); };

function rematar() {
  if (estado !== 'play') return; estado = 'ko'; stage.dataset.state = 'ko'; tiros++; bubble.hidden = true;
  const def = getThrowable('beef_meat'), c = cara(), seg = segundos(); antesSeg = seg; inicio = 0; guardar(true); // desde aquí ya no hay vuelta atrás, aunque se cierre la página
  if (sonido) sfx.throwLaunch(def.soundPreset, { anticipationMs: 900 });
  let hecho = false;
  const caer = () => {
    if (hecho) return; hecho = true; clean = 0; pintarClean(); if (sonido) sfx.throwImpact(def.soundPreset, { finalBlow: true });
    const f = cara(); for (let i = 0; i < 7; i++) manchar(def, f.x + (Math.random() - 0.5) * f.r * 3, f.y + (Math.random() * 4 - 0.6) * f.r, true);
    empujar(c, 40); musica.morir(); if (navigator.vibrate) navigator.vibrate([90, 40, 160]);
    const frenar = setInterval(() => { try { video.playbackRate = Math.max(0.1, video.playbackRate - 0.18); } catch (e) { /* límite del navegador */ } if (video.playbackRate <= 0.12) { clearInterval(frenar); video.pause(); } }, 130);
    guardar(true); setTimeout(() => terminar(seg), RED.matches ? 700 : 2500);
  };
  fx.spawnThrowable({ def, finalBlow: true, targetPoint: { x: c.x, y: c.y + c.r * 0.6 }, own: true, dmg: REMATE, labels: { finalBlow: 'FINAL BLOW', name: 'BEEF MEAT' }, onLand: caer });
  setTimeout(caer, 6000);                  // si el navegador se atasca, la demo termina igual
}
function terminar(seg, fiesta = true) {
  estado = 'end'; stage.dataset.state = 'end'; setTimeout(() => altavoz(false), 2500); if (fiesta && !RED.matches) fx.spawnVictoryConfetti();
  $('stats').textContent = `${tiros} lanzamientos en ${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
  $('end').hidden = false; $('end-title').focus({ preventScroll: true });
}

/* ---------- la canción: villancico de dominio público (1857) tocado MUY mal, y peor cuanto más sucio estoy ---------- */
const musica = (() => {
  const E = 659.25, G = 783.99, C = 523.25, D = 587.33, F = 698.46;
  const N = [[E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4], [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1], [E, 1], [E, 1], [E, 0.5], [E, 0.5], [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [G, 2],
    [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4], [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1], [E, 1], [E, 1], [E, 0.5], [E, 0.5], [G, 1], [G, 1], [F, 1], [D, 1], [C, 4]];
  const VOL = 0.45; let i = 0, t = 0, on = false, out = null, tic = null, baja = 1, compas = 0;
  function voz(ctx, f, a, d, tipo, vol, vib) {
    const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createBiquadFilter(); o.type = tipo; l.type = 'lowpass'; l.frequency.value = 3400;
    o.frequency.setValueAtTime(f * 0.94, a); o.frequency.exponentialRampToValueAtTime(f, a + 0.06);
    if (vib) { const v = ctx.createOscillator(), k = ctx.createGain(); v.frequency.value = 6.5; k.gain.value = f * vib; v.connect(k); k.connect(o.frequency); v.start(a); v.stop(a + d); }
    g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(vol, a + 0.025); g.gain.setValueAtTime(vol, a + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, a + d);
    o.connect(l); l.connect(g); g.connect(out); o.start(a); o.stop(a + d + 0.02);
  }
  function programar() {
    const ctx = audioContext(); if (!on || !ctx || ctx.state !== 'running') return;
    if (!out) { out = ctx.createGain(); out.gain.value = sonido ? VOL : 0; out.connect(busFor(ctx).input); } if (t < ctx.currentTime) t = ctx.currentTime + 0.05;
    while (t < ctx.currentTime + 0.35) {
      const mal = 1 - clean / 100, [f, b] = N[i], dur = b * (0.24 + mal * 0.05), des = 1 + (Math.random() - 0.5) * 0.085 * mal;
      voz(ctx, f * des * baja, t, dur * 0.92, 'sawtooth', 0.055, 0.006 + mal * 0.03);
      for (let k = 0; k < b; k++) { voz(ctx, (compas % 2 ? 392 : 261.6) * baja, t + k * dur / b, 0.12, 'triangle', 0.11, 0); compas++; }
      t += dur; i = (i + 1) % N.length;
    }
  }
  return {
    empezar() { i = 0; baja = 1; on = true; clearInterval(tic); tic = setInterval(programar, 90); if (out) out.gain.value = sonido ? VOL : 0; },
    callar(v) { if (out) out.gain.value = v ? 0 : VOL; },
    morir() { on = false; clearInterval(tic); const ctx = audioContext(); if (!ctx || !out || !sonido) return; const a = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(520, a + 0.3); o.frequency.exponentialRampToValueAtTime(48, a + 1.7); g.gain.setValueAtTime(0.07, a + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, a + 1.8); o.connect(g); g.connect(out); o.start(a + 0.3); o.stop(a + 1.85); },
    parar() { on = false; clearInterval(tic); },
  };
})();

/* ---------- sonido en el móvil ----------
   El iPhone en silencio calla el audio generado por la página, salvo que se declare como reproducción. En los iOS que no conocen esa declaración
   se consigue lo mismo con un audio en bucle (vacío) que arranca con el toque. Al quitar el sonido se suelta, para no retener el audio del móvil. */
const callado = new Audio('assets/silencio.wav'); callado.loop = true; callado.setAttribute('playsinline', ''); document.body.append(callado);
function altavoz(si) {
  try { if (navigator.audioSession) navigator.audioSession.type = si ? 'playback' : 'auto'; } catch (e) { /* no lo admite */ }
  if (si) { callado.play().catch(() => {}); const ctx = audioContext(); if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); } else callado.pause();
}
for (const ev of ['touchend', 'click']) document.addEventListener(ev, () => { if (sonido && estado !== 'end' && callado.paused) altavoz(true); }, { capture: true, passive: true });

/* ---------- bucle ---------- */
let antes = performance.now();
function paso(t) {
  const dt = Math.min(0.1, (t - antes) / 1000); antes = t;
  if (estado === 'play') {
    const s = media || video.currentTime; const g = s > 7.62 && s < 8.3 ? 'oreja' : s > 9.55 && s < 10.5 ? 'callar' : '';
    if (g && g !== gesto && Math.random() < 0.75) decir(g, 1300, performance.now() > hablaHasta - 700); gesto = g;
    if (t > proxima && bubble.hidden) decir(clean > 66 ? 'alto' : clean > 33 ? 'medio' : 'bajo');
    if (t - ultimo > 5000 && clean < 100 && clean > REMATE) { clean = Math.min(100, clean + dt * 1.2); pintarClean(); if (t - ultimo < 5200) decir('parado', 2300, true); }
  }
  const k = Math.exp(-dt * 9); golpe.x *= k; golpe.y *= k; golpe.r *= k; golpe.z *= k;
  cam.style.transform = `translate(${golpe.x.toFixed(2)}px, ${golpe.y.toFixed(2)}px) rotate(${golpe.r.toFixed(3)}deg) scale(${(1 + golpe.z + Math.abs(golpe.r) * 0.02 + Math.abs(golpe.x) / 190 + Math.abs(golpe.y) / 700).toFixed(4)})`;
  if (estado !== 'gift') { pintarManchas(dt); colocarBocadillo(t); }
  requestAnimationFrame(paso);
}

/* ---------- arranque ---------- */
function jugar() {
  const p = leer(); clean = 100; tiros = 0;
  if (p && !p.fin) { clean = p.clean; tiros = p.tiros; antesSeg = p.seg; ponerManchas(p); }
  for (const o of OBJETOS) if (clean <= o.desde) { abiertos.add(o.id); sel = o; }
  estado = 'play'; stage.dataset.state = 'play'; inicio = ultimo = inicio = performance.now(); video.play().catch(() => {});
  pintarClean(); desbloquear(); musica.empezar(); if (clean > REMATE) decir('empezar', 2200, true);
}
function ponerManchas(p) { manchas = (p.m || []).filter((m) => getThrowable(m[0])).map(([id, v, dx, dy, t, g, max]) => ({ id, v, spr: dibujo(id, v), dx, dy, t, g, a: 0.94, cae: max, max })); }
// quien ya me dejó a 0 vuelve a encontrarme exactamente como me dejó
function yaJugado(p) {
  clean = 0; tiros = p.tiros; ponerManchas(p); pintarClean(); $('gift').hidden = true; $('end-title').textContent = 'Aquí sigo, como me dejaste.';
  video.loop = false; video.pause(); const ir = () => { video.currentTime = p.t || 0; }; if (video.readyState) ir(); else video.addEventListener('loadedmetadata', ir, { once: true });
  terminar(p.seg, false);
}
let abierto = false;
function abrir() {
  const ya = leer(); if (estado !== 'gift') return; if (ya && ya.fin) { yaJugado(ya); return; }
  if (abierto) return; abierto = true; video.play().catch(() => {}); $('gift').classList.add('is-open'); if (sonido) { sfx.whoosh(); setTimeout(() => sfx.levelup(), 260); }
  setTimeout(() => { jugar(); if (!RED.matches) fx.spawnVictoryConfetti(); }, RED.matches ? 50 : 420);
  setTimeout(() => { $('gift').hidden = true; }, RED.matches ? 80 : 1000);
}

crearObjetos(); medir(); fx.mount($('fx')); pintarClean(); requestAnimationFrame(paso);
{ const s = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200">${BEEF_MEAT_SVG_INNER}</svg>`, 'image/svg+xml').documentElement; $('finisherArt').append(document.importNode(s, true)); }
new ResizeObserver(medir).observe(stage);
$('open').addEventListener('click', abrir); $('open2').addEventListener('click', abrir);
cam.addEventListener('pointerdown', (e) => { const r = stage.getBoundingClientRect(); lanzar({ x: e.clientX - r.left, y: e.clientY - r.top }); });
$('finisher').addEventListener('click', rematar);
$('sound').addEventListener('click', () => { sonido = !sonido; $('sound').setAttribute('aria-pressed', String(sonido)); musica.callar(!sonido); altavoz(sonido); });
$('share').addEventListener('click', async () => {
  const url = 'https://beef-app.github.io/regalo'; const b = $('share');
  try { if (navigator.share) await navigator.share({ title: 'Tienes un regalo de BEEF', text: 'No te cuento lo que hay dentro. Solo se abre una vez. +18', url }); else { await navigator.clipboard.writeText(url); b.textContent = 'Enlace copiado'; } } catch (e) { /* se ha cancelado */ }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (estado === 'play') { guardar(); antesSeg = segundos(); inicio = 0; } musica.parar(); video.pause(); callado.pause(); } else if (estado === 'play') { ultimo = performance.now(); video.play().catch(() => {}); musica.empezar(); if (sonido) altavoz(true); } });
// quien llega desde aquí queda contado como «regalo» si luego rellena un formulario (si ya traía etiqueta de campaña, se respeta)
if (!Object.keys(readUtm()).length) for (const id of ['toWeb', 'toInfo']) { const a = $(id), [p, h] = a.getAttribute('href').split('#'); a.href = `${p}?utm_source=regalo&utm_medium=demo${h ? `#${h}` : ''}`; } else propagateUtm();

const previa = leer();
if (previa && previa.fin) yaJugado(previa);
else if (previa && previa.tiros) { $('gift-title').textContent = 'Te has dejado el trabajo a medias'; $('giftText').textContent = `Sigo bailando, con el CLEAN a ${Math.max(1, Math.round(previa.clean))}.`; $('open2').textContent = 'Seguir lanzando'; }
// si se termina en otra pestaña, aquí también se acaba
addEventListener('storage', (e) => { if (e.key !== CLAVE || estado === 'end' || estado === 'ko') return; const p = leer(); if (p && p.fin) { musica.parar(); fx.clearAll(); $('tray').hidden = true; bubble.hidden = true; yaJugado(p); } });
