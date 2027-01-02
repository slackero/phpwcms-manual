---
title: Etiquetas de layout
description: Referencia de las etiquetas de plantilla de layout, secciones, parámetros y ejemplos prácticos para cabecera, principal, izquierda, derecha, pie, navegación, fechas y selección de contenido.
sidebar_position: 1
---

# Etiquetas de layout

Las etiquetas de layout son marcadores de posición en los textos de bloque de plantillas de layout y en el marcado de página. Una etiqueta inserta un valor o envuelve una sección condicional.

Existen dos notaciones: `{TAG}` inserta un valor, opcionalmente con parámetros como `{TAG:parameter}`. `[TAG]…[/TAG]` conserva su contenido cuando el valor existe, y `[TAG_ELSE]…[/TAG_ELSE]` se renderiza cuando el valor está vacío.

Las etiquetas funcionan igual en bloques de plantillas de layout y plantillas de partes de contenido. La mayoría de las etiquetas distinguen mayúsculas de minúsculas y deben escribirse en mayúsculas; solo unos pocos manejadores aceptan mayúsculas y minúsculas, como `{URL:…}`.

## Bloques de contenido {/* #content-blocks */}

| Etiqueta | Descripción |
| --- | --- |
| `{CONTENT}` | Pila de artículos renderizada, en modo de lista o de detalle de artículo |
| `{HEADER}` | Partes de contenido asignadas al bloque de cabecera |
| `{LEFT}` | Partes de contenido asignadas al bloque izquierdo |
| `{RIGHT}` | Partes de contenido asignadas al bloque derecho |
| `{FOOTER}` | Partes de contenido asignadas al bloque de pie |
| `{<CUSTOMBLOCK>}` | Partes de contenido asignadas a un bloque personalizado, usando el nombre del bloque en mayúsculas |

Cada bloque también entiende `[BLOCK]…[/BLOCK]` y `[BLOCK_ELSE]…[/BLOCK_ELSE]` para bloques vacíos o rellenos. Cuando un texto de bloque está vacío, las partes de contenido sin procesar se insertan en la celda del layout de página. Etiquetas como `{CONTENT_LEFT}` o `{CONTENT_TOP}` no existen.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Contexto de página {/* #page-context */}

| Etiqueta | Descripción |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | ID del artículo actual (`0` en modo de lista) e ID del nivel de estructura actual |
| `{LEVEL<n>_ID}` | ID del nivel de estructura a profundidad de breadcrumb `<n>`; la profundidad `0` es la raíz; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` conserva el contenido cuando el nivel existe |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Conserva el contenido cuando el nivel actual coincide con uno de los ID; la etiqueta contiene el ID coincidente |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Conserva el contenido cuando el nivel actual no coincide con ninguno de los ID; la etiqueta contiene el ID coincidente |

## Rutas del sitio {/* #site-paths */}

| Etiqueta | Descripción |
| --- | --- |
| `{SITE}` | URL absoluta del sitio incluida la carpeta de instalación. `{PHPWCMS_URL}` es un alias solo en contextos `replaceGlobalRT()` como correo de newsletter y verificación. |
| `{TEMPLATE}` | Ruta relativa del directorio de plantillas. `{PHPWCMS_TEMPLATE}` es un alias solo en contextos `replaceGlobalRT()` como correo de newsletter y verificación. |
| `{SITE_URL}` | Nombre de host en contextos de correo y sistema |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` o `loading="auto"` con `decoding="async"`; vacío solo cuando el ajuste no es válido o está vacío |
| `{PHPWCMS_RESIZE_IMAGE}` | Ruta del redimensionador de imágenes, o `im` cuando la reescritura de URL está activada |

## Navegación y estructura {/* #navigation-and-structure */}

| Etiqueta | Descripción |
| --- | --- |
| `{NAV_LIST_UL:…}` | Navegación de lista principal; acepta los parámetros de `NAV_LIST_UL` |
| `{BREADCRUMB}` | Ruta de breadcrumb del árbol de niveles |
| `{BREADCRUMB:<depth>}` | Breadcrumb limitado a la profundidad dada |
| `{BREADCRUMB:<depth>,<flag>}` | Breadcrumb con `<flag>` `1` que muestra la página actual como texto plano |
| `[PRINT]…[/PRINT]` | Enlace a la vista de impresión de la página actual |
| `[PRINT_PDF]…[/PRINT_PDF]` | Enlace a la vista PDF cuando la salida PDF está habilitada |
| `{SOCIAL_SHARE}` | Enlaces de uso compartido social |
| `{SOCIAL_SHARE:options}` | Enlaces de uso compartido social con opciones |
| `{RSSIMG}` | Icono RSS predeterminado |

## Fechas e información de artículo {/* #dates-and-article-information */}

| Etiqueta | Descripción |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Fecha actual en los formatos configurados |
| `{DATE_ARTICLE}` | Fecha del artículo en formato corto |
| `{TIME_LONG}`, `{TIME_SHORT}` | Hora actual |
| `{TIME_ARTICLE}` | Hora del artículo |
| `{DATE:<format>}` | Fecha actual en cualquier formato de fecha de PHP |
| `{NOW:<format>}` | Fecha actual; acepta `set=<timestamp>` en minúsculas |
| `{LIVEDATE:<format>}` | Fecha de inicio del artículo |
| `{KILLDATE:<format>}` | Fecha de fin del artículo |
| `{AUTHOR}` | Nombre del autor del artículo o alternativa del nivel |
| `{CATEGORY}` | Nombre del nivel actual |

En plantillas de página, las etiquetas de fecha aceptan un sufijo `set=<timestamp>` en minúsculas, por ejemplo `{DATE:d.m.Y set=1700000000}`. La forma en mayúsculas `SET:<timestamp>` solo la maneja `replaceGlobalRT()` para `{DATE:…}` y `{GMDATE:…}` en contextos de correo.

## Selección de contenido {/* #content-selection */}

| Etiqueta | Descripción |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Incorpora artículos o partes de contenido a cualquier bloque |
| `{RELATED:<count>}` | Artículos que comparten palabras clave con el artículo actual |
| `{RELATED:<count>:<opts>}` | Artículos relacionados con opciones |
| `{NEW:<count>[:<category-id>]}` | Artículos más recientes; el ID de categoría de nivel de estructura opcional limita la lista |
| `{KEYWORD:<keywords>}` | Convierte una lista de palabras clave en enlaces a artículos coincidentes |
| `{URL:<url>}` | Incluye el cuerpo de una página HTML externa. Deshabilitado salvo que `enable_url_rptag = true`. Caché con un espacio: `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Enlace al nivel padre; `{BROWSE:NEXT:<text>:<catdown>}` y `{BROWSE:PREV:<text>:<catup>}` enlazan al artículo siguiente y anterior; el indicador `0` o `1` controla el descenso a subniveles |

Los modos de `SHOW_CONTENT` incluyen `AS`, variantes de ordenación como `ASL`, `AST`, `ASC` y `ASR` (aleatorio), `D` opcional en las variantes de ordenación para descendente, `CP` para ID de partes de contenido, `CPS`, `CPC`, `CPAD`, `CPAS` y `CPASD`. Añade opciones con barras al modo `AS`: `{SHOW_CONTENT:AS|5,new}` limita el recuento, y `{SHOW_CONTENT:AS|5|template.tmpl,…}` también selecciona una plantilla de lista.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Marcadores del formulario de búsqueda {/* #search-form-markers */}

Los formularios de búsqueda creados a mano usan `###search_input_field###`, `###search_input_value###` y `###search_input_action:<article-id>###`. El último marcador apunta el formulario al artículo de búsqueda.

## Secciones de impresión {/* #print-sections */}

| Sección o etiqueta | Descripción |
| --- | --- |
| `{CURRENT_URL}` | URL de la página actual en salida de impresión y PDF |
| `[NO_PRINT]…[/NO_PRINT]` | Se elimina en salida de impresión y PDF |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | Opciones INI para salida PDF: `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Las vistas de impresión y PDF usan `print.tmpl` o `pdf.tmpl` del conjunto activo.

## Estado de inicio de sesión {/* #login-state */}

`[LOGGED_IN]…[/LOGGED_IN]` se renderiza para usuarios autenticados del frontend, `[LOGGED_OUT]…[/LOGGED_OUT]` para visitantes anónimos. No hay etiquetas de layout `{LOGIN_*}`; el formulario de inicio de sesión es una parte de contenido.

## Modo de lista, paginación y errores {/* #list-mode-pagination-and-errors */}

| Sección o etiqueta | Descripción |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Contenido mientras el nivel renderiza una lista de artículos; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` se renderiza en modo de detalle de artículo |
| `[404]…[/404]` | Contenido del bloque de error cuando se detectó un 404; `[404_ELSE]…[/404_ELSE]` se renderiza cuando no se renderiza contenido |
| `{CP_PAGINATE}` | Números de página de la paginación de partes de contenido |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | URL de página anterior y siguiente |
| `[CP_PAGINATE_MENU]` | Menú de títulos de partes de contenido paginadas |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Envuelve la lista de paginación |

## Comentarios, inyección de cabecera y bloques de idioma {/* #comments-head-injection-and-language-blocks */}

`[comment]…[/comment]` elimina su contenido al cargar la plantilla. Úsalo para notas de plantilla.

Los comentarios de inyección de cabecera colocan scripts y hojas de estilos en la cabecera de la página:

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

Una ruta `.js` o `.css` se emite tal como se escribe. Usa `{TEMPLATE}` o una ruta relativa a la raíz para archivos de script y hoja de estilos; un nombre `.css` simple se resuelve en `template/inc_css/`. Un valor JS que contiene `;`, `//` o `/*` se trata como código en línea y se emite una vez por código único; antepón `ready`, `domready` o `onload` (seguido de espacio en blanco o `:`) para combinarlo en el bloque DOM-ready. Cualquier otro valor JS se trata como nombre de plugin de `template/lib/jquery/plugin/`. Un CSS sin la extensión `.css` se convierte en un bloque de estilo en línea.

Con el análisis de idioma del frontend habilitado, `[LANG:de]…[/LANG:de]` y la forma heredada `[de]…[/de]` conservan el contenido para el idioma activo del frontend. El token `@@Text@@` se resuelve contra las tablas de traducción cuando el análisis de tokens de traducción está habilitado.

## Etiquetas obsoletas {/* #deprecated-tags */}

Etiquetas como `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` y `{GT:…}` se renderizan solo cuando el soporte de etiquetas obsoletas está habilitado.

## Véase también {/* #see-also */}

- [Etiquetas de reemplazo](../replacement-tags/01-overview.md)
- [Sistema de plantillas](../templates/01-template-system.md)
- [Editor de plantillas](../template-editor/01-template-editor.md)
- [Layout de página](../templates/02-layout-templates.md)
