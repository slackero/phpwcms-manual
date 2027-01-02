---
title: Editor de plantillas
description: Edita plantillas de layout en el backend de phpwcms para gestionar textos de bloque, variables de plantilla, CSS, JavaScript, seguimiento y consentimiento de cookies.
sidebar_position: 1
---

# Editor de plantillas

El editor de plantillas edita una plantilla de layout. Una plantilla de layout contiene el esqueleto HTML y los textos de bloque que envuelven todas las páginas que la usan.

![Editor de plantillas en el backend de phpwcms](/img/manual/es/template-editor/01-editor.webp)

## Abrir el editor de plantillas {/* #open-the-template-editor */}

1. En el backend, abre **Diseño** → **Plantillas**.
2. La lista muestra todas las plantillas de layout.
3. Haz clic en el nombre de una plantilla para editarla, o en **Crear una nueva** para añadir una plantilla.
4. El editor muestra los campos de la plantilla de layout seleccionada en cuatro pestañas: **Composición** (ajustes básicos), **Bloques** (textos de bloque), **Cabecera HTML** (marcado de cabecera y biblioteca de JavaScript) y **Tracking & Cookie Consent** (plantillas de consentimiento de cookies y la puerta de consentimiento para códigos de seguimiento). Las secciones correspondientes de abajo siguen ese orden; los campos **Tracking** pertenecen a la pestaña **Tracking & Cookie Consent** y se documentan junto a los ajustes de consentimiento de cookies.

## Ajustes básicos {/* #base-settings */}

| Campo | Finalidad |
| --- | --- |
| **Nombre** | Etiqueta mostrada en la lista de plantillas |
| **Estándar** | Se usa para niveles de estructura sin una plantilla seleccionada |
| **Composición** | Layout de página usado para ensamblar los bloques |
| **Conjunto de plantillas** | Plantillas alternativas y recursos de framework de `template/sets/<slug>/` |
| **Tratar como plantilla de OnePage** | Enlaza todos los niveles de estructura como anclas `#<alias>` en una página |
| **Configuración** | Archivo de `template/inc_settings/template_default/` que sobrescribe los valores predeterminados de plantilla |
| **Archivo css** | Selección múltiple de archivos de `template/inc_css/`; cada archivo se renderiza como un enlace de hoja de estilos |
| **URL de inicio de sesión FE** | Destino de redirección para niveles solo registrados; `{SITE}` se sustituye por la URL del sitio |

Cambiar el layout de página puede cambiar los bloques disponibles. El editor muestra un aviso y pide confirmación cuando existen diferencias relevantes para los bloques.

## Bloques {/* #blocks */}

El editor muestra un área de texto de código por bloque: cabecera, principal, izquierda, derecha, pie, el bloque de error y cada bloque personalizado definido en el layout de página vinculado.

Cada bloque ofrece un selector de archivo. El selector enumera archivos de `template/inc_cntpart/template-sections/<dir>/`, usando un directorio por bloque como `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` y `error/`. Cuando se selecciona un archivo, su contenido reemplaza el contenido del área de texto.

El bloque de error entiende dos secciones:

| Sección | Contenido |
| --- | --- |
| `[404]…[/404]` | Se muestra cuando se detectó un 404 |
| `[404_ELSE]…[/404_ELSE]` | Se muestra cuando la página se renderiza sin contenido |

## Variables de plantilla {/* #template-variables */}

Escribe etiquetas de layout y etiquetas de salida de partes de contenido dentro de los textos de bloque. Las etiquetas de bloque principales son:

| Etiqueta | Salida |
| --- | --- |
| `{HEADER}` | Partes de contenido de cabecera |
| `{LEFT}` | Partes de contenido del bloque izquierdo |
| `{CONTENT}` | Pila de artículos renderizada |
| `{RIGHT}` | Partes de contenido del bloque derecho |
| `{FOOTER}` | Partes de contenido de pie |
| `{<CUSTOMBLOCK>}` | Partes de contenido de un bloque personalizado |

Los textos de bloque también aceptan etiquetas de navegación como `{NAV_LIST_UL:…}`, etiquetas de sitio como `{SITE}` y `{TEMPLATE}`, etiquetas de fecha, condicionales y los comentarios de inyección de cabecera. Consulta [Etiquetas de layout](../layout-tags/01-layout-tags.md) para la lista completa.

## Cabecera HTML y JavaScript {/* #html-head-and-javascript */}

| Campo | Finalidad |
| --- | --- |
| **Cabecera HTML** | Marcado emitido en la cabecera de la página tal como se escribe, como metaetiquetas, enlaces y scripts |
| **Biblioteca JS** | Biblioteca base de JavaScript para la plantilla |
| **Cargar siempre** | Carga la biblioteca base en cada página |
| **Utilizar CDN** | Carga la biblioteca de JavaScript desde un CDN cuando está disponible |
| **Js onload** | Llamadas de JavaScript combinadas en el bloque DOM-ready |
| **Cargar frontend.js (más por razones históricas)** | Carga siempre `template/inc_js/frontend.js` |

Un valor de biblioteca no válido vuelve a `jquery-3.8-migrate`.

## Seguimiento {/* #tracking */}

El editor ofrece interruptores de habilitación y campos de ID para Google Analytics con gtag.js, Google Tag Manager y Matomo o Piwik.

| Servicio | Valores necesarios |
| --- | --- |
| Google Analytics | Interruptor de habilitación, **ID de seguimiento** (marcador de posición heredado `UA-XXXXX-Y`), opciones opcionales de anonimizar IP y cookies |
| Google Tag Manager | Interruptor de habilitación e ID de contenedor |
| Matomo / Piwik | Interruptor de habilitación, URL del host sin esquema e ID de sitio |

Los scripts de seguimiento se renderizan solo cuando hay un ID coincidente definido.

## Consentimiento de cookies {/* #cookie-consent */}

El editor admite dos variantes de consentimiento. Cuando ambas están habilitadas, prevalece la versión 3.

| Grupo | Ajustes |
| --- | --- |
| Versión 2 | Textos de mensaje, descartar, más y enlace, destino del enlace y tema |
| Versión 3 | Habilitar, recargar al cambiar, textos de botón y modal, tema, layout de modal y textos por categoría |

Las categorías de la versión 3 son General, Necessary, Functional, Analytics, Marketing, Social y More. Cada categoría tiene un indicador activo, un título y una descripción. Las traducciones se cargan de `template/lib/cookieconsent3/lang/<lang>.json` con inglés como alternativa.

| Opción | Finalidad |
| --- | --- |
| **Desactivar el código de seguimiento sin consentimiento** | Suprime los scripts de seguimiento hasta que exista la cookie de consentimiento con el nombre y valor configurados. El renderizado de otros scripts no se ve afectado. |

## Guardar, copiar y eliminar {/* #save-copy-and-delete */}

1. Haz clic en **Guardar plantilla** para almacenar la plantilla de layout.
2. El editor actualiza la caché del backend, así que las vistas de lista y los formularios de estructura ven el cambio de inmediato.
3. Usa **Copiar plantilla** para crear una plantilla nueva con los mismos ajustes.
4. Elimina una plantilla de layout desde la lista de plantillas.

El editor de plantillas combina los valores almacenados con los valores predeterminados actuales al cargar. Las opciones nuevas añadidas en una actualización de phpwcms siguen disponibles para plantillas antiguas.

## Páginas relacionadas {/* #related-pages */}

- [Sistema de plantillas](../templates/01-template-system.md)
- [Layout de página](../templates/02-layout-templates.md)
- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
