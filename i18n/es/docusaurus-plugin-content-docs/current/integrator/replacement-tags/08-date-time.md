---
title: Fecha y hora
description: Documenta las etiquetas de reemplazo fijas y paramétricas de fecha y hora y sus opciones de formato.
sidebar_position: 8
---

# Fecha y hora

Existen dos grupos de etiquetas de fecha: etiquetas fijas que toman su formato de la configuración, y etiquetas paramétricas que nombran el formato `date()` de PHP directamente dentro de la etiqueta.

## Sintaxis {/* #syntax */}

```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Etiquetas fijas {/* #fixed-tags */}

| Etiqueta | Formato predeterminado | Descripción |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Fecha actual, detallada (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Fecha actual, media (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Fecha actual. |
| `{DATE_ARTICLE}` | `Y/m/d` | Fecha del artículo mostrado, formateada con el valor predeterminado de plantilla de fecha de artículo. |
| `{TIME_LONG}` | `H:i:s` | Hora actual con segundos. |
| `{TIME_SHORT}` | `H:i` | Hora actual. |
| `{TIME_ARTICLE}` | `H:i` (formato de hora corta) | Hora del artículo mostrado. |

Las etiquetas de fecha fijas se formatean con los valores predeterminados de plantilla de fecha, así que el ajuste de idioma de fecha localiza los nombres de meses y días. Todos los valores proceden de la configuración de forma predeterminada; en los valores predeterminados de plantilla configuras la clave de idioma y las cadenas de formato.

## Etiquetas paramétricas {/* #parametric-tags */}

La pasada de fecha paramétrica se ejecuta sobre la página ensamblada después del renderizado del artículo y por entrada dentro de las plantillas de lista de artículos, sustituyendo:

| Etiqueta | Fecha usada |
| --- | --------- |
| `{DATE:format}` | Fecha del artículo en vista de artículo, hora actual en caso contrario. |
| `{NOW:format}` | Siempre la hora actual. |
| `{LIVEDATE:format}` | Fecha live del artículo. El contenido `[LIVEDATE]…[/LIVEDATE]` permanece solo cuando está definida. |
| `{KILLDATE:format}` | Fecha kill del artículo. El contenido `[KILLDATE]…[/KILLDATE]` permanece solo cuando está definida. |

Fuera de la vista de detalle de artículo, la pasada usa la hora actual para los cuatro valores, así que `{LIVEDATE:…}` y `{KILLDATE:…}` renderizan la hora actual allí.

El formato sigue los códigos de `date()` de PHP.

### Parámetro lang {/* #lang-parameter */}

```
{DATE:j. F Y lang=de}
```

Cuando la etiqueta termina con ` lang=<dos letras>`, el renderizador cambia a nombres localizados de días de la semana y meses para ese idioma. Los archivos de idioma de fecha incluidos cubren los idiomas de phpwcms, con alias `cz` a `cs`, `se` a `sv`, `vn` a `vi`, `el` a `gr`, `uk` a `ua`, `zh` a `zh-cn` e `in` a `id`. Un idioma vacío usa `{DOCTYPE_LANG}`.

Sin el parámetro `lang`, las letras de formato de día de la semana y mes siguen localizándose automáticamente cuando el idioma del documento no es `en` y el formato contiene `M`, `F`, `D` o `l`; en caso contrario se ejecuta el formato simple de `date()`.

### Opción set {/* #set-option */}

```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

Las devoluciones de llamada de fecha aceptan un ` set=` final en la parte de formato: un valor numérico es la marca de tiempo directa, una cadena se analiza en una marca de tiempo. Sin él, la etiqueta usa la fecha del artículo.

## Variante GMDATE {/* #gmdate-variant */}

Otro par paramétrico se aplica solo al texto de correo de newsletter y a la verificación del frontend, no a páginas normales:

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` toma una marca de tiempo o una cadena de fecha; `{GMDATE:…}` renderiza UTC. Usa la familia `{DATE:…}` de arriba en páginas normales.

## SORTDATE {/* #sortdate */}

La parte de contenido de noticias añade `{SORTDATE:format}` dentro de sus plantillas de entrada, vinculada a la fecha de ordenación de la entrada —una etiqueta con ámbito de parte de contenido—. La etiqueta se resuelve mediante las mismas devoluciones de llamada de fecha de arriba.

## Ejemplos {/* #examples */}

```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- La documentación anterior enumera variantes de mes como `{DATE_M_<format>}`; no existe tal manejador en phpwcms 2.x. Usa `{DATE:format lang=xx}` para obtener salida localizada.
- `{DOCTYPE_LANG}` define el idioma predeterminado del documento para la localización de fechas; consulta [etiquetas de meta y cabecera](07-meta.md).
- Las fechas de artículo que alimentan las etiquetas paramétricas se describen en [etiquetas de artículo](05-article.md).
:::

## Véase también {/* #see-also */}

- [Etiquetas de artículo](05-article.md)
- [Etiquetas de meta y cabecera](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
