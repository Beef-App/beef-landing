// BEEF landing: correos automaticos de bienvenida ("infografia" en HTML apto para correo).
// Modulo puro: no envia nada, no lee secretos y no depende de Deno. Devuelve {subject, preheader, html, text}.
// Lo usan la funcion landing (bienvenida) y la funcion difusion (envios de la lista y confirmacion de baja).
// Reglas: tablas + CSS en linea, sin JS, sin fuentes externas, sin imagenes de fondo, ancho maximo 600 px.
// Todo valor que viene del usuario pasa por esc() en el HTML y por oneLine() en el asunto.

export const SITE = 'https://beef-app.github.io/beef-landing';
export const LOGO_URL = `${SITE}/assets/beef-logo-192.png`;
export const PRODUCT_URL = `${SITE}/producto.html`;
export const APPLY_URL = `${SITE}/#candidatura`;
export const PRIVACY_URL = `${SITE}/privacidad.html`;
export const WEBINAR_URL = `${SITE}/webinar.html`;
/** Duracion del webinar y dias de acceso: si cambian, cambialos tambien en webinar.html y en webinar_videos. */
export const WEBINAR_MIN = 36;
export const WEBINAR_DAYS = 7;
export const CONTACT_EMAIL = 'launch.beefapp@gmail.com';
export const LINK_DAYS = 7;

// Redes: Instagram @beefapp.live y TikTok @beefapp.live (TikTok cambiado el 16/12/2026; antes @beef.app).
export const INSTAGRAM_HANDLE = 'beefapp.live';
export const TIKTOK_HANDLE = 'beefapp.live';

export interface Social { name: string; handle: string; url: string }
export function socials(): Social[] {
  const list: Social[] = [
    { name: 'Instagram', handle: '@' + INSTAGRAM_HANDLE, url: `https://www.instagram.com/${INSTAGRAM_HANDLE}/` },
  ];
  const tk = TIKTOK_HANDLE.trim().replace(/^@/, '');
  if (tk) list.push({ name: 'TikTok', handle: '@' + tk, url: `https://www.tiktok.com/@${tk}` });
  return list;
}

export type DocKey = 'usuarios' | 'studio' | 'inversores';
export interface DocLink { doc: DocKey; url: string }
export interface Email { subject: string; preheader: string; html: string; text: string }

const DOC_INFO: Record<DocKey, { title: string; desc: string; cta: string }> = {
  usuarios: {
    title: 'BEEF · versión usuarios y creadores',
    desc: 'Qué es BEEF, cómo se juega y los formatos.',
    cta: 'Descargar la presentación',
  },
  studio: {
    title: 'BEEF COOK STUDIO para creadores',
    desc: 'La app de apoyo para creadores: estadísticas, LIVE Control Room y gestor financiero.',
    cta: 'Descargar Cook Studio',
  },
  inversores: {
    title: 'BEEF · versión inversores y partners',
    desc: 'Producto, modelo, estado real y riesgos.',
    cta: 'Descargar la presentación (PDF)',
  },
};

// ---------- utilidades ----------

export function esc(v: unknown): string {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Para asuntos y texto plano: sin saltos ni caracteres de control, espacios colapsados. */
export function oneLine(v: unknown, max = 80): string {
  return String(v ?? '')
    .replace(/[\x00-\x1f\x7f]+/g, ' ')
    .split(String.fromCharCode(0x2028)).join(' ')
    .split(String.fromCharCode(0x2029)).join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

const C = {
  bg: '#08080d',
  card: '#14131b',
  card2: '#1b1a24',
  line: '#2c2936',
  text: '#f4f2ee',
  muted: '#bdb9c4',
  dim: '#8f8b99',
  red: '#ff3b5c',
  violet: '#8f2cff',
  violetL: '#b98cff',
  yellow: '#ffd23f',
  green: '#2ee59d',
};
const BODY = "-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
const HEAD = "'Arial Black','Segoe UI Black','Helvetica Neue',Arial,sans-serif";

const P = (inner: string, extra = '') =>
  `<p style="margin:0 0 14px;font-family:${BODY};font-size:16px;line-height:1.55;color:${C.muted};${extra}">${inner}</p>`;
const H2 = (inner: string, color = C.text) =>
  `<h2 style="margin:0 0 12px;font-family:${HEAD};font-size:19px;line-height:1.25;font-weight:900;color:${color};">${inner}</h2>`;
const KICKER = (inner: string, color = C.violetL) =>
  `<p style="margin:0 0 8px;font-family:${BODY};font-size:12px;line-height:1.3;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${color};">${inner}</p>`;

/** Boton "a prueba de balas": celda con color + enlace con relleno y borde (Outlook pinta la celda). */
function button(href: string, label: string, variant: 'primary' | 'secondary' = 'primary', full = true): string {
  const primary = variant === 'primary';
  const bg = primary ? C.red : C.bg;
  const fg = primary ? '#08080d' : C.text;
  const border = primary ? C.red : C.violetL;
  return `<table role="presentation" border="0" cellpadding="0" cellspacing="0" ${full ? 'width="100%"' : ''} style="border-collapse:separate;${full ? 'width:100%;' : ''}">
<tr><td align="center" bgcolor="${bg}" style="border-radius:12px;background:${bg};">
<a href="${esc(href)}" target="_blank" style="display:block;padding:15px 22px;border:2px solid ${border};border-radius:12px;font-family:${HEAD};font-size:17px;line-height:1.2;font-weight:900;color:${fg};text-decoration:none;text-align:center;">${esc(label)}</a>
</td></tr></table>`;
}

/** Bloque con fondo de tarjeta. */
function card(inner: string, opts: { border?: string; bg?: string; pad?: number } = {}): string {
  const bg = opts.bg || C.card;
  const border = opts.border || C.line;
  const pad = opts.pad ?? 22;
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:separate;width:100%;">
<tr><td bgcolor="${bg}" class="pad" style="background:${bg};border:1px solid ${border};border-radius:16px;padding:${pad}px;">${inner}</td></tr></table>`;
}

/** Fila del cuerpo con margenes laterales. */
const row = (inner: string, pb = 18) =>
  `<tr><td class="px" style="padding:0 28px ${pb}px;">${inner}</td></tr>`;

/** Tarjeta de documento: chip PDF + titulo + descripcion + boton. */
function docCard(link: DocLink, variant: 'primary' | 'secondary'): string {
  const d = DOC_INFO[link.doc];
  const chip = variant === 'primary' ? C.red : C.violetL;
  return card(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td width="52" valign="top" style="padding:0 14px 14px 0;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" width="46" height="56" style="width:46px;height:56px;border:2px solid ${chip};border-radius:8px;font-family:${HEAD};font-size:12px;font-weight:900;color:${chip};">PDF</td></tr></table>
</td>
<td valign="top" style="padding:0 0 14px;">
<p style="margin:0 0 4px;font-family:${HEAD};font-size:16px;line-height:1.3;font-weight:900;color:${C.text};">${esc(d.title)}</p>
<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.45;color:${C.muted};">${esc(d.desc)}</p>
</td></tr></table>
${button(link.url, d.cta, variant)}`);
}

/** Barra de progreso: porcentaje en rojo y resto en gris. */
function progressBar(pct: number): string {
  const a = Math.max(1, Math.min(99, Math.round(pct)));
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:separate;width:100%;"><tr>
<td width="${a}%" height="10" bgcolor="${C.red}" style="height:10px;background:${C.red};border-radius:5px 0 0 5px;font-size:0;line-height:0;">&nbsp;</td>
<td width="${100 - a}%" height="10" bgcolor="${C.line}" style="height:10px;background:${C.line};border-radius:0 5px 5px 0;font-size:0;line-height:0;">&nbsp;</td>
</tr></table>`;
}

/** Medidor de CLEAN: siete estados de PRISTINE a COOKED. */
function cleanMeter(): string {
  const shades = ['#2ee59d', '#7fe08a', '#c9de6a', '#ffd23f', '#ff9a3d', '#ff5a4a', '#ff3b5c'];
  const cells = shades
    .map((s, i) => `<td width="14%" height="14" bgcolor="${s}" style="height:14px;background:${s};${i === 0 ? 'border-radius:7px 0 0 7px;' : ''}${i === 6 ? 'border-radius:0 7px 7px 0;' : ''}font-size:0;line-height:0;">&nbsp;</td>`)
    .join('');
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:2px 0;width:100%;"><tr>${cells}</tr></table>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;"><tr>
<td align="left" style="padding-top:6px;font-family:${BODY};font-size:12px;font-weight:700;letter-spacing:1px;color:${C.green};">PRISTINE</td>
<td align="center" style="padding-top:6px;font-family:${BODY};font-size:12px;color:${C.dim};">7 estados de CLEAN</td>
<td align="right" style="padding-top:6px;font-family:${BODY};font-size:12px;font-weight:700;letter-spacing:1px;color:${C.red};">COOKED</td>
</tr></table>`;
}

/** Fila de N columnas (se apilan en movil con la clase .col). */
function columns(cells: string[], gap = 8): string {
  const w = Math.floor(100 / cells.length);
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;"><tr>${cells
    .map((c, i) => `<td class="col" width="${w}%" valign="top" style="width:${w}%;padding:0 ${i === cells.length - 1 ? 0 : gap / 2}px 0 ${i === 0 ? 0 : gap / 2}px;">${c}</td>`)
    .join('')}</tr></table>`;
}

/** Ficha pequena para infografias (cifra o palabra grande + texto). */
function tile(big: string, small: string, color: string, bigSize = 26): string {
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:separate;width:100%;"><tr>
<td class="tile" bgcolor="${C.card}" align="center" valign="top" style="background:${C.card};border:1px solid ${C.line};border-top:3px solid ${color};border-radius:14px;padding:16px 8px;">
<p style="margin:0 0 6px;font-family:${HEAD};font-size:${bigSize}px;line-height:1.1;font-weight:900;color:${color};">${big}</p>
<p style="margin:0;font-family:${BODY};font-size:13px;line-height:1.35;color:${C.muted};">${small}</p>
</td></tr></table>`;
}

function guardrail(): string {
  return card(`<p style="margin:0 0 6px;font-family:${HEAD};font-size:17px;line-height:1.3;font-weight:900;color:${C.text};text-align:center;">El pique es el juego. El acoso no.</p>
<p style="margin:0;font-family:${BODY};font-size:13px;line-height:1.5;color:${C.dim};text-align:center;">Sin terceros · Reportes, pausas y revisión humana en el LIVE · Solo mayores de 18</p>`, { border: C.violet, pad: 18 });
}

function socialBlock(title: string, sub: string): string {
  const chips = socials()
    .map((s) => `<td style="padding:4px;"><a href="${esc(s.url)}" target="_blank" style="display:inline-block;padding:10px 16px;border:1px solid ${C.violetL};border-radius:999px;font-family:${BODY};font-size:15px;font-weight:700;color:${C.text};text-decoration:none;">${esc(s.name)} <span style="color:${C.violetL};">${esc(s.handle)}</span></a></td>`)
    .join('');
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td align="center">
${H2(title)}
<p style="margin:0 0 12px;font-family:${BODY};font-size:15px;line-height:1.5;color:${C.muted};">${sub}</p>
<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center"><tr>${chips}</tr></table>
</td></tr></table>`;
}

function socialText(): string {
  return socials().map((s) => `- ${s.name} ${s.handle}: ${s.url}`).join('\n');
}

interface FooterOpts { why: string; usted: boolean; disclaimer?: string; unsubscribeUrl?: string | null }

/** Frase de baja: enlace a la pagina de baja (si lo hay) y la opcion de responder BAJA. */
function stopHtml(o: FooterOpts): string {
  const b = '<strong style="color:' + C.muted + ';">BAJA</strong>';
  const a = (label: string) => `<a href="${esc(o.unsubscribeUrl)}" target="_blank" style="color:${C.violetL};text-decoration:underline;">${label}</a>`;
  if (o.unsubscribeUrl) {
    return o.usted
      ? `Si no desea recibir más correos, ${a('dese de baja aquí')} o responda a este con la palabra ${b}.`
      : `Si no quieres recibir más correos, ${a('date de baja aquí')} o responde a este con la palabra ${b}.`;
  }
  return o.usted
    ? `Si no desea recibir más correos, responda a este con la palabra ${b}.`
    : `Si no quieres recibir más correos, responde a este con la palabra ${b}.`;
}

function stopText(o: FooterOpts): string {
  if (o.unsubscribeUrl) {
    return o.usted
      ? `Si no desea recibir más correos, dese de baja en ${o.unsubscribeUrl} o responda a este con la palabra BAJA.`
      : `Si no quieres recibir más correos, date de baja en ${o.unsubscribeUrl} o responde a este con la palabra BAJA.`;
  }
  return o.usted
    ? 'Si no desea recibir más correos, responda a este con la palabra BAJA.'
    : 'Si no quieres recibir más correos, responde a este con la palabra BAJA.';
}

function footerHtml(o: FooterOpts): string {
  const s = `font-family:${BODY};font-size:12px;line-height:1.55;color:${C.dim};`;
  return `<tr><td class="px" style="padding:8px 28px 32px;border-top:1px solid ${C.line};">
${o.disclaimer ? `<p style="margin:16px 0 10px;${s}">${o.disclaimer}</p>` : ''}
<p style="margin:16px 0 10px;${s}">${o.why} ${stopHtml(o)}</p>
<p style="margin:0 0 10px;${s}">${o.usted ? 'Cómo tratamos sus datos' : 'Cómo tratamos tus datos'}: <a href="${PRIVACY_URL}" target="_blank" style="color:${C.violetL};text-decoration:underline;">aviso de privacidad</a> · Contacto: <a href="mailto:${CONTACT_EMAIL}" style="color:${C.violetL};text-decoration:underline;">${CONTACT_EMAIL}</a></p>
<p style="margin:0;${s}font-weight:700;">Solo mayores de 18.${o.usted ? '' : ' · BEEF es gratis; Beef es su moneda virtual y no es criptomoneda.'}</p>
</td></tr>`;
}

function footerText(o: FooterOpts): string {
  const strip = (h: string) => h.replace(/<[^>]+>/g, '');
  return [
    '---',
    o.disclaimer ? strip(o.disclaimer) : '',
    `${strip(o.why)} ${stopText(o)}`,
    `Aviso de privacidad: ${PRIVACY_URL}`,
    `Contacto: ${CONTACT_EMAIL}`,
    o.usted ? 'Solo mayores de 18.' : 'Solo mayores de 18. BEEF es gratis; Beef es su moneda virtual y no es criptomoneda.',
  ].filter(Boolean).join('\n');
}

const PREHEADER_PAD = '&#847;&zwnj;&nbsp;'.repeat(60);

function shell(o: { title: string; preheader: string; badge: string; rows: string; footer: string }): string {
  return `<!DOCTYPE html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>${esc(o.title)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style>
:root{color-scheme:dark light;supported-color-schemes:dark light;}
body{margin:0!important;padding:0!important;width:100%!important;background:${C.bg};}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;}
a{text-decoration:none;}
@media only screen and (max-width:620px){
  .wrap{width:100%!important;}
  .px{padding-left:16px!important;padding-right:16px!important;}
  .pad{padding:16px!important;}
  .h1{font-size:27px!important;}
  .col{display:block!important;width:100%!important;padding:0 0 8px 0!important;box-sizing:border-box;}
  .tile{padding:12px 8px!important;}
}
</style>
</head>
<body bgcolor="${C.bg}" style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:${C.bg};">${esc(o.preheader)}${PREHEADER_PAD}</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="${C.bg}" style="background:${C.bg};width:100%;">
<tr><td align="center" style="padding:20px 8px;">
<!--[if mso]><table role="presentation" width="600" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" class="wrap" width="600" border="0" cellpadding="0" cellspacing="0" bgcolor="${C.bg}" style="width:600px;max-width:600px;background:${C.bg};">
<tr><td class="px" style="padding:12px 28px 22px;">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td valign="middle" width="56"><a href="${SITE}/" target="_blank"><img src="${LOGO_URL}" width="48" height="48" alt="BEEF" style="display:block;width:48px;height:48px;border-radius:12px;"></a></td>
<td valign="middle" style="padding-left:12px;font-family:${HEAD};font-size:22px;font-weight:900;letter-spacing:1px;color:${C.text};">BEEF</td>
<td valign="middle" align="right"><span style="display:inline-block;padding:6px 10px;border:1px solid ${C.violet};border-radius:999px;font-family:${BODY};font-size:11px;font-weight:700;letter-spacing:1px;color:${C.violetL};white-space:nowrap;">${esc(o.badge)}</span></td>
</tr></table>
</td></tr>
${o.rows}
${o.footer}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body>
</html>`;
}

function h1(inner: string, color = C.text): string {
  return `<h1 class="h1" style="margin:0 0 14px;font-family:${HEAD};font-size:32px;line-height:1.12;font-weight:900;color:${color};">${inner}</h1>`;
}

const signoff = (usted: boolean) =>
  usted
    ? `<p style="margin:0;font-family:${BODY};font-size:16px;line-height:1.55;color:${C.muted};">Atentamente,<br><strong style="color:${C.text};">Equipo BEEF</strong></p>`
    : `<p style="margin:0 0 6px;font-family:${BODY};font-size:16px;line-height:1.55;color:${C.muted};">Nos vemos dentro,<br><strong style="color:${C.text};">Equipo BEEF</strong></p>
<p style="margin:0;font-family:${HEAD};font-size:15px;font-weight:900;letter-spacing:1px;color:${C.red};">NO MIRES. TIRA BEEF.</p>`;

function sortDocs(files: DocLink[], order: DocKey[]): DocLink[] {
  return order.map((k) => files.find((f) => f.doc === k)).filter((f): f is DocLink => !!f);
}

// ---------- Invitacion al webinar (va dentro de las bienvenidas a creadores) ----------
const WEBINAR_INVITE = `${WEBINAR_URL}?utm_source=correo&utm_medium=bienvenida&utm_campaign=webinar`;
const WEBINAR_TITLE = 'Te invitamos a nuestro webinar para creadores';
const WEBINAR_LEAD = `Acceso limitado. En ${WEBINAR_MIN} minutos aprendes lo que necesitas saber sobre BEEF: cómo se juega un directo, los formatos, Cook Studio y quién manda en tu LIVE.`;
const WEBINAR_HOW = `Rellenas un formulario corto y lo ves cuando quieras durante ${WEBINAR_DAYS} días. Está grabado.`;
function webinarInvite(): string {
  return card(`${KICKER('Webinar · acceso limitado', C.yellow)}
${H2(WEBINAR_TITLE)}
${P(WEBINAR_LEAD, 'font-size:15px;')}
${button(WEBINAR_INVITE, 'Quiero ver el webinar', 'primary')}
<p style="margin:10px 0 0;font-family:${BODY};font-size:13px;line-height:1.5;color:${C.dim};">${WEBINAR_HOW}</p>`, { border: C.yellow, bg: C.card2 });
}
const webinarInviteText = () => [WEBINAR_TITLE.toUpperCase(), WEBINAR_LEAD, WEBINAR_HOW, `Quiero ver el webinar: ${WEBINAR_INVITE}`, ''];

// ---------- D. Webinar: enlace personal tras rellenar el formulario ----------
export function webinarEmail(input: { alias: string; accessUrl: string; until: string; unsubscribeUrl?: string | null }): Email {
  const alias = oneLine(input.alias, 40) || 'Hola';
  const d = new Date(input.until);
  const until = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(d);
  const subject = `${alias}, tu acceso al webinar de BEEF`;
  const preheader = `Tu enlace personal funciona hasta el ${until} (hora peninsular española).`;
  const items = ['Por qué el pique engancha y cómo usarlo a tu favor', 'Un directo en BEEF, minuto a minuto', 'BATTLE, EL RING y EL SOBRE', 'COOK STUDIO, tu cocina', 'Seguridad: quién manda en tu LIVE', 'La escaleta de tu primer directo', 'Lo que todavía está apagado, sin maquillaje'];
  const lead = `Son ${WEBINAR_MIN} minutos, con siete ejercicios cortos. Ten a mano papel y boli. Puedes parar y seguir luego por donde lo dejaste.`;
  const rows = [
    row(`${KICKER('Webinar para creadores', C.red)}
${h1(`${esc(alias)}, ya puedes entrar.`)}
${P(lead)}`, 10),
    row(`${button(input.accessUrl, 'Ver el webinar', 'primary')}
<p style="margin:10px 0 0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.dim};">Disponible hasta el <strong style="color:${C.text};">${esc(until)}</strong> (hora peninsular española). El enlace es personal: no lo compartas, porque guarda por dónde vas.</p>`, 26),
    row(card(`${KICKER('Lo que vas a aprender')}
${items.map((x, i) => `<p style="margin:0 0 ${i === items.length - 1 ? 0 : 8}px;font-family:${BODY};font-size:15px;line-height:1.45;color:${C.muted};"><strong style="color:${C.yellow};">${i + 1}.</strong> ${esc(x)}</p>`).join('\n')}`)),
    row(card(`${H2('¿Quieres estar entre los 100 primeros?')}
${P('Buscamos 100 creadores para la beta. Puedes enviar tu candidatura antes o después de verlo.', 'font-size:15px;')}
${button(APPLY_URL, 'Optar a THE FIRST 100', 'secondary', false)}
<p style="margin:10px 0 0;font-family:${BODY};font-size:13px;line-height:1.5;color:${C.dim};">Ver el webinar no garantiza la plaza.</p>`, { border: C.violet, bg: C.card2 }), 24),
    row(guardrail(), 24),
    row(signoff(false), 26),
  ].join('\n');
  const why = 'Recibes este correo porque pediste acceso al webinar para creadores en la web de BEEF.';
  const html = shell({ title: subject, preheader, badge: 'WEBINAR · +18', rows, footer: footerHtml({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }) });
  const text = [
    `${alias}, ya puedes entrar.`, '', lead, '',
    `Ver el webinar: ${input.accessUrl}`,
    `Disponible hasta el ${until} (hora peninsular española). El enlace es personal: no lo compartas, porque guarda por dónde vas.`, '',
    'LO QUE VAS A APRENDER', ...items.map((x, i) => `${i + 1}. ${x}`), '',
    '¿QUIERES ESTAR ENTRE LOS 100 PRIMEROS?', `Optar a THE FIRST 100: ${APPLY_URL}`, 'Ver el webinar no garantiza la plaza.', '',
    'El pique es el juego. El acoso no.', '', 'Nos vemos dentro,', 'Equipo BEEF', 'NO MIRES. TIRA BEEF.', '',
    footerText({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  ].join('\n');
  return { subject, preheader, html, text };
}

// ---------- A. Creador: candidatura nueva a THE FIRST 100 ----------

export function creatorEmail(input: { alias: string; files: DocLink[]; unsubscribeUrl?: string | null }): Email {
  const alias = oneLine(input.alias, 40) || 'Hola';
  const a = esc(alias);
  const files = sortDocs(input.files, ['usuarios', 'studio']);
  const subject = `${alias}, tu candidatura a THE FIRST 100 está dentro ✓`;
  const preheader = 'Paso 1 de 3 hecho. Ahora descubre BEEF por dentro: tus 2 presentaciones te esperan aquí.';

  const step = (n: string, title: string, sub: string, state: 'done' | 'now' | 'next') => {
    const color = state === 'done' ? C.green : state === 'now' ? C.red : C.dim;
    const mark = state === 'done' ? '✓' : n;
    return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:0 4px;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center"><tr><td align="center" width="38" height="38" style="width:38px;height:38px;border:2px solid ${color};border-radius:19px;font-family:${HEAD};font-size:17px;font-weight:900;color:${state === 'done' ? '#08080d' : color};" bgcolor="${state === 'done' ? C.green : C.bg}">${mark}</td></tr></table>
<p style="margin:8px 0 2px;font-family:${HEAD};font-size:14px;line-height:1.25;font-weight:900;color:${state === 'next' ? C.muted : C.text};">${title}</p>
<p style="margin:0;font-family:${BODY};font-size:12px;line-height:1.35;color:${color};">${sub}</p>
</td></tr></table>`;
  };

  const rows = [
    row(`${KICKER('THE FIRST 100 · Candidatura recibida', C.red)}
${h1(`${a}, tu candidatura está dentro.`)}
${P('La hemos recibido y la vamos a leer con calma. Mientras tanto, te toca a ti: conoce BEEF por dentro antes que casi nadie.')}`, 10),

    row(card(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td style="font-family:${HEAD};font-size:16px;font-weight:900;color:${C.text};padding-bottom:10px;">Paso 1 de 3 hecho <span style="color:${C.green};">✓</span></td>
<td align="right" style="font-family:${BODY};font-size:13px;color:${C.dim};padding-bottom:10px;">33&nbsp;%</td></tr></table>
${progressBar(33)}
<div style="height:16px;line-height:16px;font-size:0;">&nbsp;</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
<td width="33%" valign="top">${step('1', 'Candidatura', 'Enviada', 'done')}</td>
<td width="34%" valign="top">${step('2', 'Descubre BEEF', 'Ahora: tus 2 PDF', 'now')}</td>
<td width="33%" valign="top">${step('3', 'Selección', 'Escribimos a los elegidos', 'next')}</td>
</tr></table>`)),

    row(`${H2('Paso 2: tus dos presentaciones')}
${P('Todo lo que necesitas para llegar con ventaja: cómo se juega, los formatos y la app que te daríamos si entras.', 'font-size:15px;')}`, 6),
    ...files.map((f, i) => row(docCard(f, i === 0 ? 'primary' : 'secondary'), 12)),
    row(`<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.dim};">Enlaces válidos ${LINK_DAYS} días. ¿Prefieres verlo en la web? <a href="${PRODUCT_URL}" target="_blank" style="color:${C.violetL};font-weight:700;text-decoration:underline;">Ver cómo funciona →</a></p>`, 26),
    row(webinarInvite(), 24),
    row(card(`${KICKER('Cómo se juega en 3 golpes')}
${columns([
  tile('🍅', '<strong style="color:#f4f2ee;">El público tira Beef</strong><br>de un tomate a THE FINAL BEEF', C.red, 28),
  tile('CLEAN', '<strong style="color:#f4f2ee;">La presión baja</strong><br>tu barra de CLEAN', C.yellow, 20),
  tile('LIVE', '<strong style="color:#f4f2ee;">Tú aguantas</strong><br>en directo, lo más arriba posible', C.green, 20),
])}
<div style="height:16px;line-height:16px;font-size:0;">&nbsp;</div>
${cleanMeter()}`)),

    row(`${H2('Lo que te llevas si entras en los 100')}
${columns([
  tile('100', 'plazas. Ni una más.', C.red, 30),
  tile('1 año', 'de BEEF COOK STUDIO', C.violetL, 24),
  tile('FOUNDING<br>CREATOR', 'título para siempre', C.yellow, 16),
])}
<p style="margin:14px 0 0;font-family:${BODY};font-size:15px;line-height:1.55;color:${C.muted};"><strong style="color:${C.text};">Buscamos 100 creadores. No 100 santos.</strong> Enviar la candidatura no garantiza la plaza: escribiremos a los seleccionados con fechas y condiciones.</p>`, 24),

    row(guardrail(), 24),
    row(socialBlock('Síguenos mientras elegimos', 'Ahí verás BEEF antes que nadie: avances de la beta y de los formatos.'), 26),
    row(signoff(false), 26),
  ].join('\n');

  const why = 'Recibes este correo porque enviaste tu candidatura a THE FIRST 100 en la web de BEEF.';
  const html = shell({
    title: subject,
    preheader,
    badge: 'THE FIRST 100 · BETA · +18',
    rows,
    footer: footerHtml({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  });

  const text = [
    `${alias}, tu candidatura está dentro.`,
    '',
    'La hemos recibido y la vamos a leer con calma. Mientras tanto, te toca a ti: conoce BEEF por dentro antes que casi nadie.',
    '',
    'PASO 1 DE 3 HECHO ✓',
    '[✓] 1. Candidatura enviada',
    '[ ] 2. Descubre BEEF: tus 2 presentaciones (ahora)',
    '[ ] 3. Selección: escribimos a los elegidos',
    '',
    'TUS DOS PRESENTACIONES (enlaces válidos ' + LINK_DAYS + ' días)',
    ...files.map((f) => `- ${DOC_INFO[f.doc].title}: ${f.url}`),
    `Ver cómo funciona: ${PRODUCT_URL}`,
    '',
    ...webinarInviteText(),
    'CÓMO SE JUEGA',
    '1. El público tira Beef, de un tomate a THE FINAL BEEF.',
    '2. La presión baja tu barra de CLEAN: 7 estados, de PRISTINE a COOKED.',
    '3. Tú aguantas en directo, lo más arriba posible.',
    '',
    'LO QUE TE LLEVAS SI ENTRAS EN LOS 100',
    '- 100 plazas. Ni una más.',
    '- 1 año de BEEF COOK STUDIO.',
    '- El título FOUNDING CREATOR, para siempre.',
    'Buscamos 100 creadores. No 100 santos. Enviar la candidatura no garantiza la plaza: escribiremos a los seleccionados con fechas y condiciones.',
    '',
    'El pique es el juego. El acoso no.',
    '',
    'SÍGUENOS',
    socialText(),
    '',
    'Nos vemos dentro,',
    'Equipo BEEF',
    'NO MIRES. TIRA BEEF.',
    '',
    footerText({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  ].join('\n');

  return { subject, preheader, html, text };
}

// ---------- B. Comunidad: descarga nueva ----------

export type Profile = 'hater' | 'creator' | 'both' | 'agency' | 'brand' | 'press' | 'other';

const COMMUNITY_COPY: Record<Profile, { subjectTail: string; title: string; lead: string }> = {
  hater: { subjectTail: 'y lo que viene para los que tiran Beef', title: 'Vienes a tirar Beef. Buena elección.', lead: 'Te dejamos aquí lo que pediste, por si se te escapó la descarga o quieres pasárselo a alguien.' },
  creator: { subjectTail: 'y lo que viene para creadores', title: 'Vienes a aguantar en directo. Buena elección.', lead: 'Te dejamos aquí lo que pediste, por si se te escapó la descarga o quieres volver a mirarlo.' },
  both: { subjectTail: 'y lo que viene para creadores', title: 'Tiras y aguantas. Doble partida.', lead: 'Te dejamos aquí lo que pediste, por si se te escapó la descarga o quieres volver a mirarlo.' },
  agency: { subjectTail: 'y lo que viene para tus creadores', title: 'Llevas creadores. Esto les va a interesar.', lead: 'Te dejamos aquí lo que pediste, para que lo tengas a mano o lo compartas con tu equipo.' },
  brand: { subjectTail: 'y lo que viene', title: 'Gracias por querer conocer BEEF.', lead: 'Te dejamos aquí lo que pediste, para que lo tengas a mano o lo compartas con tu equipo.' },
  press: { subjectTail: 'y lo que viene', title: 'Gracias por querer conocer BEEF.', lead: 'Te dejamos aquí lo que pediste, para que lo tengas a mano mientras escribes.' },
  other: { subjectTail: 'y lo que viene', title: 'Gracias por querer conocer BEEF.', lead: 'Te dejamos aquí lo que pediste, por si se te escapó la descarga o quieres volver a mirarlo.' },
};

export function communityEmail(input: { profile: string; files: DocLink[]; unsubscribeUrl?: string | null }): Email {
  const profile = (Object.keys(COMMUNITY_COPY) as Profile[]).includes(input.profile as Profile) ? (input.profile as Profile) : 'other';
  const copy = COMMUNITY_COPY[profile];
  const files = sortDocs(input.files, ['usuarios', 'studio']);
  const plural = files.length > 1;
  const subject = `${plural ? 'Tus presentaciones' : 'Tu presentación'} de BEEF ${copy.subjectTail}`;
  const preheader = `${plural ? 'Aquí las tienes' : 'Aquí la tienes'} ${LINK_DAYS} días. Lo que viene: beta, LIVE, BATTLE, EL RING y EL SOBRE.`;
  const showApply = profile === 'creator' || profile === 'both' || profile === 'agency';

  const showWebinar = profile === 'creator' || profile === 'both';
  const tl = (mark: string, color: string, title: string, sub: string, last = false) => `<tr>
<td width="44" valign="top" align="center" style="width:44px;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" width="32" height="32" bgcolor="${mark === '✓' ? color : C.bg}" style="width:32px;height:32px;border:2px solid ${color};border-radius:16px;font-family:${HEAD};font-size:15px;font-weight:900;color:${mark === '✓' ? '#08080d' : color};">${mark}</td></tr></table>
${last ? '' : `<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="2" height="26" bgcolor="${C.line}" style="width:2px;height:26px;background:${C.line};font-size:0;line-height:0;">&nbsp;</td></tr></table>`}
</td>
<td valign="top" style="padding:4px 0 ${last ? 0 : 12}px 10px;">
<p style="margin:0 0 2px;font-family:${HEAD};font-size:15px;line-height:1.3;font-weight:900;color:${C.text};">${title}</p>
<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.45;color:${C.muted};">${sub}</p>
</td></tr>`;

  const fmt = (name: string, line: string, color: string) => `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:separate;width:100%;"><tr>
<td class="tile" bgcolor="${C.card}" valign="top" style="background:${C.card};border:1px solid ${C.line};border-left:4px solid ${color};border-radius:12px;padding:14px 14px;">
<p style="margin:0 0 4px;font-family:${HEAD};font-size:17px;line-height:1.2;font-weight:900;color:${color};">${name}</p>
<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.4;color:${C.muted};">${line}</p>
</td></tr></table>`;

  const applyTitle = profile === 'agency' ? '¿Alguno de tus creadores encaja?' : '¿Creas contenido? Opta a los 100.';
  const applyLead = profile === 'agency'
    ? 'Buscamos 100 creadores para la beta. No 100 santos. Si eligen a uno de los tuyos: un año de BEEF COOK STUDIO y el título FOUNDING CREATOR.'
    : 'Buscamos 100 creadores para la beta. No 100 santos. Si te eligen: un año de BEEF COOK STUDIO y el título FOUNDING CREATOR.';

  const rows = [
    row(`${KICKER(plural ? 'Tus presentaciones, a mano' : 'Tu presentación, a mano', C.red)}
${h1(esc(copy.title))}
${P(copy.lead)}`, 10),
    ...files.map((f, i) => row(docCard(f, i === 0 ? 'primary' : 'secondary'), 12)),
    row(`<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.dim};">${plural ? 'Enlaces válidos' : 'Enlace válido'} ${LINK_DAYS} días.</p>`, 26),

    showWebinar ? row(webinarInvite(), 24) : '',
    row(card(`${KICKER('Estate atento/a')}
${H2('Esto es lo que viene')}
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
${tl('✓', C.green, plural ? 'Ya tienes las presentaciones' : 'Ya tienes la presentación', 'Lo que es BEEF, cómo se juega y sus formatos.')}
${tl('2', C.red, 'La beta', 'Entran primero los 100 creadores de THE FIRST 100.')}
${tl('3', C.violetL, 'El lanzamiento', 'Te avisamos aquí, en este correo. Sin ruido.', true)}
</table>`)),

    row(`${H2('Los formatos que vas a ver')}
${columns([fmt('LIVE', 'Tú tiras Beef. El creador aguanta su CLEAN.', C.red), fmt('BATTLE', 'A | B. Gana quien mejor aguanta.', C.yellow)])}
<div style="height:8px;line-height:8px;font-size:0;">&nbsp;</div>
${columns([fmt('EL RING', 'Asaltos por turnos. Solo tiras a quien tiene la palabra.', C.violetL), fmt('EL SOBRE', 'Un chisme propio, sellado. Se abre a base de Beef.', C.green)])}
<p style="margin:12px 0 0;font-family:${BODY};font-size:13px;line-height:1.5;color:${C.dim};">Beef es la moneda virtual de BEEF. No es criptomoneda.</p>`, 24),

    showApply
      ? row(card(`${H2(esc(applyTitle))}
${P(esc(applyLead), 'font-size:15px;')}
${button(APPLY_URL, profile === 'agency' ? 'Ver THE FIRST 100' : 'Optar a THE FIRST 100', 'secondary', false)}
<p style="margin:10px 0 0;font-family:${BODY};font-size:13px;line-height:1.5;color:${C.dim};">Solo hay 100 plazas. Enviar la candidatura no garantiza la plaza.</p>`, { border: C.violet, bg: C.card2 }), 24)
      : '',

    row(guardrail(), 24),
    row(socialBlock('Síguenos', 'Ahí contamos la beta y los formatos mientras llegan.'), 26),
    row(signoff(false), 26),
  ].join('\n');

  const why = 'Recibes este correo porque descargaste una presentación con el formulario de la web de BEEF.';
  const html = shell({
    title: subject,
    preheader,
    badge: 'BETA · +18',
    rows,
    footer: footerHtml({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  });

  const text = [
    copy.title,
    '',
    copy.lead,
    '',
    `${plural ? 'TUS PRESENTACIONES' : 'TU PRESENTACIÓN'} (${plural ? 'enlaces válidos' : 'enlace válido'} ${LINK_DAYS} días)`,
    ...files.map((f) => `- ${DOC_INFO[f.doc].title}: ${f.url}`),
    '',
    ...(showWebinar ? webinarInviteText() : []),
    'ESTATE ATENTO/A: ESTO ES LO QUE VIENE',
    `[✓] ${plural ? 'Ya tienes las presentaciones' : 'Ya tienes la presentación'}.`,
    '[ ] La beta: entran primero los 100 creadores de THE FIRST 100.',
    '[ ] El lanzamiento: te avisamos aquí, en este correo.',
    '',
    'LOS FORMATOS',
    '- LIVE: tú tiras Beef; el creador aguanta su CLEAN.',
    '- BATTLE: A | B. Gana quien mejor aguanta.',
    '- EL RING: asaltos por turnos. Solo tiras a quien tiene la palabra.',
    '- EL SOBRE: un chisme propio, sellado. Se abre a base de Beef.',
    'Beef es la moneda virtual de BEEF. No es criptomoneda.',
    ...(showApply ? ['', applyTitle.toUpperCase(), applyLead, `${profile === 'agency' ? 'Ver THE FIRST 100' : 'Optar a THE FIRST 100'}: ${APPLY_URL}`] : []),
    '',
    'El pique es el juego. El acoso no.',
    '',
    'SÍGUENOS',
    socialText(),
    '',
    'Nos vemos dentro,',
    'Equipo BEEF',
    'NO MIRES. TIRA BEEF.',
    '',
    footerText({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  ].join('\n');

  return { subject, preheader, html, text };
}

// ---------- C. Inversores: descarga nueva (usted) ----------

export function investorEmail(input: { fullName: string; organization?: string | null; files: DocLink[]; unsubscribeUrl?: string | null }): Email {
  const name = oneLine(input.fullName, 80);
  const org = oneLine(input.organization || '', 100);
  const deck = sortDocs(input.files, ['inversores'])[0];
  const subject = name
    ? `${name}, gracias por su interés en BEEF: aquí tiene la presentación`
    : 'Gracias por su interés en BEEF: aquí tiene la presentación';
  const preheader = `Enlace válido ${LINK_DAYS} días. Incluye el estado real del proyecto, sin maquillaje, y cómo seguir la conversación.`;
  const orgHtml = org ? ` y el tiempo dedicado en nombre de <strong style="color:${C.text};">${esc(org)}</strong>` : '';
  const orgText = org ? ` y el tiempo dedicado en nombre de ${org}` : '';

  const fact = (k: string, v: string, last = false) => `<tr>
<td width="34%" valign="top" style="width:34%;padding:12px 12px 12px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${BODY};font-size:12px;line-height:1.4;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${C.violetL};">${k}</td>
<td valign="top" style="padding:12px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${BODY};font-size:15px;line-height:1.45;color:${C.text};">${v}</td></tr>`;

  const bullet = (n: string, title: string, sub: string) => `<tr>
<td width="40" valign="top" style="width:40px;padding:0 0 14px;"><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" width="28" height="28" style="width:28px;height:28px;border:1px solid ${C.violetL};border-radius:14px;font-family:${HEAD};font-size:13px;font-weight:900;color:${C.violetL};">${n}</td></tr></table></td>
<td valign="top" style="padding:3px 0 14px 8px;"><p style="margin:0 0 2px;font-family:${HEAD};font-size:15px;line-height:1.3;font-weight:900;color:${C.text};">${title}</p>
<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.muted};">${sub}</p></td></tr>`;

  const status = (label: string, sub: string, color: string, last = false) => `<tr>
<td width="16" valign="top" style="width:16px;padding:6px 0 ${last ? 0 : 12}px;"><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="10" height="10" bgcolor="${color}" style="width:10px;height:10px;background:${color};border-radius:5px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td>
<td valign="top" style="padding:0 0 ${last ? 0 : 12}px 10px;"><p style="margin:0;font-family:${BODY};font-size:15px;line-height:1.45;color:${C.muted};"><strong style="color:${C.text};">${label}</strong> ${sub}</p></td></tr>`;

  const disclaimer = 'Este correo es informativo. No es una oferta de inversión, ni una previsión de resultados, ni asesoramiento financiero.';
  const rows = [
    row(`${KICKER('Inversores y partners')}
${h1(name ? `Gracias, ${esc(name)}.` : 'Gracias por su interés.')}
${P(`Le agradecemos el interés en BEEF${orgHtml}. Le dejamos de nuevo la presentación para inversores y partners, para que pueda consultarla con calma o compartirla con su equipo.`)}`, 10),
    deck ? row(docCard(deck, 'primary'), 10) : '',
    row(`<p style="margin:0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.dim};">Enlace válido durante ${LINK_DAYS} días. Si caduca, responda a este correo y se la reenviamos.</p>`, 26),

    row(card(`${KICKER('BEEF en una ficha')}
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
${fact('Qué es', 'Una plataforma de directos donde el pique entre creadores y público se convierte en un juego con reglas.')}
${fact('Formatos', 'LIVE · BATTLE · EL RING · EL SOBRE')}
${fact('Moneda', 'Beef, moneda virtual propia. No es criptomoneda.')}
${fact('Creadores', 'BEEF COOK STUDIO, app de apoyo con parte gratuita y suscripción en Beef.')}
${fact('Público', 'Solo mayores de 18.', true)}
</table>`)),

    row(`${H2('Qué encontrará en la presentación')}
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
${bullet('1', 'Producto y formatos', 'Cómo se juega, el papel del público y del creador, y las piezas nuevas: Cook Studio, EL RING y EL SOBRE.')}
${bullet('2', 'Modelo y necesidades de caja', 'Las fuentes de ingresos previstas (previstas, no resultados) y un presupuesto prudente a 12 y 24 meses.')}
${bullet('3', 'Estado real y riesgos', 'Qué está construido, qué falta por decidir y los riesgos que vemos nosotros mismos.')}
</table>`, 18),

    row(card(`${KICKER('Estado, sin maquillaje', C.yellow)}
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
${status('Beta construida y en validación.', 'El producto existe y se está probando.', C.green)}
${status('Solo para mayores de 18.', 'Desde el diseño.', C.violetL)}
${status('Sin cobros ni retiros de dinero real todavía.', 'Están apagados hasta cerrar las decisiones legales y de producto.', C.yellow)}
${status('Sin cifras de tracción todavía.', 'No mostramos usuarios ni ingresos porque aún no hay datos públicos que mostrar.', C.yellow, true)}
</table>
<p style="margin:14px 0 0;font-family:${BODY};font-size:14px;line-height:1.5;color:${C.dim};">Preferimos que lo sepa desde el primer correo.</p>`, { border: C.yellow })),

    row(`${H2('Siguiente paso')}
${P(`Si quiere profundizar, <strong style="color:${C.text};">responda a este correo</strong> y acordamos una conversación cuando le venga bien. También puede escribirnos a <a href="mailto:${CONTACT_EMAIL}" style="color:${C.violetL};text-decoration:underline;">${CONTACT_EMAIL}</a>.`)}`, 18),
    row(signoff(true), 26),
  ].join('\n');

  const why = 'Recibe este correo porque descargó la presentación para inversores con el formulario de la web de BEEF.';
  const html = shell({
    title: subject,
    preheader,
    badge: 'INVERSORES · BETA',
    rows,
    footer: footerHtml({ why, usted: true, disclaimer, unsubscribeUrl: input.unsubscribeUrl }),
  });

  const text = [
    name ? `Gracias, ${name}.` : 'Gracias por su interés.',
    '',
    `Le agradecemos el interés en BEEF${orgText}. Le dejamos de nuevo la presentación para inversores y partners, para que pueda consultarla con calma o compartirla con su equipo.`,
    '',
    ...(deck ? [`${DOC_INFO.inversores.title}: ${deck.url}`] : []),
    `Enlace válido durante ${LINK_DAYS} días. Si caduca, responda a este correo y se la reenviamos.`,
    '',
    'BEEF EN UNA FICHA',
    '- Qué es: una plataforma de directos donde el pique entre creadores y público se convierte en un juego con reglas.',
    '- Formatos: LIVE · BATTLE · EL RING · EL SOBRE',
    '- Moneda: Beef, moneda virtual propia. No es criptomoneda.',
    '- Creadores: BEEF COOK STUDIO, app de apoyo con parte gratuita y suscripción en Beef.',
    '- Público: solo mayores de 18.',
    '',
    'QUÉ ENCONTRARÁ EN LA PRESENTACIÓN',
    '1. Producto y formatos: cómo se juega, el papel del público y del creador, y las piezas nuevas (Cook Studio, EL RING y EL SOBRE).',
    '2. Modelo y necesidades de caja: las fuentes de ingresos previstas (previstas, no resultados) y un presupuesto prudente a 12 y 24 meses.',
    '3. Estado real y riesgos: qué está construido, qué falta por decidir y los riesgos que vemos nosotros mismos.',
    '',
    'ESTADO, SIN MAQUILLAJE',
    '- Beta construida y en validación.',
    '- Solo para mayores de 18.',
    '- Sin cobros ni retiros de dinero real todavía: están apagados hasta cerrar las decisiones legales y de producto.',
    '- Sin cifras de tracción todavía: no mostramos usuarios ni ingresos porque aún no hay datos públicos que mostrar.',
    '',
    'SIGUIENTE PASO',
    `Si quiere profundizar, responda a este correo y acordamos una conversación cuando le venga bien. También puede escribirnos a ${CONTACT_EMAIL}.`,
    '',
    'Atentamente,',
    'Equipo BEEF',
    '',
    footerText({ why, usted: true, disclaimer, unsubscribeUrl: input.unsubscribeUrl }),
  ].join('\n');

  return { subject, preheader, html, text };
}

// ---------- D. Lista de difusion: envio (novedades, solo con consentimiento) ----------

export const SENDER_NAME = 'BEEF APP';
export const DIFUSION_WHY = 'Te escribimos porque aceptaste recibir novedades de BEEF al rellenar un formulario en nuestra web.';

/**
 * Envuelve el cuerpo que escribe el propietario (difusion_envios.html / texto) en la plantilla de BEEF
 * con el pie legal: remitente, por que lo recibe, enlace de baja, responder BAJA, privacidad y +18.
 * El HTML del cuerpo lo escribe el propietario (contenido de confianza): no se escapa.
 */
export function difusionEmail(input: { asunto: string; html: string; texto: string; unsubscribeUrl: string | null }): Email {
  const subject = oneLine(input.asunto, 150) || 'Novedades de BEEF';
  const preheader = oneLine(input.texto, 120);
  const why = `Remitente: ${SENDER_NAME} (${CONTACT_EMAIL}). ${DIFUSION_WHY}`;
  const rows = [
    row(`${KICKER('Novedades de BEEF', C.red)}
<div style="font-family:${BODY};font-size:16px;line-height:1.55;color:${C.muted};">${input.html}</div>`, 24),
    row(signoff(false), 26),
  ].join('\n');
  const html = shell({
    title: subject,
    preheader,
    badge: 'NOVEDADES · +18',
    rows,
    footer: footerHtml({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  });
  const text = [
    input.texto.trim(),
    '',
    'Nos vemos dentro,',
    'Equipo BEEF',
    '',
    footerText({ why, usted: false, unsubscribeUrl: input.unsubscribeUrl }),
  ].join('\n');
  return { subject, preheader, html, text };
}

// ---------- E. Confirmacion de baja (mensaje de servicio, uno solo) ----------

export function bajaConfirmadaEmail(): Email {
  const subject = 'Baja confirmada';
  const preheader = 'No te enviaremos más novedades de BEEF.';
  const s = `font-family:${BODY};font-size:12px;line-height:1.55;color:${C.dim};`;
  const rows = [
    row(`${KICKER('Lista de difusión', C.violetL)}
${h1('Baja confirmada.')}
${P('Hemos dado de baja esta dirección de la lista de difusión de BEEF. No te enviaremos más novedades.')}
${P(`Tus datos del formulario se conservan según el <a href="${PRIVACY_URL}" target="_blank" style="color:${C.violetL};text-decoration:underline;">aviso de privacidad</a>. Si quieres que los borremos, escríbenos a <a href="mailto:${CONTACT_EMAIL}" style="color:${C.violetL};text-decoration:underline;">${CONTACT_EMAIL}</a>.`)}
${P('No hace falta que respondas a este correo.', 'font-size:14px;')}`, 24),
  ].join('\n');
  const footer = `<tr><td class="px" style="padding:8px 28px 32px;border-top:1px solid ${C.line};">
<p style="margin:16px 0 0;${s}">Remitente: ${SENDER_NAME} (${CONTACT_EMAIL}). Mensaje de servicio: confirma tu baja y no es publicidad.</p>
</td></tr>`;
  const html = shell({ title: subject, preheader, badge: 'BAJA', rows, footer });
  const text = [
    'Baja confirmada.',
    '',
    'Hemos dado de baja esta dirección de la lista de difusión de BEEF. No te enviaremos más novedades.',
    `Tus datos del formulario se conservan según el aviso de privacidad (${PRIVACY_URL}). Si quieres que los borremos, escríbenos a ${CONTACT_EMAIL}.`,
    '',
    '---',
    `Remitente: ${SENDER_NAME} (${CONTACT_EMAIL}). Mensaje de servicio: confirma tu baja y no es publicidad.`,
  ].join('\n');
  return { subject, preheader, html, text };
}
