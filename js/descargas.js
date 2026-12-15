// Descargas con formulario (comunidad e inversores). El backend devuelve enlaces firmados
// a un almacenamiento privado, válidos 10 minutos: se lanza la descarga y además se pintan
// botones visibles (el navegador puede bloquear la segunda descarga automática).
import { commonFields, TEST_MODE } from './api.js';
import { wireForm, showStatus, hideStatus, clearErrors, spamHint } from './forms.js';
import { makeModal } from './modal.js';
import { LANDING_ENDPOINT } from './config.js';

export const DOC_NAMES = {
  usuarios: 'BEEF · versión usuarios y creadores',
  studio: 'BEEF COOK STUDIO para creadores',
  inversores: 'BEEF · versión inversores y partners',
};
const ALLOWED_HOST = new URL(LANDING_ENDPOINT).host;

function isSafeUrl(url) {
  try { const u = new URL(url); return u.protocol === 'https:' && u.host === ALLOWED_HOST; } catch { return false; }
}

/**
 * Pide al almacenamiento que sirva el PDF como descarga (Content-Disposition: attachment)
 * para que el navegador no abandone la página al abrirlo. Si el enlace firmado ya lo trae, no se toca.
 */
export function asDownload(url, file) {
  try {
    const u = new URL(url);
    if (u.pathname.includes('/storage/v1/object/sign/') && !u.searchParams.has('download')) {
      u.searchParams.set('download', file || '');
    }
    return u.toString();
  } catch { return url; }
}

export function triggerDownload(url, file) {
  if (!isSafeUrl(url)) return;
  const a = document.createElement('a');
  a.href = asDownload(url, file);
  a.rel = 'noopener';
  a.download = '';
  a.hidden = true;
  document.body.append(a);
  a.click();
  a.remove();
}

function fileButtons(files) {
  const wrap = document.createElement('div');
  wrap.className = 'dl-links';
  for (const f of files) {
    const name = DOC_NAMES[f.doc] || f.file || 'Presentación';
    const a = document.createElement('a');
    a.className = 'btn btn-ghost btn-file';
    if (isSafeUrl(f.url)) {
      a.href = asDownload(f.url, f.file);
      a.rel = 'noopener';
      a.download = '';
      a.textContent = `Descargar: ${name}`;
    } else {
      a.setAttribute('aria-disabled', 'true');
      a.textContent = `Descargar: ${name}${TEST_MODE ? ' (modo prueba, sin archivo)' : ''}`;
    }
    wrap.append(a);
  }
  return wrap;
}

/** Elimina los campos opcionales vacíos (el backend acepta "" u omitido; omitimos). */
export function compact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (v !== '' && v !== undefined && v !== null) out[k] = v;
  return out;
}

/**
 * dialog: el <dialog> con un <form> dentro. kind: 'community' | 'investor'.
 * schema: reglas de validación. build(values) → campos propios de ese formulario.
 * Botones que lo abren: [data-open-dl][data-docs="usuarios,studio"].
 */
export function initGatedDownloads({ dialog, kind, schema, build }) {
  if (!dialog) return;
  const form = dialog.querySelector('form');
  const modal = makeModal(dialog);
  const what = dialog.querySelector('[data-dl-what]');
  let docs = [];

  document.querySelectorAll('[data-open-dl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      docs = btn.dataset.docs.split(',').map((d) => d.trim()).filter(Boolean);
      if (what) what.textContent = docs.map((d) => DOC_NAMES[d] || d).join(' + ');
      form.classList.remove('is-done');
      hideStatus(form);
      clearErrors(form);
      modal.open(btn);
    });
  });

  wireForm(form, {
    schema,
    sendingLabel: 'Preparando tu descarga…',
    build: (v) => ({
      action: 'download',
      kind,
      docs: [...docs],
      ...compact(build(v)),
      ...commonFields(),
      marketing_opt_in: Boolean(form.elements.namedItem('marketing_opt_in')?.checked),
    }),
    onSuccess: (data) => {
      const files = Array.isArray(data.files) ? data.files : [];
      if (!TEST_MODE) files.forEach((f, i) => setTimeout(() => triggerDownload(f.url, f.file), i * 1200));
      const plural = files.length > 1;
      const title = data.repeat
        ? `Ya te teníamos; aquí ${plural ? 'las' : 'la'} tienes otra vez.`
        : plural ? 'Tus descargas han empezado.' : 'Tu descarga ha empezado.';
      const body = plural
        ? 'Si alguna no arranca, pulsa su botón. Los enlaces caducan a los 10 minutos.'
        : 'Si no arranca, pulsa el botón. El enlace caduca a los 10 minutos.';
      form.classList.add('is-done');
      showStatus(form, data.repeat ? 'dup' : 'ok', title, body, [fileButtons(files), spamHint(!data.repeat)]);
    },
  });
}
