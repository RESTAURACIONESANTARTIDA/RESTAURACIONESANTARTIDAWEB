# Restauraciones Antártida · Paquete para sumar al sitio

Todo se **suma** al sitio actual, no reemplaza nada salvo `/tocadiscos`. Copiá el contenido de esta carpeta a la raíz de tu proyecto en Netlify (donde está el `index.html` principal) y volvé a publicar.

## 1. Qué incluye
- `tocadiscos.html`: el diseñador nuevo (6 combinados, radio, casetera, amplificador, tapa, 3D). Reemplaza al archivo que hoy responde en `/tocadiscos`; guardá una copia del anterior.
- `servicios/`: hub + 5 páginas (audio, muebles, muebles a medida, autoradios, guitarras), con la ciudad en el título, WhatsApp, pedido de foto, preguntas frecuentes y datos para Google.
- `assets/antartida.js`: botón flotante de WhatsApp, antes/después, formulario y analítica. `assets/antartida.css`, `assets/logo.jpg`.
- `formulario-contacto.html`, `sitemap.xml`, `robots.txt`, `fotos/`.

## 2. Conectarlo con la página principal (3 cambios)
1. Antes de `</body>` del `index.html` agregá: `<script src="/assets/antartida.js" defer></script>` (botón de WhatsApp en la home).
2. Sumá al menú un link a `/servicios/`.
3. En la sección Contacto reemplazá el formulario por el de `formulario-contacto.html`.

## 3. Por qué no llegaban las consultas
No vi el código de tu formulario, pero en Netlify casi siempre es una de estas dos: el formulario no tiene `data-netlify="true"` (o lo arma JavaScript, y Netlify solo detecta formularios escritos en el HTML), o no hay un email de aviso. El bloque nuevo ya viene bien armado. Después de publicar: Netlify → tu sitio → **Forms** → `consultas` → *Settings & usage* → **Form notifications** → *Add notification* → Email. Mientras tanto revisá la pestaña Forms: ahí pueden estar guardadas consultas viejas. Si el envío falla, al cliente se le ofrece mandarla por WhatsApp, así nunca se pierde.

## 4. Fotos reales
Cada página lee `fotos/<servicio>/antes-1.jpg` y `despues-1.jpg` (hasta 3 pares). La sección "Antes y después" aparece sola cuando las fotos existen. No puse fotos de ejemplo.

## 5. Instagram y Google (links con medición)
- Bio de Instagram: https://restauracionesantartida.netlify.app/servicios/?utm_source=instagram&utm_medium=bio
- Google Business Profile → sitio web: https://restauracionesantartida.netlify.app/servicios/?utm_source=google&utm_medium=perfil
- Reel o publicación de reparación de equipos de audio: https://restauracionesantartida.netlify.app/servicios/reparacion-audio?utm_source=instagram&utm_medium=reel
- Reel o publicación de restauración de muebles: https://restauracionesantartida.netlify.app/servicios/restauracion-muebles?utm_source=instagram&utm_medium=reel
- Reel o publicación de muebles a medida: https://restauracionesantartida.netlify.app/servicios/muebles-a-medida?utm_source=instagram&utm_medium=reel
- Reel o publicación de autoradios: https://restauracionesantartida.netlify.app/servicios/autoradios?utm_source=instagram&utm_medium=reel
- Reel o publicación de reparación de guitarras: https://restauracionesantartida.netlify.app/servicios/guitarras?utm_source=instagram&utm_medium=reel
- Configurador (Reels de tocadiscos): https://restauracionesantartida.netlify.app/tocadiscos?utm_source=instagram&utm_medium=reel

## 6. Medición
- Analítica: creá una propiedad GA4 y pegá el ID (`G-XXXXXXXXXX`) en `GA` al inicio de `assets/antartida.js`. Mide visitas, clics en WhatsApp y envíos del formulario.
- Search Console: agregá la propiedad `https://restauracionesantartida.netlify.app` y enviá `https://restauracionesantartida.netlify.app/sitemap.xml`. Ahí vas a ver con qué búsquedas te encuentran.

## 7. Para revisar vos
Los textos de servicios y preguntas frecuentes son generales: confirmá plazos, envíos y qué trabajos hacés en muebles, autoradios y guitarras antes de publicar. La web no muestra precios, proveedores ni fotos de componentes importados que no estén verificados.
