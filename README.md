# Torino Glass — Sitio web alternativo

Rediseño estático rápido y responsivo de [torinoglass.com.mx](https://torinoglass.com.mx/), listo para subir a cualquier hosting Apache (como el actual), Netlify, Vercel o Hostinger **sin tocar el sitio actual hasta aprobarlo**.

## Estructura del proyecto

- `index.html` — Página principal con:
  - Hero arquitectónico con propuesta clara, CTA a cotización y franja de marcas reales.
  - Explorador de las 5 líneas de producto (Vidrio, Aluminio, Herrajes e Insumos, Policarbonato, Acero Inoxidable) con URL compartible (`?linea=herrajes#productos`) y vista de las 5 líneas juntas.
  - Comparador visual interactivo de acabados y espesores de cristal (orientativo) conectado a cotización por WhatsApp.
  - Quiénes Somos, Catálogos descargables y Contacto con mapa + indicador de horario en vivo (`America/Mexico_City`).
- `catalogos.html` — Página dedicada de catálogos PDF con el mismo encabezado, pie de página y cotizador que `index.html`.
- `assets/js/config.js` — **Archivo único** con teléfonos, WhatsApp, dirección, horarios y URLs de catálogos.
- `assets/js/catalog-data.js` — Datos de las 5 líneas de producto y los 7 acabados de cristal.
- `assets/js/app.js` — Interacciones en JavaScript puro (sin frameworks pesados).
- `assets/css/styles.css` — Sistema de diseño fidelizado a la marca (`#0B0B0D`, `#1A5427`, `#FABA4C` sobre fondos claros y con contraste WCAG AA).
- `assets/images/` — Logo limpio (`logo-torino-clean.png`), isotipo recortado (`logo-torino-bull.png`), favicons (`favicon-32.png`, `favicon-180.png`) y 7 fotografías arquitectónicas optimizadas (~791 KB en total, sin texto quemado ni marcas de agua).
- `robots.txt` y `sitemap.xml` — Listos para SEO básico.

## Pendientes por confirmar antes de publicar

1. **Teléfonos y WhatsApp oficiales:** actualmente `assets/js/config.js` conserva los números del pie de página de `torinoglass.com.mx` (`55 5077 3105`, `55 5378 7233`, `55 5816 2546` y WhatsApp `56 1670 7917`). Solo edita `assets/js/config.js` cuando se confirmen los definitivos (y actualiza `"telephone"` en el bloque JSON-LD de `index.html`).
2. **PDF de Herrajes Brüken:** se mantuvo el enlace actual `https://torinoglass.com.mx/pdfs/Linea_Cristal_Catalogo_2025_2026.pdf`; conviene confirmar que corresponda a ese catálogo.
3. **Imágenes reales:** cuando cuenten con fotografías reales de la sucursal o proyectos y el logo en vector SVG, basta con reemplazar los archivos en `assets/images/` conservando los nombres (y quitar la leyenda *"Imagen ilustrativa de almacén"* en `index.html`).
4. **Publicación segura:** subir primero a una subcarpeta de prueba o dominio temporal antes de reemplazar el `index.html` actual.

## Cómo probar en local

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Luego abre `http://127.0.0.1:8765/index.html` en tu navegador.
