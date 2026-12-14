# BEEF · web estática (THE FIRST 100 + cómo funciona + inversores)

Web estática para GitHub Pages: campaña de captación de creadores **THE FIRST 100**, explicación del
producto con descargas de las presentaciones (con formulario) y página para inversores.
Sin cookies, sin analítica, sin dependencias que instalar, sin compilación.

Publicada en: https://gutiguts.github.io/beef-landing/

## Qué hay

| Ruta | Qué es |
|---|---|
| `index.html` | **THE FIRST 100**: campaña para conseguir 100 creadores para la beta. Hero, pirámide 3D (adaptación libre de Maslow: Instinto → Seguridad → Pertenencia → Reconocimiento → Poder → Identidad) que se enciende nivel a nivel al hacer scroll, manifiesto, «Qué ganas», guiño a los haters y **formulario de candidatura** (`#candidatura`). |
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
| `js/inicio.js` + `js/pyramid.js` | Portada: formulario de candidatura y pirámide 3D (three.js **0.170.0** desde cdn.jsdelivr.net). |
| `js/producto.js` + `js/scene.js` | Cómo funciona: descargas y escena 3D del filete. |
| `js/inversores.js` | Formulario de inversores. |
| `js/enlaces.js` | Privacidad: solo conserva las utm en los enlaces. |
| `assets/` | Logo, favicon, icono de Apple e imagen Open Graph (1200×630). |
| `supabase/signups.sql` | Copia documental de la tabla **antigua** `signups` (lista de espera retirada, consentimiento `landing-2026-12-08`). No la ejecutes. |
| `tools/servidor-local.mjs` | Servidor local: `node tools/servidor-local.mjs` → http://localhost:4400 (no se publica). |
| `capturas/` | Capturas (no se publican). Las de esta versión empiezan por `v2-`. |

Los PDF **ya no están en la web**: viven en un almacenamiento privado de Supabase y se sirven con
enlaces temporales (10 minutos). Los originales están en `C:\Users\algut\Downloads\beef-marketing\presentaciones`.

## Backend (ya desplegado; no se toca desde aquí)

`POST https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/landing`
con cabeceras `Content-Type: application/json` y `apikey: <clave publicable>`.
Solo acepta peticiones desde `https://gutiguts.github.io`, `http://localhost:4400` y `http://127.0.0.1:4400` (el resto, 403).

| Acción | Formulario | Tabla |
|---|---|---|
| `{action:"apply", …}` | Candidatura THE FIRST 100 (`index.html`) | `creator_applications` |
| `{action:"download", kind:"community", docs:[…], …}` | Descargas comunidad (`producto.html`) | `leads_community` |
| `{action:"download", kind:"investor", docs:["inversores"], …}` | Descarga inversores (`inversores.html`) | `leads_investors` |

Todos envían además `consent: true`, `consent_version`, `marketing_opt_in`, `lang`, `ua` (p. ej. `Chrome/Windows`),
las `utm_*` si la URL las trae y `web` (campo trampa, vacío para personas). Los opcionales vacíos se omiten.

Respuestas: 200 `{ok:true, updated}` (candidatura nueva o actualizada) · 200 `{ok:true, repeat, files:[{doc,url,file}]}`
(descargas; `repeat` = ya teníamos ese correo) · 422 `{error:"invalid", field}` (se marca el campo) · 429 (demasiados intentos) ·
403 (origen no permitido) · 500. Sin red: un reintento y luego «Sin conexión».

**Si cambias el texto de alguna casilla de consentimiento**, sube `CONSENT_VERSION` en `js/config.js` y la versión que cita `privacidad.html`.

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

- three.js 0.170.0 (≈ 140 KB comprimido) desde jsDelivr; el resto de la web pesa ≈ 320 KB (sin capturas ni herramientas).
- Con `prefers-reduced-motion`, ahorro de datos, sin WebGL o sin acceso al CDN se muestra una versión estática: la pirámide en HTML/CSS se enciende igualmente al hacer scroll, y todo el contenido sigue ahí.
- La escena se pausa con la pestaña oculta y fuera de su sección; DPR máximo 1,5; en móvil menos partículas y sin antialias.
- CSP en cada página: `script-src 'self'` (+ `https://cdn.jsdelivr.net` donde hay 3D), `connect-src 'self' https://smgzkyqilbkrgqbcvpcp.supabase.co`, `style-src 'self'`, `img-src 'self' data:`, `form-action 'none'`, `base-uri 'self'`, `object-src 'none'`.
- Open Graph y Twitter con URL absolutas de `https://gutiguts.github.io/beef-landing/` (cámbialas si pasa a un dominio propio).
