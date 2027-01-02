---
title: Funciones y etiquetas varias
description: Recoge enlaces de lista de artículos, relacionados y palabras clave, inclusión de URL externa, breadcrumb, exploración, búsqueda, bloques de idioma y otras etiquetas de página completa.
sidebar_position: 11
---

# Funciones y etiquetas varias

Esta página recoge las etiquetas de reemplazo que quedan fuera de los grupos con páginas dedicadas. Todas se ejecutan en la cascada tardía, después de [SHOW_CONTENT](04-show-content.md) y de la navegación.

## NEW y RELATED {/* #new-and-related */}

### `{NEW:max[:category]}` {/* #newmaxcategory */}

Enumera los artículos más recientes de la instalación o de una categoría.

| # | Parámetro | Valor predeterminado | Descripción |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Número máximo de enlaces; `0` enumera sin límite. |
| 2 | `category` | *(vacío)* | ID de nivel de estructura para restringir la lista. |

La salida procede de los valores predeterminados de plantilla `news`: envoltorio `before` (`<div class="news">`) y `after`, por enlace `link_before` (`<p>`) y `link_after` (`</p>`), `link_symbol` opcional, `link_target`, título recortado en `link_length` con `cut_title_add`, y —cuando `date_format` está definido— un prefijo de fecha envuelto por `date_before` y `date_after` (`<span class="datelink">…</span>`, separador ` - `). La ordenación sigue el ajuste `sort_by` de `news`: `cdate` (creación), `ldate` (fecha live), `kdate` (fecha kill), si no fecha de cambio. Se omiten los artículos sin enlace de leer más; los artículos redirigidos enlazan a su destino de redirección.

### `{RELATED:max}` y `{RELATED:max:keywords}` {/* #relatedmax-and-relatedmaxkeywords */}

Enumera artículos cuyo campo de palabras clave coincide.

| # | Parámetro | Valor predeterminado | Descripción |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Número máximo de enlaces; `0` sin límite. |
| 2 | `keywords` | palabras clave del artículo actual | Lista separada por comas; `ALLKEYWORDS` se expande a la colección de palabras clave de la página; un `-` inicial excluye una palabra clave; las palabras clave de menos de 3 caracteres se descartan. |

La coincidencia es `LIKE %KEY%` contra cada palabra clave; se aplican el modo visible, la eliminación y la ventana live/kill; el artículo actual se excluye. La salida usa los valores predeterminados de plantilla `related`: envoltorio, prefijo y sufijo de enlace, símbolo, destino, recorte de título —análogos a `{NEW}`—. La ordenación sigue el ajuste `sort_by` de `related`: `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, por defecto fecha de cambio descendente.

## `{KEYWORD:keyword[,keyword]}` {/* #keywordkeywordkeyword */}

Coincide con artículos cuyo campo de palabras clave contiene marcadores `*keyword*` y devuelve un enlace. Un artículo coincidente se renderiza como un único enlace con la lista de palabras clave como texto del enlace. Varias coincidencias renderizan la palabra clave como texto plano seguido de un par de corchetes con enlaces numerados separados por barras: `Keyword [1|2]`. Ninguna coincidencia renderiza las palabras clave como texto. La salida se envuelve con los valores predeterminados de plantilla `keyword_before` y `keyword_after` de `article`.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` y `{BROWSE:PREV:text:flag}` {/* #browseuptext-browsenexttextflag-and-browseprevtextflag */}

| Etiqueta | Comportamiento | Indicador |
| -------- | -------- | ---- |
| `{BROWSE:UP:text}` | Enlace al nivel de estructura padre. | — |
| `{BROWSE:NEXT:text:flag}` | Enlace al siguiente artículo del nivel actual. | `1` continúa en subniveles y después al siguiente nivel de la misma profundidad de padre. |
| `{BROWSE:PREV:text:flag}` | Enlace al artículo anterior del nivel actual. | Mismo comportamiento de continuación. |

El parámetro `text` es el texto del enlace (`UP`, `NEXT`, `PREV` cuando está vacío). Cuando no existe destino, el texto se renderiza como texto plano; con un destino se convierte en un elemento `a`. Los niveles ocultos sin alias usan URL de ID de nivel.

## `{URL:address [CACHE=seconds]}` {/* #urladdress-cacheseconds */}

Las partes `address` y `CACHE=seconds` se separan con un espacio. Incluye una página HTML externa —pero solo la parte entre las etiquetas `body` y de cierre de `body`—. Los atributos `href`, `src` y `action` relativos se vuelven absolutos. El marcado se filtra contra una lista de permitidos que elimina scripts, estilos, manejadores de eventos, elementos desconocidos y URL no seguras, antepone a todos los valores `id` el prefijo `ext-` para que no puedan sobrescribir los ID propios del layout, y permite `target` (`_blank`, `_self`, `_parent`, `_top`). Otros atributos como `data-*` se descartan, el juego de caracteres se convierte al de la instalación y los marcadores PHP se escapan para HTML antes de la inserción.

```
{URL:https://example.com/news.html CACHE=3600}
```

Con `CACHE=seconds`, el contenido se almacena en la carpeta de almacenamiento temporal y se reutiliza hasta que caduca el tiempo de espera. La carga remota no escribe contenido cuando la solicitud falla. No lo confundas con el campo de URL simple dentro de las plantillas de partes de contenido de descarga.

## `{BREADCRUMB}` {/* #breadcrumb */}

Renderiza la ruta de niveles de estructura desde el nivel actual hasta la raíz.

| # | Parámetro | Valor predeterminado | Descripción |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | ID de nivel donde se detiene la ruta (incluido). Un valor negativo nunca se detiene antes y llega hasta la raíz. |
| 2 | `category only` | `0` | `1` omite el título del artículo —sin él, las páginas de artículo nombran el artículo después de la ruta—. |

Salida: nombres de nivel en orden de ruta. La posición actual también se enlaza, con la clase `breadcrumb-active`, salvo que el ajuste de breadcrumb del nivel desactive los enlaces; las reglas de niveles ocultos y el ajuste de breadcrumb de cada nivel deciden si un nivel aparece y si enlaza. La parte activa lleva el prefijo y sufijo activos de breadcrumb (predeterminado `<strong aria-current="page">`), las entradas sin enlace se envuelven con el prefijo y sufijo sin enlace de breadcrumb, y las partes se separan con el valor predeterminado de plantilla de espaciador de breadcrumb (predeterminado ` <span class="breadcrumb-spacer">&gt;</span> `).

## Marcadores de posición del formulario de búsqueda {/* #search-form-placeholders */}

El formulario de la parte de contenido de búsqueda usa marcadores de posición ofuscados que la cascada reescribe tarde:

| Marcador de posición | Reemplazado por |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — el nombre real del input. |
| `###search_input_value###` | Palabras de búsqueda actuales de la solicitud, el atributo value del input. |
| `###search_input_action:<article id>###` | URL del artículo que contiene la parte de contenido de búsqueda; se resuelve solo mientras ese artículo existe y está activo. |

El resaltado de resultados de búsqueda funciona con los marcadores `<!--SEARCH_HIGHLIGHT_START//-->` y `<!--SEARCH_HIGHLIGHT_END//-->` —con un parámetro GET `highlight`, el texto entre ellos se envuelve con el marcado de resaltado configurado; si no, los marcadores se eliminan—.

## Bloques de idioma y @@Text@@ {/* #language-blocks-and-text */}

| Etiqueta | Descripción |
| ----------- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Marcado de división de idioma, conservado para el idioma activo del frontend con `lang_parse` habilitado; la forma heredada `[xx]…[/xx]` también funciona. |
| `@@Text@@` | Sustitución i18n, aplicada cuando `i18n_parse` está habilitado; los tokens se almacenan por idioma del frontend en la carpeta de idioma de plantilla. |

:::note
Desde 2.0, un token `@@Text@@` de más de `i18n_token_max_length` caracteres o que contiene caracteres de control se renderiza como texto plano y no se escribe en el archivo de idioma. Un archivo de idioma por encima de `i18n_lang_file_max_size` deja de recibir entradas nuevas.
:::

Ejemplo de bloque de idioma:

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` y comentarios HTML en línea {/* #comment-and-inline-html-comments */}

`[comment]…[/comment]` elimina todo lo que hay entre las etiquetas al cargar la plantilla y como primer paso del análisis de plantilla, antes de que se ejecuten las etiquetas de reemplazo globales, así que puede contener explicaciones u ocultar marcado y etiquetas sin renderizarlos ni analizar nada dentro. Las etiquetas no distinguen mayúsculas de minúsculas y se admiten bloques anidados; un `[comment]` sin cerrar se deja sin cambios.

```
[comment]Draft section kept out of the rendered page[/comment]
```

Las plantillas de conjunto de plantillas y de partes de contenido incluidas usan `[comment]<!-- … -->[/comment]` para comentarios explicativos, mientras que los comentarios estructurales y de ajustes permanecen como comentarios HTML; los delimitadores de comentario interiores mantienen comentada la salida sin procesar de la plantilla si se renderiza fuera de phpwcms. Los comentarios HTML en línea ordinarios (`<!-- … -->`) se resuelven (eliminan) del contenido renderizado al final de la cascada de reemplazo. Los comentarios usados para estructura o ajustes de plantilla se conservan: marcadores de sección (`<!--NAME_START//-->` / `<!--NAME_END//-->`), comentarios de inyección de cabecera (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, condicionales de dispositivo (`<!--if:…-->`, `<!--!if:…-->`), comentarios condicionales de IE y directivas SSI (`<!--#…-->`).

## Otras etiquetas de página completa {/* #other-page-wide-tags */}

| Etiqueta | Descripción |
| --- | ----------- |
| `{CURRENT_URL}` | URL absoluta de la página; solo la plantilla de layout de impresión/PDF la aplica. |
| `[PRINT]…[/PRINT]` | Enlace de impresión, `print=1`, clase `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | Enlace PDF, `print=2`, clase `link-print-pdf`; requiere la salida PDF habilitada y el complemento opcional mPDF, o el ajuste heredado de convertidor externo. |
| `[BACK]…[/BACK]` | Enlace de volver atrás del historial del navegador, clase `link-back`; el contenido es el texto del enlace. |
| `[HTML]…[/HTML]` | Texto interior a través de la codificación de entidades HTML. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Texto interior a través del escape HTML. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Conserva el contenido interior cuando el ID de nivel actual coincide; `{IF_CAT_ID}` imprime el ID coincidente. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Variante negada; `{IF_NOTCAT_ID}` imprime el ID de nivel actual. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Etiqueta de guarda de nivel; `{LEVEL<n>_ID}` se resuelve al ID de nivel a profundidad `n` (raíz = 0). |
| `{LAZY_LOADING}` | Atributo de carga diferida, consulta [etiquetas de sitio](03-site.md). |
| `{RSSIMG}` | Icono RSS, consulta [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Ruta de redimensionado de imagen, consulta [etiquetas de sitio](03-site.md). |
| `{GT:style}text{/GT}` | Obsoleto: envuelve el texto en un elemento con la clase `gt-style`; se renderiza solo con la opción del módulo de traducción de Google habilitada. |

## Ejemplos {/* #examples */}

```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- La documentación anterior enumera más etiquetas en este grupo que no tienen manejador en phpwcms 2.x: `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` y `{EMAIL_*}`. Las etiquetas de imagen `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` y `{RANDOM_PNG}` existen solo cuando el modo obsoleto está habilitado.
- Los campos de paginación de lista de artículos `{PREV}`, `{NEXT}` y `{NAVI}` se describen en [etiquetas de artículo](05-article.md).
:::

## Véase también {/* #see-also */}

- [Descripción general de etiquetas de reemplazo](01-overview.md)
- [Etiquetas de sitio y servidor](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Fecha y hora](08-date-time.md)
