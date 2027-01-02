---
title: Almacenamiento de archivos
description: Configura las rutas de almacenamiento de archivos, los límites de subida y el manejo de archivos en la página Configuration de phpwcms.
sidebar_position: 1
---

# Almacenamiento de archivos

Todos los archivos subidos se almacenan en un directorio de almacenamiento de archivos del servidor. La base de datos asigna cada archivo a su nombre almacenado. Los valores de almacenamiento de archivos son ajustes de configuración. Edítalos en **Sistema → Configuración**, en los grupos **Rutas**, **Contenido**, **Valores predeterminados de contenido** e **Imágenes y multimedia**.

![El grupo de ajustes Paths en la página Configuration](/img/manual/es/file-storage/01-paths.webp)

## Ajustes de almacenamiento {/* #storage-settings */}

Abre **Sistema → Configuración** y despliega **Rutas** para ver estos ajustes:

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `root` | vacío | Subdirectorio de la raíz del documento cuando el sitio se ejecuta en una subcarpeta. Déjalo vacío para la raíz web. |
| `file_path` | `filearchive` | Nombre del directorio de almacenamiento de archivos bajo la raíz del documento. |
| `templates` | `template` | Nombre del directorio de plantillas bajo la raíz del documento. |
| `storage_path` | `../phpwcms-storage` | Directorio de almacenamiento privado fuera de la raíz del documento. Contiene copias de seguridad, archivos temporales, archivos de caché y registros. |
| `ftp_path` | `upload` | Directorio que lee la sección **Seleccionar archivos subidos anteriormente** en **Archivos → Subida de varios archivos**. No empieces ni termines el valor con una barra. |

Abre los grupos **Contenido**, **Valores predeterminados de contenido** e **Imágenes y multimedia** para los ajustes de subida y descarga:

| Ajuste | Valor predeterminado | Grupo | Efecto |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Tamaño máximo de subida por archivo en bytes (50 MB). |
| `allowed_upload_ext` | lista larga | Content defaults | Lista separada por comas de extensiones de subida permitidas. Las subidas con otras extensiones se rechazan. |
| `multimedia_ext` | lista de extensiones de audio y vídeo | Images & media | Extensiones que el explorador de archivos trata como entradas multimedia. |
| `trash_delete_files` | `false` | Content defaults | Si está activado, vaciar la papelera de archivos elimina el archivo almacenado. Si está desactivado, el archivo se mueve a la carpeta de eliminación. |
| `sanitize_dlname` | `0` | Content defaults | Reescribe los caracteres especiales en los nombres de archivo de descarga cuando un navegador tiene problemas con ellos. |
| `inline_download` | `1` | Content defaults | Abre los archivos compatibles en el navegador en lugar de forzar una descarga. Imágenes, PDF, texto plano, CSV, audio y vídeo cumplen los requisitos. Otros tipos siempre se descargan. |

Cambia el valor y haz clic en **Guardar valores**. Algunos valores residen en `conf.inc.php` en el servidor. Edítalos allí cuando el ajuste no se muestre en la página Configuration.

## Valores de nivel de servidor {/* #server-level-values */}

El administrador del servidor define estos valores directamente en `conf.inc.php`:

- Los valores de conexión a la base de datos.
- La cuenta de administrador y la contraseña.
- Los ajustes marcados como protegidos en la comparación de configuración.

No edites los valores protegidos desde la página Configuration. La página bloquea sus cambios.

Después de cambiar un valor de nivel de servidor, pide a tu proveedor de alojamiento o administrador que confirme que el usuario del servidor web puede escribir en los directorios de almacenamiento.

## Comprobaciones de subida {/* #upload-checks */}

Cada subida pasa estas comprobaciones en orden:

1. Se limpia el nombre del archivo y se detecta la extensión.
2. El tamaño del archivo se compara con `file_maxsize`.
3. Se crea la carpeta de destino bajo el almacenamiento de archivos.
4. La extensión se compara con `allowed_upload_ext`.
5. Para las imágenes, los datos reales de la imagen deben coincidir con un tipo de imagen compatible.

Los límites de PHP `upload_max_filesize` y `post_max_size` también limitan cada subida. El límite efectivo es el menor entre `file_maxsize` y los límites de PHP.

## Seleccionar archivos subidos anteriormente {/* #select-previously-uploaded-files */}

1. Sube archivos por FTP al directorio `ftp_path`.
2. Abre **Archivos → Subida de varios archivos** en el backend y usa la sección **Seleccionar archivos subidos anteriormente**.
3. Selecciona los archivos que quieres importar.
4. Elige una carpeta de archivos de destino.
5. Envía el formulario.

Cada archivo importado recibe un nombre almacenado y una entrada en la base de datos. Todos los archivos importados siguen pasando las comprobaciones de subida.

## Estructura del almacenamiento de archivos {/* #file-storage-layout */}

| Entrada | Significado |
| --- | --- |
| Archivos almacenados | Originales subidos con sus nombres almacenados. |
| `can_be_deleted/` | Carpeta de eliminación para los archivos movidos por **Mover archivos marcados para eliminar**. Nunca se vacía automáticamente. Elimina su contenido manualmente. |
| Imagen de marcador de posición | Se muestra cuando falta una imagen referenciada. |
| Imagen de memoria | Se muestra cuando la memoria de PHP es demasiado baja para redimensionar una imagen. |

Las descargas se realizan mediante el script de descarga de phpwcms con soporte de rangos y cabeceras ETag. Los enlaces directos a archivos del directorio de almacenamiento no son la ruta prevista.

:::note
- No hay cuota de almacenamiento. Los únicos límites son `file_maxsize` por archivo y el espacio en disco del host.
- La carpeta de eliminación no se elimina en las actualizaciones. Revisa su contenido de vez en cuando y elimina manualmente los archivos antiguos.
:::

:::tip
- Después de cambiar `trash_delete_files`, ejecuta **Sistema → Mover archivos marcados para eliminar** para procesar los archivos ya marcados como eliminados.
- Vacía la caché de imágenes después de cambiar los ajustes de imágenes. Consulta [Procesamiento de imágenes](../image-processing/01-image-processing.md).
:::

## Véase también {/* #see-also */}

- [Procesamiento de imágenes](../image-processing/01-image-processing.md)
- [Caché y rendimiento](../cache-performance/01-cache-performance.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
