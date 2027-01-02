---
title: Paginación de partes de contenido
description: Divide un artículo en páginas con las etiquetas de paginación de partes de contenido y opciones de menú.
sidebar_position: 6
---

# Paginación de partes de contenido

La paginación de partes de contenido convierte un artículo en varias páginas: cada parte de contenido pertenece a una página de paginación y el lector se mueve con enlaces numerados o enlaces anterior/siguiente. Las etiquetas de abajo se renderizan solo cuando el artículo usa paginación; cuando el artículo no tiene una segunda página, se elimina toda la sección `CP_PAGINATE` de la plantilla.

## Sintaxis {/* #syntax */}

```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Colócalas dentro de la plantilla de resumen de artículo —la alternativa del conjunto de plantillas activo, una plantilla de resumen personalizada o una variante de paginación. Protégelas con las secciones de corchetes correspondientes, por ejemplo `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, para que el marcado desaparezca cuando una dirección no existe.

## Cómo se recopilan las páginas {/* #how-pages-are-collected */}

Para cada parte de contenido, el backend almacena un número de página de paginación y un título de página opcional. La página `0` y la página `1` son la misma página; las partes de contenido sin número de paginación pertenecen a ella. El renderizador recopila páginas distintas solo de las partes de contenido del bloque `CONTENT` que son visibles y están dentro de su ventana live/kill. La página solicitada llega como la parte después del primer guion del ID del artículo, así que `index.php?aid=12-2` muestra la página 2 del artículo 12.

Mientras se muestra una página mayor que 1, la plantilla de resumen de artículo vuelve a la variante de paginación cuando existe: una plantilla de paginación en la carpeta de plantillas seleccionada, la alternativa de paginación del conjunto de plantillas activo, la alternativa del conjunto heredado o, en caso contrario, una alternativa integrada con enlaces anterior, siguiente y numerados.

## Etiquetas {/* #tags */}

| Etiqueta | Valor predeterminado | Descripción |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | Un enlace por página, etiqueta = número de página. Clases de enlace de `cp-paginate-link` y `cp-paginate-link-active`. Protege con `[CP_PAGINATE]…[/CP_PAGINATE]`. |
| `{CP_PAGINATE_PREV}` | — | URL absoluta de la página anterior, vacía en la página 1. |
| `{CP_PAGINATE_NEXT}` | — | URL absoluta de la página siguiente, vacía en la última página. |
| `{CP_PAGINATE_CLASS}` | — | Valor de la clase `cp-paginate-link`, una comodidad para plantillas fuera del renderizado de lista estándar. |

Los enlaces numerados se crean a partir de los atributos de plantilla `cp-paginate`: cada enlace se envuelve con `link-prefix` y `link-suffix`, y su etiqueta con `value-prefix` y `value-suffix`. El manejo de la página activa usa la clase `cp-paginate-link-active`.

Cuando los enlaces siguiente/anterior no están deshabilitados en la configuración, el renderizador también escribe elementos `link` con `rel="prev"` y `rel="next"` en la cabecera del documento para la página actual.

## CP_PAGINATE_MENU {/* #cp_paginate_menu */}

`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` renderiza un enlace por página usando el título de página almacenado de cada página como etiqueta (alternativa: número de página `#n`). Los parámetros personalizados sobrescriben los valores predeterminados:

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Parámetro | Valor predeterminado | Descripción |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML antes de cada enlace de elemento. |
| 2 | `item_suffix` | `link-suffix` | HTML después de cada enlace de elemento. |
| 3 | `active_class` | `cp-paginate-link-active` | Clase para el enlace de la página activa; cuando está vacía, se usa la clase predeterminada `cp-paginate-link-active` (`page-link active`). |
| 4 | `hide_active` | `0` | `1` quita la página activa del menú en lugar de marcarla. |

Con parámetros personalizados se elimina el envoltorio exterior (`wrap-prefix` y `wrap-suffix`); sin ellos se aplican los valores predeterminados, así que el menú se renderiza como una lista `<ul class="pagination">` de forma predeterminada.

## Ejemplos {/* #examples */}

Plantilla con marcado predeterminado:

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Salida para un artículo de dos páginas donde la página solicitada llega como `aid=12-2`:

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Enlaces anterior y siguiente protegidos por secciones:

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menú con títulos de página y la página activa oculta:

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- La página 1 enlaza de vuelta al alias de la página —alias del artículo cuando el artículo tiene uno, si no el alias del nivel, si no el ID del artículo; todas las demás páginas usan el ID del artículo y el número de página incluso cuando el artículo tiene un alias.
- Los nombres de clase y atributos predeterminados proceden de la configuración predeterminada: clases `page-link`, `page-link active` y `page-link disabled`, y los atributos `cp-paginate` `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), con `value-prefix`, `value-suffix` y `href-disabled` vacíos. Una plantilla puede sobrescribirlos en su inclusión de valores predeterminados de plantilla.
- Los marcadores de comentario `CP_PAGINATE_START` y `CP_PAGINATE_END` alrededor del bloque de paginación se eliminan mientras la paginación funciona, y la sección completa desaparece cuando el artículo no tiene páginas.
- El enlace canónico del artículo usa la URL paginada (`aid=<id>-<page>`); consulta [etiquetas de meta y cabecera](07-meta.md).
:::

## Véase también {/* #see-also */}

- [Etiquetas de artículo](05-article.md)
- [Etiquetas de meta y cabecera](07-meta.md)
- [Descripción general de etiquetas de reemplazo](01-overview.md)
