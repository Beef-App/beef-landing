// Lógica común de los formularios: validación, errores en línea, estados y envío.
// Convención de marcado: cada control lleva name = campo del backend, id = `${form.id}-${name}`,
// y un <p class="err" data-err="nombre"> enlazado con aria-describedby.
import { callLanding, TEST_MODE } from './api.js';

export const EMAIL_RE = /^[^\s@"(),:;<>[\]\\]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/* ---------- Reglas reutilizables (devuelven '' si está bien o el mensaje de error) ---------- */
export const rule = {
  email: (v) => (!v ? 'Escribe tu correo.'
    : v.length > 254 || !EMAIL_RE.test(v) ? 'Ese correo no parece válido. Ejemplo: nombre@correo.com' : ''),
  text: (min, max, emptyMsg, lenMsg) => (v) => (!v ? (min > 0 ? emptyMsg : '')
    : v.length < min || v.length > max ? lenMsg : ''),
  choice: (allowed, msg) => (v) => (allowed.includes(v) ? '' : msg),
  optionalChoice: (allowed, msg) => (v) => (!v || allowed.includes(v) ? '' : msg),
  https: (max, msg) => (v) => (!v ? '' : v.length > max || !/^https:\/\/[^\s]+\.[^\s]+$/i.test(v) ? msg : ''),
  linkedin: (v) => (!v ? '' : v.length > 200 || !/^https:\/\/([a-z0-9-]+\.)*linkedin\.com\/\S+$/i.test(v)
    ? 'Pega la URL completa de tu perfil: https://www.linkedin.com/in/…' : ''),
  consent: (v) => (v ? '' : 'Marca la casilla para continuar.'),
};

/* Mensajes para los errores 422 {field} del servidor. */
export const FIELD_MESSAGES = {
  email: 'Revisa el correo: no parece válido. Ejemplo: nombre@correo.com',
  alias: 'El alias debe tener entre 2 y 40 caracteres.',
  country: 'Escribe tu país.',
  main_platform: 'Elige tu plataforma principal.',
  profile_url: 'El enlace debe ser una URL completa que empiece por https://',
  followers_range: 'Elige cuántos seguidores tienes.',
  live_experience: 'Elige tu experiencia en directo.',
  weekly_hours: 'Elige cuántas horas podrías dedicar.',
  content_type: 'Elige tu tipo de contenido.',
  pitch: 'Cuéntanoslo con entre 20 y 600 caracteres.',
  consent: 'Marca la casilla para continuar.',
  profile: 'Elige qué te describe mejor.',
  full_name: 'Escribe tu nombre completo (de 2 a 80 caracteres).',
  organization: 'Revisa el nombre de la organización.',
  job_title: 'Revisa el cargo.',
  investor_type: 'Elige qué tipo de inversor o partner eres.',
  ticket_range: 'Elige tu ticket habitual.',
  interest: 'Elige tu interés principal.',
  linkedin_url: 'Pega la URL completa de tu perfil: https://www.linkedin.com/in/…',
  message: 'El mensaje puede tener como máximo 600 caracteres.',
  marketing_opt_in: 'Revisa la casilla de novedades.',
};

const STATUS = {
  busy: ['Demasiados intentos seguidos.', 'Espera un minuto y vuelve a intentarlo.'],
  origin: ['Este formulario no se puede enviar desde aquí.', 'Ábrelo desde beef-app.github.io/beef-landing e inténtalo de nuevo.'],
  server: ['No hemos podido enviarlo.', 'El fallo es nuestro. Inténtalo de nuevo dentro de un rato.'],
  network: ['Sin conexión.', 'No hemos podido contactar con el servidor. Comprueba tu conexión e inténtalo otra vez.'],
  invalid: ['Algo no cuadra en los datos.', 'Revisa el formulario e inténtalo de nuevo.'],
  field: ['Revisa el campo marcado.', 'Corrígelo y vuelve a enviar.'],
};

/* ---------- Utilidades de campos ---------- */
export function getValue(form, name) {
  const el = form.elements.namedItem(name);
  if (!el) return '';
  if (el instanceof RadioNodeList) return el.value || '';
  if (el.type === 'checkbox') return el.checked;
  return String(el.value || '').trim();
}

function controls(form, name) {
  return [...form.querySelectorAll(`[name="${CSS.escape(name)}"]`)];
}

export function hasField(form, name) {
  return controls(form, name).some((c) => c.type !== 'hidden' && !c.closest('[hidden]'));
}

export function setFieldError(form, name, msg) {
  const err = form.querySelector(`[data-err="${CSS.escape(name)}"]`);
  if (err) err.textContent = msg || '';
  for (const c of controls(form, name)) c.setAttribute('aria-invalid', msg ? 'true' : 'false');
  const group = form.querySelector(`[data-group="${CSS.escape(name)}"]`);
  if (group) group.toggleAttribute('data-invalid', Boolean(msg));
}

export function focusField(form, name) {
  const c = controls(form, name).find((x) => x.type !== 'hidden');
  if (!c) return;
  c.focus({ preventScroll: true });
  c.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

export function clearErrors(form) {
  form.querySelectorAll('[data-err]').forEach((e) => { e.textContent = ''; });
  form.querySelectorAll('[aria-invalid="true"]').forEach((e) => e.setAttribute('aria-invalid', 'false'));
  form.querySelectorAll('[data-invalid]').forEach((e) => e.removeAttribute('data-invalid'));
}

/** Valida según un esquema { campo: (valor, form) => mensaje|'' }. Ignora campos ocultos. */
export function validate(form, schema) {
  let first = null;
  const values = {};
  for (const [name, check] of Object.entries(schema)) {
    const visible = hasField(form, name);
    const v = getValue(form, name);
    if (!visible) { setFieldError(form, name, ''); continue; }
    values[name] = v;
    const msg = check(v, form) || '';
    setFieldError(form, name, msg);
    if (msg && !first) first = name;
  }
  return { first, values };
}

/* ---------- Estado visible ---------- */
export function hideStatus(form) {
  const box = form.querySelector('.status');
  if (box) { box.className = 'status'; box.replaceChildren(); }
}

export function showStatus(form, kind, title, body, extra = []) {
  const box = form.querySelector('.status');
  box.className = `status show ${kind}`;
  const s = document.createElement('strong');
  s.textContent = title;
  const p = document.createElement('span');
  p.textContent = body;
  box.replaceChildren(s, p, ...extra);
  if (TEST_MODE) {
    const t = document.createElement('small');
    t.className = 'status-test';
    t.textContent = `Modo de prueba («${TEST_MODE}»): no se ha enviado nada.`;
    box.append(t);
  }
  box.focus({ preventScroll: true });
  return box;
}

/**
 * Aviso de correo no deseado bajo un mensaje de éxito: los correos automáticos de BEEF a veces llegan a Spam.
 * isNew: el registro es nuevo (el servidor manda la bienvenida); si no, solo se recuerda para los próximos correos.
 */
export function spamHint(isNew) {
  const n = document.createElement('small');
  n.className = 'status-spam';
  n.textContent = isNew
    ? 'Revisa tu correo: si en unos minutos no ves nuestro mensaje en la bandeja de entrada, busca en Spam o Promociones y márcalo como «No es spam» para no perderte los siguientes.'
    : 'Si no encuentras nuestros correos, busca en Spam o Promociones y márcalos como «No es spam».';
  return n;
}

function setSending(form, on, sendingLabel) {
  const btn = form.querySelector('button[type="submit"]');
  const label = btn.querySelector('.btn-label');
  if (on) btn.dataset.label = label.textContent;
  label.textContent = on ? sendingLabel : (btn.dataset.label || label.textContent);
  btn.disabled = on;
  form.classList.toggle('is-sending', on);
  form.setAttribute('aria-busy', on ? 'true' : 'false');
}

/** Limpia el error de un campo en cuanto la persona lo toca. */
function wireLiveClear(form) {
  const clear = (e) => {
    const name = e.target.name;
    if (!name) return;
    const err = form.querySelector(`[data-err="${CSS.escape(name)}"]`);
    if (err && err.textContent) setFieldError(form, name, '');
  };
  form.addEventListener('input', clear);
  form.addEventListener('change', clear);
}

/** Contador en vivo para un textarea: [data-counter="nombre"]. */
export function wireCounter(form, name, min, max) {
  const el = form.elements.namedItem(name);
  const out = form.querySelector(`[data-counter="${name}"]`);
  if (!el || !out) return;
  const update = () => {
    const n = el.value.trim().length;
    out.textContent = n < min ? `${n} / ${max} · faltan ${min - n} para el mínimo` : `${n} / ${max}`;
    out.classList.toggle('is-over', n > max);
    out.classList.toggle('is-ok', n >= min && n <= max);
  };
  el.addEventListener('input', update);
  update();
}

/**
 * Engancha un formulario: valida, construye el cuerpo, envía y llama a onSuccess(data).
 * opts: { schema, build(values) → body, onSuccess(data), sendingLabel }
 */
export function wireForm(form, { schema, build, onSuccess, sendingLabel = 'Enviando…' }) {
  wireLiveClear(form);
  if (TEST_MODE) {
    form.querySelectorAll('[data-test-note]').forEach((p) => {
      p.hidden = false;
      p.textContent = `Modo de prueba «${TEST_MODE}»: este formulario no envía nada. Usa ?real=1 para enviar de verdad.`;
    });
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.classList.contains('is-sending')) return; // evita el doble envío
    hideStatus(form);
    const sch = typeof schema === 'function' ? schema() : schema;
    const { first, values } = validate(form, sch);
    if (first) { focusField(form, first); return; }

    const body = build(values);
    body.web = String(form.elements.namedItem('web')?.value || ''); // campo trampa: vacío para personas
    setSending(form, true, sendingLabel);
    const { status, data } = await callLanding(body);
    setSending(form, false, sendingLabel);

    if (status === 200 && data && data.ok) { onSuccess(data, body); return; }
    if (status === 422) {
      const field = data && data.field;
      if (field && hasField(form, field)) {
        setFieldError(form, field, FIELD_MESSAGES[field] || 'Revisa este campo.');
        showStatus(form, 'error', ...STATUS.field);
        focusField(form, field);
      } else showStatus(form, 'error', ...STATUS.invalid);
      return;
    }
    if (status === 429) showStatus(form, 'error', ...STATUS.busy);
    else if (status === 403) showStatus(form, 'error', ...STATUS.origin);
    else if (status === 0) showStatus(form, 'error', ...STATUS.network);
    else showStatus(form, 'error', ...STATUS.server);
  });
}
