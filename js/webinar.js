// Webinar para creadores: formulario → enlace personal (#a=<token>) → reproductor + registro de lo que se ha visto.
// El token va en el fragmento de la dirección: no se guarda nada en el dispositivo ni viaja en la petición de la página.
import { callLanding, commonFields, TEST_MODE } from './api.js';
import { LANDING_ENDPOINT, PUBLISHABLE_KEY } from './config.js';
import { propagateUtm } from './utm.js';
import { wireForm, rule, showStatus, spamHint } from './forms.js';

propagateUtm();

const $ = (id) => document.getElementById(id);
const TOKEN_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PLATFORMS = ['tiktok', 'twitch', 'instagram', 'youtube', 'kick', 'x', 'other', 'none'];
const LIVE = ['none', 'occasional', 'regular'];
const BLOCK = 10; // segundos por tramo (igual que en la base de datos)
const BEAT_MS = 30000;

const form = $('fw');
const video = $('webinar-video');
let token = '';
let info = null;
let ready = false;
let sent = '';

/* ---------- Pantallas ---------- */
function show(which) {
  $('registro').hidden = which !== 'registro';
  $('sala').hidden = which !== 'sala';
}
function notice(title, body) {
  const n = $('aviso');
  n.hidden = false;
  n.querySelector('strong').textContent = title;
  n.querySelector('span').textContent = body;
}

/* ---------- Formulario ---------- */
wireForm(form, {
  sendingLabel: 'Preparando tu acceso…',
  schema: {
    alias: rule.text(2, 40, 'Escribe tu alias.', 'Tu alias debe tener entre 2 y 40 caracteres.'),
    email: rule.email,
    main_platform: rule.choice(PLATFORMS, 'Elige tu plataforma principal.'),
    live_experience: rule.choice(LIVE, 'Elige tu experiencia en directo.'),
    consent: rule.consent,
  },
  build: (v) => ({
    action: 'webinar_registro',
    email: v.email.toLowerCase(),
    alias: v.alias,
    main_platform: v.main_platform,
    live_experience: v.live_experience,
    ...commonFields(),
    marketing_opt_in: Boolean(form.elements.namedItem('marketing_opt_in').checked),
  }),
  onSuccess: (data, body) => {
    if (data.token) {
      history.replaceState(null, '', `${location.pathname}${location.search}#a=${data.token}`);
      enter(data.token, true);
      return;
    }
    form.classList.add('is-done');
    if (data.caducado) {
      showStatus(form, 'closed', 'Tu acceso ya terminó.', 'Ya te registraste con este correo y se acabaron tus 7 días. Si te quedaste a medias, escríbenos a launch.beefapp@gmail.com.');
    } else if (data.nuevo === false) {
      showStatus(form, 'dup', 'Ya tenías acceso.', `Tu enlace personal está en el correo de ${body.email}. Si te registraste hace más de 10 minutos, te lo hemos vuelto a enviar. Ábrelo y sigues por donde ibas. Si no te llega, escríbenos a launch.beefapp@gmail.com.`, [spamHint(true)]);
    } else {
      showStatus(form, 'ok', 'Formulario correcto.', 'Aquí se abriría el webinar.');
    }
  },
});

/* ---------- Entrar con el enlace personal ---------- */
async function enter(t, fresh = false) {
  token = t;
  const { status, data } = await callLanding({ action: 'webinar_entrar', token });
  if (status !== 200 || !data) {
    show('registro');
    notice('No hemos podido abrir el webinar.', 'Comprueba tu conexión y recarga la página. Tu enlace sigue siendo válido.');
    return;
  }
  if (data.estado !== 'ok') {
    show('registro');
    if (data.estado === 'caducado') notice('Tu acceso ya terminó.', 'El webinar se puede ver durante 7 días desde el registro. Si te quedaste a medias, escríbenos a launch.beefapp@gmail.com.');
    else notice('Ese enlace no es válido.', 'Ábrelo desde el último correo que te enviamos o rellena el formulario.');
    return;
  }
  info = data;
  sent = data.tramos || '';
  const until = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(data.caduca_at));
  $('hasta').textContent = `Tienes acceso hasta el ${until} (tu hora).`;
  $('copia').hidden = !fresh;
  paint(data.porcentaje, data.completo);
  show('sala');
  scrollTo(0, 0);
  if (fresh) $('t-sala').focus({ preventScroll: true });
  await load();
}

/* ---------- Reproductor ---------- */
function playerError() {
  $('fallo').hidden = false;
}
async function load() {
  const src = `${LANDING_ENDPOINT}?action=webinar_lista&t=${encodeURIComponent(token)}`;
  const start = !info.completo && info.posicion_s > 15 && info.posicion_s < info.duracion_s - 20 ? Math.max(0, info.posicion_s - 3) : 0;
  if (start) $('sigue').hidden = false;
  video.addEventListener('loadedmetadata', () => { ready = true; }, { once: true });
  try {
    const { default: Hls } = await import('./vendor/hls.light-1.7.5.min.js');
    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: false, startPosition: start || -1, maxBufferLength: 30, maxMaxBufferLength: 60, backBufferLength: 60 });
      let recovered = 0;
      hls.on(Hls.Events.ERROR, (_, d) => {
        if (!d.fatal) return;
        if (d.type === Hls.ErrorTypes.MEDIA_ERROR && Date.now() - recovered > 5000) { recovered = Date.now(); hls.recoverMediaError(); } else playerError();
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      return;
    }
  } catch { /* sin hls.js: se intenta con el reproductor del navegador */ }
  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.addEventListener('error', playerError);
    if (start) video.addEventListener('loadedmetadata', () => { video.currentTime = start; }, { once: true });
    video.src = src;
  } else playerError();
}

/* ---------- Registro de lo visto ---------- */
// video.played solo recoge lo que se ha reproducido de verdad: lo que se salta no aparece.
// Se guarda fuera porque el navegador lo vacía si el reproductor se recupera de un error.
let mark = [];
function collect() {
  const n = Math.floor(info.duracion_s / BLOCK);
  const p = video.played;
  for (let i = 0; i < n; i++) {
    if (mark[i]) continue;
    let s = 0;
    for (let k = 0; k < p.length; k++) s += Math.max(0, Math.min(p.end(k), (i + 1) * BLOCK) - Math.max(p.start(k), i * BLOCK));
    if (s >= BLOCK * 0.7) mark[i] = true;
  }
  return Array.from({ length: n }, (_, i) => (mark[i] || sent[i] === '1' ? '1' : '0')).join('');
}
function paint(pct, done) {
  const v = Math.round(Number(pct) || 0);
  $('barra').value = done ? 100 : v;
  $('progreso-txt').textContent = done ? 'Webinar completado' : v ? `Has visto el ${v} %` : video.played.length ? 'Acabas de empezar' : 'Todavía no has empezado';
  $('progreso').classList.toggle('is-complete', Boolean(done));
}
let busy = false;
const bodyNow = () => ({ action: 'webinar_progreso', token, tramos: collect(), posicion_s: Math.round(video.currentTime || 0) });
async function beat() {
  if (!info || !ready || busy || !video.played.length) return;
  busy = true;
  const { status, data } = await callLanding(bodyNow());
  busy = false;
  if (status === 200 && data?.ok) paint(data.porcentaje, data.completo);
}
setInterval(() => { if (!video.paused) beat(); }, BEAT_MS);
video.addEventListener('playing', () => setTimeout(beat, 1500), { once: true });
video.addEventListener('pause', () => beat());
video.addEventListener('ended', () => { beat(); $('siguiente').classList.add('is-now'); });
// Al cerrar o cambiar de pestaña en el móvil: último aviso, sin esperar respuesta.
function lastBeat() {
  if (!info || !ready || TEST_MODE || !video.played.length) return;
  fetch(LANDING_ENDPOINT, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
    headers: { 'Content-Type': 'application/json', apikey: PUBLISHABLE_KEY }, body: JSON.stringify(bodyNow()) }).catch(() => {});
}
addEventListener('pagehide', lastBeat);
document.addEventListener('visibilitychange', () => { if (document.hidden) lastBeat(); });

$('copiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); $('copiar').textContent = 'Enlace copiado'; } catch { $('copiar').textContent = 'Cópialo de la barra de direcciones'; }
});

/* ---------- Arranque ---------- */
function fromHash() {
  const t = new URLSearchParams(location.hash.slice(1)).get('a') || '';
  if (!t || t === token) return;
  if (TOKEN_RE.test(t)) enter(t);
  else notice('Ese enlace no es válido.', 'Ábrelo desde el último correo que te enviamos o rellena el formulario.');
}
addEventListener('hashchange', fromHash);
fromHash();
