---
title: Imágenes especiales
description: Muestra una galería donde cada imagen tiene su propia miniatura, imagen ampliada, pie de foto, texto de información y URL.
sidebar_position: 11
---

# Imágenes especiales

Usa la parte de contenido **Imágenes especial** para mostrar una galería donde cada imagen es una entrada con sus propios ajustes. Cada entrada puede tener una imagen de miniatura y una imagen ampliada separadas, un pie de foto, un texto de información, una URL y campos personalizados, de modo que puedes mostrar un archivo como vista previa pequeña y otro archivo como vista ampliada.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Images special con opciones globales y entradas de imagen](/img/manual/es/images-special/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la galería. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Image alignment | Centra las imágenes horizontalmente, verticalmente o en ambos sentidos. La opción solo está disponible cuando el tamaño de miniatura está definido. |
| Column | Define cuántas imágenes aparecen por fila. |
| Image space | Define el valor de espaciado que usa la plantilla entre imágenes. |
| Thumbnail Width | Define el ancho de la vista pequeña en píxeles. |
| Thumbnail Height | Define la altura de la vista pequeña en píxeles. |
| Thumbnail Crop | Recorta la miniatura al tamaño dado en lugar de escalarla proporcionalmente. |
| Zoom Width | Define el ancho de la vista ampliada en píxeles. |
| Zoom Height | Define la altura de la vista ampliada en píxeles. |
| Zoom Crop image | Recorta la vista ampliada al tamaño dado en lugar de escalarla proporcionalmente. |
| Click enlarge | Enlaza cada miniatura a su vista ampliada. |
| Gallery image | Agrupa las imágenes para la caja de luz. Esta opción también activa **Clic para ampliar**. |
| Hide caption for thumbnails | No muestra los pies de foto de las miniaturas. |
| Effect 1 | Activa el primer bloque de efecto opcional de la plantilla. |
| Effect 2 | Activa el segundo bloque de efecto opcional de la plantilla. |
| Effect 3 | Activa el tercer bloque de efecto opcional de la plantilla. |
| Thumbnail | Selecciona la imagen que se muestra como vista pequeña. Una entrada sin miniatura no se muestra. |
| Zoomed view | Selecciona la imagen que se muestra como vista ampliada. Si lo dejas vacío, se usa el archivo de la miniatura. |
| Caption | Introduce la línea de pie de foto con partes separadas por barras: `caption \| alt \| link target \| title \| copyright`. Las partes vacías usan los valores del centro de archivos de la imagen de miniatura. |
| Info text | Añade un texto para esta imagen. Aparece debajo o junto a la imagen donde lo coloca la plantilla. |
| URL | Introduce una dirección web para esta imagen. Añade un destino como segunda palabra para definir dónde se abre el enlace. |
| Custom fields | Rellena los campos que la plantilla de layout del artículo define para la plantilla seleccionada. |
| Active | Desactiva una entrada para ocultarla sin eliminarla. |
| HTML editor | Añade un texto que rellena el área de texto principal de la plantilla. |

## Notas {/* #notes */}

:::note
La miniatura y la vista ampliada son archivos independientes. Puedes mostrar una vista previa pequeña y un archivo distinto más grande al hacer clic.
:::

:::note
Los tres interruptores de efecto solo funcionan cuando la plantilla seleccionada contiene un bloque de efecto correspondiente.
:::

:::tip
Para hacer clicable la imagen, define el destino del enlace en la línea **Descripción**. El campo **URL** está disponible para la plantilla como enlace y no envuelve la imagen en sí.
:::

:::warning
Una entrada con **Activo** desactivado permanece en el backend pero no se muestra en el sitio web.
:::

:::warning
La galería no se renderiza cuando no se encuentra ninguna plantilla.
:::

## Véase también {/* #see-also */}

- [Imágenes `<div>`](10-images-div.md) para una galería estándar
- [Imágenes](09-images.md) para la galería clásica de tabla
- [Centro de archivos](../files-images/01-file-center.md)
