---
title: Subida de varios archivos
description: Sube muchos archivos a la vez con la zona de arrastre o adopta archivos que se subieron al servidor por FTP.
sidebar_position: 3
---

# Subida de varios archivos

La página de subida de varios archivos lleva muchos archivos al centro de archivos a la vez. Arrastra y suelta archivos en la zona de arrastre o copia archivos al servidor por FTP. Después marca los archivos en la lista y adóptalos en el centro de archivos.

![Página Multiple file upload con zona de arrastre y lista de adopción de archivos FTP](/img/manual/es/multiple-upload/01-multiple-upload.webp)

Abre **Archivos** en el menú principal y elige **Subida de varios archivos**. La página contiene dos tarjetas: **Subida de varios archivos** y **Seleccionar archivos subidos anteriormente**.

:::note
La página solo está disponible para usuarios del backend con permiso de subida de varios archivos.
:::

## Subida por zona de arrastre {/* #dropzone-upload */}

1. Arrastra uno o más archivos de tu ordenador a la zona de arrastre, o haz clic en la zona de arrastre para seleccionar archivos.
2. La subida comienza de inmediato para cada archivo seleccionado. Usa **Cancelar** en un archivo para detener su subida.
3. Los archivos subidos se almacenan en la carpeta FTP. Después de cada subida, la tarjeta **Seleccionar archivos subidos anteriormente** se actualiza y enumera los archivos nuevos. Los archivos aún no son filas de archivo en el centro de archivos.
4. Revisa los mensajes debajo de la zona de arrastre cuando se rechaza un archivo. Un archivo que ya existe en la carpeta FTP se informa con un mensaje que nombra el archivo.

## Adopción por FTP {/* #ftp-takeover */}

1. Copia los archivos a la carpeta FTP configurada para tu sitio en el servidor.
2. Abre **Subida de varios archivos**. La tarjeta **Seleccionar archivos subidos anteriormente** enumera todos los archivos encontrados en la carpeta FTP con las columnas **Marcar**, **Archivos disponibles** y **Tamaño**.
3. Marca los archivos que quieres adoptar. Usa la casilla de la fila de cabecera para marcar **Todos** los archivos.
4. Para eliminar los archivos marcados de la carpeta FTP, haz clic en **Eliminar archivos seleccionados** y confirma la pregunta.
5. Rellena el formulario debajo de la lista. Los valores se aplican a cada archivo marcado.
6. Haz clic en **Tomar los archivos seleccionados**. El mensaje **¡Cada archivo seleccionado ha sido transferido!** confirma la importación.

:::note
Cuando la carpeta FTP no contiene archivos, la lista muestra **No hay archivos disponibles – debe subir alguno por ftp**
:::

:::note
El botón **Tomar los archivos seleccionados** permanece deshabilitado hasta que se marca al menos un archivo.
:::

## Campos de adopción {/* #takeover-fields */}

| Campo | Finalidad |
| --- | --- |
| Directory | Carpeta de destino en el centro de archivos. **Directorio raíz** es el nivel base. |
| Create folder | Crea una carpeta nueva con este nombre en el directorio raíz e importa en ella. |
| IPTC data | La casilla **Utilizar para el título, derechos de autor, etc. mientras aún no esté configurado** rellena los campos de metadatos vacíos a partir de los datos IPTC de las imágenes. |
| Title (attribute), Description, Copyright, Alternative text | Metadatos para los archivos adoptados. Un conjunto por idioma habilitado; **Estándar** es la pestaña del idioma predeterminado. |
| Keywords | Categorías de palabras clave predefinidas. Una categoría obligatoria necesita un valor seleccionado. |
| Additional | Línea corta de información adicional para los archivos. |
| Tags | Etiquetas libres. Introduce un término y confírmalo con la tecla de tabulación. |
| Status | Interruptores **Activo**, **Público** y **Reemplazar archivos homónimos** para todos los archivos marcados. |

:::note
**Reemplazar archivos homónimos** reemplaza los archivos activos con el mismo nombre en la carpeta de destino y conserva su ID y enlace de archivo, como el formulario de subida de un solo archivo.
:::

:::note
La zona de arrastre rechaza un archivo que ya existe en la carpeta FTP con un mensaje que nombra el archivo.
:::

:::warning
Los archivos subidos por FTP o con la zona de arrastre no son visibles en el centro de archivos hasta que los adoptas. Después de la adopción se convierten en filas de archivo normales con el estado definido en el formulario de adopción.
:::

## Pasos siguientes {/* #next-steps */}

- Explora y organiza archivos: [Centro de archivos](01-file-center.md).
- Sube un archivo individual: [Subir archivos](02-upload-files.md).
- Usa imágenes en un artículo: [Imágenes](../content-parts/09-images.md).
