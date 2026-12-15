// Llamadas al backend de la landing: POST ${LANDING_ENDPOINT} con { action, ... }.
// Respuestas: 200 {ok,...}; 422 {error:"invalid", field}; 429 límite; 403 origen; 500 servidor.
//
// MODO DE PRUEBA (no envía nada):
//   ?prueba=ok | duplicado | error | red | lento | campo[&campo=nombre] | limite
// En localhost el modo de prueba está activo por defecto («ok»); ?real=1 envía de verdad.
// En github.io se envía de verdad salvo que la URL lleve ?prueba=…
import { LANDING_ENDPOINT, PUBLISHABLE_KEY, CONSENT_VERSION, LANG } from './config.js';
import { readUtm } from './utm.js';

const params = new URLSearchParams(location.search);
const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
export const TEST_MODE = params.get('prueba') || (isLocal && params.get('real') !== '1' ? 'ok' : null);

export function summarizeUA(ua = navigator.userAgent) {
  const browser = /Edg\//.test(ua) ? 'Edge'
    : /OPR\/|Opera/.test(ua) ? 'Opera'
    : /SamsungBrowser/.test(ua) ? 'Samsung'
    : /Firefox\/|FxiOS/.test(ua) ? 'Firefox'
    : /CriOS|Chrome\//.test(ua) ? 'Chrome'
    : /Safari\//.test(ua) ? 'Safari' : 'Otro';
  const os = /Android/.test(ua) ? 'Android'
    : /iPhone|iPad|iPod/.test(ua) ? 'iOS'
    : /Windows/.test(ua) ? 'Windows'
    : /Mac OS X|Macintosh/.test(ua) ? 'macOS'
    : /CrOS/.test(ua) ? 'ChromeOS'
    : /Linux/.test(ua) ? 'Linux' : 'Otro';
  return `${browser}/${os}`.slice(0, 120);
}

/** Campos comunes a los tres formularios. */
export function commonFields() {
  return { consent: true, consent_version: CONSENT_VERSION, lang: LANG, ua: summarizeUA(), ...readUtm() };
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function simulate(body) {
  const mode = TEST_MODE;
  window.__beefUltimoEnvio = body; // solo en modo de prueba: para revisar qué se enviaría
  await wait(mode === 'lento' ? 2500 : 600);
  if (mode === 'red') throw new TypeError('Simulación de error de red');
  if (mode === 'error') return { status: 500, data: { error: 'server' } };
  if (mode === 'limite') return { status: 429, data: { error: 'rate' } };
  if (mode === 'campo') return { status: 422, data: { error: 'invalid', field: params.get('campo') || 'email' } };
  const repeat = mode === 'duplicado';
  if (body.action === 'apply') return { status: 200, data: { ok: true, updated: repeat } };
  if (body.action === 'webinar_registro') return { status: 200, data: { ok: true, nuevo: !repeat, caducado: false, token: null } };
  const files = (body.docs || []).map((doc) => ({ doc, url: '', file: `${doc}.pdf` }));
  return { status: 200, data: { ok: true, repeat, files } };
}

async function realFetch(body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(LANDING_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: PUBLISHABLE_KEY },
      body: JSON.stringify(body),
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: ctrl.signal,
    });
    let data = null;
    try { data = await res.json(); } catch { data = null; }
    return { status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}

/** Envía al backend (o simula). Devuelve { status, data }; status 0 = sin red. Un reintento si falla la red. */
export async function callLanding(body) {
  const run = TEST_MODE ? simulate : realFetch;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await run(body);
    } catch {
      if (attempt === 0) await wait(1200);
    }
  }
  return { status: 0, data: null };
}
