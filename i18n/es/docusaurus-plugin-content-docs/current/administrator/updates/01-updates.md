---
title: Actualizaciones
description: Busca nuevas versiones de phpwcms, aplica la actualización integrada y restaura una versión anterior desde la página System Update.
sidebar_position: 1
---

# Actualizaciones

Usa **Sistema → Actualización del sistema** para buscar una nueva versión de phpwcms y aplicarla. La página muestra la versión instalada, la última versión disponible, las notas de versión, el historial de actualizaciones y las acciones de restauración.

![La página System Update con las versiones instalada y disponible](/img/manual/es/updates/01-system-update.webp)

## Antes de actualizar {/* #before-you-update */}

Haz una copia de seguridad de tu base de datos y de tus archivos antes de cada actualización. Guarda ambas copias fuera del servidor web.

1. Exporta un volcado completo de la base de datos.
2. Copia estos archivos en un lugar seguro fuera del servidor web:
   - el archivo de configuración `conf.inc.php`
   - el directorio de plantillas
   - el directorio de almacenamiento de archivos
   - el directorio de caché de imágenes
   - la carpeta temporal del almacenamiento privado
3. Guarda un listado de directorios de la instalación actual para demostrar qué tenías.

El actualizador integrado crea su propia copia de seguridad en la carpeta de copias de seguridad del almacenamiento privado del mismo servidor. Esa copia ayuda con la reversión, pero no protege frente a un fallo del servidor. Descarga también una copia fuera del host.

## Buscar una actualización {/* #check-for-an-update */}

1. Abre **Sistema → Actualización del sistema**.
2. Lee **Versión instalada** y **Versión disponible**.
3. Haz clic en **Buscar actualizaciones** para obtener de nuevo los datos de la última versión.

La página obtiene la información de la versión de GitHub en la primera visita y conserva el resultado durante la sesión. Si la obtención falla, comprueba la conexión a internet y la disponibilidad de la API de GitHub, o inténtalo de nuevo más tarde.

## Aplicar una actualización {/* #apply-an-update */}

1. Abre **Sistema → Actualización del sistema** y confirma que hay una actualización disponible.
2. Lee las notas de versión.
3. Haz clic en **Hacer copia de seguridad & actualizar ahora**.
4. Confirma el diálogo.

El actualizador realiza estos pasos:

1. Vuelca la base de datos en la carpeta de copias de seguridad.
2. Descarga el paquete de la versión de GitHub y verifica su lista de archivos.
3. Planifica los archivos añadidos, modificados y eliminados. Omite `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/` y archivos raíz seleccionados (`.htaccess`, `robots.txt`). Los archivos de plantilla forman parte de la versión y se actualizan.
4. Aplica los cambios de archivos en modo de mantenimiento.
5. Actualiza el esquema de la base de datos.
6. Registra la ejecución en **Historial de actualizaciones**.

El actualizador requiere:
- una versión de phpwcms superior a 2.0.0
- que no haya migraciones de base de datos pendientes o fallidas
- la extensión `zip` de PHP
- un directorio de copias de seguridad escribible

Cuando hay migraciones pendientes, inicia sesión una vez en el backend para ejecutarlas antes de actualizar. Las instalaciones en la versión 2.0.0 o anterior usan el script de actualización independiente o una actualización manual con archivos en su lugar.

El panel System Update no tiene un campo de ruta del almacenamiento privado. Cambia `storage_path` en el grupo de configuración **Rutas** cuando la raíz de almacenamiento configurada no sea escribible.

## Cómo funciona el sistema de actualizaciones {/* #how-the-update-system-works */}

Cada versión de phpwcms adjunta dos archivos a su versión de GitHub:

- el **archivo de versión completo** con todos los archivos y dependencias de Composer, y
- un **archivo incremental** llamado `phpwcms-<version>-changes-from-<previous>.zip` que contiene solo los archivos modificados más un `DELETE-THESE.txt` que enumera los archivos que hay que eliminar.

El actualizador integrado descarga el paquete de versión completo para la versión de destino, verifica su lista de archivos con el manifiesto firmado y aplica el plan de archivos. Los cambios de base de datos se distribuyen como pequeños scripts de revisión (`rNNN`). Las revisiones pendientes se ejecutan automáticamente en el siguiente inicio de sesión en el backend; por eso una actualización reciente puede pedirte que inicies sesión de nuevo.

## Actualizar instalaciones antiguas {/* #update-older-installations */}

Las instalaciones en phpwcms 2.0.0 o anterior, incluidas las actualizaciones desde las líneas 1.x, no pueden usar el actualizador de la aplicación. Actualízalas con el actualizador independiente:

1. Haz una copia de seguridad de la base de datos y de los archivos como se describe arriba.
2. Descarga `setup/upgrade.php` del [repositorio de phpwcms](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) y colócalo junto a la instalación o ejecútalo desde la línea de comandos.
3. Ejecuta el script con PHP 8.5, ya sea en el navegador o mediante CLI. Crea su propio volcado de base de datos y copia de archivos, aplica los cambios de archivos y ejecuta las revisiones pendientes de la base de datos.
4. Las actualizaciones desde phpwcms 1.x no tienen manifiesto de actualización; el script necesita la opción `--allow-unverified` para esas.

:::tip
Para pasar de 1.x a 2.x, actualiza primero una copia local, comprueba el resultado e intercambia las carpetas después. El recorrido detallado está en la documentación del repositorio sobre actualizaciones.
:::

## Actualización manual con los archivos de versión {/* #manual-update-with-the-release-archives */}

Cuando el servidor no puede acceder a GitHub o el actualizador no está disponible, actualiza manualmente:

1. Extrae el archivo incremental sobre la instalación, o reemplaza los archivos de la instalación por el archivo de versión completo conservando `include/config/conf.inc.php`, tus carpetas de contenido y tus propias plantillas.
2. Elimina todos los archivos enumerados en `DELETE-THESE.txt`.
3. Inicia sesión en el backend para que se ejecuten las revisiones pendientes de la base de datos.

Conserva tus propias plantillas en `template/inc_cntpart/`, `template/inc_css/` y `template/inc_settings/`, y nunca edites en el lugar los archivos de conjuntos de plantillas incluidos ni las muestras incluidas. El actualizador y el archivo incremental reemplazan esos archivos incluidos.

## Después de una actualización {/* #after-an-update */}

1. Inicia sesión de nuevo si la actualización cambió la cookie de sesión.
2. Abre **Sistema → Comprobación de seguridad** y ejecuta **Reparar los hallazgos seguros**. Las actualizaciones omiten `content/`, `upload/`, `filearchive/` e `include/config/`, así que los archivos de protección de esos directorios no se actualizan automáticamente.
3. Comprueba la página de inicio del frontend, un inicio de sesión en el backend, el centro de archivos y una subida de imagen.
4. Vacía la caché de imágenes si la actualización cambió el manejo de imágenes.
5. Lee las notas de versión para conocer los pasos manuales de seguimiento.

## Problemas de actualización {/* #update-problems */}

- **Actualización bloqueada o error 500 tras una actualización:** los marcadores de revisión obsoletos en la carpeta `tmp/` del almacenamiento privado pueden bloquear la actualización de la base de datos. Elimina los archivos `r*.checked.tmp` de allí, cierra la sesión e inicia sesión de nuevo. Consulta [Solución de problemas](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **Se sobrescribió un archivo que habías personalizado:** las personalizaciones pertenecen a tus propios archivos. Restaura el archivo desde tu copia de seguridad y guárdalo con un nombre nuevo; consulta [Consejos para integradores](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **Una etiqueta obsoleta dejó de funcionar:** las etiquetas obsoletas son funciones eliminadas y permanecen desactivadas de forma predeterminada. Sustitúyelas por etiquetas actuales; consulta [Migrar desde phpwcms 1.x](../../tips/migrating-from-1x.md).

## Qué versión de PHP para cada línea de versión {/* #which-php-version-for-which-release-line */}

| Línea de phpwcms | PHP |
| --- | --- |
| 2.0.x (desarrollo actual) | 8.5 o más reciente |
| 1.12.x (estable) | 8.2 o más reciente |
| 1.9.x (heredada) | 7.4 o más reciente |

En hosts con PHP más antiguo, pasa a una línea de versión que coincida con la versión de PHP disponible. Una actualización de PHP necesita una versión de phpwcms que la admita; no parchees los archivos principales incluidos.

## Restaurar una versión anterior {/* #restore-a-previous-version */}

1. Abre **Sistema → Actualización del sistema**.
2. Localiza la ejecución de actualización en **Historial de actualizaciones**.
3. Haz clic en **Restaurar versión anterior**.
4. Confirma el diálogo.

La restauración se ofrece para filas con una copia de seguridad de archivos almacenada. Restaurar copia los archivos de la copia de seguridad y marca la ejecución como revertida. Restaura la base de datos desde tu propia copia de seguridad cuando el esquema también deba volver atrás.

## Modo de mantenimiento {/* #maintenance-mode */}

Durante los cambios de archivos, el sitio se ejecuta en modo de mantenimiento. El indicador caduca automáticamente a los 15 minutos. Tras una actualización fallida, el indicador permanece activo para que no se exponga un estado dañado. Haz clic en **Desactivar modo de mantenimiento** después de reparar la causa.

:::note
- Las actualizaciones conservan tu configuración y los archivos propios de la instalación.
- El actualizador conserva `robots.txt`.
- La carpeta de copias de seguridad contiene un volcado de base de datos comprimido con gzip, un espejo de archivos y una lista de archivos modificados con hashes. Está protegida por un archivo deny.
- Antes de la actualización se ejecuta una comprobación de espacio libre en disco. Una ejecución se cancela cuando quedan menos de 10 MB libres.
:::

:::warning
Si se rechaza una actualización por una firma de manifiesto no válida, no omitas la comprobación. Verifica el origen de la versión.
:::

:::tip
Después de una actualización, vacía las carpetas temporal y de caché del almacenamiento privado y vacía la caché de imágenes cuando haya cambiado el manejo de imágenes.
:::

## Véase también {/* #see-also */}

- [Panel de administración](../admin-panel/01-admin-panel.md)
- [Caché y rendimiento](../cache-performance/01-cache-performance.md)
- [Almacenamiento de archivos](../file-storage/01-file-storage.md)
- [Solución de problemas](../../tips/troubleshooting.md)
- [Migrar desde phpwcms 1.x](../../tips/migrating-from-1x.md)
