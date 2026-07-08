# KS Estética Ni — Estado de la web

Landing page estática (HTML + CSS + JS, sin build ni dependencias). Lista para subir a Hostinger o cualquier hosting: arrastrar toda la carpeta.

## Estructura
```
ks estetica ni/
├── index.html          ← página principal (todo el contenido)
├── styles.css          ← estilos (paleta rosado/blanco/negro)
├── main.js             ← nav, menú móvil, reveals, formulario→WhatsApp
├── lib/manifest.js     ← datos de marca (número de WhatsApp, ciudad)
├── .htaccess           ← caché, compresión y seguridad (Apache/Hostinger)
├── favicon.svg         ← ícono de pestaña
├── robots.txt          ← indexación
├── sitemap.xml         ← mapa del sitio
└── assets/
    ├── img/hero.jpg              ← foto real (CC0, libre)
    ├── img/facial-mascarilla.jpg← foto real (CC BY 3.0, Diego Angel)
    └── credits.json             ← créditos de imágenes
```

## Secciones incluidas
Hero · Sobre el negocio · Servicios (Faciales, Corporal/Reductor, Equilibrium 360) · Beneficios · Galería · Testimonios · Ubicación (mapa) · Contacto (formulario→WhatsApp) · Footer · Botón flotante de WhatsApp.

## SEO
- **Título SEO** (60 car.): "Keyling Salazar | Estética Facial y Reductora en Managua"
- **Meta descripción** (≤155): faciales, radiofrecuencia, reductores y Equilibrium 360 en Managua.
- Palabras clave locales, HTML semántico, Open Graph, sitemap y robots.

## PENDIENTES (reemplazar antes o después de publicar)
1. **Dirección exacta + Schema local**: el bloque JSON-LD `HealthAndBeautyBusiness` está en `index.html` **comentado**. Cuando tengas la dirección exacta, descoméntalo y rellena `streetAddress`, `geo` (lat/long) y `openingHours`. Actualiza también el `q=` del iframe del mapa.
2. **Testimonios**: los 3 actuales son **de ejemplo** (marcados con comentario `DEMO`). Reemplázalos por reseñas reales (Google/Facebook) con permiso.
3. **Redes sociales**: en el footer, los enlaces de Instagram/Facebook apuntan a la plataforma genérica. Pon las URLs reales de Keyling.
4. **Horario**: confirmado solo "con cita previa". Si Keyling define días/horas, actualízalo en la sección Contacto.
5. **Fotos reales**: hay 2 fotos de stock libres. Recomiendo sustituir por fotos reales del local y tratamientos de Keyling. En la **Galería** hay 4 "tiles" de marca listos para cambiar por fotos (instrucciones en el comentario del HTML). Los flyers de Keyling también sirven.
6. **Dominio**: cambia `https://www.ksesteticani.com/` (canonical, OG, sitemap, robots) por el dominio final.

## Publicar
1. Sube TODA la carpeta por FTP/Administrador de archivos de Hostinger a `public_html/`.
2. Verifica que `.htaccess` subió (archivos ocultos).
3. Activa SSL y descomenta el bloque de redirección HTTPS en `.htaccess`.
4. Da de alta el sitio en Google Search Console y sube el `sitemap.xml`.

## Nota técnica
- Fuentes: Google Fonts (Fraunces, Inter, Great Vibes).
- El formulario no usa backend: arma un mensaje y abre WhatsApp con los datos. Si más adelante quieres recibirlos por correo, se puede conectar a Formspree o similar.
