---
title: Caché y rendimiento
description: Entiende cómo entrega phpwcms las páginas, qué controlan los ajustes de caché y qué acciones de mantenimiento vacían los datos en caché.
sidebar_position: 1
---

# Caché y rendimiento

phpwcms 2.x renderiza cada página en cada petición. No hay ninguna tabla de caché de página completa en la base de datos ni ninguna tabla `phpwcms_cache`. Los ajustes de caché de **Sistema → Configuración** controlan las cabeceras HTTP y los tiempos de espera, no copias almacenadas de páginas.

![El grupo de ajustes Cache en la página Configuration](/img/manual/es/cache-performance/01-cache.webp)

## Ajustes de caché {/* #cache-settings */}
Abre **Sistema → Configuración** y despliega **Caché**:

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `cache_enabled` | `0` | Interruptor heredado que se conserva por compatibilidad de configuración. No activa la caché de páginas en 2.x. |
| `cache_timeout` | `0` | Cuando se define en segundos, las páginas envían cabeceras HTTP de caché con una antigüedad máxima de ese valor. `0` desactiva estas cabeceras. |

Cuando `cache_timeout` está definido, el frontend envía las cabeceras `Expires`, `Last-Modified`, `Cache-Control` y `Pragma` con cada página. Un valor de `0` no envía ninguna de ellas.

La compresión de salida no la gestiona phpwcms. El servidor web se encarga de la compresión gzip o Brotli.

## Cachés de datos {/* #data-caches */}
| Caché | Ubicación | Se vacía o reconstruye |
| --- | --- | --- |
| Caché de imágenes | Archivos generados en el directorio de caché de imágenes | **Sistema → Vaciar caché de imágenes**. Los nuevos tamaños se regeneran en la siguiente petición. |
| Caché de metadatos de estructura | Valores del sistema en la base de datos | Se reconstruye automáticamente durante el renderizado de la página. No requiere ninguna acción manual. |
| Caché del mapa del sitio | Archivo del mapa del sitio en la carpeta de caché del almacenamiento privado | Se reconstruye pasadas 12 horas, o de inmediato cuando eliminas el archivo. |
| Caché de conversión de imágenes | Archivos en el directorio de caché de imágenes | Se vacía con la caché de imágenes. |

## Acciones de mantenimiento {/* #maintenance-actions */}
**Sistema → Vaciar caché de imágenes** pide confirmación y elimina todos los archivos JPG, PNG, GIF, SVG y WebP generados en el directorio de caché de imágenes. Informa del número de archivos eliminados. Los archivos de origen del almacenamiento de archivos no se tocan.

**Sistema → Mover archivos marcados para eliminar** pide confirmación y procesa los archivos marcados como eliminados. Según el ajuste `trash_delete_files`, cada archivo se elimina o se mueve a la carpeta de eliminación del almacenamiento de archivos. Vacía la carpeta de eliminación manualmente.

## Carga diferida {/* #lazy-loading */}
El ajuste `lazy_loading` del grupo **Imágenes y multimedia** controla cómo se cargan las imágenes y los iframes:

| Valor | Efecto |
| --- | --- |
| `lazy` | Carga las imágenes cuando entran en la ventana gráfica. Es el valor predeterminado y recomendado. |
| `eager` | Carga las imágenes de inmediato. |
| `auto` | Deja la decisión al navegador. |

Las plantillas colocan el valor de carga diferida con una etiqueta de reemplazo en el marcado de imagen.

## Interruptores de rendimiento {/* #performance-switches */}
| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `version_check` | `1` | Busca nuevas versiones de phpwcms en línea. Establécelo en `0` en servidores sin acceso a internet. |
| `gd_memcheck_off` | `0` | Establécelo en `1` para omitir la comprobación previa de memoria de PHP antes de redimensionar imágenes con GD. |
| `render_clean_html` | `0` | Interruptor de compatibilidad para el manejo de comentarios HTML. |

## Interruptores de depuración {/* #debug-switches */}
| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `db_errorlog` | `false` | Registra consultas y errores de la base de datos. Actívalo solo mientras diagnostiques un problema. |
| `log_404error` | `false` | Registra los errores 404 para el editor de redirecciones. |
| `disable_generator` | `false` | Elimina la metaetiqueta del generador y la cabecera de versión de la respuesta. |
| `disable_processed_in` | `false` | Elimina la cabecera de tiempo de procesamiento de la página. |

Desactiva los interruptores de depuración después del diagnóstico. El modo whitelabel elimina las cabeceras del generador y del tiempo de procesamiento independientemente de estos ajustes.

:::tip
- Después de cambiar los ajustes de imágenes, vacía la caché de imágenes. De lo contrario, los tamaños antiguos siguen sirviendo las dimensiones y la calidad anteriores.
- El directorio de caché de imágenes crece con cada combinación distinta de tamaño, recorte, calidad y enfoque. Vacíalo después de grandes cambios de contenido.
:::

:::note
- Las áreas de inicio de sesión del frontend inician sesiones en cada petición. Mantén desactivada la inicialización de sesiones del frontend cuando no se use el inicio de sesión del frontend. Los agentes de bot nunca inician sesiones.
- Eliminar el archivo de caché del mapa del sitio fuerza un mapa del sitio nuevo después de publicar contenido.
:::

## Véase también {/* #see-also */}
- [Procesamiento de imágenes](../image-processing/01-image-processing.md)
- [Almacenamiento de archivos](../file-storage/01-file-storage.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
