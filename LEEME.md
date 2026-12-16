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
| `privacidad.html` | Aviso de privacidad (versión `landing-2026-12-15`) con los cuatro formularios y la lista de difusión. Borrador pendiente de revisión legal. |
| `webinar.html` + `js/webinar.js` | **Webinar para creadores**: formulario, enlace personal (`#a=<código>`), reproductor y registro de lo que ve cada persona. Ver «Webinar». |
| `js/vendor/hls.light-1.7.5.min.js` | Reproductor de vídeo HLS (hls.js 1.7.5, licencia Apache 2.0), servido desde la propia web. |
| `baja.html` + `js/baja.js` | Página «Te has dado de baja» a la que lleva el enlace de baja de los correos (`?r=ok · invalido · error · limite`). Sin formularios ni datos. |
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
| `supabase/functions/landing/emails.ts` | Los 3 correos de bienvenida, la plantilla de los envíos de la lista y la confirmación de baja (HTML + texto plano). Módulo puro: no envía nada. Lo usan las dos funciones. |
| `supabase/functions/difusion/index.ts` | Edge Function `difusion`: tarea cada 10 minutos (BAJA por respuesta + cola de envíos de la lista). |
| `supabase/migrations/2026-12-14_difusion.sql` | Lista de difusión: tablas `difusion`, `difusion_envios`, `difusion_entregas`, `difusion_eventos`, vista `difusion_resumen`, funciones SQL y tarea `pg_cron`. Aplicada el 14/12/2026 (migraciones `difusion`, `difusion_cierre`, `difusion_pg_net_schema`). |
| `supabase/migrations/2026-12-14_email_log.sql` | Tabla `email_log` (registro de envíos). Aplicada en Supabase el 14/12/2026 (función `landing` v3 desplegada ese día). |
| `supabase/migrations/2026-12-15_webinar.sql` | Webinar: tablas `webinar_videos` y `webinar_registros`, vistas `webinar_quien_lo_ha_visto` y `webinar_resumen`, funciones SQL. |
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

| `{action:"webinar_registro", …}` | Webinar (`webinar.html`) | `webinar_registros` |

El webinar usa además `webinar_entrar` y `webinar_progreso` (POST) y `?action=webinar_lista` / `?action=webinar_clave` (GET, solo con un acceso vigente).

Tras guardar un registro nuevo, además, envía un correo de bienvenida (ver «Correos automáticos de bienvenida»).

Todos envían además `consent: true`, `consent_version`, `marketing_opt_in`, `lang`, `ua` (p. ej. `Chrome/Windows`),
las `utm_*` si la URL las trae y `web` (campo trampa, vacío para personas). Los opcionales vacíos se omiten.

Respuestas: 200 `{ok:true, updated}` (candidatura nueva o actualizada) · 200 `{ok:true, repeat, files:[{doc,url,file}]}`
(descargas; `repeat` = ya teníamos ese correo) · 422 `{error:"invalid", field}` (se marca el campo) · 429 (demasiados intentos) ·
403 (origen no permitido) · 500. Sin red: un reintento y luego «Sin conexión».

**Si cambias el texto de alguna casilla de consentimiento**, sube `CONSENT_VERSION` en `js/config.js` y la versión que cita `privacidad.html`.

## Webinar

**Quién lo ha visto:** Supabase → Table Editor → vista `webinar_quien_lo_ha_visto` (una fila por persona) y `webinar_resumen` (totales).

| Estado | Qué significa |
|---|---|
| 1 · Visto completo | Ha visto al menos el 95 % del contenido. Las 7 pausas de ejercicio no cuentan |
| 2 · Entró, no lo ha terminado | Le dio al play y no llegó al 95 %. Mira `porcentaje_visto` y `minuto_mas_lejano` |
| 3 · Entró, no le dio al play | Abrió la página y no lo reprodujo |
| 4 · Registrado, no ha entrado | Rellenó el formulario y no llegó a abrirse el vídeo |

- Lo que se salta no cuenta como visto. La base de datos no acepta más tramos que el tiempo real que ha pasado (x2).
- **Acceso limitado de verdad:** 7 días desde el registro (`webinar_videos.dias_acceso`, solo para registros nuevos). Si lo cambias, cambia también los textos de `webinar.html`, `js/webinar.js`, `emails.ts` y `privacidad.html`.
- Para dar más tiempo a una persona: cambia su `caduca_at` en `webinar_registros`.
- Con un correo ya registrado no se abre el vídeo en pantalla: se reenvía el enlace a ese correo (como mucho, una vez cada 10 minutos).
- El vídeo está troceado y cifrado en otro repositorio (`beef-webinar`). La clave está solo en `webinar_videos.clave` y en `_fuentes/hls-clave.bin` de la carpeta del webinar. **No la subas nunca a GitHub.**
- No es un DRM: una persona con acceso puede grabar su pantalla.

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
- **BAJA**: el pie lleva un **enlace de baja** (abre `baja.html` con el botón «Confirmar baja») y la opción de responder «BAJA»; las dos se procesan solas (ver «Lista de difusión»). Si la dirección está de baja, **no se le envía ni la bienvenida** (`email_log`: `skipped` / `baja`).
- Cabeceras: `List-Unsubscribe` (enlace https + mailto) y `List-Unsubscribe-Post: List-Unsubscribe=One-Click` (Gmail y otros muestran «Cancelar suscripción»).
- Redes en los correos: Instagram @beefapp.live y TikTok @beefapp.live (`INSTAGRAM_HANDLE` / `TIKTOK_HANDLE` en `emails.ts`; si cambian, hay que volver a desplegar `landing` **y** `difusion`).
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

## Lista de difusión (novedades) y BAJA automática

**Quién entra**: todo correo que envía cualquiera de los tres formularios entra en la tabla `difusion`.
**Quién recibe novedades**: solo `status = activo`, que exige `consent_marketing = true` (marcó «Quiero recibir novedades de BEEF»).
Es la regla del art. 21 de la LSSI: sin consentimiento previo y expreso no se envían comunicaciones comerciales.

| `status` | Qué significa | ¿Recibe envíos? |
|---|---|---|
| `activo` | Marcó la casilla de novedades | Sí |
| `sin_consentimiento` | No la marcó | **Nunca** (se guarda, no se le escribe) |
| `baja` | Pidió no recibir más (`baja_at`, `baja_via` = `respuesta` · `enlace` · `manual`) | **Nunca**, ni la bienvenida |

- Si alguien `sin_consentimiento` vuelve a enviar un formulario **con** la casilla, pasa a `activo` (se guardan fecha, versión y formulario: `consent_at`, `consent_version`, `consent_source`).
- Un formulario posterior **sin** la casilla no le quita el consentimiento (dejar una casilla opcional sin marcar no es una baja).
- Quien está de `baja` **sigue de baja** aunque vuelva a rellenar un formulario con la casilla marcada.
- El correo solo se guarda en `difusion` (además de en la tabla del formulario). `difusion_eventos` y `email_log` no guardan direcciones.

### Cómo enviar un correo a la lista

1. Supabase → proyecto **beef-landing** → **Table Editor** → `difusion_envios` → **Insert row**.
2. Rellena `asunto`, `html` (solo el contenido: `<p>…</p>`, `<strong>`, enlaces `<a href="https://…">`) y `texto` (lo mismo en texto plano). La plantilla de BEEF, el pie legal (remitente, por qué lo recibe, enlace de baja, «responde BAJA», privacidad, +18) y el enlace de baja personal se añaden solos.
3. Pon `estado` = **`prueba`** y guarda. En los 10 minutos siguientes llega a `launch.beefapp@gmail.com` con el asunto `[PRUEBA] …` y la fila vuelve a `borrador` (en `notas` queda cuándo se envió). En la prueba el enlace de baja es de ejemplo: abre «Enlace no válido» y no da de baja a nadie.
4. Cuando esté bien, cambia `estado` a **`enviar`**. Pasa a `enviando` y sale en tandas: **80 por pasada (cada 10 min) y 400 cada 24 h** como máximo (Gmail permite unos 500 al día contando la bienvenida y lo que envíes a mano). Al acabar queda `enviado` con `enviados` / `errores`.
5. Para pararlo: `estado` = `cancelado`. Nadie recibe dos veces el mismo envío (`difusion_entregas`); si se corta, sigue donde iba. Si Gmail da error de límite, la tanda se para y se reintenta en la siguiente pasada.

Antes de enviar, mira cuántos lo recibirán: `select * from difusion_resumen;` (fila `recibiran_difusion`).

### Cómo funciona la BAJA

- **Enlace de baja** (en todos los correos): `…/functions/v1/landing?action=baja&t=<código>`. Abrirlo **no** da de baja: lleva a `baja.html?t=…` con el botón **«Confirmar baja»** (así los antivirus y filtros de correo que abren los enlaces para revisarlos no dan de baja a nadie, como recomienda RFC 8058). Al pulsar el botón se da de baja (`baja_via = enlace`) y se ve «Baja hecha».
- **«Cancelar suscripción» de Gmail y otros** (cabecera `List-Unsubscribe-Post`, RFC 8058): un POST de un clic que da de baja directamente.
- **Responder «BAJA»**: cada 10 minutos la función `difusion` mira por IMAP los correos **no leídos** de los últimos 14 días de la bandeja de entrada. Si el asunto o las primeras líneas dicen «BAJA» (da igual mayúsculas o tildes: «baja.», «Baja por favor», «darme de baja») y el remitente (o el mismo sin `+etiqueta`) está en la lista: lo da de baja (`baja_via = respuesta`), pone la etiqueta de Gmail **«BEEF/Bajas procesadas»**, lo marca como leído y le envía **un** correo «Baja confirmada».
- Remitentes que no están en la lista, mensajes sin «BAJA», respuestas automáticas (fuera de la oficina…) y personas que ya estaban de baja: **no se tocan** (siguen sin leer, para que los mires tú).
- Ojo: «estoy de baja» (médica) en un mensaje de alguien de la lista también cuenta como BAJA. Es intencionado: ante la duda, se deja de escribir.
- Autoprueba (solo para probar): un correo enviado **desde** `launch.beefapp@gmail.com` a sí mismo con el asunto empezando por `[PRUEBA-BAJA]` usa la dirección de «Responder a». El resto de correos propios se ignoran.

### Dónde ver quién está de baja

- Table Editor → `difusion` → filtro `status` = `baja` (columnas `baja_at`, `baja_via`).
- SQL: `select email, baja_at, baja_via from difusion where status = 'baja' order by baja_at desc;`
- Resumen: `select * from difusion_resumen;` · Registro de la tarea (solo cuentas): `select * from difusion_eventos order by created_at desc limit 50;`
- **Baja manual** (te la piden por otra vía): en `difusion`, cambia `status` a `baja` (fecha y `baja_via = manual` se ponen solas). Si no estaba en la lista: inserta una fila con `email` y `status = baja`.
- **No borres** filas en `baja`: son las que impiden volver a escribirle. Bórrala solo si la persona pide que se borren sus datos (y entonces borra también sus filas de los formularios).

### Volver a darse de alta (regla)

Nunca es automático. Solo si la persona lo pide **de forma expresa** (por ejemplo, por escrito a `launch.beefapp@gmail.com`) y guardas esa petición:

```sql
update difusion set status = 'activo', consent_marketing = true, consent_at = now(),
  consent_source = 'manual', consent_version = 'landing-2026-12-14b', baja_at = null, baja_via = null
where email = 'correo@ejemplo.com';
```

### La tarea automática (cada 10 minutos)

- `pg_cron` (tarea `difusion-cada-10-min`, `*/10 * * * *`) llama con `pg_net` a la Edge Function `difusion` (`verify_jwt = true`).
- Credenciales en **Vault** (no en el código): `difusion_cron_jwt` (clave anon, pública, para pasar `verify_jwt`) y `difusion_cron_secret` (secreto aleatorio que la función comprueba con `difusion_cron_ok`). No hace falta crear secretos nuevos en la función: usa `GMAIL_USER` y `GMAIL_APP_PASSWORD`.
- Las dos partes (BAJA por IMAP y envíos) son independientes: si una falla, la otra sigue. Cada pasada dura como mucho ~50 s.
- Ver las últimas ejecuciones: `select status, return_message, start_time from cron.job_run_details order by start_time desc limit 10;` y las respuestas: `select status_code, content, created from net._http_response order by id desc limit 10;`
- Pararla: `select cron.unschedule('difusion-cada-10-min');` (para volver a programarla, copia el `cron.schedule` de la migración).
- Si algún día se desactivan las claves «legacy» (JWT) del proyecto, la tarea dejará de pasar `verify_jwt`: habrá que guardar en Vault otra clave JWT válida con el nombre `difusion_cron_jwt`.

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
