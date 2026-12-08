# FRANCYS — portfolio

Portfolio personal construido alrededor de una idea: **construyo cosas.**

Software, IA, vibecoding y deporte presentados como una sola persona
con varios resultados, no como departamentos separados.

```bash
npm run dev
```

Luego abre http://localhost:3000 (redirige a `/es`).

---

## Idiomas

Español por defecto en `/es`, inglés en `/en`. Las dos versiones se generan
estáticamente y cada una tiene su propia URL indexable, con `hreflang` entre
ellas. El selector del navbar son dos enlaces normales: funciona sin
JavaScript.

| Qué                 | Dónde                          |
| ------------------- | ------------------------------ |
| Texto en español    | `src/i18n/dictionaries/es.ts`  |
| Texto en inglés     | `src/i18n/dictionaries/en.ts`  |
| Idiomas disponibles | `src/i18n/config.ts`           |

`es.ts` define la forma del diccionario y `en.ts` está tipado contra ella: si
añades una clave en español, **el build falla hasta que la traduces**. Es
deliberado — un portfolio a medio traducir es peor que uno en un solo idioma.

Las cadenas con `{marcadores}` (por ejemplo `"{n} libres"`) se rellenan con
`fill()` de `src/lib/utils.ts`. El diccionario no puede contener funciones
porque tiene que poder cruzar a los Client Components.

## Antes de desplegar

Estos siguen siendo placeholders. Donde falta información la interfaz muestra
un campo vacío explícito (`[ añadir ]`, `Plantilla — reemplazar`), nunca un
enlace muerto:

| Qué                            | Dónde                             |
| ------------------------------ | --------------------------------- |
| Dominio de producción          | `src/data/site.ts` → `site.url`   |

Ya configurados: email, WhatsApp (solo mensajes, enlace `wa.me`), GitHub y
LinkedIn en `src/data/site.ts` → `contactLinks`.

## Añadir un proyecto

1. Abre `src/data/projects.ts`.
2. Copia la entrada existente.
3. Dale un `slug` único y rellena los campos en `es` y `en`.
4. Si quieres, borra una entrada de `work.reserved` en los dos diccionarios.

Aparece solo en el índice y genera su página en `/es/work/<slug>` y
`/en/work/<slug>`.

## Logos de tecnologías

`src/data/tech-icons.ts` está **generado**: son los logos y colores oficiales
de simple-icons incrustados en el repo, así que el sitio no arrastra ninguna
dependencia de iconos ni hace una petición de red por logo.

Las marcas cuyo color oficial es negro (Next.js, Express, GitHub) se
pintan en hueso, y Django y Flutter usan el tono claro de su propia paleta:
un logo negro sobre una página negra no es un logo. `brandHex` conserva
siempre el valor oficial.

Qué tecnologías se muestran y en qué grupo se decide en `src/data/tech.ts`.

## Sistema de diseño

Un vacío, un acento, dos tipografías. Los tokens están arriba de
`src/app/globals.css`:

- **Ink** `#000000` — la página es negra de verdad, no gris oscuro
- **Bone** `#e9e7e2` / **Ash** `#8a8781` / **Dust** `#78746b` — tres niveles de
  texto legibles; el más bajo está en el umbral AA sobre negro
- **Signal** `#4a78e8` — el único color de la interfaz. Marca lo que importa,
  nunca decora. Es un azul marino subido de luminosidad: un marino real da
  ~2:1 sobre negro y desaparece a tamaño de etiqueta
- **Navy** `#14294f` — el marino profundo, donde sí se ve con texto claro
  encima (la selección de texto)
- **Archivo** para la voz, **JetBrains Mono** para la máquina

Los logos de marca son el único sitio con color libre — eso es justo lo que
hace que la sección de tecnologías se escanee sin leer una sola etiqueta.

## Arquitectura

```
src/
  app/[locale]/   rutas, metadatos, imagen OG (una por idioma)
  components/
    layout/       frame, navbar, footer, medidor de scroll
    sections/     las secciones de la página
    system/       cursor, grano, motor de reveals
    ui/           Section, Reveal, Marquee, TechIcon, LocaleSwitch
  data/           contenido estructurado (sin texto traducible)
  i18n/           diccionarios y configuración de idiomas
  lib/            tipografías y utilidades
```

Las cinco secciones son: Sobre mí, Vibecoding, Proyectos, Tecnologías y
Contacto. Deporte × Tecnología vive dentro de Proyectos: es hacia dónde va el
trabajo, no un capítulo aparte.

## Movimiento

Los reveals al hacer scroll son CSS puro movidos por **un solo**
`IntersectionObserver` (`src/components/system/RevealEngine.tsx`), así que las
secciones siguen siendo Server Components y no se envía JavaScript por
elemento animado. `motion` solo se usa donde la física aporta: el muelle del
cursor y el menú móvil.

`prefers-reduced-motion` lo desactiva todo — grano, marquesina y el canvas del
hero incluidos — y devuelve el cursor del sistema.

Las entradas de la primera pantalla usan animaciones CSS en vez del observer,
para que el hero nunca dependa de JavaScript para pintarse.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion

Todas las rutas se prerenderizan estáticamente, en los dos idiomas.

```bash
npm run build   # build de producción
npm run lint    # eslint
```
