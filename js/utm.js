// Etiquetas de campaña (utm_*) de la URL de ESTA página. No se guardan en el dispositivo:
// se leen de location.search, se envían con el formulario y se pasan en los enlaces internos.
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

export function readUtm(search = location.search) {
  const p = new URLSearchParams(search);
  const out = {};
  for (const k of KEYS) {
    const v = (p.get(k) || '').trim().slice(0, 60);
    if (v) out[k] = v;
  }
  return out;
}

/** Añade las utm_* actuales a los enlaces internos (*.html) para no perderlas al navegar. */
export function propagateUtm(root = document) {
  const utm = readUtm();
  if (!Object.keys(utm).length) return;
  root.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || /^([a-z]+:|\/\/|#)/i.test(href)) return;
    const [beforeHash, hash = ''] = href.split('#');
    const [path, query = ''] = beforeHash.split('?');
    if (!/\.html$/i.test(path)) return;
    const q = new URLSearchParams(query);
    for (const [k, v] of Object.entries(utm)) q.set(k, v);
    a.setAttribute('href', `${path}?${q.toString()}${hash ? `#${hash}` : ''}`);
  });
}
