# Cómo escribir artículos en este blog

## Estructura de archivos

Los artículos van en `src/content/posts/` como archivos `.mdx`.  
Usá `.mdx` siempre (no `.md`), aunque no uses componentes — así cualquier artículo puede escalar a componentes sin renombrar.

El nombre del archivo se convierte en la URL:

```
src/content/posts/mi-articulo.mdx  →  /blog/mi-articulo
```

Usá kebab-case, sin tildes ni caracteres especiales en el nombre del archivo.

---

## Frontmatter

Todo artículo empieza con un bloque frontmatter en YAML entre `---`.

```yaml
---
title: "Título del artículo"
description: "Descripción corta para SEO y la card en el listado."
pubDate: 2026-05-24
updatedDate: 2026-06-01       # opcional — muestra "Actualizado el" en el post
tags: ["tag1", "tag2"]        # opcional — por defecto []
draft: false                  # opcional — true = no aparece en build
cover: /images/mi-cover.png   # opcional — imagen de portada
coverAlt: "Descripción alt"   # opcional — alt de la portada
---
```

### Campos disponibles

| Campo | Tipo | Requerido | Descripción |
|---|---|---|---|
| `title` | `string` | Sí | Título del artículo. Aparece en el `<h1>`, la card y el `<title>` de la página |
| `description` | `string` | Sí | Descripción corta. Se usa en la card, meta description y Open Graph |
| `pubDate` | `date` | Sí | Fecha de publicación. Formato `YYYY-MM-DD` |
| `updatedDate` | `date` | No | Fecha de última actualización. Muestra badge "Actualizado el" |
| `tags` | `string[]` | No | Lista de etiquetas. Cada tag genera su propia página en `/tags/[tag]` |
| `draft` | `boolean` | No | Si es `true`, el artículo no aparece en el build. Default: `false` |
| `cover` | `string` | No | Ruta a la imagen de portada. Aparece en la card y al tope del artículo |
| `coverAlt` | `string` | No | Texto alternativo de la imagen de portada |

### Notas sobre los campos

- **`pubDate`**: el blog ordena por esta fecha de más reciente a más antigua. Podés postdatear.
- **`draft: true`**: útil para trabajar en borradores en el repo sin que se publiquen.
- **`cover`**: activa la animación de transición entre la card y el artículo (View Transition). Sin cover, no hay transición visual.
- **`tags`**: se normalizan a lowercase para las URLs. `"Node.js"` genera `/tags/node.js`.

---

## Imágenes dentro del artículo

### Modo 1 — Sintaxis Markdown (sin imports, recomendado para imágenes simples)

```md
![Descripción de la imagen](/images/foto.png)
```

El texto del `alt` aparece automáticamente como caption debajo de la imagen.  
Este modo funciona sin importar nada: el blog reemplaza todos los `<img>` por el componente `BlogImage`.

### Modo 2 — Componente explícito (cuando necesitás caption diferente al alt)

```mdx
import BlogImage from '../../components/mdx/BlogImage.astro';

<BlogImage
  src="/images/foto.png"
  alt="Texto alternativo para accesibilidad"
  caption="Caption personalizado que aparece debajo"
/>
```

### Props de BlogImage

| Prop | Tipo | Requerido | Default |
|---|---|---|---|
| `src` | `string` | Sí | — |
| `alt` | `string` | Sí | — |
| `caption` | `string` | No | Usa el valor de `alt` |
| `width` | `number` | No | — |
| `height` | `number` | No | — |
| `class` | `string` | No | — |

### Dónde guardar las imágenes

Las imágenes locales van en `/public/images/`. Se referencian con ruta absoluta desde la raíz:

```
public/
└── images/
    ├── mi-articulo-cover.png    →  /images/mi-articulo-cover.png
    ├── diagrama.svg             →  /images/diagrama.svg
    └── screenshot.png           →  /images/screenshot.png
```

También podés usar URLs externas directamente.

---

## Componentes disponibles en MDX

Como los artículos son MDX, podés importar y usar cualquier componente de Astro o React.

```mdx
import BlogImage from '../../components/mdx/BlogImage.astro';
```

Los componentes del blog están en `src/components/mdx/`.

---

## Formato y estilo

El contenido se renderiza con **Tailwind Typography** (`prose prose-invert`). Soporta todo el Markdown estándar:

- **Negrita** (`**texto**`) y *cursiva* (`*texto*`)
- `código inline` (backticks)
- Bloques de código con resaltado de sintaxis (triple backtick + lenguaje)
- Listas ordenadas y sin ordenar
- Tablas
- Blockquotes (`>`)
- Separadores horizontales (`---`)
- Headings `##`, `###`, `####`

---

## Tiempo de lectura

Se calcula automáticamente a partir de la longitud de la `description`. Es una aproximación — si querés ajustarlo, editá la lógica en `src/layouts/PostLayout.astro`.

---

## Borrador rápido

Para crear un nuevo artículo sin que se publique:

1. Crear `src/content/posts/mi-borrador.mdx`
2. Poner `draft: true` en el frontmatter
3. Escribir con tranquilidad — no aparecerá en el listado ni en el build

Cuando esté listo, cambiar a `draft: false` o eliminar el campo.
