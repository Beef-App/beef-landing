// BEEF landing: candidaturas de creadores y descargas de presentaciones a cambio de datos.
// Publica (sin JWT): valida todo aqui y escribe con la clave de servicio mediante funciones SQL.
// Tras guardar un registro NUEVO envia un correo de bienvenida por Gmail SMTP (465) en segundo plano.
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6.9.16';
import { creatorEmail, communityEmail, investorEmail, CONTACT_EMAIL, type DocKey, type Email } from './emails.ts';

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
type MailKind = 'creator' | 'community' | 'investor';
const LEAD_TABLE: Record<MailKind, string> = {
  creator: 'creator_applications',
  community: 'leads_community',
  investor: 'leads_investors',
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

async function sendWelcome(kind: MailKind, leadId: number | null, to: string, build: () => Promise<Email>) {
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
      headers: { 'List-Unsubscribe': `<mailto:${CONTACT_EMAIL}?subject=BAJA>` },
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

const leadId = (data: unknown): number | null => {
  const id = Number((data as { id?: unknown } | null)?.id);
  return Number.isFinite(id) ? id : null;
};

Deno.serve(async (request) => {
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
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json({ error: 'rate' }, 429, origin);

  let o: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 8000) return json({ error: 'size' }, 413, origin);
    o = JSON.parse(text);
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error();
  } catch { return json({ error: 'json' }, 400, origin); }

  // Trampa para bots: si se rellena el campo oculto, se responde como si todo fuera bien y no se guarda nada.
  if (str(o.web)) return json({ ok: true }, 200, origin);

  try {
    const action = str(o.action);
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
      if (data?.updated !== true) {
        background(sendWelcome('creator', leadId(data), p.email, async () =>
          creatorEmail({ alias: p.alias, files: await signedForEmail(['usuarios', 'studio']) })));
      }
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
        if (data?.repeat !== true) {
          background(sendWelcome('community', leadId(data), p.email, async () =>
            communityEmail({ profile: p.profile as string, files: await signedForEmail(docs as DocKey[]) })));
        }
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
        if (data?.repeat !== true) {
          background(sendWelcome('investor', leadId(data), p.email, async () =>
            investorEmail({ fullName: p.full_name, organization: p.organization, files: await signedForEmail(['inversores']) })));
        }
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
