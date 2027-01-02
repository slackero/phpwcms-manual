---
title: Bibliotecas de terceros
description: Bibliotecas de código abierto, frameworks y recursos cliente incluidos con phpwcms, con sus licencias y la página About del backend.
sidebar_position: 9
---

# Bibliotecas de terceros

phpwcms se basa en bibliotecas de código abierto. Los paquetes principales se enumeran aquí; los textos completos de las licencias se incluyen con sus archivos, la página **About** del backend muestra los agradecimientos y el README del repositorio reproduce esta lista.

La página **About** del backend en `phpwcms.php?do=about` muestra la versión instalada, la fecha de publicación, la revisión y los créditos de las bibliotecas incluidas.

## Paquetes del backend y de PHP {/* #backend-and-php-packages */}
| Biblioteca | Finalidad | Licencia |
| --- | --- | --- |
| AntiXSS | Filtrado XSS del HTML proporcionado por el usuario | MIT |
| CommonMark | Analizador de Markdown | BSD-3-Clause |
| Guzzle | Cliente HTTP e implementación de PSR-7 | MIT |
| HTML Purifier | Filtro y depurador de HTML conforme a los estándares | LGPL-2.1+ |
| Html2Text | Convierte HTML en texto sin formato | GPL-2.0+ |
| IDNA Convert | Codificador/decodificador de nombres de dominio internacionalizados | LGPL-2.1+ |
| MediaWiki Components | Clases de lectura de IPTC y SVG | GPL-2.0 |
| mPDF | Backend opcional de exportación PDF para `?print=2` (`enable_pdf = 1`); Composer o `phpwcms-mpdf-addon.zip` | GPL-2.0-only |
| OAuth2 Client and Microsoft Entra ID provider | Cliente OAuth 2.0 con proveedores de Google y Entra ID para cuentas de correo | MIT |
| PHPMailer | Creación y transporte de correo electrónico con soporte de XOAUTH2 | LGPL-2.1 |
| PhpSpreadsheet | Lectura y escritura de archivos de hoja de cálculo | MIT |
| Portable UTF-8 | Conversión de juegos de caracteres, validación de UTF-8 y generación de slugs | MIT / Apache-2.0 |
| Google2FA and BaconQrCode | Autenticación de dos factores (TOTP) y generación de códigos QR | MIT / BSD-2-Clause |
| SimplePie | Analizador de feeds RSS y Atom | BSD-3-Clause |
| SVG Sanitize | Limpieza y saneamiento de SVG | GPL-2.0+ |
| Symfony Polyfills | Compatibilidad con PHP 8 y polyfill de `strftime()` | MIT |
| Textile Parser | Analizador de marcado Textile | BSD-3-Clause |
| UniversalFeedCreator | Generación de feeds para RSS, Atom y OPML | LGPL-2.1+ |
| ZipStream-PHP | Generador de archivos zip en streaming | MIT |

## Bibliotecas de frontend y recursos cliente {/* #frontend-libraries-and-client-assets */}
| Biblioteca | Finalidad | Licencia |
| --- | --- | --- |
| Ace Editor | Editor de código y plantillas en el navegador | BSD-3-Clause |
| Bootstrap 5 | Interfaz del backend y framework del conjunto de plantillas `bootstrap-5` | MIT |
| Bootstrap Icons | Conjunto de iconos SVG | MIT |
| CKEditor | Editor WYSIWYG heredado | GPL / LGPL / MPL |
| CookieConsent | Aviso de consentimiento de cookies | MIT |
| Day.js | Manejo internacionalizado de fechas | MIT |
| Dropzone | Subida de archivos mediante arrastrar y soltar | MIT |
| exif-js | Lector de metadatos EXIF en el cliente | MIT |
| Flag Icons | Iconos SVG de banderas para la selección de idioma | MIT |
| Flatpickr | Selector de fecha y hora | MIT |
| Font Awesome Free | Biblioteca de iconos vectoriales | CC BY 4.0 / SIL OFL 1.1 / MIT |
| GLightbox | Visor de imágenes y medios | MIT |
| jQuery | Biblioteca principal de JavaScript | MIT |
| SimpleGMaps | Integración con Google Maps | MIT |
| SortableJS | Listas reordenables mediante arrastrar y soltar | MIT |
| Splide | Deslizador y carrusel | MIT |
| SWFObject | Ayuda para incrustar Flash en partes de contenido heredadas | MIT |
| TinyMCE | Editor WYSIWYG de texto enriquecido predeterminado | MIT |
| Tom Select | Control de selección con autocompletado | Apache-2.0 |
| Video.js | Reproductor de vídeo HTML5 | Apache-2.0 |

## Frameworks de conjuntos de plantillas {/* #template-set-frameworks */}
Los conjuntos de plantillas incluyen sus archivos de framework y de licencia en `template/sets/<slug>/vendor/`. Consulta [Conjuntos de plantillas](../integrator/templates/03-template-sets.md) para ver la lista de conjuntos y sus licencias.

## Véase también {/* #see-also */}
- [Instalar phpwcms](01-install.md)
- [Conjuntos de plantillas](../integrator/templates/03-template-sets.md)
- [Estructura de directorios](08-directory-structure.md)
