# Restauraciones Antártida – proyecto web

## Probar en tu computadora
1. Instalá Python (python.org) o usá cualquier servidor local.
2. En esta carpeta: `python -m http.server 8000`
3. Abrí http://localhost:8000 (no abras index.html con doble clic: los catálogos necesitan servidor).

## Qué hay
- `index.html`: portada con las 5 secciones. `vinilos/`, `merchandising/`: catálogos.
- `tocadiscos.html`: tu configurador 3D, intacto. Único cambio: el número de WhatsApp y el teléfono (ahora 34345191192 / 54934345191192). Original en `_backup-original/`.
- `servicios/`: páginas anteriores (audio, muebles, autoradios, etc.), solo con el número actualizado.
- `data/*.json`: vinilos, remeras y fotos. Hoy están VACÍOS: no se inventó nada.
- Contacto único: las 2 primeras líneas de `assets/site.js` (y `assets/antartida.js` para servicios).

## Administrador (Decap CMS) – preparado, NO probado
Está en `/admin`. Guarda los cambios en un repositorio de GitHub, así que necesita:
1. Subir esta carpeta a un repo de GitHub y conectarlo a Netlify (o a otro hosting).
2. En Netlify: Site configuration → Identity → Enable; Identity → Services → Enable Git Gateway.
3. Invitarte como usuario y entrar en tudominio/admin.
Desde ahí cargás vinilos, remeras, precios, disponibilidad y fotos sin tocar código. Si preferís otro hosting, hay que cambiar el backend de `admin/config.yml`.

## Pendiente / decisiones tuyas
- Fotos reales y catálogos.
- Carrusel 3D de portada, antes/después en la home y mejoras SEO avanzadas: no incluidos aún.
- three.js sigue cargándose desde cdnjs (no pude descargarlo acá); para tenerlo local, bajá la r128 a `assets/` y cambiá la línea `<script src=...three.min.js>` en tocadiscos.html.
- `servicios/guitarras` y `muebles-a-medida` siguen en la carpeta pero no están en el menú ni el sitemap. Autoradios sigue como página, enlazada desde Audio solo en texto.
- Dominio: las URLs usan restauracionesantartida.netlify.app; cambialas si hosteás en otro lado.
