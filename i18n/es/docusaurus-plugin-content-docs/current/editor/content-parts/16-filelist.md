---
title: Lista de archivos
description: Publica archivos seleccionados del centro de archivos como una lista de descargas con texto opcional.
sidebar_position: 16
---

# Lista de archivos

Usa la parte de contenido **Lista de archivos** para publicar archivos del centro de archivos como una lista ordenada de descargas. Eliges los archivos, defines su nombre visible, título, destino, tamaño de miniatura y línea de derechos de autor, y añades un texto de introducción encima de la lista.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido File list con plantilla, selección de archivos y campo de descripción](/img/manual/es/filelist/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la lista de descargas. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Download | Activa **Directo (¡no recomendado!)** para enlazar directamente al archivo en lugar de usar el controlador de descargas. Esta opción está deshabilitada cuando el archivo de archivos bloquea el acceso directo. |
| Files | Selecciona los archivos del centro de archivos. Usa los botones de flecha para cambiar el orden y el botón de quitar para eliminar un archivo. |
| Description | Introduce una línea por archivo. Separa las partes con una barra: `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Añade un texto que aparece encima de la lista de archivos. |

## Notas {/* #notes */}

:::note
La línea **Descripción** pertenece al archivo en la misma posición de la lista **Archivos**. La ayuda bajo el campo enumera las columnas en orden.
:::

:::note
En la parte **Objetivo**, introduce `_blank`, `_parent` o `_self`. Si está vacía, el enlace se abre en una ventana nueva. Cualquier otro valor se trata como URL de enlace personalizada, y la siguiente palabra es su destino.
:::

:::note
Define la parte **imagesize** para archivos de imagen para mostrar una miniatura de ese tamaño. Déjala vacía para mostrar en su lugar el icono del archivo.
:::

:::note
El conjunto de plantillas ofrece variantes como cuadrículas de tarjetas y listas compactas de una sola línea. Selecciona la variante en el campo **Plantilla**.
:::

:::note
La parte **display name** reemplaza el nombre real del archivo en la lista. Déjala vacía para mostrar el nombre real del archivo.
:::

:::note
La parte **Título** aparece como título del enlace. Déjala vacía para no mostrar título.
:::

:::note
La parte **Derechos de autor (copyright)** aparece junto a la entrada del archivo donde la coloque la plantilla.
:::

:::note
La parte **custom URL** hace que el nombre del archivo enlace a esa dirección en lugar de descargarlo. Añade un destino después de la URL si es necesario.
:::

:::note
Cada entrada de archivo muestra su extensión, tamaño, fecha y contador de descargas donde la plantilla los coloque. El contador de descargas de cada archivo cuenta los clics en el enlace de descarga.
:::

:::note
El orden de la lista **Archivos** es el orden del sitio web. Usa los botones de flecha para subir o bajar un archivo.
:::

:::tip
La línea **Descripción** permanece con el archivo en la misma posición. Reordena los archivos y comprueba que las líneas siguen coincidiendo.
:::

:::tip
El campo **Texto** se muestra encima de la lista de descargas. Úsalo para explicar los archivos.
:::

:::tip
Define el archivo como público y activo en el centro de archivos antes de seleccionarlo aquí.
:::

:::warning
Solo aparecen en el diálogo de selección de archivos los archivos públicos, activos y de una categoría pública. Los archivos que requieren inicio de sesión en el frontend no se enumeran en el diálogo de selección. Comprueba primero el acceso del archivo en el centro de archivos.
:::

:::warning
Con **Directo (¡no recomendado!)** activado, el enlace apunta al archivo en el archivo de archivos. Esto solo funciona cuando el archivo de archivos permite el acceso directo.
:::

:::warning
Si la lista de archivos está vacía, la parte de contenido no muestra nada.
:::

## Véase también {/* #see-also */}

- [Lista de enlaces](08-linklist.md) para enumerar enlaces en lugar de archivos
- [Centro de archivos](../files-images/01-file-center.md)
- [Subir archivos](../files-images/02-upload-files.md)
