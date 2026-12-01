# HN Programación

Portafolio personal de Hernán. Proyecto de práctica de desarrollo web.

## Enlaces

- Repositorio: https://github.com/hernannusshn/sitio-web-programacion
- Sitio publicado en Vercel: https://sitio-web-programacion.vercel.app/

El sitio de la entrega final se publica en Vercel. Si cambia el dominio,
actualizar este enlace.

## Páginas

- Inicio: presentación y carrusel con cinco imágenes.
- Sobre mí: perfil y aprendizaje.
- Proyectos: prácticas de programación.
- FAQ: acordeón de preguntas frecuentes.
- Contacto: información de contacto.

## Tecnologías y diseño

HTML5 semántico, CSS propio, Grid, Flexbox y Bootstrap 5.3.8.
Las cinco páginas incluyen navbar colapsable y las librerías de Bootstrap.
El contenido se organiza en una columna en mobile y dos desde 1024 px.
Se conserva la paleta azul, celeste y gris, con estados hover, focus y active.

## Estructura

- `index.html`: inicio, en la raíz para GitHub Pages.
- `pages/`: cuatro páginas secundarias.
- `styles/style.css`: único CSS propio, generado por Sass.
- `scss/`: código fuente de los estilos, organizado en partials.
- `package.json` y `package-lock.json`: comandos y versión del compilador.
- `assets/images/`: ilustraciones y fotografías locales.

## Uso local

Abrir `index.html` en el navegador. Se necesita conexión para cargar Bootstrap
desde jsDelivr. Las imágenes y el CSS propio usan rutas relativas.

## Publicación

En Settings → Pages seleccionar Deploy from a branch, rama `main`, carpeta
`/ (root)` y guardar. Confirmar la URL publicada y actualizar este README.
Ver `GUIA-GIT.md` para realizar los commits desde consola y mergear la rama.

## Fotografías

Fotografías de referencia de Unsplash, no son fotos personales ni proyectos propios:

- Escritorio: https://images.unsplash.com/photo-1498050108023-c5249f4df085 (identificador de imagen: photo-1498050108023-c5249f4df085).
- Código: https://images.unsplash.com/photo-1515879218367-8466d910aaa4

Las ilustraciones HTML, CSS y Bootstrap pertenecen a la entrega anterior.

## Arquitectura SCSS

El único punto de entrada es `scss/main.scss`. Cada módulo se carga con `@use`
y declara sus propias dependencias; no se utiliza `@import`.

- `utilities/_variables.scss`: colores, tipografía, espaciados y breakpoints.
- `utilities/_mixins.scss`: paneles y media queries con parámetros para tablet y desktop.
- `base/_base.scss`: reset y estilos globales.
- `base/_tipografia.scss`: fuente y tamaño del texto.
- `layout/_header.scss`, `_footer.scss`, `_nav.scss`: estructura del sitio.
- `layout/_contenido.scss`, `_escritorio.scss`, `_responsive.scss`: grilla y adaptación.
- `components/`: tarjetas, listas, imágenes, carrusel, botones, estados y acordeón.

Los módulos se cargan en el orden de las reglas originales para conservar
la cascada. Los partials usan variables, nesting y `&:hover`.

### Compilar

Instalar Node.js con npm si todavía no está instalado. Desde la raíz del proyecto:

```bash
npm ci
npm run build
```

Para recompilar automáticamente mientras editás:

```bash
npm run watch
```

Editar solamente los archivos `.scss`. No editar `styles/style.css`: es un
resultado generado y debe subirse al repositorio para que GitHub Pages pueda
servirlo sin instalar Sass. No subir `node_modules`.

## Entrega: animaciones y responsive

Se conserva el diseño y la arquitectura del módulo anterior, con Bootstrap
5.3.8 por CDN en las cinco páginas.

- Animación con librería: Animate.css 4.1.1 (`animate__fadeIn`) en el título
  principal de cada página. Se carga antes del CSS propio.
- Animación nativa: transiciones y `translateY` en tarjetas y botones,
  dentro de `components/_estados.scss`.
- Accesibilidad: `prefers-reduced-motion` desactiva los efectos agregados.
- Mixins con parámetros: `panel($fondo, $borde)` se aplica a presentación
  y secciones; `desde($ancho)` genera las media queries.
- `@extend`: presentación y secciones comparten `%panel-contenido`.
- Operadores Sass: el padding de tablet se calcula con suma y multiplicación.
- Mobile-first: una columna y medidas pequeñas sin media query.
- Tablet (`min-width: 768px`): aumentan tipografía y espaciado.
- Escritorio (`min-width: 1024px`): dos columnas con `minmax(0, ...)`.
- Textos largos pueden partirse y los controles del carrusel permiten wrap.

### Validación

`npm ci` y `npm run build` completados. Las cinco páginas conservan las rutas
relativas, la navbar y los componentes de Bootstrap. Se comprobó la existencia
de los destinos locales y de las imágenes.

La prueba automática en navegador no pudo ejecutarse porque Chromium está
bloqueado por el entorno de ejecución. Antes de entregar, revisar cada página
entre 375 y 1400 px, especialmente 768 y 1024 px, y probar menú, carrusel y
acordeón. Verificar que no haya scroll horizontal ni textos cortados.

## Entrega: SEO on-page y accesibilidad

Se optimizaron las cinco páginas sobre la entrega de animaciones y responsive:

- `title` y `meta description` únicos y acordes al contenido.
- Palabras clave naturales en títulos, encabezados y presentación: desarrollo
  web, formación, proyectos de HTML/C/Python, preguntas de programación y contacto.
- Un solo `h1` por página y jerarquía de encabezados sin saltos. Los títulos
  de las tarjetas dentro de la galería pasan a `h4`, debajo del `h3` de galería.
- Galerías agrupadas con `section` y nombre accesible. Se mantienen los `div`
  que Bootstrap necesita para navbar, carrusel y acordeón.
- Todas las imágenes tienen `alt` descriptivo. Los archivos existentes tienen
  nombres relacionados con su contenido (`html.svg`, `css.svg`, `bootstrap.svg`,
  `escritorio.jpg`, `codigo.jpg`); no hay imágenes con nombres tipo IMG_2043.
- Enlace «Saltar al contenido principal», visible al recibir foco del teclado.
- Enlaces reales al perfil de GitHub; se quitaron destinos genéricos de redes.
- Enlaces azul oscuro sobre fondos claros y navegación blanca sobre azul.
  El amarillo queda reservado a fondos oscuros.
- La entrega SEO no requería `meta keywords`; la entrega final sí las exige y ahora están incluidas en los cinco HTML.

### Verificaciones de esta entrega

Compilación Sass correcta. Validación estática de los cinco HTML: cierre y
anidación de etiquetas, IDs únicos, una descripción, un H1, jerarquía de
encabezados, alt no vacío y rutas locales y anclas existentes.

Contraste calculado mediante luminancia relativa: texto gris sobre blanco
12,63:1; azul sobre celeste 9,25:1; azul sobre tarjeta hover 8,01:1; blanco
sobre azul 11,52:1; amarillo sobre azul 7,99:1; blanco sobre botón hover
6,96:1. Todas estas combinaciones superan 4,5:1 para texto normal.

Chromium sigue bloqueado en el entorno; no se afirma una auditoría visual
ni completa con lector de pantalla. Conviene realizar esa revisión final
manualmente. Los estilos propios continúan en los partials SCSS y el CSS
compilado se incluye para GitHub Pages.


## Proyecto final

Se conserva el portafolio de cinco páginas con la arquitectura SCSS, Bootstrap,
animaciones, SEO y accesibilidad de las entregas anteriores.

- `index.html` en la raíz y cuatro HTML en `pages/`.
- Multimedia en `assets/images/`, con rutas relativas actualizadas.
- Cinco títulos, descripciones y etiquetas `meta keywords` diferentes.
- `scss/main.scss` contiene exclusivamente instrucciones `@use`.
- Estilos fuente en `scss/` y resultado compilado en `styles/style.css`.
- Build: `npm ci` y `npm run build`. El resultado publicable queda en `public/`.
- `vercel.json` configura el comando de compilación y la carpeta de salida.

Sitio desplegado en Vercel: https://sitio-web-programacion.vercel.app/

El despliegue se realiza desde los archivos del proyecto. La conexión automática
entre GitHub y Vercel todavía no está configurada; los cambios del repositorio
requieren un nuevo despliegue para verse en producción.
