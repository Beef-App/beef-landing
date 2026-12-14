// BEEF · lista de difusion: tarea automatica (pg_cron cada 10 min → pg_net → esta funcion, verify_jwt = true).
// a) BAJA por respuesta: lee por IMAP los correos NO LEIDOS de los ultimos 14 dias en INBOX de launch.beefapp@gmail.com;
//    si el asunto o las primeras lineas dicen BAJA y el remitente esta en la lista, lo da de baja (via 'respuesta'),
//    pone la etiqueta «BEEF/Bajas procesadas», lo marca como leido y envia UNA confirmacion. Remitentes desconocidos: no se tocan.
// b) Cola de envios (public.difusion_envios): 'prueba' → solo a launch.beefapp@gmail.com con [PRUEBA]; 'enviar' → a los
//    contactos activos con consentimiento, como mucho 80 por pasada y 400 cada 24 h, sin repetir nunca (difusion_entregas).
// Las dos partes son independientes: si una falla, la otra sigue. Presupuesto de tiempo: ~50 s por pasada.
// Autorizacion: cabecera x-difusion-secret (secreto en Vault, comprobado con difusion_cron_ok) o la clave de servicio.
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6.9.16';
import { ImapFlow } from 'npm:imapflow@2.12.4';
import PostalMime from 'npm:postal-mime@4.2.1';
import { difusionEmail, bajaConfirmadaEmail, CONTACT_EMAIL, type Email } from '../landing/emails.ts';

const BAJA_ENDPOINT = 'https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/landing';
const unsubscribeUrl = (token: string) => `${BAJA_ENDPOINT}?action=baja&t=${encodeURIComponent(token)}`;
// En las pruebas el enlace de baja es de ejemplo: abre la pagina de «enlace no valido» y no da de baja a nadie.
const SAMPLE_TOKEN = '00000000-0000-0000-0000-000000000000';
const FROM = `BEEF <${CONTACT_EMAIL}>`;
const LABEL = 'BEEF/Bajas procesadas';
const TEST_PREFIX = '[PRUEBA-BAJA]';
const PER_RUN = 80;
const PER_DAY = 400;
const BUDGET_MS = 50_000;
const IMAP_MS = 22_000;

const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

/** Quita direcciones de correo de cualquier texto que vaya a registros. */
const clean = (v: unknown, max = 300) =>
  String((v as Error)?.message || v || '').replace(/[^\s<>"'@]+@[^\s<>"'@]+/g, '[correo]').slice(0, max);

async function evento(tipo: string, detalle: Record<string, unknown>) {
  try {
    const { error } = await admin.from('difusion_eventos').insert({ tipo, detalle });
    if (error) console.error('evento_failed', error.message);
  } catch (e) { console.error('evento_failed', clean(e)); }
}

async function logEmail(kind: 'difusion_prueba' | 'baja_confirmada', table: 'difusion' | 'difusion_envios', id: number | null, status: 'sent' | 'failed' | 'skipped', error?: string) {
  try {
    const { error: e } = await admin.from('email_log').insert({ kind, lead_table: table, lead_id: id, status, error: error ? clean(error) : null });
    if (e) console.error('email_log_failed', e.message);
  } catch (e) { console.error('email_log_failed', clean(e)); }
}

function gmail() {
  const user = Deno.env.get('GMAIL_USER');
  const pass = Deno.env.get('GMAIL_APP_PASSWORD');
  if (!user || !pass) return null;
  return { user: user.trim().toLowerCase(), pass: pass.replace(/\s+/g, '') };
}

function smtp(cred: { user: string; pass: string }) {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true, pool: true, maxConnections: 1, maxMessages: 100,
    auth: { user: cred.user, pass: cred.pass },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
  });
}
type Transport = ReturnType<typeof smtp>;

function headersFor(unsub: string) {
  return {
    'List-Unsubscribe': `<${unsub}>, <mailto:${CONTACT_EMAIL}?subject=BAJA>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
}

async function send(t: Transport, to: string, m: Email, unsub: string | null, subjectPrefix = '') {
  await t.sendMail({
    from: FROM, replyTo: CONTACT_EMAIL, to,
    subject: subjectPrefix + m.subject, text: m.text, html: m.html,
    headers: unsub ? headersFor(unsub) : {},
  });
}

// ---------- a) BAJA por respuesta (IMAP) ----------

const norm = (s: string) => s.normalize('NFD').replace(/\p{M}+/gu, '').toUpperCase();
/** «BAJA» como palabra completa, sin importar mayusculas ni tildes («baja.», «Baja por favor», «darme de baja»). */
export const saysBaja = (s: string) => /(^|[^\p{L}\p{N}_])BAJA(?![\p{L}\p{N}_])/u.test(norm(s));

/** Primeras lineas escritas por la persona: sin citas («>») y cortando en «El ... escribio:» / «On ... wrote:». */
export function firstLines(text: string, n = 6): string {
  const out: string[] = [];
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    const l = raw.trim();
    if (/^(el|on)\b.*(escribi[oó]|wrote)\s*:?\s*$/i.test(l)) break;
    if (/^-{2,}\s*(original message|mensaje original|forwarded message|mensaje reenviado)/i.test(l)) break;
    if (/^(de|from)\s*:/i.test(l) && out.length) break;
    if (!l || l.startsWith('>')) continue;
    out.push(l);
    if (out.length >= n) break;
  }
  return out.join('\n');
}

function headerValue(raw: string, name: string): string {
  const unfolded = raw.replace(/\r?\n[ \t]+/g, ' ');
  const m = unfolded.match(new RegExp(`^${name}:\\s*(.*)$`, 'im'));
  return m ? m[1].trim() : '';
}

const isAuto = (h: string) => {
  const auto = headerValue(h, 'auto-submitted').toLowerCase();
  const prec = headerValue(h, 'precedence').toLowerCase();
  return (auto && auto !== 'no') || !!headerValue(h, 'x-autoreply') || !!headerValue(h, 'x-autorespond') ||
    prec === 'auto_reply' || prec === 'bulk' || prec === 'junk' || prec === 'list';
};

interface Found { uid: number; addr: string }

async function processBajas(cred: { user: string; pass: string }, t: Transport, state: { client?: ImapFlow }) {
  const stats = { revisados: 0, con_baja: 0, bajas: 0, ya_baja: 0, desconocidos: 0, propios: 0, automaticos: 0, confirmaciones: 0, errores: 0 };
  const client = new ImapFlow({
    host: 'imap.gmail.com', port: 993, secure: true,
    auth: { user: cred.user, pass: cred.pass }, logger: false,
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
  });
  state.client = client;
  await client.connect();
  const lock = await client.getMailboxLock('INBOX');
  try {
    const since = new Date(Date.now() - 14 * 86_400_000);
    const uids = ((await client.search({ seen: false, since }, { uid: true })) || []) as number[];
    const pick = uids.slice(-150); // los mas recientes
    const candidates: Found[] = [];
    if (pick.length) {
      // Primero se descarga todo (sin marcar como leido: BODY.PEEK); dentro del bucle de fetch no se pueden lanzar otros comandos.
      const msgs = await client.fetchAll(pick, { uid: true, envelope: true, headers: ['auto-submitted', 'precedence', 'x-autoreply', 'x-autorespond'], source: { maxLength: 200_000 } }, { uid: true });
      for (const m of msgs) {
        stats.revisados++;
        const from = (m.envelope?.from?.[0]?.address || '').trim().toLowerCase();
        const subject = m.envelope?.subject || '';
        let addr = from;
        if (from === cred.user) {
          // Mensajes propios: se ignoran salvo la autoprueba «[PRUEBA-BAJA]», que usa la direccion de Reply-To.
          if (!subject.trim().startsWith(TEST_PREFIX)) { stats.propios++; continue; }
          addr = (m.envelope?.replyTo?.[0]?.address || '').trim().toLowerCase();
          if (!addr || addr === cred.user) { stats.propios++; continue; }
        }
        if (!addr) continue;
        const h = m.headers ? new TextDecoder().decode(m.headers) : '';
        if (isAuto(h)) { stats.automaticos++; continue; }
        let body = '';
        try {
          const parsed = await PostalMime.parse(m.source as Uint8Array);
          body = parsed.text || (parsed.html || '').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<br\s*\/?>|<\/p>|<\/div>/gi, '\n').replace(/<[^>]+>/g, ' ');
        } catch { /* sin cuerpo legible: solo cuenta el asunto */ }
        if (!saysBaja(subject) && !saysBaja(firstLines(body))) continue;
        stats.con_baja++;
        candidates.push({ uid: m.uid, addr });
      }
    }

    let labelReady = false;
    for (const c of candidates) {
      try {
        const { data, error } = await admin.rpc('difusion_baja_email', { p_email: c.addr, p_via: 'respuesta' });
        if (error) throw error;
        const r = data as { result: string; id?: number; email?: string };
        if (r.result === 'desconocido') { stats.desconocidos++; continue; } // no se toca: sigue sin leer
        if (r.result === 'ya') { stats.ya_baja++; continue; }               // ya estaba de baja: no se toca
        stats.bajas++;
        if (!labelReady) {
          try {
            const list = await client.list();
            if (!list.some((b) => b.path === LABEL)) await client.mailboxCreate(LABEL);
          } catch (e) { console.error('label_create', clean(e)); }
          labelReady = true;
        }
        try { await client.messageFlagsAdd(String(c.uid), [LABEL], { uid: true, useLabels: true }); } catch (e) { stats.errores++; console.error('label_add', clean(e)); }
        try { await client.messageFlagsAdd(String(c.uid), ['\\Seen'], { uid: true }); } catch (e) { stats.errores++; console.error('seen_add', clean(e)); }
        // Una sola confirmacion (mensaje de servicio) a la direccion de la lista.
        try {
          await send(t, r.email || c.addr, bajaConfirmadaEmail(), null);
          stats.confirmaciones++;
          await logEmail('baja_confirmada', 'difusion', r.id ?? null, 'sent');
        } catch (e) {
          stats.errores++;
          await logEmail('baja_confirmada', 'difusion', r.id ?? null, 'failed', clean(e));
        }
      } catch (e) {
        stats.errores++;
        console.error('baja_respuesta', clean(e));
      }
    }
  } finally {
    lock.release();
    try { await client.logout(); } catch { /* ya cerrada */ }
  }
  return stats;
}

// ---------- b) Cola de envios ----------

const isQuota = (e: unknown) => {
  const code = Number((e as { responseCode?: number })?.responseCode || 0);
  const msg = String((e as Error)?.message || e);
  return (code >= 400 && code < 500) || /5\.4\.5|daily user sending limit|quota|rate limit|too many|ETIMEDOUT|ECONNECTION|ESOCKET/i.test(msg);
};

async function processQueue(t: Transport, deadline: number) {
  const out: Record<string, unknown> = { pruebas: 0 };

  // Pruebas: solo a launch.beefapp@gmail.com y vuelven a 'borrador'.
  const { data: pruebas, error: pe } = await admin.from('difusion_envios').select('id, asunto, html, texto').eq('estado', 'prueba').order('id').limit(3);
  if (pe) throw pe;
  for (const p of pruebas || []) {
    const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const { data: claimed } = await admin.from('difusion_envios').update({ estado: 'borrador' }).eq('id', p.id).eq('estado', 'prueba').select('id');
    if (!claimed?.length) continue;
    try {
      const unsub = unsubscribeUrl(SAMPLE_TOKEN);
      await send(t, CONTACT_EMAIL, difusionEmail({ asunto: p.asunto, html: p.html, texto: p.texto, unsubscribeUrl: unsub }), unsub, '[PRUEBA] ');
      await admin.from('difusion_envios').update({ notas: `Prueba enviada a ${CONTACT_EMAIL} el ${stamp} UTC.` }).eq('id', p.id);
      await logEmail('difusion_prueba', 'difusion_envios', p.id, 'sent');
      out.pruebas = (out.pruebas as number) + 1;
    } catch (e) {
      await admin.from('difusion_envios').update({ notas: `La prueba fallo el ${stamp} UTC: ${clean(e, 200)}` }).eq('id', p.id);
      await logEmail('difusion_prueba', 'difusion_envios', p.id, 'failed', clean(e));
    }
  }

  // Envio real: uno cada vez, el mas antiguo.
  const { data: envs, error: ee } = await admin.from('difusion_envios').select('id, asunto, html, texto, estado').in('estado', ['enviar', 'enviando']).order('id').limit(1);
  if (ee) throw ee;
  const env = envs?.[0];
  if (!env) return out;
  if (env.estado === 'enviar') {
    const { data: started } = await admin.from('difusion_envios').update({ estado: 'enviando', started_at: new Date().toISOString() }).eq('id', env.id).eq('estado', 'enviar').select('id');
    if (!started?.length) return out;
  }

  const since = new Date(Date.now() - 86_400_000).toISOString();
  const { count: last24 } = await admin.from('difusion_entregas').select('id', { count: 'exact', head: true }).gte('sent_at', since).in('status', ['sent', 'sending']);
  const room = Math.max(0, Math.min(PER_RUN, PER_DAY - (last24 || 0)));
  const stats = { envio: env.id, reservados: 0, enviados: 0, fallidos: 0, liberados: 0, limite_diario: room === 0, parado: '' };
  if (room > 0) {
    const { data: batch, error: re } = await admin.rpc('difusion_reservar', { p_envio: env.id, p_limit: room });
    if (re) throw re;
    const list = (batch || []) as { difusion_id: number; email: string; token: string }[];
    stats.reservados = list.length;
    let i = 0;
    for (; i < list.length; i++) {
      if (Date.now() > deadline) { stats.parado = 'tiempo'; break; }
      if (i > 0 && i % 10 === 0) {
        const { data: cur } = await admin.from('difusion_envios').select('estado').eq('id', env.id).single();
        if (cur?.estado !== 'enviando') { stats.parado = 'estado_' + (cur?.estado || '?'); break; }
      }
      const c = list[i];
      const unsub = unsubscribeUrl(c.token);
      try {
        await send(t, c.email, difusionEmail({ asunto: env.asunto, html: env.html, texto: env.texto, unsubscribeUrl: unsub }), unsub);
        const now = new Date().toISOString();
        await admin.from('difusion_entregas').update({ status: 'sent', sent_at: now }).eq('envio_id', env.id).eq('difusion_id', c.difusion_id);
        await admin.from('difusion').update({ last_broadcast_at: now }).eq('id', c.difusion_id);
        stats.enviados++;
      } catch (e) {
        if (isQuota(e)) {
          // Limite de Gmail o fallo de conexion: se libera y se reintenta en otra pasada.
          await admin.from('difusion_entregas').delete().eq('envio_id', env.id).eq('difusion_id', c.difusion_id).eq('status', 'sending');
          stats.liberados++;
          stats.parado = 'gmail: ' + clean(e, 120);
          i++;
          break;
        }
        await admin.from('difusion_entregas').update({ status: 'failed', error: clean(e) }).eq('envio_id', env.id).eq('difusion_id', c.difusion_id);
        stats.fallidos++;
      }
    }
    // Lo reservado y no intentado se libera para la siguiente pasada.
    const rest = list.slice(i).map((c) => c.difusion_id);
    if (rest.length) {
      await admin.from('difusion_entregas').delete().eq('envio_id', env.id).eq('status', 'sending').in('difusion_id', rest);
      stats.liberados += rest.length;
    }
  }
  const { data: cierre } = await admin.rpc('difusion_envio_cerrar', { p_envio: env.id });
  out.envio = { ...stats, cierre };
  return out;
}

// ---------- Entrada ----------

function withTimeout<T>(p: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    p.finally(() => clearTimeout(timer)),
    new Promise<T>((_, reject) => { timer = setTimeout(() => { onTimeout(); reject(new Error('timeout')); }, ms); }),
  ]);
}

async function authorized(request: Request): Promise<boolean> {
  const srk = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (srk && request.headers.get('authorization') === `Bearer ${srk}`) return true;
  const secret = request.headers.get('x-difusion-secret') || '';
  if (secret.length < 32) return false;
  const { data, error } = await admin.rpc('difusion_cron_ok', { p_secret: secret });
  return !error && data === true;
}

Deno.serve(async (request) => {
  const t0 = Date.now();
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!(await authorized(request))) return json({ error: 'unauthorized' }, 401);

  const cred = gmail();
  if (!cred) {
    await evento('error', { fase: 'config', error: 'email_not_configured' });
    return json({ error: 'email_not_configured' }, 500);
  }
  const t = smtp(cred);
  const result: Record<string, unknown> = {};

  // a) Bajas por respuesta (con su propio limite de tiempo; si falla, los envios siguen).
  const imapState: { client?: ImapFlow } = {};
  try {
    const s = await withTimeout(processBajas(cred, t, imapState), IMAP_MS, () => { try { imapState.client?.close(); } catch { /* */ } });
    result.bajas = s;
    if (s.con_baja || s.errores) await evento('bajas_respuesta', s);
  } catch (e) {
    result.bajas = { error: clean(e, 160) };
    await evento('error', { fase: 'imap', error: clean(e, 200) });
  }

  // b) Cola de envios (si falla, no afecta a las bajas ya hechas).
  try {
    const q = await processQueue(t, t0 + BUDGET_MS - 3_000);
    result.envios = q;
    if ((q.pruebas as number) > 0 || q.envio) await evento('envios', q);
  } catch (e) {
    result.envios = { error: clean(e, 160) };
    await evento('error', { fase: 'envios', error: clean(e, 200) });
  } finally {
    try { t.close(); } catch { /* */ }
  }

  result.ms = Date.now() - t0;
  return json(result);
});
