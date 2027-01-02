---
title: RSS
description: Documenta la etiqueta de reemplazo del icono RSS y el marcado de enlace de feed para plantillas de frontend.
sidebar_position: 10
---

# RSS

phpwcms sirve feeds desde su endpoint de feeds, y la capa de plantilla ofrece la etiqueta del icono RSS más el marcado de enlace de feed.

## Sintaxis {/* #syntax */}

```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Etiquetas {/* #tags */}

| Etiqueta | Valor predeterminado | Descripción |
| --- | ------- | ----------- |
| `{RSSIMG}` | icono de feed SVG en línea | Se reemplaza por el valor predeterminado de plantilla de imagen RSS. El valor predeterminado es un icono de feed SVG en línea (`width="14" height="14"`, relleno `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Marcado de texto que se convierte en un enlace a `feeds.php?feed=<id>`; el texto interior es la etiqueta del enlace. |

## `{RSSIMG}` {/* #rssimg */}

```
{RSSIMG}
```

Sobrescribe el valor predeterminado de plantilla de imagen RSS en un archivo de anulación de valores predeterminados de plantilla para colocar tu propio marcado de icono. `{RSSIMG}` se resuelve en el bloque tardío de la cascada con las otras etiquetas globales (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` y `{BROWSE}`), después de los marcadores de posición del formulario de búsqueda.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Marcado de enlace de feed {/* #feed-link-markup */}

La capa de marcado de texto convierte el patrón de abajo en un enlace a `feeds.php?feed=<id>`:

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

La clase del enlace procede del valor predeterminado de plantilla de clase `link-rss` (`link-rss` de forma predeterminada). Los ID de feed y sus definiciones proceden del archivo de configuración de feeds.

## Ejemplos {/* #examples */}

Enlaza un feed con el icono incluido:

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Usa la forma de marcado de texto dentro de una parte de contenido:

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Plantilla de listado de feed (parte de contenido 22) {/* #feed-listing-template-content-part-22 */}

La parte de contenido de importación de feed RSS incluye sus propios campos de plantilla, resueltos dentro de esa parte de contenido —`{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` y los campos de entrada dentro de `{ITEMS}`—. Pertenecen a la referencia de la parte de contenido, no a la cascada global de etiquetas.

La parte de contenido de noticias envuelve su salida en `[NEWS_ENTRIES]…[/NEWS_ENTRIES]` por la misma razón.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` y otras etiquetas de reemplazo por feed de documentación anterior no tienen manejador en phpwcms 2.x. Genera páginas de feed mediante el endpoint de feeds o un script de renderizado del frontend.
- `{RSSIMG}` también aparece entre las [etiquetas de sitio y servidor](03-site.md) globales.
- Las etiquetas de búsqueda y exploración comparten la misma ranura de la cascada; consulta [funciones y etiquetas varias](11-functions-misc.md).
:::

## Véase también {/* #see-also */}

- [Etiquetas de sitio y servidor](03-site.md)
- [Funciones y etiquetas varias](11-functions-misc.md)
- [Descripción general de etiquetas de reemplazo](01-overview.md)
- [Parte de contenido RSS feed](../../editor/content-parts/22-rss-feed.md)
