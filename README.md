# HN Programación

Portafolio de aprendizaje de Hernán, realizado para el curso de Desarrollo Web.

- Repositorio: https://github.com/hernannusshn/sitio-web-programacion
- Sitio: https://sitio-web-programacion.vercel.app/

## Páginas

Inicio, sobre mí, proyectos, preguntas frecuentes y contacto. El formulario
es una práctica estática: valida los campos en el navegador y no envía ni
almacena datos. El contacto disponible es el perfil de GitHub.

## Organización

- `index.html` y `pages/`: cinco páginas semánticas con SEO propio.
- `assets/images/`: ilustraciones y fotografías.
- `scss/`: variables, mixins con parámetros, extends, base, layout y componentes.
- `styles/style.css`: resultado compilado de SCSS.

`main.scss` contiene únicamente `@use`. El placeholder compartido está en
`utilities/_extends.scss`. Los estilos propios no seleccionan clases de
Bootstrap ni modifican el foco predeterminado.

## Compilar y publicar

Con el compilador Sass instalado, ejecutar desde la raíz:

```sh
sass --no-source-map scss/main.scss styles/style.css
```

Abrir `index.html` o publicar la raíz como sitio estático. Bootstrap y Animate.css
se cargan por CDN. No se necesitan scripts propios ni archivos JSON.

## Créditos

Fotografías de práctica de Unsplash, no son proyectos profesionales propios:
photo-1498050108023-c5249f4df085 y photo-1515879218367-8466d910aaa4.
