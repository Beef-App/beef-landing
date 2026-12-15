// BEEF landing: candidaturas de creadores y descargas de presentaciones a cambio de datos.
// Publica (sin JWT): valida todo aqui y escribe con la clave de servicio mediante funciones SQL.
// Tras guardar un registro NUEVO envia un correo de bienvenida por Gmail SMTP (465) en segundo plano.
// Cada formulario apunta el correo en la lista de difusion (public.difusion, funcion difusion_upsert);
// si la direccion esta dada de baja no se le envia nada, ni la bienvenida.
// ?action=baja&t=<token>: GET solo lleva a baja.html con el boton «Confirmar baja» (los antivirus que abren enlaces
// no dan de baja a nadie); la baja la hace el POST: el del boton (via=web, redirige al resultado) o el de un clic RFC 8058,
// sin comprobar el Origin (llega desde clientes de correo), con su propio limite por IP.
// WEBINAR: action webinar_registro (formulario), webinar_entrar (enlace personal) y webinar_progreso (tramos vistos).
// GET ?action=webinar_lista&t= y ?action=webinar_clave&t= sirven la lista HLS y la clave del video SOLO con un acceso vigente;
// los trozos del video son publicos pero van cifrados y sin la clave no se pueden ver.
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6.9.16';
import { creatorEmail, communityEmail, investorEmail, webinarEmail, WEBINAR_URL, CONTACT_EMAIL, SITE, type DocKey, type Email } from './emails.ts';

// Supabase Edge Runtime: mantiene viva la tarea tras devolver la respuesta.
declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void } | undefined;

const ALLOWED_ORIGINS = new Set([
  'https://beef-app.github.io',
  'https://gutiguts.github.io',
  'http://localhost:4400',
  'http://127.0.0.1:4400',
]);
const BUCKET = 'presentaciones';
const DOCS: Record<string, string> = {
  usuarios: 'BEEF-version-usuarios-y-creadores.pdf',
  studio: 'BEEF-Cook-Studio-para-creadores.pdf',
  inversores: 'BEEF-version-inversores-y-partners.pdf',
};
const SIGNED_SECONDS = 600;

const PLATFORMS = ['tiktok', 'twitch', 'instagram', 'youtube', 'kick', 'x', 'other', 'none'];
const FOLLOWERS = ['0-1k', '1k-10k', '10k-100k', '100k-1m', '1m+'];
const EXPERIENCE = ['none', 'occasional', 'regular'];
const HOURS = ['1-2', '3-5', '5+'];
const CONTENT = ['humor', 'gaming', 'debate', 'music', 'lifestyle', 'sports', 'irl', 'other'];
const PROFILES = ['hater', 'creator', 'both', 'agency', 'brand', 'press', 'other'];
const INVESTOR_TYPES = ['angel', 'vc', 'family_office', 'corporate', 'accelerator', 'crowdfunding', 'advisor', 'press', 'other'];
const TICKETS = ['<25k', '25k-100k', '100k-500k', '500k-2m', '2m+', 'na'];
const INTERESTS = ['investment', 'partnership', 'distribution', 'advertising', 'press', 'other'];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Limite simple por IP (por instancia): 20 peticiones cada 10 minutos.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 20;
}

// Limite aparte para los enlaces de baja: 30 cada 10 minutos por IP.
const bajaHits = new Map<string, number[]>();
function bajaLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (bajaHits.get(ip) || []).filter((t) => now - t < 600_000);
  arr.push(now);
  bajaHits.set(ip, arr);
  if (bajaHits.size > 5000) bajaHits.clear();
  return arr.length > 30;
}

// Limite del webinar (pagina abierta: un aviso cada 30 s, mas la lista y la clave): 400 cada 10 minutos por IP.
const webinarHits = new Map<string, number[]>();
function webinarLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (webinarHits.get(ip) || []).filter((t) => now - t < 600_000);
  arr.push(now);
  webinarHits.set(ip, arr);
  if (webinarHits.size > 5000) webinarHits.clear();
  return arr.length > 400;
}

class Bad extends Error {
  constructor(public field: string) { super('invalid:' + field); }
}
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
function req(o: Record<string, unknown>, k: string, min: number, max: number): string {
  const s = str(o[k]);
  if (s.length < min || s.length > max) throw new Bad(k);
  return s;
}
function opt(o: Record<string, unknown>, k: string, max: number): string | null {
  const s = str(o[k]);
  if (!s) return null;
  if (s.length > max) throw new Bad(k);
  return s;
}
function oneOf(o: Record<string, unknown>, k: string, list: string[], optional = false): string | null {
  const s = str(o[k]);
  if (!s && optional) return null;
  if (!list.includes(s)) throw new Bad(k);
  return s;
}
function email(o: Record<string, unknown>): string {
  const e = str(o.email).toLowerCase();
  if (e.length < 6 || e.length > 254 || !EMAIL_RE.test(e)) throw new Bad('email');
  return e;
}
function httpsUrl(o: Record<string, unknown>, k: string, re?: RegExp): string | null {
  const s = opt(o, k, 200);
  if (!s) return null;
  let u: URL;
  try { u = new URL(s); } catch { throw new Bad(k); }
  if (u.protocol !== 'https:') throw new Bad(k);
  if (re && !re.test(s)) throw new Bad(k);
  return s;
}
function common(o: Record<string, unknown>) {
  if (o.consent !== true) throw new Bad('consent');
  return {
    consent_version: req(o, 'consent_version', 1, 40),
    marketing_opt_in: o.marketing_opt_in === true,
    lang: (opt(o, 'lang', 10) || '').slice(0, 10) || null,
    ua: (opt(o, 'ua', 120) || '').slice(0, 120) || null,
    utm_source: (str(o.utm_source)).slice(0, 60) || null,
    utm_medium: (str(o.utm_medium)).slice(0, 60) || null,
    utm_campaign: (str(o.utm_campaign)).slice(0, 60) || null,
  };
}

function json(body: unknown, status: number, origin: string | null) {
  const h: Record<string, string> = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (origin && ALLOWED_ORIGINS.has(origin)) { h['Access-Control-Allow-Origin'] = origin; h['Vary'] = 'Origin'; }
  return new Response(JSON.stringify(body), { status, headers: h });
}

const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

async function signed(docs: string[]) {
  const out: { doc: string; url: string; file: string }[] = [];
  for (const d of docs) {
    const file = DOCS[d];
    const { data, error } = await admin.storage.from(BUCKET).createSignedUrl(file, SIGNED_SECONDS, { download: file });
    if (error || !data) throw new Error('sign_failed');
    out.push({ doc: d, url: data.signedUrl, file });
  }
  return out;
}

// ---------- Correos de bienvenida (Gmail SMTP, puerto 465: Supabase bloquea 25 y 587) ----------

const EMAIL_LINK_SECONDS = 7 * 24 * 3600; // enlaces de los correos: 7 dias
const FROM = `BEEF <${CONTACT_EMAIL}>`;
type MailKind = 'creator' | 'community' | 'investor' | 'webinar';
const LEAD_TABLE: Record<MailKind, string> = {
  creator: 'creator_applications',
  community: 'leads_community',
  investor: 'leads_investors',
  webinar: 'webinar_registros',
};

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;
function mailer() {
  const user = Deno.env.get('GMAIL_USER');
  const pass = Deno.env.get('GMAIL_APP_PASSWORD');
  if (!user || !pass) return null;
  if (!transport) {
    transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass: pass.replace(/\s+/g, '') }, // Google muestra la contrasena de aplicacion en bloques de 4
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transport;
}

async function logEmail(kind: MailKind, leadId: number | null, status: 'sent' | 'failed' | 'skipped', error?: string) {
  try {
    const { error: e } = await admin.from('email_log').insert({
      kind,
      lead_table: LEAD_TABLE[kind],
      lead_id: leadId,
      status,
      error: error ? error.slice(0, 300) : null,
    });
    if (e) console.error('email_log_failed', e.message);
  } catch (e) {
    console.error('email_log_failed', (e as Error)?.message || e);
  }
}

async function signedForEmail(docs: DocKey[]) {
  const out: { doc: DocKey; url: string }[] = [];
  for (const d of docs) {
    const file = DOCS[d];
    const { data, error } = await admin.storage.from(BUCKET).createSignedUrl(file, EMAIL_LINK_SECONDS, { download: file });
    if (error || !data) throw new Error('sign_failed');
    out.push({ doc: d, url: data.signedUrl });
  }
  return out;
}

async function sendWelcome(kind: MailKind, leadId: number | null, to: string, unsub: string, build: () => Promise<Email>) {
  const t = mailer();
  if (!t) {
    console.warn('email_not_configured');
    await logEmail(kind, leadId, 'skipped', 'email_not_configured');
    return;
  }
  try {
    const m = await build();
    await t.sendMail({
      from: FROM,
      replyTo: CONTACT_EMAIL,
      to,
      subject: m.subject,
      text: m.text,
      html: m.html,
      headers: {
        'List-Unsubscribe': `<${unsub}>, <mailto:${CONTACT_EMAIL}?subject=BAJA>`,
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      },
    });
    await logEmail(kind, leadId, 'sent');
  } catch (e) {
    const msg = String((e as Error)?.message || e);
    console.error('email_failed', kind, msg);
    await logEmail(kind, leadId, 'failed', msg);
  }
}

/** No retrasa la respuesta HTTP y nunca hace fallar la peticion del usuario. */
function background(p: Promise<unknown>) {
  const safe = p.catch((e) => console.error('background_failed', (e as Error)?.message || e));
  if (typeof EdgeRuntime !== 'undefined' && EdgeRuntime?.waitUntil) EdgeRuntime.waitUntil(safe);
}

// ---------- Lista de difusion ----------

const BAJA_ENDPOINT = Deno.env.get('LANDING_PUBLIC_URL') || 'https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/landing'; // la variable solo se usa en pruebas locales
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const unsubscribeUrl = (token: string) => `${BAJA_ENDPOINT}?action=baja&t=${encodeURIComponent(token)}`;

type Lista = { status: 'activo' | 'sin_consentimiento' | 'baja'; token: string } | null;

/** Apunta el correo en la lista. Nunca lanza: si falla devuelve null (y entonces no se envia la bienvenida). */
async function listUpsert(mail: string, origen: MailKind, optIn: boolean, consentVersion: string): Promise<Lista> {
  try {
    const { data, error } = await admin.rpc('difusion_upsert', {
      p_email: mail, p_origen: origen, p_opt_in: optIn, p_consent_version: consentVersion,
    });
    if (error) throw error;
    const d = data as { status?: string; token?: string } | null;
    if (!d?.token || !d?.status) throw new Error('difusion_sin_respuesta');
    return { status: d.status as 'activo', token: d.token };
  } catch (e) {
    console.error('difusion_upsert_failed', (e as Error)?.message || e);
    return null;
  }
}

/** Tras guardar el formulario: lista de difusion y, si el registro es nuevo y no esta de baja, bienvenida. */
async function afterWrite(
  kind: MailKind, isNew: boolean, id: number | null,
  p: { email: string; marketing_opt_in: boolean; consent_version: string },
  build: (unsub: string) => Promise<Email>,
) {
  const lista = await listUpsert(p.email, kind, p.marketing_opt_in, p.consent_version);
  if (!isNew) return;
  if (!lista) { background(logEmail(kind, id, 'skipped', 'difusion_unavailable')); return; }
  if (lista.status === 'baja') { background(logEmail(kind, id, 'skipped', 'baja')); return; }
  const unsub = unsubscribeUrl(lista.token);
  background(sendWelcome(kind, id, p.email, unsub, () => build(unsub)));
}

/**
 * Paginas de la baja (navegador). Supabase sirve como text/plain el HTML de las funciones en *.supabase.co,
 * asi que la pagina vive en la web (baja.html) y aqui solo se redirige: ?t=<token> (pedir confirmacion) o ?r=<resultado>.
 */
const redirect = (query: string) =>
  new Response(null, { status: 303, headers: { Location: `${SITE}/baja.html?${query}`, 'Cache-Control': 'no-store', 'Referrer-Policy': 'strict-origin' } });
const bajaPage = (r: 'ok' | 'invalido' | 'error' | 'limite') => redirect(`r=${r}`);

/**
 * ?action=baja&t=<token>.
 * GET (enlace del correo): NO da de baja; lleva a baja.html?t=… con el boton «Confirmar baja». Asi los antivirus y
 *   filtros de correo que abren los enlaces para revisarlos no dan de baja a nadie (lo que recomienda RFC 8058).
 * POST con via=web (el boton de baja.html): da de baja y redirige al resultado.
 * POST sin via=web (RFC 8058, «Cancelar suscripcion» de Gmail y otros, cuerpo List-Unsubscribe=One-Click): da de baja y
 *   responde con texto corto, sin redirecciones.
 */
async function handleBaja(request: Request, url: URL): Promise<Response> {
  const isPost = request.method === 'POST';
  if (request.method !== 'GET' && !isPost) return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  const plain = (status: number, body: string) =>
    new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  let body = '';
  if (isPost) { try { body = (await request.text()).slice(0, 2000); } catch { body = ''; } }
  const web = isPost && /(^|&)via=web(&|$)/.test(body);
  const reply = (r: 'ok' | 'invalido' | 'error' | 'limite', status: number, text: string) => (isPost && !web ? plain(status, text) : bajaPage(r));
  if (bajaLimited(ip)) return reply('limite', 429, 'rate');
  const token = (url.searchParams.get('t') || '').trim();
  if (!UUID_RE.test(token)) return reply('invalido', 404, 'invalid');
  if (!isPost) return redirect(`t=${encodeURIComponent(token)}`);
  try {
    const { data, error } = await admin.rpc('difusion_baja_token', { p_token: token });
    if (error) throw error;
    if (data === 'invalido') return reply('invalido', 404, 'invalid');
    try { await admin.from('difusion_eventos').insert({ tipo: 'baja_enlace', detalle: { resultado: data, via: web ? 'boton_web' : 'one-click' } }); } catch { /* solo registro */ }
    return reply('ok', 200, 'ok');
  } catch (e) {
    console.error('baja_failed', (e as Error)?.message || e);
    return reply('error', 503, 'error');
  }
}

// ---------- Webinar ----------
const webinarLink = (token: string) => `${WEBINAR_URL}#a=${token}`;
const clientIp = (r: Request) => r.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

/** GET de la lista HLS o de la clave. Safari las pide sin Origin, asi que manda el token personal. */
async function handleWebinarMedia(request: Request, url: URL, what: 'lista' | 'clave'): Promise<Response> {
  const origin = request.headers.get('origin');
  const h: Record<string, string> = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'Vary': 'Origin' };
  if (origin && ALLOWED_ORIGINS.has(origin)) h['Access-Control-Allow-Origin'] = origin;
  const fail = (status: number) => new Response(null, { status, headers: h });
  if (request.method !== 'GET' && request.method !== 'HEAD') return fail(405);
  if (origin && !ALLOWED_ORIGINS.has(origin)) return fail(403);
  if (webinarLimited(clientIp(request))) return fail(429);
  const token = (url.searchParams.get('t') || '').trim();
  if (!UUID_RE.test(token)) return fail(403);
  const { data, error } = await admin.rpc('webinar_medio', { p_token: token });
  if (error) { console.error('webinar_medio_failed', error.message); return fail(503); }
  const m = data as { duracion_s: number; trozo_s: number; base_url: string; clave: string } | null;
  if (!m) return fail(403);
  if (what === 'clave') {
    const bytes = Uint8Array.from(m.clave.match(/../g)!.map((x) => parseInt(x, 16)));
    return new Response(bytes, { headers: { ...h, 'Content-Type': 'application/octet-stream' } });
  }
  const n = Math.ceil(m.duracion_s / m.trozo_s);
  const lines = ['#EXTM3U', '#EXT-X-VERSION:3', `#EXT-X-TARGETDURATION:${m.trozo_s}`, '#EXT-X-MEDIA-SEQUENCE:0', '#EXT-X-PLAYLIST-TYPE:VOD',
    `#EXT-X-KEY:METHOD=AES-128,URI="${BAJA_ENDPOINT}?action=webinar_clave&t=${token}",IV=0x${'0'.repeat(32)}`]; // ffmpeg cifra todos los trozos con IV 0
  for (let i = 0; i < n; i++) {
    const d = i === n - 1 ? m.duracion_s - i * m.trozo_s : m.trozo_s;
    lines.push(`#EXTINF:${d.toFixed(3)},`, `${m.base_url}s${String(i).padStart(3, '0')}.ts`);
  }
  lines.push('#EXT-X-ENDLIST', '');
  return new Response(lines.join('\n'), { headers: { ...h, 'Content-Type': 'application/vnd.apple.mpegurl' } });
}

/** Abrir el enlace personal o anotar el progreso. */
async function webinarAction(action: string, o: Record<string, unknown>, origin: string) {
  const token = str(o.token);
  if (!UUID_RE.test(token)) return json({ ok: false, estado: 'invalido' }, 200, origin);
  let data: unknown, error: { message: string } | null;
  if (action === 'webinar_entrar') ({ data, error } = await admin.rpc('webinar_entrar', { p_token: token }));
  else {
    const tramos = str(o.tramos);
    if (!/^[01]{0,2000}$/.test(tramos)) throw new Bad('tramos');
    const pos = Number(o.posicion_s);
    ({ data, error } = await admin.rpc('webinar_progreso', { p_token: token, p_tramos: tramos, p_posicion: Number.isFinite(pos) ? Math.min(Math.max(Math.round(pos), 0), 100_000) : 0 }));
  }
  if (error) throw new Error(error.message);
  const d = data as { estado?: string };
  return json({ ok: d?.estado === 'ok', ...d }, 200, origin);
}

const leadId = (data: unknown): number | null => {
  const id = Number((data as { id?: unknown } | null)?.id);
  return Number.isFinite(id) ? id : null;
};

Deno.serve(async (request) => {
  const url = new URL(request.url);
  const get = url.searchParams.get('action');
  if (get === 'baja') return handleBaja(request, url);
  if (get === 'webinar_lista' || get === 'webinar_clave') return handleWebinarMedia(request, url, get === 'webinar_lista' ? 'lista' : 'clave');
  const origin = request.headers.get('origin');
  if (request.method === 'OPTIONS') {
    if (!origin || !ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: {
      'Access-Control-Allow-Origin': origin, 'Vary': 'Origin',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
      'Access-Control-Max-Age': '86400' } });
  }
  if (request.method !== 'POST') return json({ error: 'method' }, 405, origin);
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return json({ error: 'origin' }, 403, origin);
  const ip = clientIp(request);

  let o: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 8000) return json({ error: 'size' }, 413, origin);
    o = JSON.parse(text);
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error();
  } catch { return json({ error: 'json' }, 400, origin); }
  // El webinar avisa cada 30 s: lleva su propio limite para no gastar el de los formularios.
  const webinarPing = o.action === 'webinar_entrar' || o.action === 'webinar_progreso';
  if (webinarPing ? webinarLimited(ip) : limited(ip)) return json({ error: 'rate' }, 429, origin);

  // Trampa para bots: si se rellena el campo oculto, se responde como si todo fuera bien y no se guarda nada.
  if (str(o.web)) return json({ ok: true }, 200, origin);

  try {
    const action = str(o.action);
    if (webinarPing) return await webinarAction(action, o, origin);

    if (action === 'webinar_registro') {
      const p = {
        email: email(o),
        alias: req(o, 'alias', 2, 40),
        main_platform: oneOf(o, 'main_platform', PLATFORMS),
        live_experience: oneOf(o, 'live_experience', EXPERIENCE),
        ...common(o),
      };
      const { data, error } = await admin.rpc('webinar_registrar', { p });
      if (error) throw error;
      const r = data as { nuevo: boolean; enviar: boolean; caducado: boolean; token: string; alias: string; caduca_at: string };
      await afterWrite('webinar', r.enviar, leadId(data), p, (unsub) =>
        Promise.resolve(webinarEmail({ alias: r.alias, accessUrl: webinarLink(r.token), until: r.caduca_at, unsubscribeUrl: unsub })));
      // El token solo se devuelve a quien se registra por primera vez; a un correo ya registrado le llega por correo.
      return json({ ok: true, nuevo: r.nuevo, caducado: r.caducado, token: r.nuevo ? r.token : null }, 200, origin);
    }

    if (action === 'apply') {
      const p = {
        email: email(o),
        alias: req(o, 'alias', 2, 40),
        country: req(o, 'country', 2, 56),
        main_platform: oneOf(o, 'main_platform', PLATFORMS),
        profile_url: httpsUrl(o, 'profile_url'),
        followers_range: oneOf(o, 'followers_range', FOLLOWERS),
        live_experience: oneOf(o, 'live_experience', EXPERIENCE),
        weekly_hours: oneOf(o, 'weekly_hours', HOURS),
        content_type: oneOf(o, 'content_type', CONTENT),
        pitch: req(o, 'pitch', 20, 600),
        ...common(o),
      };
      const { data, error } = await admin.rpc('upsert_creator_application', { p });
      if (error) throw error;
      await afterWrite('creator', data?.updated !== true, leadId(data), p, async (unsub) =>
        creatorEmail({ alias: p.alias, files: await signedForEmail(['usuarios', 'studio']), unsubscribeUrl: unsub }));
      return json({ ok: true, updated: data?.updated === true }, 200, origin);
    }

    if (action === 'download') {
      const kind = str(o.kind);
      const docsIn = Array.isArray(o.docs) ? o.docs.map(String) : [];
      if (kind === 'community') {
        const docs = [...new Set(docsIn)].filter((d) => d === 'usuarios' || d === 'studio');
        if (!docs.length || docs.length !== new Set(docsIn).size) throw new Bad('docs');
        const p = {
          email: email(o),
          profile: oneOf(o, 'profile', PROFILES),
          main_platform: oneOf(o, 'main_platform', PLATFORMS, true),
          followers_range: oneOf(o, 'followers_range', FOLLOWERS, true),
          country: opt(o, 'country', 56),
          docs,
          ...common(o),
        };
        if (p.country && p.country.length < 2) throw new Bad('country');
        const { data, error } = await admin.rpc('upsert_lead_community', { p });
        if (error) throw error;
        await afterWrite('community', data?.repeat !== true, leadId(data), p, async (unsub) =>
          communityEmail({ profile: p.profile as string, files: await signedForEmail(docs as DocKey[]), unsubscribeUrl: unsub }));
        return json({ ok: true, repeat: data?.repeat === true, files: await signed(docs) }, 200, origin);
      }
      if (kind === 'investor') {
        if (docsIn.length !== 1 || docsIn[0] !== 'inversores') throw new Bad('docs');
        const p = {
          email: email(o),
          full_name: req(o, 'full_name', 2, 80),
          organization: opt(o, 'organization', 100),
          job_title: opt(o, 'job_title', 80),
          investor_type: oneOf(o, 'investor_type', INVESTOR_TYPES),
          ticket_range: oneOf(o, 'ticket_range', TICKETS),
          interest: oneOf(o, 'interest', INTERESTS),
          country: req(o, 'country', 2, 56),
          linkedin_url: httpsUrl(o, 'linkedin_url', /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\//),
          message: opt(o, 'message', 600),
          ...common(o),
        };
        const { data, error } = await admin.rpc('upsert_lead_investor', { p });
        if (error) throw error;
        await afterWrite('investor', data?.repeat !== true, leadId(data), p, async (unsub) =>
          investorEmail({ fullName: p.full_name, organization: p.organization, files: await signedForEmail(['inversores']), unsubscribeUrl: unsub }));
        return json({ ok: true, repeat: data?.repeat === true, files: await signed(['inversores']) }, 200, origin);
      }
      throw new Bad('kind');
    }
    throw new Bad('action');
  } catch (e) {
    if (e instanceof Bad) return json({ error: 'invalid', field: e.field }, 422, origin);
    console.error('landing_error', (e as Error)?.message || e);
    return json({ error: 'server' }, 500, origin);
  }
});
