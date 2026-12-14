// Configuración del backend de la landing (Edge Function «landing» en Supabase, región UE).
// La clave es PUBLICABLE (sb_publishable_…): es pública por diseño. La función solo acepta
// peticiones desde los orígenes permitidos (GitHub Pages y localhost:4400) y nadie puede leer
// las tablas con esta clave.
export const LANDING_ENDPOINT = 'https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/landing';
export const PUBLISHABLE_KEY = 'sb_publishable_8zGqEsBuBfDLmoRzG055NA_d9cqVPfP';

// Versión de los textos de consentimiento y del aviso de privacidad.
// Súbela (y la de privacidad.html) si cambias el texto de cualquier casilla.
export const CONSENT_VERSION = 'landing-2026-12-14b';
export const LANG = 'es';
