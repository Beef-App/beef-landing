// BEEF · Cómo funciona — arranque: descargas con formulario, mini‑interfaces guiadas por el scroll
// y escena 3D opcional (js/scene.js).
import { propagateUtm } from './utm.js';
import { initGatedDownloads } from './descargas.js';
import { rule } from './forms.js';

propagateUtm();

/* ---------- Descargas (comunidad) ---------- */
const PROFILES = ['hater', 'creator', 'both', 'agency', 'brand', 'press', 'other'];
const WITH_CREATOR_FIELDS = ['creator', 'both', 'agency'];
const PLATFORMS = ['tiktok', 'twitch', 'instagram', 'youtube', 'kick', 'x', 'other', 'none'];
const FOLLOWERS = ['0-1k', '1k-10k', '10k-100k', '100k-1m', '1m+'];
const dlDialog = document.getElementById('dl-dialog');
if (dlDialog) {
  const form = dlDialog.querySelector('form');
  const extra = form.querySelector('[data-creator-fields]');
  const syncProfile = () => {
    const v = form.elements.namedItem('profile').value;
    extra.hidden = !WITH_CREATOR_FIELDS.includes(v);
  };
  form.addEventListener('change', (e) => { if (e.target.name === 'profile') syncProfile(); });
  syncProfile();
  initGatedDownloads({
    dialog: dlDialog,
    kind: 'community',
    schema: {
      email: rule.email,
      profile: rule.choice(PROFILES, 'Elige qué te describe mejor.'),
      main_platform: rule.optionalChoice(PLATFORMS, 'Elige una plataforma de la lista.'),
      followers_range: rule.optionalChoice(FOLLOWERS, 'Elige un rango de la lista.'),
      country: rule.text(0, 56, '', 'Revisa el país (máximo 56 caracteres).'),
      consent: rule.consent,
    },
    build: (v) => ({
      email: v.email.toLowerCase(),
      profile: v.profile,
      main_platform: v.main_platform,
      followers_range: v.followers_range,
      country: v.country,
    }),
  });
}

const root = document.body;
const sections = [...document.querySelectorAll('[data-scene]')];
const names = sections.map((s) => s.dataset.scene);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Mini‑interfaces HTML (funcionan con y sin 3D) ---------- */
const TIERS = [
  [100, 'PRISTINE'], [90, 'CLEAN'], [70, 'BEEFED'], [50, 'WELL DONE'], [25, 'OVERCOOKED'], [1, 'CRITICAL'], [0, 'COOKED'],
];
const ui = {
  cleanBox: document.querySelector('[data-clean]'),
  cleanLabel: document.querySelector('[data-clean-label]'),
  tierEls: [...document.querySelectorAll('[data-tier]')],
  battleA: document.querySelector('[data-battle-a]'),
  battleB: document.querySelector('[data-battle-b]'),
  ringSteps: [...document.querySelectorAll('[data-ring-steps] li')],
  ringA: document.querySelector('[data-ring-a]'),
  ringB: document.querySelector('[data-ring-b]'),
  sobre: document.querySelector('[data-sobre]'),
  sobreLabel: document.querySelector('[data-sobre-label]'),
};
let lastTier = -1;
let lastRing = -1;
let lastSobre = '';

export function cleanFromProgress(p) { return Math.round(100 * (1 - clamp((p - 0.12) / 0.7))); }
export function ringStep(p) { return p < 0.42 ? 0 : p < 0.72 ? 1 : 2; }
export function sobreFill(p) { return clamp((p - 0.1) / 0.45); }

function updateUI(local) {
  const pc = local.clean ?? 0;
  const clean = cleanFromProgress(pc);
  const tier = TIERS.findIndex(([min]) => clean >= min);
  ui.cleanBox?.style.setProperty('--clean', `${Math.max(clean, 1)}%`);
  if (tier !== lastTier) {
    lastTier = tier;
    if (ui.cleanLabel) ui.cleanLabel.textContent = TIERS[tier][1];
    ui.tierEls.forEach((el, i) => el.classList.toggle('on', i === tier));
  }

  const pb = local.battle ?? 0;
  ui.battleA?.style.setProperty('--v', `${Math.round(84 - 26 * pb)}%`);
  ui.battleB?.style.setProperty('--v', `${Math.round(80 - 48 * pb)}%`);

  const step = ringStep(local.ring ?? 0);
  if (step !== lastRing) {
    lastRing = step;
    ui.ringSteps.forEach((li, i) => li.classList.toggle('on', i === step));
    const aSpeaks = step !== 1;
    ui.ringA?.classList.toggle('speaking', aSpeaks);
    ui.ringB?.classList.toggle('speaking', !aSpeaks);
    if (ui.ringA) ui.ringA.querySelector('.tag').hidden = !aSpeaks;
    if (ui.ringB) ui.ringB.querySelector('.tag').hidden = aSpeaks;
  }

  const fill = sobreFill(local.sobre ?? 0);
  ui.sobre?.style.setProperty('--v', `${Math.round(Math.max(fill, 0.04) * 100)}%`);
  const label = fill >= 1 ? 'Sello roto: toca contarlo en LIVE.' : fill > 0.66 ? 'A punto de romperse…' : fill > 0.3 ? 'El sello se agrieta.' : 'El sello aguanta.';
  if (label !== lastSobre && ui.sobreLabel) { lastSobre = label; ui.sobreLabel.textContent = label; }
}

/* ---------- Progreso del scroll por sección ---------- */
function measure() {
  const vh = innerHeight;
  const mid = vh * 0.5;
  const local = {};
  let pos = 0;
  for (let i = 0; i < sections.length; i++) {
    const r = sections[i].getBoundingClientRect();
    const p = (mid - r.top) / Math.max(r.height, 1);
    local[names[i]] = clamp(p);
    if (r.top <= mid) pos = i + clamp(p);
  }
  return { pos, local, vh };
}

let scene = null;
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const m = measure();
    updateUI(m.local);
    if (scene) {
      const dl = document.getElementById('descargas').getBoundingClientRect();
      const faded = dl.top < m.vh * 0.55;
      scene.setScroll(m.pos, m.local, names);
      scene.setFaded(faded);
    }
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- ¿Escena 3D? ---------- */
function can3D() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

async function start3D() {
  if (!can3D()) return;
  try {
    const mod = await import('./scene.js');
    const canvas = document.getElementById('escena');
    const light = matchMedia('(max-width: 959px), (pointer: coarse)').matches;
    scene = mod.createScene(canvas, { light, sceneNames: names });
    root.classList.remove('no-3d');
    root.classList.add('has-3d');
    onScroll();

    // Interacción: el filete sigue al puntero; clic en zona vacía = tirar Beef.
    const interactive = 'a, button, input, label, select, textarea, summary, details, form, dialog, .panel, .signup';
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') scene.setPointer(e.clientX, e.clientY); }, { passive: true });
    addEventListener('click', (e) => {
      if (e.target.closest(interactive) || e.target.closest('.site-header, .site-footer, .downloads')) return;
      scene.throwAt(e.clientX, e.clientY);
    });
    document.addEventListener('visibilitychange', () => scene.setRunning(!document.hidden));
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (ev) => {
      if (ev.matches) { scene.dispose(); scene = null; root.classList.remove('has-3d'); root.classList.add('no-3d'); }
    });
  } catch (err) {
    // Sin red al CDN o sin WebGL: se queda la versión estática.
    root.classList.add('no-3d');
    console.info('BEEF: versión estática (3D no disponible).');
  }
}
start3D();
