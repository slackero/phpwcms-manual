---
title: SHOW_CONTENT
description: Incrusta resúmenes de artículos o partes de contenido renderizadas de otros artículos en la página actual.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` incorpora contenido renderizado a la página actual: teasers de resumen de artículos completos (modos `AS*`) o la salida de partes de contenido individuales (modos `CP*`). Se evalúa una vez por página ensamblada, así que el contenido incrustado no puede contener otro `{SHOW_CONTENT}`.

## Sintaxis {/* #syntax */}

```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` selecciona qué obtener y cómo ordenarlo; los valores restantes separados por comas son ID de artículo (para `AS*`) o ID de parte de contenido (para `CP*`).

## Parámetros {/* #parameters */}

| # | Parámetro | Valor predeterminado | Descripción |
| - | --------- | ------- | ----------- |
| 1 | mode, `\|count` o `\|template` opcional | — | Modo de las tablas de abajo; la parte anterior a la primera coma puede llevar `\|count` y/o `\|template` en modos `AS`. |
| 2…n | lista de ID | — | ID de artículo (`AS*`) o ID de parte de contenido (`CP*`). Las entradas no numéricas se descartan; solo se cargan ID numéricos mayores que 0. |

Los sufijos `|count` y `|template` se aplican a los modos `AS`: `AS|10` limita la salida a 10 artículos, `AS|10|custom.tmpl` nombra además una plantilla de lista, `AS|custom.tmpl` nombra solo la plantilla. Se acepta un nombre de plantilla cuando existe una plantilla de lista con ese nombre en el conjunto de plantillas activo o en plantillas personalizadas, o cuando es el literal `default`.

## Modos AS — resúmenes de artículo {/* #as-modes--article-summaries */}

`AS` devuelve resúmenes de artículo renderizados mediante una plantilla de lista. Sufijos de ordenación (`L` = live, `K` = kill, `C` = fecha de cambio, `R` = aleatorio, `T` = palabra clave):

| Modo | Orden | Nota |
| ---- | ---- | ---- |
| `AS` | sin orden explícito, orden de los ID dados | |
| `AS*P` (añade `P` a un modo base) | igual que el modo base | añade la prioridad del artículo delante de la columna de ordenación |
| `ASL` / `ASLD` | fecha live ascendente / descendente | fecha live |
| `ASK` / `ASKD` | fecha kill ascendente / descendente | fecha kill |
| `ASC` / `ASCD` | fecha de cambio ascendente / descendente | fecha de cambio |
| `AST` / `ASTD` | palabra clave ascendente / descendente | palabra clave |
| `ASR` | aleatorio | aleatorio |

### Opciones de selección AS {/* #as-selection-options */}

En lugar de una lista de ID, el segundo parámetro puede ser una palabra clave:

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Palabra clave | Comportamiento |
| ------- | -------- |
| `new` (predeterminado) | Artículos más recientes, fecha de creación descendente; limita el recuento con el sufijo `\|count` en el bloque de modo. |
| `random` | Selección aleatoria del conjunto coincidente; mismo manejo del recuento. |
| `related` | Coincide con el campo de palabras clave del artículo contra cada palabra clave siguiente; `\|AND` exige todas las palabras clave, `\|OR` (predeterminado) cualquiera. El artículo actual se excluye automáticamente. |

Todas las solicitudes `AS` excluyen automáticamente los artículos eliminados, respetan el modo de visibilidad y la ventana live/kill, y descartan el ID del artículo actual.

## Modos CP — partes de contenido {/* #cp-modes--content-parts */}

| Modo | Comportamiento |
| ---- | -------- |
| `CP` | Renderiza una parte de contenido por su ID de CP. Omite las partes de contenido asignadas a los bloques `CPSET` o `SYSTEM`. |
| `CPA` | Renderiza las partes de contenido propias del artículo (ID = ID de artículo), excluyendo `CPSET` y `SYSTEM`, en orden de clasificación manual. |
| `CPAD` | Como `CPA`, descendente. |
| `CPS` | Renderiza una parte de contenido por ID de CP, solo bloque `SYSTEM`. |
| `CPAS` / `CPASD` | Como `CPA`, pero solo partes de contenido del bloque `SYSTEM`, ascendente o descendente. |

La salida de la parte de contenido vuelve a ejecutar el renderizador completo de partes de contenido con el espaciado, el enlace superior y el enlace de edición del frontend que configura cada parte de contenido. Las partes de contenido alias resuelven su destino, y las partes de contenido de módulo se renderizan solo mientras el módulo está activo. Dentro de las plantillas de partes de contenido puedes imprimir el ID de la parte de contenido con `{CPID}` o `[%CPID%]`.

Se aplica el control de acceso: las partes de contenido cuyo ajuste de concesión deniega el estado de inicio de sesión actual del frontend se omiten.

## Salida {/* #output */}

La salida `AS` procede del renderizador de listas de resúmenes de artículo. La plantilla predeterminada lee la alternativa del conjunto de plantillas activo, después la alternativa del conjunto heredado; el bloque de modo puede nombrar otra plantilla. Campos de la plantilla:

| Campo | Contenido |
| ----- | --------- |
| `{TITLE}` / `{SUB}` | título y subtítulo del artículo, protegidos por `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | texto del resumen, limitado a `n` palabras (valor negativo: caracteres) |
| `{CATEGORYID}` | ID de nivel del artículo |
| `{CLASS}` | clase del artículo a partir de palabras clave `*CSS-class*` y meta del artículo |
| `{IMAGE}` | elemento `img` de la imagen de lista |
| `{ZOOMIMAGE}` | marcado de zoom o ventana emergente de enlace cuando está configurado |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | valores de miniatura generados |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | valores de imagen de zoom |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | valores del archivo original |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | partes del pie de foto de la imagen desde la información del archivo |
| `{ARTICLELINK}` / `{TARGET}` | destino del enlace del artículo, atributo target |
| `{EDITOR}` / `{ARTICLEID}` | nombre del autor, ID del artículo |
| `{MORE}` | marcado de leer más desde el valor predeterminado de plantilla de enlace de leer más |
| `{SPACE}` | definido para cada entrada después de la primera |
| `[SYSTEM]…[/SYSTEM]` | renderiza partes de contenido del bloque `SYSTEM` del artículo (ámbito de detalle o de lista) |
| campos de fecha | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, consulta [etiquetas de fecha](08-date-time.md) |

Paginación: el renderizador de listas de artículos también renderiza la navegación de la lista de artículos cuando el nivel pagina. La ubicación superior/inferior de la lista y un nombre de etiqueta global se configuran con el valor predeterminado de plantilla de paginación de artículos; con un valor `rt{RT}`, la navegación se expone a la página como etiqueta global `{RT}`.

## Ejemplos {/* #examples */}

```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
No anides `{SHOW_CONTENT}` dentro del contenido que incrusta; la etiqueta se resuelve una vez por página.
:::

:::tip
Para la vista de detalle de un solo artículo, usa en su lugar las [etiquetas de artículo](05-article.md) y los campos de plantilla de resumen.
:::

## Véase también {/* #see-also */}

- [Etiquetas de artículo](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Fecha y hora](08-date-time.md)
- [Descripción general de etiquetas de reemplazo](01-overview.md)
