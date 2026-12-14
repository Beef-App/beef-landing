// Diálogo modal accesible sobre <dialog>: foco atrapado, Esc cierra y el foco vuelve al botón que lo abrió.
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function makeModal(dialog) {
  let opener = null;
  const focusables = () => [...dialog.querySelectorAll(FOCUSABLE)]
    .filter((el) => !el.closest('[hidden]') && el.getClientRects().length > 0);

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dialog.showModal) { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !dialog.contains(active) || active === dialog)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !dialog.contains(active))) { e.preventDefault(); first.focus(); }
  });
  dialog.addEventListener('close', () => {
    // Si se ha abierto otro diálogo encima (p. ej. «Qué ganas» → candidatura), no le robamos el foco.
    if (document.querySelector('dialog[open]')) return;
    document.documentElement.classList.remove('modal-open');
    if (opener && document.contains(opener)) opener.focus();
  });
  dialog.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close()));

  function open(from) {
    opener = from || document.activeElement;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.documentElement.classList.add('modal-open');
    dialog.scrollTop = 0;
    const target = dialog.querySelector('[data-autofocus]') || focusables()[0];
    target?.focus();
  }
  function close() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else { dialog.removeAttribute('open'); dialog.dispatchEvent(new Event('close')); }
  }
  return { open, close };
}
