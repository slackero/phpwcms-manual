---
title: "Texto con imagen"
description: "Inserta texto enriquecido con una imagen y elige su posición, tamaño, pie de foto y comportamiento de ampliación."
sidebar_position: 1
---

# Texto con imagen

Usa la parte de contenido **Text c/imagen** para combinar un bloque de texto enriquecido con una imagen del centro de archivos. Eliges dónde se sitúa la imagen respecto al texto, su tamaño y cómo se comporta el pie de foto; sin imagen, la parte de contenido muestra solo el texto.

![El formulario de la parte de contenido Text w/image con el editor de texto, el selector de imagen y las opciones de posición](/img/manual/es/text-with-image/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| HTML text | Introduce el texto principal. El campo usa el editor de texto enriquecido que configuraste para tu cuenta, o su modo de código fuente. |
| Image | Elige una imagen del centro de archivos con el explorador de imágenes, o elimina la imagen actual. |
| Position | Selecciona una de diez ubicaciones: superior izquierda, superior centrada, superior derecha, inferior izquierda, inferior centrada, inferior derecha, flotar a la izquierda, flotar a la derecha, columna a la izquierda o columna a la derecha. |
| Max width | Introduce el ancho máximo de la imagen en píxeles. Déjalo vacío para usar el ancho de contenido predeterminado. |
| Max height | Introduce la altura máxima de la imagen en píxeles. Deja ambos campos de tamaño en 0 para escalar proporcionalmente. |
| Crop thumbnail | Actívalo para recortar la imagen al tamaño dado en lugar de escalarla proporcionalmente. |
| Click enlarge | Actívalo para enlazar la imagen al archivo original. Requiere una caja de luz en la página. |
| Gallery image | Actívalo para forzar el script de caja de luz para esta imagen. Esta opción también activa **Clic para ampliar**. |
| Hide caption for thumbnails | Actívalo para ocultar el pie de foto de esta imagen. |
| Title | Introduce la primera línea del pie de foto, en la sección **Descripción**. |
| Description | Introduce el texto alternativo de la imagen. También se muestra como segunda línea del pie de foto. |
| Link | Introduce una URL para envolver el pie de foto. |
| Target | Elige dónde se abre el enlace del pie de foto: en una ventana nueva, en el marco padre, en la misma ventana sin marcos o en el mismo marco o ventana. Déjalo vacío para el valor predeterminado. |

## Posiciones de imagen {/* #image-positions */}

- Las ubicaciones **Arriba** colocan la imagen encima del texto.
- Las ubicaciones **Abajo** colocan la imagen debajo del texto.
- Las ubicaciones **Float** hacen que el texto rodee la imagen a la izquierda o a la derecha.
- Las ubicaciones **Columna** colocan la imagen y el texto uno al lado del otro en dos columnas.

## Notas {/* #notes */}

:::note
Las diez posiciones corresponden a clases CSS definidas por tu plantilla. Solo se genera el bloque de la posición elegida.
:::

:::note
Sin ninguna imagen seleccionada, la parte de contenido renderiza el texto enriquecido por sí solo.
:::

:::note
Las ubicaciones Float usan un ancho máximo más estrecho para que el texto que rodea la imagen siga siendo legible.
:::

:::note
El valor **Descripción** también sirve como texto alternativo de la imagen para la accesibilidad.
:::

:::note
**Objetivo** se aplica al valor **Link** que envuelve el pie de foto, no a la imagen en sí.
:::

:::tip
**Imagen de galería** implica **Clic para ampliar**, así que no necesitas activar ambos.
:::

:::tip
Si defines un ancho máximo y una altura máxima en 0, la imagen se escala proporcionalmente para ajustarse.
:::

:::warning
Una imagen ampliada se abre en una caja de luz solo cuando la página tiene un script de caja de luz habilitado.
:::

:::warning
**Ocultar título para las miniaturas** suprime toda la salida del pie de foto, incluido el texto **Descripción**.
:::

## Véase también {/* #see-also */}

- [Imágenes](09-images.md), [Imágenes `<div>`](10-images-div.md) e [Imágenes especiales](11-images-special.md) para partes de contenido solo de imágenes
- [Enlace y correo](07-link-email.md) para texto plano con un solo enlace
- [Centro de archivos](../files-images/01-file-center.md)
