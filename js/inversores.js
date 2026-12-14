// Inversores: descarga de la presentación con formulario.
import { propagateUtm } from './utm.js';
import { initGatedDownloads } from './descargas.js';
import { rule } from './forms.js';

propagateUtm();

const TYPES = ['angel', 'vc', 'family_office', 'corporate', 'accelerator', 'crowdfunding', 'advisor', 'press', 'other'];
const TICKETS = ['<25k', '25k-100k', '100k-500k', '500k-2m', '2m+', 'na'];
const INTERESTS = ['investment', 'partnership', 'distribution', 'advertising', 'press', 'other'];

const dialog = document.getElementById('inv-dialog');
const form = dialog?.querySelector('form');
const msg = form?.elements.namedItem('message');
if (msg) {
  const out = form.querySelector('[data-counter="message"]');
  const update = () => { const n = msg.value.trim().length; out.textContent = `${n} / 600`; out.classList.toggle('is-over', n > 600); };
  msg.addEventListener('input', update);
  update();
}

initGatedDownloads({
  dialog,
  kind: 'investor',
  schema: {
    full_name: rule.text(2, 80, 'Escribe tu nombre completo.', 'Tu nombre debe tener entre 2 y 80 caracteres.'),
    email: rule.email,
    organization: rule.text(0, 100, '', 'Máximo 100 caracteres.'),
    job_title: rule.text(0, 80, '', 'Máximo 80 caracteres.'),
    investor_type: rule.choice(TYPES, 'Elige qué tipo de inversor o partner eres.'),
    ticket_range: rule.choice(TICKETS, 'Elige tu ticket habitual (o «No aplica»).'),
    interest: rule.choice(INTERESTS, 'Elige tu interés principal.'),
    country: rule.text(2, 56, 'Escribe tu país.', 'Revisa el país (de 2 a 56 caracteres).'),
    linkedin_url: rule.linkedin,
    message: rule.text(0, 600, '', 'El mensaje puede tener como máximo 600 caracteres.'),
    consent: rule.consent,
  },
  build: (v) => ({
    email: v.email.toLowerCase(),
    full_name: v.full_name,
    organization: v.organization,
    job_title: v.job_title,
    investor_type: v.investor_type,
    ticket_range: v.ticket_range,
    interest: v.interest,
    country: v.country,
    linkedin_url: v.linkedin_url,
    message: v.message,
  }),
});
