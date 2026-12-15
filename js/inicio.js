// THE FIRST 100 — portada de una sola pantalla: diálogos (candidatura y «Qué ganas») y filete 3D de fondo.
import { commonFields } from './api.js';
import { propagateUtm } from './utm.js';
import { wireForm, wireCounter, rule, showStatus, spamHint } from './forms.js';
import { compact } from './descargas.js';
import { makeModal } from './modal.js';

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
          `Ya teníamos una candidatura con ${body.email}. La hemos actualizado con lo que acabas de enviar. Si te eligen, te escribiremos a ese correo.`, [spamHint(false)]);
      } else {
        showStatus(form, 'ok', 'Candidatura enviada. Ya estás en la pelea.',
          `Enviarla no garantiza la plaza: leeremos cada candidatura y escribiremos a los seleccionados a ${body.email}.`, [spamHint(true)]);
      }
      scene?.celebrate();
    },
  });
}

/* ---------- Diálogos ---------- */
const applyDialog = document.getElementById('apply-dialog');
const gainsDialog = document.getElementById('gains-dialog');
const applyModal = applyDialog ? makeModal(applyDialog) : null;
const gainsModal = gainsDialog ? makeModal(gainsDialog) : null;

function openApply(from) {
  if (!applyModal) return;
  if (gainsDialog?.open) {
    // Desde «Qué ganas»: al cerrar la candidatura, el foco vuelve al botón principal.
    gainsModal.close();
    from = document.getElementById('quiero');
  }
  applyModal.open(from);
}
document.querySelectorAll('[data-open-apply]').forEach((b) => b.addEventListener('click', () => openApply(b)));
document.querySelectorAll('[data-open-gains]').forEach((b) => b.addEventListener('click', () => gainsModal?.open(b)));

// Enlaces desde otras páginas (index.html#candidatura) abren directamente la candidatura.
function fromHash() {
  if (location.hash === '#candidatura' && !applyDialog?.open) openApply(document.getElementById('quiero'));
  else if (location.hash === '#que-ganas' && !gainsDialog?.open) gainsModal?.open(document.querySelector('[data-open-gains]'));
}
addEventListener('hashchange', fromHash);
fromHash();

/* ---------- Filete 3D de fondo (opcional): tocar el vacío tira Beef ---------- */
const root = document.body;
let scene = null;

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
    scene = mod.createScene(canvas, { light });
    scene.setScroll(0, { first100: 0 }, ['first100']);
    root.classList.remove('no-3d');
    root.classList.add('has-3d');
    const interactive = 'a, button, input, label, select, textarea, dialog, .one-copy, .one-top, .one-foot';
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') scene?.setPointer(e.clientX, e.clientY); }, { passive: true });
    addEventListener('click', (e) => {
      if (!scene || e.target.closest(interactive)) return;
      scene.throwAt(e.clientX, e.clientY);
    });
    document.addEventListener('visibilitychange', () => scene?.setRunning(!document.hidden));
    const pause = () => scene?.setRunning(!document.hidden && !applyDialog?.open && !gainsDialog?.open);
    [applyDialog, gainsDialog].forEach((d) => d?.addEventListener('close', pause));
    document.querySelectorAll('[data-open-apply], [data-open-gains]').forEach((b) => b.addEventListener('click', () => setTimeout(pause, 0)));
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (ev) => {
      if (ev.matches && scene) { scene.dispose(); scene = null; root.classList.remove('has-3d'); root.classList.add('no-3d'); }
    });
  } catch {
    root.classList.add('no-3d');
    console.info('BEEF: versión estática (3D no disponible).');
  }
}
start3D();
