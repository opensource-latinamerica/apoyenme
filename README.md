# apoyen.me

> Apoya, sin importar la razón.

apoyen.me es una comunidad y plataforma donde personas pueden compartir con otros lo que sea que quieran: algo para ayudar en sus estudios, libros, computadoras, calculadoras, accesos a plataformas, cuentas beta, tiempo para enseñar, cosas para mascotas o lo que una persona ya no usa y quiere donar.

## La ideología

Nunca vamos a mostrar fotos de entregas. Nunca mostraremos imágenes de personas recibiendo cosas. No es nuestra ideología.

Nuestra ideología es apoyar sin importar la razón. Por eso se llama apoyen.me: no se trata de dar ayuda, se trata de apoyar una idea, un concepto, una ideología sin importar la razón por la cual se apoya, ni la razón por la cual se recibe el apoyo.

## Stack

- [Hugo](https://gohugo.io/) — sitio estático
- [Tailwind CSS 4](https://tailwindcss.com/) + [Vite](https://vitejs.dev/) — estilos (build propio del sitio)
- [tailbliss](https://github.com/nusserstudios/tailbliss) — tema, como **submodule** (nunca se edita)
- Diseño **rojo con blanco**, responsivo, con modo claro/oscuro

## Requisitos

- Hugo **extended** ≥ 0.152.0 (recomendado ≥ 0.158.0, ver nota abajo)
- Node.js ≥ 20 y npm

## Puesta en marcha

```bash
# clonar con el submodule del tema
git clone --recurse-submodules https://github.com/opensource-latinamerica/apoyenme.git
cd apoyenme

# instalar dependencias del build de CSS
npm install

# compilar el CSS (Tailwind → static/css/)
npm run build:css

# servidor de desarrollo
hugo server
```

El sitio queda en `http://localhost:1313/`.

## Build de producción

```bash
npm run build        # CSS + hugo --minify --gc → public/
```

## Estructura

```
.
├── assets/css/main.css   # Tailwind v4 + paleta roja (primary) + @source del tema
├── content/              # contenido en español (about, contact)
├── layouts/              # layouts propios (sobrescriben al tema, sin editarlo)
│   ├── index.html        # homepage: hero, cómo funciona, principios, CTA
│   └── partials/         # head.html y footer.html sobrescritos
├── static/
│   ├── images/           # logos SVG (site-logo, apoyenme-mark, apoyenme-logo)
│   ├── favicon.svg       # favicon SVG
│   ├── favicon/          # set de favicons PNG + manifest
│   └── css/              # CSS compilado por Vite (generado)
├── themes/tailbliss/     # submodule — no editar
├── hugo.yaml             # configuración del sitio
├── vite.config.mjs       # build de CSS del sitio
└── package.json
```

## Cómo personalizar

- **Contenido:** agrega archivos en `content/`. Usa `hugo new content <seccion>/<archivo>.md`.
- **Estilos:** edita `assets/css/main.css` (paleta, fuentes) y recompila con `npm run build:css`.
- **Layouts:** crea o sobrescribe archivos en `layouts/` — Hugo los prefiere sobre el tema.
- **Logo:** reemplaza los SVG en `static/images/` y `static/favicon.svg`.

> El tema vive en `themes/tailbliss/` como submodule y **nunca se edita**. Los nuevos estilos y layouts se crean en la raíz del sitio.

## Nota sobre la versión de Hugo

El tema tailbliss declara `min_version = 0.158.0`. Con Hugo 0.152.2 el sitio compila correctamente pero se muestra una advertencia de compatibilidad no fatal. Actualizar a Hugo ≥ 0.158 la silencia.

## Licencia

[CC0 1.0 Universal](LICENSE).
