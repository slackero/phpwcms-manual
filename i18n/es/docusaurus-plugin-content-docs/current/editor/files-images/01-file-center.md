---
title: Centro de archivos
description: Explora, organiza y gestiona tus archivos subidos desde el centro de archivos del backend.
sidebar_position: 1
---

# Centro de archivos

El centro de archivos contiene cada archivo y carpeta que sube tu sitio web. Abre **Archivos** en el menú principal y elige **Centro de archivos** para trabajar con tus archivos privados, la lista de archivos públicos, la búsqueda de archivos y la papelera.

## Antes de empezar {/* #before-you-start */}

- Has iniciado sesión en el backend con acceso a **Archivos** en el menú principal. Consulta [Iniciar sesión en el backend](../../getting-started/02-login.md).

![Centro de archivos con las pestañas Private files, Public files, Search y Trash can](/img/manual/es/file-center/01-file-center.webp)

## Pestañas {/* #tabs */}

| Pestaña | Finalidad |
| --- | --- |
| Private files | Tu propio árbol de carpetas y archivos. Un usuario con derechos de administrador completos ve los archivos de todos los usuarios. |
| Public files | Lista de solo lectura de archivos marcados como públicos. Los archivos se agrupan por usuario. |
| Search | Busca nombres de archivo, información **Adicional**, **Descripción** y **Palabras clave** predefinidas. Selecciona **Y** u **O**, selecciona **Todos los archivos**, **Privados** o **Público**, introduce tu término en **Buscar por** y haz clic en **Comenzar la búsqueda**. |
| Trash can | Archivos que moviste a la papelera. Restaura un archivo con **Recuperarlo (quitar de la papelera)** o elimínalo con **Eliminación definitiva**. |

La barra de herramientas a la derecha de la fila de pestañas es específica de la pestaña abierta. En **Privados** ofrece un botón para subir un archivo al directorio raíz y un botón para crear una carpeta nueva en la raíz. Ambas pestañas ofrecen **Abrir todas las carpetas** y **Cerrar todas las carpetas abiertas**, un interruptor de miniaturas y el diálogo de ayuda de archivos que explica cada icono.

## Filas de carpetas y archivos {/* #folder-and-file-rows */}

- Una fila de carpeta empieza con un icono de carpeta. Haz clic en el pequeño triángulo o en la carpeta para abrir o cerrar la carpeta.
- Una fila de archivo muestra el nombre del archivo y una miniatura cuando las miniaturas de la lista están habilitadas.
- Haz clic en el botón de lápiz de un archivo para abrir sus metadatos con **Editar la información de archivo**. En una carpeta, el mismo botón abre **Editar la carpeta** para el nombre y la descripción de la carpeta.
- Haz clic en el icono de ojo para alternar una fila entre activa e inactiva.
- Haz clic en el icono de candado para alternar una fila entre pública y privada.
- El menú de acciones de un archivo ofrece **Cortar**, **Bajar el archivo** y **Ubicar en la papelera**. Un archivo en uso no se puede enviar a la papelera.
- El menú de acciones de una carpeta ofrece subir un archivo a la carpeta, crear una subcarpeta y **Borrar carpeta** cuando la carpeta está vacía.

## Punto de uso {/* #usage-dot */}

Cada fila de archivo muestra un punto de color que indica si el archivo está en uso:

| Punto | Significado |
| --- | --- |
| Rojo | Una parte de contenido o un módulo usa actualmente el archivo. No puedes eliminarlo. |
| Amarillo | El archivo se subió hace menos de 24 horas y aún no está en uso. |
| Verde | El archivo no está en uso y tiene más de 24 horas. |
| Negro | El archivo se usó antes pero ya no está referenciado. |

## Cortar y pegar {/* #cut-and-paste */}

1. Abre el menú de acciones de un archivo y elige **Cortar** para poner el archivo en el portapapeles.
2. Localiza la fila de la carpeta de destino. En su menú de acciones, **Pegar el archivo del portapapeles en la carpeta** reemplaza a **Crear nueva carpeta adentro**.
3. Haz clic en **Pegar el archivo del portapapeles en la carpeta** para mover el archivo a la carpeta.
4. Para devolver el archivo al nivel base, haz clic en el botón de barra de herramientas **Pegar el archivo del portapapeles en la raíz**. Reemplaza al botón de crear carpeta en la barra mientras un archivo está en el portapapeles.

## Papelera {/* #trash-can */}

Los archivos de la papelera permanecen en el servidor hasta que un usuario con permiso de eliminación de archivos ejecuta la limpieza final. Abre **Papelera** para restaurar un archivo con **Recuperarlo (quitar de la papelera)** o eliminarlo con **Eliminación definitiva**. **Eliminar todos los archivos de la papelera** elimina todos los archivos de la lista de papelera, y **Mostrar archivos privados** vuelve a la pestaña privada.

:::note
Solo el propietario de un archivo o un usuario con derechos de administrador completos puede mover el archivo a la papelera.
:::

:::note
Una carpeta no se puede eliminar mientras contiene archivos o subcarpetas.
:::

:::note
Los archivos reemplazados por una subida nueva con el mismo nombre se conservan como archivos reemplazados y se eliminan con la misma limpieza final.
:::

## Pasos siguientes {/* #next-steps */}

- Sube un archivo individual: [Subir archivos](02-upload-files.md).
- Sube muchos archivos a la vez: [Subida de varios archivos](03-multiple-upload.md).
- Usa imágenes en un artículo: [Imágenes](../content-parts/09-images.md).
