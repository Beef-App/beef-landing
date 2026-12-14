# BEEF · web estática (THE FIRST 100 + cómo funciona + inversores)

Web estática para GitHub Pages: campaña de captación de creadores **THE FIRST 100**, explicación del
producto con descargas de las presentaciones (con formulario) y página para inversores.
Sin cookies, sin analítica, sin dependencias que instalar, sin compilación.

Publicada en: https://beef-app.github.io/beef-landing/

## Qué hay

| Ruta | Qué es |
|---|---|
| `index.html` | **THE FIRST 100**: portada de **una sola pantalla, sin scroll** (escritorio y móvil). Gancho, promesa, los tres hechos fijos (100 plazas · 1 año de COOK STUDIO · título FOUNDING CREATOR), un único botón principal «Quiero ser uno de los 100» que abre la **candidatura en un diálogo** (hoja inferior en móvil), y botones pequeños: «Qué ganas» (diálogo), «Cómo funciona» (→ `producto.html`) y «¿Eres inversor?». De fondo, el filete 3D al que se tira Beef tocando el vacío. `index.html#candidatura` y `#que-ganas` abren directamente cada diálogo. |
| `producto.html` | **Cómo funciona BEEF**: la explicación 3D de antes (CLEAN, BATTLE, EL RING, EL SOBRE, reglas, Cook Studio) y **descargas con formulario** (comunidad) en un diálogo. |
| `inversores.html` | Página para inversores; la presentación se descarga con un **formulario de inversores** en un diálogo. |
| `privacidad.html` | Aviso de privacidad (versión `landing-2026-12-14`) con los tres tratamientos. Borrador pendiente de revisión legal. |
| `css/estilos.css` | Todos los estilos (sin estilos en línea: la CSP no permite `unsafe-inline`). |
| `js/config.js` | URL de la función, clave publicable y `CONSENT_VERSION`. |
| `js/api.js` | Envío al backend, modo de prueba, resumen del navegador (`ua`). |
| `js/forms.js` | Validación, errores en línea, estados, contador, anti doble envío. |
| `js/modal.js` | Diálogo accesible (`<dialog>`, foco atrapado, Esc cierra, el foco vuelve al botón). |
| `js/descargas.js` | Descargas con formulario: lanza la descarga y pinta botones «Descargar». |
| `js/utm.js` | Lee `utm_source`/`utm_medium`/`utm_campaign` de la URL y las pasa a los enlaces internos (no guarda nada en el dispositivo). |
| `js/inicio.js` | Portada: diálogos, formulario de candidatura y filete 3D de fondo (usa `js/scene.js`). |
| `js/producto.js` + `js/scene.js` | Cómo funciona: descargas y escena 3D del filete (three.js **0.170.0** desde cdn.jsdelivr.net; la portada usa la misma escena). |
| `js/inversores.js` | Formulario de inversores. |
| `js/enlaces.js` | Privacidad: solo conserva las utm en los enlaces. |
| `assets/` | Logo, favicon, icono de Apple e imagen Open Graph (1200×630). |
| `supabase/signups.sql` | Copia documental de la tabla **antigua** `signups` (lista de espera retirada, consentimiento `landing-2026-12-08`). No la ejecutes. |
| `supabase/functions/landing/index.ts` | Código de la Edge Function `landing` (formularios + correos de bienvenida). |
| `supabase/functions/landing/emails.ts` | Los 3 correos de bienvenida (HTML + texto plano). Módulo puro: no envía nada. |
| `supabase/migrations/2026-12-14_email_log.sql` | Tabla `email_log` (registro de envíos). Aplicada en Supabase el 14/12/2026 (función `landing` v3 desplegada ese día). |
| `tools/servidor-local.mjs` | Servidor local: `node tools/servidor-local.mjs` → http://localhost:4400 (no se publica). |
| `tools/emails-preview.mjs` | Vistas previas de los correos: `node tools/emails-preview.mjs` → `emails/` (no se publica). |
| `emails/` | Vistas previas HTML/TXT de los correos con datos de ejemplo (ignorada por git, no se publica). |
| `capturas/` | Capturas (no se publican). Las de esta versión empiezan por `v3-`; las de los correos, por `email-`. |

Los PDF **ya no están en la web**: viven en un almacenamiento privado de Supabase y se sirven con
enlaces temporales (10 minutos). Los originales están en `C:\Users\algut\Downloads\beef-marketing\presentaciones`.

## Backend (Edge Function `landing`; el código está en `supabase/functions/landing/`)

`POST https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/landing`
con cabeceras `Content-Type: application/json` y `apikey: <clave publicable>`.
Solo acepta peticiones desde `https://beef-app.github.io`, `http://localhost:4400` y `http://127.0.0.1:4400` (el resto, 403).

| Acción | Formulario | Tabla |
|---|---|---|
| `{action:"apply", …}` | Candidatura THE FIRST 100 (`index.html`) | `creator_applications` |
| `{action:"download", kind:"community", docs:[…], …}` | Descargas comunidad (`producto.html`) | `leads_community` |
| `{action:"download", kind:"investor", docs:["inversores"], …}` | Descarga inversores (`inversores.html`) | `leads_investors` |

Tras guardar un registro nuevo, además, envía un correo de bienvenida (ver «Correos automáticos de bienvenida»).

Todos envían además `consent: true`, `consent_version`, `marketing_opt_in`, `lang`, `ua` (p. ej. `Chrome/Windows`),
las `utm_*` si la URL las trae y `web` (campo trampa, vacío para personas). Los opcionales vacíos se omiten.

Respuestas: 200 `{ok:true, updated}` (candidatura nueva o actualizada) · 200 `{ok:true, repeat, files:[{doc,url,file}]}`
(descargas; `repeat` = ya teníamos ese correo) · 422 `{error:"invalid", field}` (se marca el campo) · 429 (demasiados intentos) ·
403 (origen no permitido) · 500. Sin red: un reintento y luego «Sin conexión».

**Si cambias el texto de alguna casilla de consentimiento**, sube `CONSENT_VERSION` en `js/config.js` y la versión que cita `privacidad.html`.

## Correos automáticos de bienvenida

Cuando alguien envía un formulario **y es un registro nuevo**, la función manda un correo desde
`launch.beefapp@gmail.com` (Gmail, SMTP en el puerto 465; Supabase bloquea el 25 y el 587):

| Formulario | Cuándo | Qué lleva |
|---|---|---|
| Candidatura THE FIRST 100 | Solo candidatura nueva (si se actualiza, no) | «Paso 1 de 3 hecho ✓», las **dos** presentaciones (usuarios y Cook Studio), «Ver cómo funciona», lo que se lleva si entra, redes |
| Descargas comunidad | Solo la primera descarga de ese correo | Los documentos **que pidió**, lo que viene (beta, LIVE · BATTLE · EL RING · EL SOBRE), redes; a creador/a, «las dos cosas» y agencia, además, el enlace a THE FIRST 100 |
| Inversores | Solo la primera descarga de ese correo | De usted, con su nombre (y organización): presentación, qué encontrará, «Estado, sin maquillaje», siguiente paso (responder al correo) y aviso de que no es oferta de inversión |

- Los enlaces de los PDF del correo son temporales y **caducan a los 7 días** (los de la web siguen siendo de 10 minutos).
- El correo se manda **después** de guardar el registro y **sin retrasar** la respuesta de la web. Si falla, la persona no ve ningún error: queda anotado en `email_log`.
- Remitente y «Responder a»: `BEEF <launch.beefapp@gmail.com>`. Las respuestas (incluido «BAJA») llegan a esa bandeja.
- **BAJA**: el pie dice que respondan con «BAJA». Hay que atenderlo a mano (poner `marketing_opt_in = false` o borrar el registro, según pida).
- Instagram sale siempre (@beefapp.live). **TikTok** solo aparecerá cuando se rellene `TIKTOK_HANDLE` en `emails.ts` (hoy vacío) y se vuelva a desplegar.
- Para ver cómo quedan sin enviar nada: `node tools/emails-preview.mjs` y abre `emails/preview-*.html`.

### Los dos secretos que hay que crear (una sola vez)

Sin ellos la web funciona igual, pero **no se envía ningún correo** (se anota `skipped` / `email_not_configured`).

1. En la cuenta de Google `launch.beefapp@gmail.com`, activa la **verificación en dos pasos** (es obligatoria para lo siguiente).
2. Entra en https://myaccount.google.com/apppasswords, crea una contraseña de aplicación (por ejemplo, «BEEF landing») y copia los **16 caracteres**.
3. Supabase → proyecto **beef-landing** → **Edge Functions** → **Secrets** → añade:
   - `GMAIL_USER` = `launch.beefapp@gmail.com`
   - `GMAIL_APP_PASSWORD` = la contraseña de aplicación de 16 caracteres (con o sin espacios, da igual).
4. No hace falta volver a desplegar: la función lee los secretos en cada arranque.

Si cambias la contraseña de la cuenta de Google, las contraseñas de aplicación se anulan: crea otra y actualiza el secreto.

**Límite de Gmail**: una cuenta normal de Gmail puede enviar unos **500 correos al día** (contando también los que envíes a mano).
Si se supera, Google bloquea el envío unas 24 horas y verás `failed` en `email_log`. Para volúmenes mayores habrá que pasar a un proveedor de envío con dominio propio.

### Cómo comprobar los envíos (`email_log`)

Table Editor → `email_log`, o en el SQL Editor:

```sql
select created_at, kind, lead_table, lead_id, status, error
from email_log order by created_at desc limit 50;

-- Resumen por tipo y estado
select kind, status, count(*) from email_log group by 1, 2 order by 1, 2;
```

`status`: `sent` (Gmail lo aceptó) · `failed` (mira `error`: p. ej. `Invalid login` = secreto mal puesto; `sign_failed` = no se pudo firmar el PDF) · `skipped` (faltan los secretos).
La tabla no guarda correos: para saber a quién iba, cruza `lead_id` con la tabla de `lead_table`
(p. ej. `select email from leads_investors where id = 12;`). `sent` significa que Gmail lo aceptó, no que llegara a la bandeja de entrada.

## Cómo ver los datos

1. Entra en https://supabase.com/dashboard → proyecto **beef-landing**.
2. **Table Editor** → tablas `creator_applications` (candidaturas), `leads_community` (descargas de la comunidad) y `leads_investors` (descargas de inversores).
3. Para un resumen de cuántas hay, abre la vista **`resumen_captacion`** (en el Table Editor o en el SQL Editor: `select * from resumen_captacion;`).
4. Para exportar: en cada tabla, botón **Export → CSV**.

### Marcar a un creador como seleccionado

En `creator_applications`, la columna **`status`** guarda el estado de la selección. Valores admitidos:
`new` (nueva) · `shortlisted` (preseleccionada) · `selected` (seleccionada) · `waitlist` (en espera) · `rejected` (descartada) · `withdrawn` (se retiró).
La columna `admin_notes` es libre para tus notas. Para cambiarlas: Table Editor → `creator_applications` → doble clic en la celda → escribe el valor → **Save**.
Atajo en el SQL Editor: `update creator_applications set status = 'selected' where email = 'correo@ejemplo.com';`

En `leads_investors` hay la misma idea: `status` = `new` · `contacted` · `meeting` · `not_fit` · `closed`, y `admin_notes`.
La web nunca lee esta columna: elegir a alguien no avisa a nadie automáticamente; hay que escribirle a su correo.

> Si un creador vuelve a enviar la candidatura con el mismo correo, la fila se **actualiza** (`updated: true`).

## Modo de prueba (no envía nada)

- En `localhost` los formularios **no llaman al backend** salvo que añadas `?real=1`.
- En cualquier sitio, `?prueba=ok | duplicado | error | red | lento | limite | campo` simula el resultado
  (`?prueba=campo&campo=pitch` marca ese campo como inválido). En descargas, el modo de prueba devuelve un archivo falso y lo dice.
- En `github.io` sin `?prueba=…`, se envía de verdad.
- Las filas creadas al probar con `?real=1` se borran a mano desde el Table Editor.

## 3D, accesibilidad y rendimiento

- three.js 0.170.0 (≈ 140 KB comprimido) desde jsDelivr; el resto de la web pesa ≈ 300 KB (sin capturas ni herramientas).
- Con `prefers-reduced-motion`, ahorro de datos, sin WebGL o sin acceso al CDN se muestra una versión estática (logo y objetos; el botón principal deja de latir), y todo el contenido sigue ahí.
- La escena se pausa con la pestaña oculta, con un diálogo abierto (portada) y fuera de su sección (producto); DPR máximo 1,5; en móvil menos partículas y sin antialias.
- CSP en cada página: `script-src 'self'` (+ `https://cdn.jsdelivr.net` donde hay 3D), `connect-src 'self' https://smgzkyqilbkrgqbcvpcp.supabase.co`, `style-src 'self'`, `img-src 'self' data:`, `form-action 'none'`, `base-uri 'self'`, `object-src 'none'`.
- Open Graph y Twitter con URL absolutas de `https://beef-app.github.io/beef-landing/` (cámbialas si pasa a un dominio propio).
- La portada debe caber en una pantalla: compruébalo a 1366×768, 1440×900, 375×667 y 390×844 (`document.scrollingElement.scrollHeight <= innerHeight`).

## Enlaces cortos para redes (14/12/2026)

Repositorio aparte `Beef-App/beef-app.github.io` (GitHub Pages), carpeta local `Downloads\beef-app.github.io`. Solo redirige a la landing con las etiquetas de campaña ya puestas:

| Enlace corto | Destino |
|---|---|
| `https://beef-app.github.io/ig` | landing `?utm_source=instagram&utm_medium=bio&utm_campaign=first100` (puesto en la bio de @beefapp.live) |
| `https://beef-app.github.io/tt` | landing `?utm_source=tiktok&utm_medium=bio&utm_campaign=first100` (para la bio de TikTok) |
| `https://beef-app.github.io/` | landing sin etiquetas |
