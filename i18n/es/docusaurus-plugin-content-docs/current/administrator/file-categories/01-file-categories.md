---
title: Categorías de archivos
description: Define categorías y claves de palabras clave seleccionables para los archivos en el menú Admin, y asígnalas al subir o adoptar archivos.
sidebar_position: 1
---

# Categorías de archivos

**Administración → Categorías de archivos** (categorías de archivos) define las categorías y claves de palabras clave que aparecen como selectores **Palabras clave** en el formulario de subida de archivos, el formulario de edición de archivos y el formulario de adopción FTP. Cada categoría contiene cualquier número de claves; los editores eligen una clave por categoría para un archivo.

![La página File categories con el árbol de categorías y un formulario de categoría](/img/manual/es/file-categories/01-file-categories.webp)

## Antes de empezar {/* #before-you-start */}

- Has iniciado sesión con una cuenta que tiene el permiso **Categorías de archivos**. Consulta [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md).
- No estás trabajando con **Etiquetas**. Las etiquetas libres se escriben por archivo y comparten su conjunto con las palabras clave de los artículos. Consulta [Subir archivos](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Crear una categoría {/* #create-a-category */}

1. Abre **Administración → Categorías de archivos**.
2. Haz clic en **Crear nueva categoría de archivo**.
3. Rellena los campos:

   | Campo | Finalidad |
   | --- | --- |
   | Category name | Nombre que se muestra como etiqueta del selector **Palabras clave** en los formularios de archivos. Obligatorio |
   | Sorting | Valor de ordenación de la categoría en la lista |
   | Active | Las categorías y claves inactivas no se ofrecen para su selección |
   | Needed | Hace que la categoría sea obligatoria: un formulario de archivo rechaza el guardado hasta que se selecciona una clave de esta categoría |

4. Haz clic en **Actualizar el contenido** o en **Crear contenido**.

## Añadir una clave a una categoría {/* #add-a-key-to-a-category */}

1. En la vista general de categorías, haz clic en el botón de clave de la fila de la categoría. Los botones muestran una información sobre herramientas con la acción.
2. Elige **Categoría de archivo** cuando se abra el formulario de clave para una clave nueva.
3. Introduce el **Nombre de la clave de archivo** y un valor **Ordenamiento** opcional.
4. Mantén **Activo** activado para ofrecer la clave en la selección.
5. Haz clic en **Actualizar el contenido** o en **Crear contenido**.

Las claves aparecen sangradas debajo de su categoría con una insignia de ordenación. Usa el botón de ojo para alternar el estado activo de una categoría o clave, y el botón de papelera para eliminar una tras una confirmación.

## Acciones del árbol de categorías {/* #category-tree-actions */}

| Acción | Efecto |
| --- | --- |
| Triángulo de expansión | Muestra u oculta las claves de una categoría |
| Botón de clave | Añade una clave a esta categoría |
| Botón de lápiz | Edita el nombre de la categoría, el valor de ordenación y los interruptores |
| Botón de ojo | Alterna el estado activo |
| Botón de papelera | Elimina la categoría |
| **Crear nueva categoría de archivo** | Abre el formulario de categoría vacío |

:::note
Eliminar una categoría o clave la quita de las listas de selección. Los archivos que ya almacenan la clave conservan su valor guardado.
:::

:::warning
Un formulario de archivo con una categoría **Necesario** rechaza la subida o el guardado cuando no se selecciona ninguna clave de esa categoría. Mantén la categoría activa con al menos una clave activa, o desactiva **Necesario**, antes de que los editores suban archivos.
:::

## Dónde aparecen las palabras clave {/* #where-keywords-appear */}

Las categorías y claves que defines aquí aparecen en estos formularios:

- **Subir archivo a la carpeta** y **Editar la información de archivo** en el centro de archivos (fila `Keywords`, un selector por categoría activa). Consulta [Subir archivos](../../editor/files-images/02-upload-files.md).
- **Transferencia por FTP** en **Archivos → Subida de varios archivos**, donde la fila **Palabras clave** ofrece las mismas categorías para cada archivo marcado. Consulta [Subida de varios archivos](../../editor/files-images/03-multiple-upload.md).

Los editores eligen una clave por categoría. El nombre de la categoría etiqueta el selector y los nombres de las claves aparecen como etiquetas de opción, así que elige nombres de clave autoexplicativos.

## Véase también {/* #see-also */}

- [Subir archivos](../../editor/files-images/02-upload-files.md)
- [Subida de varios archivos](../../editor/files-images/03-multiple-upload.md)
- [Centro de archivos](../../editor/files-images/01-file-center.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
