---
title: Scripts de frontend
description: Ejecuta PHP personalizado en cada renderizado de página con scripts init de frontend, scripts de renderizado de frontend y disparadores de partes de contenido.
sidebar_position: 1
---

# Scripts de frontend

Los scripts de frontend te permiten ejecutar tu propio PHP dentro de cada renderizado de página del frontend sin editar archivos del núcleo. Dos directorios de hooks cubren el ciclo de vida de la página: los scripts init se ejecutan temprano y los scripts de renderizado cerca del final.

## Directorios de scripts {/* #script-directories */}

| Directorio | Se ejecuta | Puerta de configuración |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | Después de cargar la plantilla y el layout de página, antes del renderizado del artículo | `allow_ext_init`, habilitado de forma predeterminada |
| `template/inc_script/frontend_render/` | Después de la cascada de reemplazo, antes de la pasada final de renderizado de dispositivo | `allow_ext_render`, habilitado de forma predeterminada |

Coloca tus archivos de script directamente en cualquiera de los dos directorios. Ambos directorios llevan un archivo `.htaccess` que bloquea el acceso HTTP directo.

Los ejemplos incluidos residen en el subdirectorio `disabled/`. Mueve un archivo de ejemplo un nivel hacia arriba para activarlo.

## Orden de ejecución {/* #execution-order */}

1. phpwcms carga la configuración, la plantilla y el layout de página.
2. Se cargan los scripts de `template/inc_script/frontend_init/`.
3. Los módulos activos añaden sus scripts init de módulo.
4. Se renderizan el artículo y sus partes de contenido.
5. La cascada de etiquetas de reemplazo procesa la página.
6. Se cargan los scripts de `template/inc_script/frontend_render/`.
7. Los módulos activos añaden sus scripts de renderizado de módulo.
8. Se ejecuta la pasada final de renderizado de dispositivo.

Los archivos se cargan una vez por solicitud en orden alfabético por nombre de archivo. Se ignoran los subdirectorios. Solo se cargan archivos con extensión `.php`. Otros archivos del directorio siguen disponibles como datos.

## Scripts init {/* #init-scripts */}

Los scripts init se ejecutan antes de que exista ningún marcado de página. El contexto de página está listo: configuración, datos de estructura, niveles de breadcrumb, ajustes de plantilla, layout de página y valores predeterminados de plantilla.

Usos típicos:

- Redirigir a un visitante según el nivel de estructura o el dominio.
- Manejar la selección de idioma del frontend y las redirecciones.
- Definir el ID del body a partir del primer nivel de estructura.
- Preparar el contexto del usuario del frontend para la parte de contenido de inicio de sesión.
- Registrar devoluciones de llamada de disparadores de partes de contenido.

Los ejemplos incluidos incluyen un script de redirección de idioma, un script de comprobación de dominio, un script de inyección de ID de body y el script init de inicio de sesión del frontend.

## Scripts de renderizado {/* #render-scripts */}

Los scripts de renderizado reciben el marcado de página casi terminado en la entrada de contenido `all` y lo modifican en su lugar. También reciben el contenido renderizado, la configuración, los ajustes de plantilla, el layout de página y los valores predeterminados de plantilla.

Usos típicos:

- Sustituir marcadores de posición `{MYTAG}` personalizados en el marcado de la página.
- Reescribir enlaces o códigos cortos después de que se rendericen todas las partes de contenido.
- Añadir marcado generado a la página.
- Registrar etiquetas de reemplazo personalizadas para una pasada de análisis posterior (requiere `parse_html_mode` definido en `after` o `before+after`).
- Añadir scripts o estilos a la cabecera de la página.

Los scripts de renderizado se ejecutan antes de la pasada final de dispositivo y antes de la inserción de meta y OpenGraph. El marcado que escriben sigue pasando por los pasos de análisis restantes.

## Etiquetas de reemplazo personalizadas en scripts de renderizado {/* #custom-replacement-tags-in-render-scripts */}

Un script de renderizado puede registrar etiquetas de reemplazo globales personalizadas en la entrada de contenido `globalRT`. phpwcms sustituye estas etiquetas en la pasada `html_parser()` que también procesa `globalRT`. Con el valor predeterminado de `parse_html_mode` `before`, esa pasada se ejecuta antes de los scripts de renderizado, así que las etiquetas registradas por un script de renderizado no se sustituyen. Define `parse_html_mode` en `after` o `before+after` para ejecutar la pasada después de los scripts de renderizado, o sustituye directamente los marcadores de posición en `$content['all']`.

## Disparadores de partes de contenido {/* #content-part-triggers */}

Los scripts init y de renderizado pueden registrar una devolución de llamada de disparador de parte de contenido con la función de registro de disparadores. phpwcms llama a cada devolución de llamada registrada para cada parte de contenido renderizada y le pasa el marcado de la parte de contenido y su registro de base de datos.

Usa un disparador de parte de contenido cuando un marcador de posición necesite valores del registro de la parte de contenido, como una fecha de creación o el valor de un campo personalizado. El módulo de glosario usa un script de renderizado para sustituir códigos cortos de glosario por marcado de abreviatura.

## Scripts de módulo {/* #module-scripts */}

Los módulos registran scripts de hook en su archivo de valores predeterminados de módulo. phpwcms recopila los scripts de todos los módulos activos y los incluye justo después de los scripts del directorio de plantillas.

| Indicador | Script de módulo |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Los scripts de renderizado de módulo siguen las mismas reglas y usan las mismas globales que los scripts de `template/inc_script/frontend_render/`.

## Datos disponibles {/* #available-data */}

| Variable | Disponible en | Uso típico |
| --- | --- | --- |
| `$phpwcms` | Ambos | Valores de configuración y datos de agente de usuario |
| `$content` | Ambos | Datos de estructura, contenido principal, artículos, bloques de contenido |
| `$content['all']` | Solo renderizado | Marcado completo de la página |
| `$content['globalRT']` | Solo renderizado | Etiquetas de reemplazo personalizadas, sustituidas solo cuando `parse_html_mode` incluye `after` |
| `$template_default` | Ambos | Arrays de clases, atributos y ajustes |
| `$block` | Ambos | Ajustes de plantilla de layout y entradas de cabecera personalizadas |
| `$pagelayout` | Ambos | Valores de layout de página |

Los ayudantes de construcción de cabecera funcionan en ambas capas: metaetiquetas, JavaScript en línea, scripts DOM-ready, inicialización de bibliotecas y entradas directas en el array de cabecera personalizada. Las entradas de cabecera personalizadas con claves prefijadas con `head_` permanecen en la cabecera de la página incluso cuando los scripts se mueven al body.

## Seguridad {/* #security */}

1. Cada script debe comprobar que `PHPWCMS_ROOT` está definido en su parte superior y detenerse en caso contrario.
2. Trata ambos directorios como código desplegado, no como almacenamiento de medios. Los scripts se ejecutan con derechos completos de solicitud y pueden leer sesiones o redirigir respuestas.
3. Desactiva una capa definiendo su puerta de configuración en `0`.

Ambas capas están desactivadas cuando su puerta está deshabilitada. Una instalación pública endurecida puede ejecutarse sin ellas.

## Cuándo usar scripts de frontend {/* #when-to-use-frontend-scripts */}

| Necesidad | Uso |
| --- | --- |
| Redirigir o definir contexto antes del renderizado | `frontend_init` |
| Modificar el marcado final de la página | `frontend_render` |
| Añadir una etiqueta de reemplazo global | `frontend_render` con `globalRT` (requiere `parse_html_mode` `after` o `before+after`) |
| Añadir valores de parte de contenido desde el registro de base de datos | Disparador de parte de contenido |
| Ampliar el comportamiento de un módulo | Script init o de renderizado de módulo |

Usa primero una plantilla de parte de contenido o una etiqueta de layout. Añade un script de frontend solo cuando el sistema de plantillas no pueda expresar el cambio.

## Páginas relacionadas {/* #related-pages */}

- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
- [Sistema de plantillas](../templates/01-template-system.md)
