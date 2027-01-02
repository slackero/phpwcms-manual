---
title: Conjuntos de plantillas
description: Elige un conjunto de plantillas integrado, asígnalo a una plantilla de layout y gestiona los recursos CSS y JavaScript que proporciona.
sidebar_position: 3
---

# Conjuntos de plantillas

Un conjunto de plantillas empaqueta plantillas alternativas, valores predeterminados de plantilla y recursos de framework para un framework CSS. Cada plantilla de layout selecciona un conjunto de plantillas.

Los conjuntos de plantillas son la forma en que phpwcms 2.x incluye frontends listos para usar. Un conjunto contiene plantillas alternativas completas para cada parte de contenido, los archivos CSS y JavaScript del framework con sus licencias y preajustes de layout de página opcionales. En una instalación nueva, el asistente de configuración crea las plantillas de layout a partir de los preajustes de los conjuntos seleccionados, así que un sitio nuevo renderiza páginas con estilo sin editar ninguna plantilla. Tus propias plantillas siempre prevalecen sobre los archivos del conjunto, lo que mantiene las personalizaciones separadas de los archivos incluidos y a salvo entre actualizaciones.

![Selector de conjunto de plantillas en el editor de plantillas](/img/manual/es/template-sets/01-template-sets.webp)

## Conjuntos de plantillas integrados {/* #built-in-template-sets */}

| Conjunto | Framework incluido | Notas |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Conjunto predeterminado con plantillas alternativas completas |
| **Bootstrap 6** | Bootstrap 6.0 alpha, Bootstrap Icons | Conjunto de vista previa mientras Bootstrap 6 sigue en alpha |
| **Tailwind CSS** | Tailwind CSS 4 | Estilos de utilidad precompilados |
| **UIkit** | UIkit 3, iconos | Plantillas UIkit con clases `uk-*` |
| **Bulma** | Bulma 1.0 | Plantillas Bulma de columnas, tarjetas y formularios |
| **Pico CSS** | Pico CSS 2 | Plantillas semánticas estilizadas por Pico |
| **Plain** | ninguno | Plantillas semánticas sin framework |
| **Legacy** | ninguno | Plantillas alternativas originales para layouts existentes |

El conjunto predeterminado es Bootstrap 5. El conjunto legacy no tiene recursos de framework y no se ofrece en el asistente de configuración.

## Plantillas de layout incluidas {/* #shipped-layout-templates */}

En una instalación nueva, el asistente de configuración crea plantillas de layout a partir de los preajustes de layout de página de cada conjunto moderno. Con el conjunto predeterminado obtienes estas entradas en **Diseño** → **Plantillas**:

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

La plantilla **Full width** renderiza solo contenido. **Left sidebar** añade una barra lateral izquierda con `{LEFT}`. **Right sidebar** añade una barra lateral derecha con `{RIGHT}`.

## Asignar un conjunto de plantillas {/* #assign-a-template-set */}

1. Abre **Diseño** → **Plantillas**.
2. Haz clic en una plantilla de layout para editarla.
3. Selecciona el conjunto en el campo **Conjunto de plantillas**.
4. Guarda la plantilla.

El conjunto seleccionado se aplica a toda la plantilla de layout, incluidas las plantillas explícitas de partes de contenido y la salida de impresión o PDF. El conjunto también controla los valores predeterminados de plantilla y las plantillas alternativas usadas por todas las páginas de la plantilla.

Las plantillas de layout existentes sin un conjunto almacenado se resuelven a `legacy`.

## Recursos y bibliotecas de plantillas {/* #template-assets-and-libraries */}

Cada conjunto reside en su propio directorio bajo `template/sets/<slug>/`:

| Directorio | Contenido |
| --- | --- |
| `tmpl/` | Plantillas alternativas para partes de contenido y funciones |
| `custom/` | Superposición del conjunto con variantes y ajustes de partes de contenido seleccionables |
| `css/` | CSS específico del conjunto |
| `js/` | JavaScript específico del conjunto |
| `img/` | Imágenes específicas del conjunto |
| `vendor/` | Archivos de framework incluidos y licencias |
| `module/` | Anulaciones de plantillas de módulos |

El manifiesto del conjunto enumera los recursos CSS y JS que phpwcms emite en la cabecera de la página. Los recursos del conjunto se cargan antes del CSS de plantilla del campo **Archivo css** de la plantilla de layout. Los directorios `css/`, `js/`, `img/` y `vendor/` son públicos. Los directorios `tmpl/`, `custom/`, `module/` y los archivos de manifiesto PHP están bloqueados al acceso web directo.

Las plantillas hacen referencia a archivos locales del conjunto con `{SET}`. Se resuelve a la ruta del conjunto activo bajo `template/sets/<slug>/`. El marcador de posición está vacío para el conjunto `legacy`.

Los conjuntos son autocontenidos. No cargan archivos de `template/lib/` ni de un CDN.

## Variantes de partes de contenido de los conjuntos {/* #content-part-variants-from-sets */}

Cada conjunto proporciona variantes seleccionables de partes de contenido. El selector de plantilla de parte de contenido las enumera con el prefijo del conjunto, por ejemplo `bootstrap-5:gallery-cards.tmpl`.

| Parte de contenido | Variantes | Conjuntos |
| --- | --- | --- |
| Images | `gallery-cards.tmpl`, `gallery-grid.tmpl` | Todos los conjuntos |
| Images special | `gallery-cards.tmpl` | Todos los conjuntos |
| File list | `cards.tmpl`, `singleline.tmpl` | Todos los conjuntos |
| FAQ | `cards.tmpl`, `accordion.tmpl` | Todos los conjuntos |
| Tabs | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Tabs | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Seleccionar una variante almacena el nombre de plantilla cualificado por conjunto en la parte de contenido.

## Directorio de plantillas del sitio {/* #site-template-directory */}

El directorio `template/lib/` contiene bibliotecas para el marcado de plantillas fuera de los conjuntos:

| Biblioteca | Finalidad |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | CSS de Bootstrap y JS del bundle para layouts heredados |
| `jquery/` | Versiones y plugins de jQuery |
| `glightbox/` | Caja de luz para galerías de imágenes |
| `cookieconsent2/`, `cookieconsent3/` | Scripts y temas de consentimiento de cookies |
| `splide/` | Deslizador |
| `simplegmaps/` | Envoltorio de Google Maps |
| `video-js/` | Reproductor de vídeo |
| `swfobject/` | Contenido Flash heredado |

No hagas referencia a `template/lib/` desde un conjunto. Para un layout moderno, usa los recursos proporcionados por el conjunto.

## Cambiar el conjunto de plantillas {/* #switch-the-template-set */}

1. Abre **Diseño** → **Plantillas**.
2. Abre la plantilla de layout.
3. Selecciona el conjunto nuevo en **Conjunto de plantillas**.
4. Guarda la plantilla.
5. Comprueba la salida del frontend en busca de enlaces de framework duplicados en el campo **Cabecera HTML**.

Cuando tu plantilla de layout todavía incluye Bootstrap o Bootstrap Icons manualmente en el campo **Cabecera HTML**, elimina esos enlaces después de seleccionar el conjunto Bootstrap 5. En caso contrario la página incluye los recursos dos veces.

## Proyectos relacionados {/* #related-projects */}

Los frameworks y bibliotecas incluidos son proyectos de código abierto. Sus archivos se incluyen en `template/sets/<slug>/vendor/` junto con sus archivos de licencia.

| Conjunto o biblioteca | Proyecto |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 y vista previa de Bootstrap 6 |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — caja de luz para galerías |
| **jQuery** | [jquery.com](https://jquery.com/) — usado por `template/lib/jquery/` y plugins |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — banner de consentimiento |
| **Splide** | [splidejs.com](https://splidejs.com/) — biblioteca de deslizador |
| **Video.js** | [videojs.com](https://videojs.com/) — reproductor de vídeo |
| **SimpleGmaps** | [subzane.github.io/simplegmaps](https://subzane.github.io/simplegmaps/) — envoltorio de Google Maps |

La lista completa con licencias reside en la página **About** del backend y en el README del repositorio de phpwcms. Consulta también [Estructura de directorios](../../getting-started/08-directory-structure.md) para la disposición de carpetas de `template/sets/` y `template/lib/`.

## Páginas relacionadas {/* #related-pages */}

- [Sistema de plantillas](01-template-system.md)
- [Editor de plantillas](../template-editor/01-template-editor.md)
- [Estructura de directorios](../../getting-started/08-directory-structure.md)
- [Consejos para integradores](../../tips/integrator-tips.md)
