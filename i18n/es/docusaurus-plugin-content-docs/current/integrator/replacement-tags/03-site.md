---
title: Etiquetas de sitio y servidor
description: Resuelve URL de instalación, rutas de plantilla, valores de solicitud y salida de ayuda de imágenes.
sidebar_position: 3
---

# Etiquetas de sitio y servidor

Estas etiquetas representan rutas de toda la instalación y valores de solicitud. Funcionan en cualquier lugar donde se ejecute la pasada de reemplazo —plantillas de layout, plantillas de partes de contenido y código de cabecera/pie del backend—.

## Sintaxis {/* #syntax */}

```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

Todas son etiquetas simples sin parámetros.

## Etiquetas {/* #tags */}

| Etiqueta | Se resuelve en | Descripción |
| --- | ----------- | ----------- |
| `{SITE}` | URL de instalación | URL absoluta de la instalación, compatible con el protocolo. Consulta [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | ruta de plantilla | Ruta URL del directorio de plantilla actual, por ejemplo `template/`. |
| `{PHPWCMS_URL}` | URL de instalación | Mismo valor que `{SITE}`; consulta [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | ruta de plantilla | Mismo valor que `{TEMPLATE}`. |
| `{IP}` | IP del visitante | IP del cliente, anonimizada en modo GDPR. Consulta [Modo GDPR](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | ruta de redimensionado de imagen | `img/cmsimage.php` o, con la reescritura de URL habilitada, `im`. |
| `{LAZY_LOADING}` | cadena de atributo loading | `loading="…" decoding="async"` del valor de configuración `lazy_loading` (`lazy`, `eager` o `auto`, valor predeterminado `lazy`); vacío cuando está deshabilitado. Las partes de contenido lo añaden a sus etiquetas `img`. |
| `{RSSIMG}` | marcado de icono RSS | Valor del valor predeterminado de plantilla de imagen RSS, un icono de feed SVG en línea. |

`{RSSIMG}` pertenece al [grupo RSS](10-rss.md) y se enumera aquí solo por completitud.

## Ejemplos {/* #examples */}

`{SITE}` y `{TEMPLATE}` se sustituyen dos veces para que tanto la página final como la capa de marcado de texto las vean:

- En la pasada de reemplazo principal, antes de renderizar la navegación.
- Dentro de la capa de marcado de texto después de analizar el texto de las partes de contenido, para que un `{SITE}` dentro del texto de un artículo también se resuelva.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` se ejecuta como una sola pasada al final de la cascada de reemplazo, porque las partes de contenido lo incrustan en las etiquetas de imagen mientras se renderizan.

## PHPWCMS_URL {/* #phpwcms_url */}

`{SITE}` y `{PHPWCMS_URL}` llevan el mismo valor, pero se ejecutan en etapas diferentes:

| Etiqueta | Usada en | Se ejecuta para |
| --- | ------- | -------- |
| `{SITE}` | salida de página y capa de marcado de texto | cada solicitud del frontend |
| `{PHPWCMS_URL}` | la pasada de reemplazo global | texto de correo de newsletter y salida de verificación del frontend |

Usa `{PHPWCMS_URL}` en plantillas que se envían tanto al navegador como al texto de correo, por ejemplo una plantilla de confirmación de newsletter. En caso contrario usa `{SITE}`.

## Modo GDPR {/* #gdpr-mode */}

Con el modo GDPR habilitado en el archivo de configuración, `{IP}` devuelve una dirección anonimizada —la segunda mitad de la dirección se pone a cero (estilo IPv4 `76.97.0.0`)— en lugar de la dirección del cliente sin procesar. La etiqueta se resuelve solo dentro de la pasada de reemplazo global, así que está disponible en el texto de correo de newsletter y en la verificación del frontend, no en la salida de la página principal.

## Etiquetas ausentes en 2.x {/* #tags-not-present-in-2x */}

Las versiones antiguas y la documentación de terceros enumeran etiquetas de sitio adicionales que ya no existen. No las uses; la tabla muestra qué las reemplazó:

| Etiqueta eliminada | Reemplazo |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | texto de plantilla simple; los nombres de nivel proceden de la estructura, la navegación de [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | no disponible como etiqueta de reemplazo |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | no se manejan; usa condicionales de dispositivo `<!--if:…-->` o un script de renderizado del frontend |
| `{PHPWCMS_DOMAIN}` | no se maneja |

## Véase también {/* #see-also */}

- [Etiquetas de meta y cabecera](07-meta.md)
- [Funciones de inicio de sesión](09-login-functions.md)
- [RSS](10-rss.md)
- [Funciones y etiquetas varias](11-functions-misc.md)
