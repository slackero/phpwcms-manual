---
title: Etiquetas de artículo
description: Resuelve valores de nivel de artículo como autor, categoría y fechas, y enumera los campos de plantilla de resumen de artículo.
sidebar_position: 5
---

# Etiquetas de artículo

Cuando la solicitud muestra un artículo, phpwcms almacena los datos del artículo en el contexto de la página y añade una pasada específica de artículo a la cascada de reemplazo. Las etiquetas de abajo se resuelven en toda la página —plantilla de layout, código de cabecera y pie, y salida de partes de contenido—.

## Sintaxis {/* #syntax */}

```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Etiquetas {/* #tags */}

| Etiqueta | Valor predeterminado | Descripción |
| --- | ------- | ----------- |
| `{AUTHOR}` | autor del artículo | Nombre del autor del artículo mostrado, protege con `[AUTHOR]…[/AUTHOR]`; vacío en modo de lista. |
| `{CATEGORY}` | nombre del nivel actual | Nombre del nivel de estructura del artículo en vista de artículo, nombre del nivel actual en modo de lista. |
| `{DATE_ARTICLE}` | — | Fecha del artículo formateada con el valor predeterminado de plantilla de fecha de artículo; consulta [etiquetas de fecha](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Hora del artículo formateada con el valor predeterminado de plantilla de hora corta. |
| `{CURRENT_ARTICLEID}` | `0` | ID numérico del artículo que se está renderizando, `0` en páginas de nivel. |
| `{CURRENT_CATEGORYID}` | `0` | ID numérico del nivel de estructura actual. |

En modo de lista sin una vista de detalle de artículo, `{AUTHOR}` se renderiza vacío y las etiquetas de fecha vuelven a la hora actual.

Las secciones siguen el patrón de guarda estándar: `[AUTHOR]…[/AUTHOR]` conserva el contenido solo cuando el valor existe, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` lo conserva en caso contrario.

## Campos de fecha del artículo {/* #date-fields-of-the-article */}

La pasada de fecha paramétrica recibe la fecha del artículo más las fechas live y kill del artículo mostrado y renderiza las [etiquetas de fecha](08-date-time.md) en toda la página:

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` y `[KILLDATE]…[/KILLDATE]` conservan su contenido interior solo mientras está definida la fecha live o kill, así que una plantilla puede ocultar una fila de fecha para artículos sin fecha.

## Campos de plantilla de resumen de artículo {/* #article-summary-template-fields */}

El detalle del artículo se renderiza mediante la alternativa del conjunto de plantillas activo, después la alternativa del conjunto heredado, o mediante una plantilla de resumen personalizada. El renderizador de detalle rellena:

| Campo | Contenido |
| ----- | --------- |
| `{TITLE}` / `{SUB}` | título y subtítulo del artículo |
| `{SUMMARY}` | texto del resumen, suprimido cuando el artículo oculta el resumen |
| `{IMAGE}` | elemento `img` de la imagen de resumen |
| `{ZOOMIMAGE}` | marcado de enlace de zoom cuando está configurado |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | URL de destino de la imagen y destino de la información del pie de foto |
| `{THUMB_*}` / `{IMAGE_*}` | valores de miniatura e imagen de zoom (nombre, relativa, absoluta, ancho, alto, extensión) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | identidad del archivo original |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | valores de pie de foto de la información del archivo |
| `{EDITOR}` | nombre del autor |
| `{MORE}` | un solo espacio mientras el artículo tiene un enlace de leer más |
| `{CLASS}` | clase CSS a partir de palabras clave `*CSS-class*` y meta del artículo |
| `[SYSTEM]…[/SYSTEM]` | partes de contenido del bloque `SYSTEM` del artículo |

El renderizado de lista usado por [SHOW_CONTENT](04-show-content.md) añade campos adicionales: `{SUMMARY:n}` resumen limitado a palabras, `{CATEGORYID}`, `{ARTICLELINK}` y `{TARGET}`, `{ARTICLEID}`, `{MORE}` como marcado completo de leer más y `{SPACE}` entre entradas.

La navegación de la lista de artículos es una cadena de plantilla separada colocada en la parte superior o inferior de la lista; dentro de ella `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` o `{NAVI:1-3}` crean los enlaces de página y `{POS}` indica si está en la parte superior o inferior. Los detalles de la paginación análoga de partes de contenido están en [paginación de partes de contenido](06-cp-paginate.md).

## Título de página {/* #page-title */}

Para la vista de artículo, phpwcms crea el título de página a partir de tres partes: título del layout, nombre del nivel del artículo y título del artículo. Se combinan en el orden configurado por `layout_title_order` (`0` a `14`, valor predeterminado `0` = título del layout, nivel, artículo), unidas por `layout_title_spacer` (valor predeterminado ` | `). Un título personalizado definido para el artículo o el nivel sobrescribe el compuesto. Consulta [etiquetas de meta y cabecera](07-meta.md).

## Ejemplos {/* #examples */}

Muestra la línea del autor solo cuando existe un autor:

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Muestra el nombre del nivel y una fecha de artículo con formato:

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- Las variantes `{ARTICLE:FIELD}` conocidas de documentación anterior no existen en phpwcms 2.x. Los campos de artículo llegan a las plantillas mediante los campos de plantilla de resumen de arriba, o mediante valores meta del artículo —descripción y palabras clave— descritos en [etiquetas de meta y cabecera](07-meta.md).
- Las etiquetas de fecha se resuelven en toda la página, así que también puedes colocar `{DATE_ARTICLE}` y `{TIME_ARTICLE}` en la plantilla de layout.
:::

## Véase también {/* #see-also */}

- [SHOW_CONTENT](04-show-content.md)
- [Etiquetas de meta y cabecera](07-meta.md)
- [Fecha y hora](08-date-time.md)
- [Descripción general de etiquetas de reemplazo](01-overview.md)
