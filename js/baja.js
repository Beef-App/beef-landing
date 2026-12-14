// Pagina de baja de la lista de difusion.
// ?t=<codigo> (llega desde el enlace del correo): muestra el boton «Confirmar baja». Abrir el enlace no da de baja a
//   nadie (asi los antivirus que revisan enlaces no lo hacen por error); la baja la hace el boton, que envia un POST a
//   la funcion «landing» (via=web) y vuelve aqui con ?r=<resultado>.
// ?r=<resultado>: ok | invalido | error | limite. Los textos son fijos de este archivo, nunca de la URL.
import { LANDING_ENDPOINT } from './config.js';

const CONTACT = 'launch.beefapp@gmail.com';
const mail = `<a href="mailto:${CONTACT}">${CONTACT}</a>`;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TEXTS = {
  confirmar: ['¿Te damos de baja?', 'Pulsa el botón para dejar de recibir las novedades de BEEF. Puedes volver a apuntarte cuando quieras desde la web.'],
  ok: ['Baja hecha', `Te has dado de baja de la lista de difusión de BEEF. Tus datos del formulario se conservan según el <a href="privacidad.html">aviso de privacidad</a>; para borrarlos escribe a ${mail}.`],
  invalido: ['Enlace no válido', `Este enlace de baja no es válido. Para darte de baja, responde con la palabra BAJA a cualquiera de nuestros correos o escribe a ${mail}.`],
  error: ['No ha funcionado', 'No hemos podido procesar la baja ahora mismo. Vuelve a abrir el enlace del correo en unos minutos o responde con la palabra BAJA a cualquiera de nuestros correos.'],
  limite: ['Demasiados intentos', 'Has hecho demasiados intentos seguidos. Espera unos minutos y vuelve a intentarlo, o responde con la palabra BAJA a cualquiera de nuestros correos.'],
};

const q = new URLSearchParams(location.search);
const r = q.get('r');
const token = (q.get('t') || '').trim();
let key = null;
if (r && Object.prototype.hasOwnProperty.call(TEXTS, r) && r !== 'confirmar') key = r;
else if (token) key = UUID_RE.test(token) ? 'confirmar' : 'invalido';

if (key) {
  const apply = () => {
    const [title, text] = TEXTS[key];
    document.getElementById('baja-titulo').textContent = title;
    document.getElementById('baja-texto').innerHTML = text; // textos fijos de este archivo, nunca de la URL
    document.title = `BEEF · ${title}`;
    if (key === 'confirmar') {
      const form = document.getElementById('baja-form');
      form.action = `${LANDING_ENDPOINT}?action=baja&t=${encodeURIComponent(token)}`;
      form.hidden = false;
      form.addEventListener('submit', () => {
        const b = form.querySelector('button');
        b.disabled = true;
        b.textContent = 'Dando de baja…';
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
}
