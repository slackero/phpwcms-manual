---
title: NAV_LIST_UL
description: Renderiza el árbol de niveles de estructura como navegación ul/li con variantes plegables, Bootstrap y de menú de artículos.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` es la etiqueta de reemplazo de navegación principal. Renderiza el árbol de niveles de estructura como marcado `ul/li`. Funciona igual en plantillas de layout, plantillas de partes de contenido y código de cabecera/pie del backend; puedes colocarla tantas veces como necesites.

## Sintaxis {/* #syntax */}

```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

Todos los parámetros están separados por comas. Los parámetros finales no definidos se pueden dejar vacíos (`,,`). No envuelvas nombres de clase ni valores entre llaves.

## Parámetros {/* #parameters */}

| # | Nombre | Valor predeterminado | Descripción |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(vacío)* | Variante de salida, consulta la tabla de tipos de menú de abajo. |
| 2 | `start_id` | `0` | ID del nivel de estructura desde el que empezar; `0` = raíz. |
| 3 | `max_depth` | `0` | Profundidad máxima de nivel; `0` = todos los niveles. |
| 4 | `class_path` | *(vacío)* | Clases de ruta activa y de lista, separadas por `\|`: el primer valor es la clase de ruta activa y del `<li>` activo, los valores siguientes son las clases `<ul>` por profundidad (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(vacío)* | Clases activas, separadas por `\|`: el primer valor en el `<li>` activo, el segundo en el `<a>` activo (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(vacío)* | Prefijo para ID de elemento: cada lista obtiene `id="<name>_<level_id>"`, cada elemento `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` desactivado, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (prefijo de clase predeterminado `nav-level-` más profundidad). Los valores mayores que 3 vuelven a `2`, los valores menores que 0 a `0`. |
| 8 | `wrap_link_text` | *(vacío)* | Envoltorio del texto del enlace: `prefix\|suffix` alrededor del texto dentro del elemento `<a>`. |
| 9 | `articlemenu` | *(vacío)* | Opciones de lista de artículos, solo relevantes para los tipos de menú de artículos — consulta abajo. |

## Tipos de menú {/* #menu-types */}

| Tipo | Comportamiento |
| ---- | -------- |
| *(vacío)* | Menú completo simple, todos los niveles desplegados. |
| `A` | Incluye los títulos de artículo de cada nivel como elementos de menú. |
| `AH` | `A`, pero omite el primer artículo (evita duplicar el enlace del padre). |
| `B` | Marcado `<li class="dropdown">` compatible con Bootstrap dropdown. |
| `BA` / `BAH` | Bootstrap más artículos, opcionalmente con el primer artículo oculto. |
| `P` | Renderiza también un enlace de nivel padre. |
| `PB` | Enlace de nivel padre más marcado Bootstrap dropdown. |
| `PA` / `PBA` / `PBAH` | Variantes con padre de los tipos de artículo. |
| `F` | Plegado: solo se despliega la ruta activa. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Variantes combinadas plegadas (plegado más artículos o enlace de padre). |
| `HCSS` / `HCSSP` | Menú CSS de ejemplo horizontal, opcionalmente con enlace de padre. |
| `VCSS` / `VCSSP` | Menú CSS de ejemplo vertical, opcionalmente con enlace de padre. |

`HCSS`, `HCSSP`, `VCSS` y `VCSSP` generan un andamiaje envolvente `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` o `<div class="vcssp_menu">` (tipo en minúsculas más `_menu`) pensado como punto de partida para tu propio CSS.

## Opciones de menú de artículos {/* #article-menu-options */}

El noveno parámetro solo lo usan los tipos que contienen `A`. Está separado por barras, con subvalores separados por dos puntos. La composición ilustrativa de abajo muestra todas las ranuras en una sola etiqueta:

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Ranura | Valores | Finalidad |
| ---- | ------ | ------- |
| 1 | profundidad inicial entera | El menú de artículos se renderiza desde esta profundidad de recursión en adelante; vacío o `0` renderiza en cada profundidad. |
| 2 | `W×H[×1]` | Tamaño de imagen de resumen del artículo; el `×1` final habilita el recorte. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Origen del texto: descripción del resumen, menutitle del artículo o texto teaser; el texto del enlace vuelve al título del artículo cuando no hay menutitle definido. `N` positivo = límite de palabras, `N` negativo = límite de caracteres. |
| 4 | `inside` | Renderiza el span del resumen dentro del enlace en lugar de después de él. |
| 5 | HTML | Plantilla de envoltorio personalizada para el resumen con marcadores de posición `[%IMAGE%]`, `[%IMAGE_NAME%]` y `[%TEXT%]`; el valor predeterminado es `<span class="amenu-extended">…</span>`. |

## Salida {/* #output */}

El renderizador produce elementos `<ul>` anidados, una clase por profundidad (nombre `nav-level-<depth>` cuando `wrap_ul_div` es `3`), con la ruta activa marcada por las clases de los parámetros 4 y 5. Las entradas de artículo reutilizan la imagen de resumen y el texto teaser configurados en las opciones de menú de artículos.

Uso típico en una plantilla de layout:

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Ejemplos {/* #examples */}

Menú completo desplegado desde la raíz, dos niveles de profundidad:

```
{NAV_LIST_UL:,0,2}
```

Menú plegado con clase de ruta activa y clase de enlace activo:

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Bootstrap dropdown con títulos de artículo e imágenes de resumen:

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
Las etiquetas de navegación obsoletas —`{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` y `{NAV_TABLE_COLUMN}`— aún existen pero solo se renderizan cuando el modo obsoleto está habilitado en el archivo de configuración. No las uses en plantillas nuevas.
:::

:::note
El enlace de cierre de sesión de felogin aparece como un último nivel virtual en la navegación cuando el enlace de cierre de sesión está configurado en el archivo INI de inicio de sesión; el renderizador de navegación lo recoge como una entrada normal.
:::

## Véase también {/* #see-also */}

- [Descripción general de etiquetas de reemplazo](01-overview.md)
- [Etiquetas de sitio y servidor](03-site.md)
- [Funciones y etiquetas varias](11-functions-misc.md)
- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
