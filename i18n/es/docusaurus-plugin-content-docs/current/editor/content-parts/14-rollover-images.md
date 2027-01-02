---
title: Imágenes rollover
description: Muestra una imagen grande que cambia cuando un visitante pasa el ratón sobre una fila de miniaturas.
sidebar_position: 14
---

# Imágenes rollover

Usa la parte de contenido **Imágenes de sustitución** para mostrar una imagen grande con una fila de miniaturas pequeñas. La primera imagen de la lista es la vista grande; cuando un visitante pasa el ratón sobre una miniatura, la imagen grande cambia a esa imagen y la capa del pie de foto se actualiza.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Rollover images con la lista de imágenes y tamaños de imagen de referencia](/img/manual/es/rollover-images/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la salida. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Plain text | Añade un texto que aparece a la derecha de las imágenes. Se conservan los saltos de línea. |
| Image | Selecciona las imágenes del centro de archivos. Usa los botones de flecha para cambiar el orden. La primera imagen es la vista grande. |
| Caption | Introduce una línea por imagen. El número de línea coincide con el número de imagen. La línea se usa como texto alternativo, título y texto de la capa del pie de foto. |
| Zoom | Abre la imagen ampliada en una ventana emergente cuando se hace clic en una miniatura. |
| **Imagen de referencia grande** |  |
| Max width | Define el ancho máximo de la imagen grande en píxeles. |
| Max height | Define la altura máxima de la imagen grande en píxeles. |
| Border | Define el ancho del borde de la imagen grande en píxeles. |
| **Imágenes de referencia pequeñas** |  |
| Alignment | Elige **Horizontal** para colocar todas las miniaturas en una fila, o **Vertical** para colocar una miniatura por fila. |
| Cell position | Define la alineación de cada celda de miniatura. Elige una combinación de izquierda, centro o derecha y arriba, medio o abajo. |
| Block w | Define el ancho disponible para la fila de miniaturas en píxeles. |
| Block h | Define la altura disponible para la fila de miniaturas en píxeles. |
| Image space | Define el espaciado en píxeles entre las miniaturas. |
| Border | Define el ancho del borde de las miniaturas en píxeles. |

## Notas {/* #notes */}

:::note
Cada imagen, incluida la primera, aparece como miniatura. Pasar el ratón sobre una miniatura sustituye la imagen grande.
:::

:::note
El tamaño de la miniatura se calcula a partir de los valores **Block w** y **Block h**, **Espacio de imagen** y el número de miniaturas. El resultado es de al menos 10 píxeles.
:::

:::note
El ancho de la imagen grande se limita al ancho del área de contenido.
:::

:::note
**Zoom** abre una ventana emergente. Esta parte de contenido no usa una caja de luz.
:::

:::note
La capa del pie de foto muestra solo la primera línea del pie de foto.
:::

:::tip
La imagen grande se intercambia con la miniatura mostrada a tamaño grande. Para obtener la mejor calidad, usa imágenes de tamaño similar.
:::

:::tip
El campo **Texto simple** aparece a la derecha del bloque de imágenes. Mantenlo breve para que las imágenes tengan espacio.
:::

:::tip
Cambia **Alineación** a **Vertical** cuando tengas muchas miniaturas y no quepan en una fila.
:::

:::warning
Necesitas al menos dos imágenes. Con una sola imagen, la fila de miniaturas no aparece.
:::

## Véase también {/* #see-also */}

- [Imágenes](09-images.md) e [Imágenes `<div>`](10-images-div.md) para galerías con caja de luz y más opciones de layout
- [Imágenes especiales](11-images-special.md)
