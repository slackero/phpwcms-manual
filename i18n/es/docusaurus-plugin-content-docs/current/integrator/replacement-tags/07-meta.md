---
title: Etiquetas de meta y cabecera
description: Explica cómo phpwcms rellena el título de página, la descripción, las palabras clave, los enlaces canónicos, Open Graph y otros valores de cabecera.
sidebar_position: 7
---

# Etiquetas de meta y cabecera

phpwcms construye la cabecera del documento automáticamente: doctype e idioma del documento, tipo de contenido, base href, título de página, descripción, palabras clave, enlace canónico y meta de uso compartido social. Tú la amplías con entradas de cabecera registradas por un script de renderizado del frontend, o con código personalizado en los campos de cabecera de una plantilla.

## Sintaxis {/* #syntax */}

```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` es la única etiqueta de reemplazo de este grupo. Los demás valores de cabecera se producen a partir de los ajustes del artículo, del nivel y de la configuración descritos abajo.

## Idioma del documento {/* #document-language */}

El atributo `lang` del elemento `html` procede del ajuste de idioma del doctype. El marcador de posición `{DOCTYPE_LANG}` está dentro de la cadena de plantilla del doctype y recibe el código de dos letras del idioma del frontend (por ejemplo `en`, `de`). Con `use_content_lang` habilitado, el idioma del nivel de estructura sobrescribe el predeterminado, así que un subárbol traducido sirve un atributo `lang` correspondiente. El mismo valor alimenta `og:locale` y las [etiquetas de fecha](08-date-time.md) localizadas.

Los doctypes XHTML (modos 1 y 2) emiten además `xml:lang`; las formas HTML 4.01 y HTML5 emiten solo `lang`.

## Título de página {/* #page-title */}

phpwcms escribe el título de página en el elemento `title`. El valor se construye a partir de tres partes —título del layout, nombre del nivel de estructura y título del artículo— combinadas en el orden configurado por `layout_title_order` (valor predeterminado `0`: título del layout, nivel, artículo), unidas por `layout_title_spacer` (valor predeterminado ` | `). Las órdenes `1` a `14` producen otras combinaciones hasta una sola parte; las partes vacías se omiten y los duplicados se colapsan.

Un título personalizado prevalece sobre el compuesto: el título de página del artículo para el artículo, el título de página del nivel para el nivel. Los pares de etiquetas de reemplazo dentro del título de página se limpian antes de la salida —los pares `{TAG}…{/TAG}` se reemplazan por su contenido interior—, así que las etiquetas sueltas nunca se filtran al título.

| Origen | Prioridad |
| ------ | -------- |
| Campo de título de página del artículo | 1 — vista de detalle del artículo |
| Campo de título de página del nivel | 2 — vista de nivel y modo de lista |
| Título compuesto de layout, nivel y artículo | 3 — alternativa |

## Descripción y palabras clave {/* #description-and-keywords */}

| Valor | Origen | Comportamiento |
| ----- | ------ | -------- |
| `description` | Campo Description del artículo mostrado | Se añade cuando el artículo define uno; alimenta `og:description`. |
| `description` | Texto de información del nivel actual | Alternativa cuando la página aún no tiene descripción y el nivel lleva un texto de información. |
| `keywords` | Palabras clave del artículo más palabras clave del nivel | Se combinan, se filtran las palabras clave de clase `*CSS-…*` y se añaden como una meta `keywords` cuando no se definió ninguna. |

La descripción y las palabras clave automáticas se añaden al bloque de cabecera personalizado solo cuando no se definió antes una meta `description` o `keywords` —una plantilla o un script de renderizado del frontend pueden definir antes la misma entrada para conservar su propio valor.

Robots: cuando la meta del artículo define `noindex` o `nofollow`, phpwcms emite un elemento meta `robots` y la cabecera HTTP `X-Robots-Tag` correspondiente.

## Enlace canónico {/* #canonical-link */}

El enlace canónico se resuelve en este orden:

| Origen | Campo o ajuste | Comportamiento |
| ------ | ---------------- | -------- |
| Canónico personalizado del artículo | Campo canónico del artículo | Reemplaza cualquier otro canónico. |
| Canónico personalizado del nivel | Campo canónico del nivel | Los valores relativos se resuelven contra la URL de instalación; un valor que empieza por `{SITE}` se expande primero a la URL de instalación. |
| Canónico automático | Predeterminado, salvo `canonical_off` | Apunta al alias del artículo, o al alias del nivel cuando el nivel muestra exactamente un artículo. |
| Desactivado | Ajuste `canonical_off` | Sin enlace canónico. |

Con `force301_2struct` habilitado, el canónico automático se convierte en una redirección 301 real al alias del nivel donde la redirección está permitida. Un nivel puede excluirse de la redirección, y las solicitudes POST y las vistas paginadas por partes de contenido conservan su URL. La redirección del nivel a su alias se ejecuta antes para URL simples de nivel (`force301_2struct`) y para URL de artículo con alias (`force301_id2alias`).

## Open Graph y uso compartido social {/* #open-graph-and-social-sharing */}

Cuando el renderizado de enlaces sociales está habilitado y la página permite compartir (por nivel o por artículo), el renderizador añade:

| Meta | Valor |
| ---- | ----- |
| `og:type` | `website` en páginas de nivel, `article` en páginas de artículo. |
| `og:title` | Título Open Graph sanitizado —título de artículo, nombre de nivel o título de layout, con los pares `{TAG}…{/TAG}` limpiados. |
| `og:url` | URL de la página sin los valores GET `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` y `subscribe`. |
| `og:site_name` | Título del layout cuando está definido. |
| `og:locale` | Configuración regional definida por un script de frontend, si no la configuración regional canónica de `{DOCTYPE_LANG}` con el idioma predeterminado y `en` como alternativas. |
| `og:description` | Descripción del artículo cuando está definida. |
| `og:image` | Imagen de tienda, noticia o artículo en el tamaño de imagen Open Graph configurado (valor predeterminado `1200x630x0`; `1200x630x1` se usa solo cuando el ajuste está vacío), si no la imagen Open Graph predeterminada cuando existe. |

Twitter y X Cards: `twitter:card` usa `summary_large_image` de forma predeterminada cuando la página tiene una imagen, si no `summary`. Un comentario de plantilla `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` o `<!--TWITTER:app-->` lo sobrescribe, igual que el valor `twitter:card` definido por un script de frontend. `twitter:site` procede del valor de sitio de Twitter configurado; `twitter:creator` procede del nombre del autor del artículo cuando empieza por `@`.

## Meta del generador {/* #generator-meta */}

El elemento meta `generator` y la cabecera `X-phpwcms-Release` se renderizan salvo que el generador esté deshabilitado en la configuración o la instalación se ejecute con whitelabel.

## Base href y viewport {/* #base-href-and-viewport */}

phpwcms añade un elemento base cuando `base_href` está definido (`true` usa la URL de instalación; una ruta usa esa ruta), y una meta `viewport` a partir del ajuste `viewport`. La pasada de doctype también escribe la meta de tipo de contenido a partir del juego de caracteres de la instalación, o la forma corta HTML5 `<meta charset="…">` en el modo de doctype 3 (`<!DOCTYPE html>`).

## Añadir meta desde scripts {/* #adding-meta-from-scripts */}

Los scripts de renderizado del frontend registran entradas de cabecera adicionales con `set_meta($name, $content, $type, $return, $allow_multiple)`:

| Valor | Valor predeterminado | Descripción |
| ----- | ------- | ----------- |
| Nombre o propiedad | — | Nombre meta (`description`) o propiedad (`og:image`). |
| Contenido | — | Valor, escapado para HTML en la salida. |
| Tipo de atributo | `name` | `name`, `property`, `itemprop`, `http-equiv` o cualquier nombre de atributo. |
| Devolver marcado | desactivado | Activado, devuelve la cadena meta construida en lugar de registrarla en el código de cabecera. |
| Permitir múltiples | desactivado | Activado, añade en lugar de sobrescribir — usado para varios valores `og:image`. |

## Ejemplos {/* #examples */}

```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Las entradas de cabecera personalizadas se insertan tal como se escriben y no pasan por la pasada de reemplazo. Escribe una URL completa para una entrada `og:image`, por ejemplo `https://example.com/images/share.png`; una etiqueta `{SITE}` dentro del código de cabecera permanece literal.

:::note
- `{DOCTYPE_LANG}` también selecciona nombres localizados de meses y días en las [etiquetas de fecha](08-date-time.md).
- `{SITE}` dentro de un valor canónico se expande a la URL de instalación; consulta [etiquetas de sitio y servidor](03-site.md).
- Un valor que empieza por `{SITE}` en una URL de formulario de inicio de sesión se expande de la misma forma; consulta [funciones de inicio de sesión](09-login-functions.md).
:::

## Véase también {/* #see-also */}

- [Etiquetas de sitio y servidor](03-site.md)
- [Etiquetas de artículo](05-article.md)
- [Fecha y hora](08-date-time.md)
- [Funciones de inicio de sesión](09-login-functions.md)
