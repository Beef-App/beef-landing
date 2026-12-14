// THE FIRST 100 — arranque de la portada: formulario de candidatura y pirámide guiada por el scroll.
import { commonFields } from './api.js';
import { propagateUtm } from './utm.js';
import { wireForm, wireCounter, rule, showStatus } from './forms.js';
import { compact } from './descargas.js';

propagateUtm();

/* ---------- Formulario de candidatura ---------- */
const PLATFORMS = ['tiktok', 'twitch', 'instagram', 'youtube', 'kick', 'x', 'other', 'none'];
const FOLLOWERS = ['0-1k', '1k-10k', '10k-100k', '100k-1m', '1m+'];
const LIVE = ['none', 'occasional', 'regular'];
const HOURS = ['1-2', '3-5', '5+'];
const CONTENT = ['humor', 'gaming', 'debate', 'music', 'lifestyle', 'sports', 'irl', 'other'];

const form = document.getElementById('fa');
if (form) {
  const url = form.elements.namedItem('profile_url');
  // Si pegan «tiktok.com/@alias», completamos el https:// por ellos.
  url?.addEventListener('blur', () => {
    const v = url.value.trim();
    if (v && !/^[a-z]+:\/\//i.test(v) && /^[^\s/]+\.[^\s]+/.test(v)) url.value = `https://${v.replace(/^\/+/, '')}`;
  });
  wireCounter(form, 'pitch', 20, 600);
  wireForm(form, {
    sendingLabel: 'Enviando tu candidatura…',
    schema: {
      alias: rule.text(2, 40, 'Escribe tu alias.', 'Tu alias debe tener entre 2 y 40 caracteres.'),
      email: rule.email,
      country: rule.text(2, 56, 'Escribe tu país.', 'Revisa el país (de 2 a 56 caracteres).'),
      main_platform: rule.choice(PLATFORMS, 'Elige tu plataforma principal.'),
      profile_url: rule.https(200, 'Pega el enlace completo a tu perfil: tiene que empezar por https://'),
      followers_range: rule.choice(FOLLOWERS, 'Elige cuántos seguidores tienes.'),
      live_experience: rule.choice(LIVE, 'Elige tu experiencia en directo.'),
      weekly_hours: rule.choice(HOURS, 'Elige cuántas horas podrías dedicar a probar BEEF.'),
      content_type: rule.choice(CONTENT, 'Elige qué tipo de contenido haces.'),
      pitch: rule.text(20, 600, 'Cuéntanos por qué deberíamos elegirte.', 'Escribe entre 20 y 600 caracteres.'),
      consent: rule.consent,
    },
    build: (v) => ({
      action: 'apply',
      ...compact({
        email: v.email.toLowerCase(),
        alias: v.alias,
        country: v.country,
        main_platform: v.main_platform,
        profile_url: v.profile_url,
        followers_range: v.followers_range,
        live_experience: v.live_experience,
        weekly_hours: v.weekly_hours,
        content_type: v.content_type,
        pitch: v.pitch,
      }),
      ...commonFields(),
      marketing_opt_in: Boolean(form.elements.namedItem('marketing_opt_in').checked),
    }),
    onSuccess: (data, body) => {
      form.classList.add('is-done');
      if (data.updated) {
        showStatus(form, 'dup', 'Candidatura actualizada.',
          `Ya teníamos una candidatura con ${body.email}. La hemos actualizado con lo que acabas de enviar. Si te eligen, te escribiremos a ese correo.`);
      } else {
        showStatus(form, 'ok', 'Candidatura enviada. Ya estás en la pelea.',
          `Enviarla no garantiza la plaza: leeremos cada candidatura y escribiremos a los seleccionados a ${body.email}.`);
      }
      pyramid?.celebrate();
    },
  });
}

/* ---------- Pirámide guiada por el scroll ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const root = document.body;
const hero = document.querySelector('.hero');
const section = document.getElementById('piramide');
const levels = [...document.querySelectorAll('[data-level]')];
const htmlLevels = [...document.querySelectorAll('[data-piramide] li')];
const meter = document.querySelector('[data-level-meter]');
let pyramid = null;
let lastTop = -2;

function measure() {
  const vh = innerHeight;
  const mid = vh * 0.6;
  const lit = levels.map((a) => {
    const r = a.getBoundingClientRect();
    return clamp((mid - r.top) / Math.max(Math.min(r.height * 0.5, vh * 0.35), 1));
  });
  let top = -1;
  lit.forEach((v, i) => { if (v > 0.5) top = i; });
  const s = section.getBoundingClientRect();
  const inPyr = s.top < vh * 0.7 && s.bottom > vh * 0.45;
  const heroOn = hero.getBoundingClientRect().bottom > vh * 0.2;
  const mobile = innerWidth < 960;
  return { lit, top, inPyr, heroOn, mobile, side: s.top < vh * 0.75 ? -1 : 1 };
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const m = measure();
    if (m.top !== lastTop) {
      lastTop = m.top;
      htmlLevels.forEach((li) => {
        const i = Number(li.dataset.n) - 1;
        li.classList.toggle('on', i <= m.top);
        li.classList.toggle('now', i === m.top);
      });
      levels.forEach((a, i) => a.classList.toggle('is-active', i === m.top));
      if (meter) meter.textContent = m.top >= 0 ? `Nivel ${m.top + 1} de 6` : 'Empieza abajo';
    }
    if (pyramid) {
      const visible = m.mobile ? m.inPyr : (m.inPyr || m.heroOn);
      pyramid.setFaded(!visible);
      pyramid.setState({ lit: m.lit, side: m.side, fy: m.mobile ? 0.27 : 0.5 });
    }
  });
}
if (section) {
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
}

function can3D() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

async function start3D() {
  if (!section || !can3D()) return;
  try {
    const mod = await import('./pyramid.js');
    const canvas = document.getElementById('escena');
    const light = matchMedia('(max-width: 959px), (pointer: coarse)').matches;
    pyramid = mod.createPyramid(canvas, { light });
    root.classList.remove('no-3d');
    root.classList.add('has-3d');
    lastTop = -2;
    onScroll();
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') pyramid?.setPointer(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('visibilitychange', () => pyramid?.setRunning(!document.hidden));
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (ev) => {
      if (ev.matches && pyramid) { pyramid.dispose(); pyramid = null; root.classList.remove('has-3d'); root.classList.add('no-3d'); }
    });
  } catch {
    root.classList.add('no-3d');
    console.info('BEEF: versión estática (3D no disponible).');
  }
}
start3D();
