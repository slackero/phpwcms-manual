---
title: "Consejos y trucos"
description: "Recetas prácticas, advertencias y solución de problemas recopilados de la comunidad de phpwcms y actualizados para phpwcms 2.x."
sidebar_position: 0
---

# Consejos y trucos

Esta sección recopila recetas prácticas que van más allá de las páginas de referencia. El material procede de la antigua wiki de la comunidad de phpwcms, el sitio de documentación restaurado y respuestas recurrentes del foro de soporte, reescritas y comprobadas con phpwcms 2.x.

:::note[Acerca de esta sección]

El material antiguo de la comunidad se escribió para phpwcms 1.x: rutas como `content/tmp` o `include/inc_conf`, scripts de MooTools y PHP en línea están obsoletos. Todo lo que hay aquí usa la estructura de archivos 2.x, TinyMCE 8, los conjuntos de plantillas y el directorio de almacenamiento privado. La [tabla de migración](migrating-from-1x.md) asigna las ubicaciones y funciones antiguas a sus equivalentes actuales.

:::

## Encontrar la página adecuada {/* #find-the-right-page */}

| Página | Para | Preguntas típicas |
| --- | --- | --- |
| [Consejos para editores](editor-tips.md) | Editores | Enlaces profundos a partes de contenido, paginar y agrupar contenido, imágenes del centro de archivos, formularios, contenido multilingüe |
| [Consejos para administradores](administrator-tips.md) | Administradores | Cuentas bloqueadas, redirecciones y páginas 404, caché, correo y SMTP, mantenimiento de imágenes, robots y sitemap |
| [Consejos para integradores](integrator-tips.md) | Integradores y creadores de plantillas | Secciones condicionales de layout, secciones de plantilla basadas en archivos, entradas de cabecera, control de meta, etiquetas personalizadas, navegación e idiomas |
| [Recetas de scripts de frontend](frontend-scripts.md) | Integradores | Uso de los scripts incluidos en `disabled/`, escritura de etiquetas personalizadas y disparadores de partes de contenido |
| [Solución de problemas](troubleshooting.md) | Todos | Páginas en blanco, errores de headers already sent, errores de memoria, problemas de actualización, imágenes faltantes, bucles de inicio de sesión |
| [Migrar desde phpwcms 1.x](migrating-from-1x.md) | Actualizadores | Rutas y funciones antiguas asignadas a 2.x, etiquetas obsoletas, PHP en línea, cambios del editor |

## Cómo se organizan los consejos {/* #how-the-tips-are-organized */}

- Cada receta nombra el lugar del backend o el archivo que toca.
- Los fragmentos de código están completos para phpwcms 2.x: PHP 8.5, guarda `PHPWCMS_ROOT` y escape de salida.
- Cuando una página de referencia ya explica un mecanismo en detalle, el consejo enlaza a ella en lugar de repetirlo.

## Pasos siguientes {/* #next-steps */}

- [Consejos para editores](editor-tips.md)
- [Consejos para administradores](administrator-tips.md)
- [Consejos para integradores](integrator-tips.md)
- [Solución de problemas](troubleshooting.md)
