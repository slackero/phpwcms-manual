---
title: Imágenes
description: Coloca una galería de imágenes del centro de archivos en columnas con pies de foto, ampliación y caja de luz.
sidebar_position: 9
---

# Imágenes

Usa la parte de contenido **Images** para mostrar una galería de imágenes del centro de archivos. Eliges las imágenes, las organizas en columnas, añades una línea de pie de foto por imagen y puedes ampliar las imágenes al hacer clic en una ventana emergente o caja de luz, y recortar las miniaturas a un tamaño fijo.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Articles** en el menú principal y elige **Article center**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Add new content part**.
4. Rellena el formulario y haz clic en **Save & close**.

![Formulario de la parte de contenido Images con la lista de imágenes y las opciones de galería](/img/manual/es/images/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la galería. La opción **default** usa la plantilla del conjunto de plantillas activo. |
| Images | Selecciona las imágenes del centro de archivos. Usa los botones de flecha para cambiar el orden y el botón de quitar para eliminar una imagen. El orden de la lista es el orden de visualización. |
| Position | Coloca la galería en la parte superior izquierda, superior centrada, superior derecha, inferior izquierda, inferior centrada, inferior derecha, flotando a la izquierda o flotando a la derecha del flujo del artículo. |
| Table | Genera las imágenes en una tabla HTML en lugar de envoltorios `div`. Actívalo cuando necesites un layout de tabla. |
| Max width | Define el ancho máximo de la miniatura en píxeles. |
| Max height | Define la altura máxima de la miniatura en píxeles. |
| Crop thumbnail | Recorta las miniaturas al tamaño dado en lugar de escalarlas proporcionalmente. |
| Images max. | Muestra solo las primeras imágenes de la lista. Elige **All** para mostrar todas las imágenes. |
| Select images randomly | Mezcla las imágenes antes de mostrarlas. Combínalo con **Images max.** para un teaser aleatorio. |
| Column | Define cuántas imágenes aparecen por fila. |
| Image space | Define el espaciado en píxeles entre las columnas de imágenes en modo tabla. |
| Click enlarge | Enlaza cada miniatura a una versión más grande de la imagen. |
| Gallery image | Agrupa las imágenes para la caja de luz. Esta opción también activa **Click enlarge**. |
| Hide caption for thumbnails | No muestra los pies de foto bajo las miniaturas. |
| Caption | Introduce una línea por imagen. El número de línea coincide con el número de imagen. Separa las partes con una barra: `caption \| alt \| link target \| title \| copyright`. |

## Notas {/* #notes */}

:::note
Las imágenes aparecen en el mismo orden que en la lista **Images**.
:::

:::note
Cuando **Gallery image** está activado, todas las imágenes de la parte de contenido se abren en un grupo de caja de luz.
:::

:::note
**Max width** y **Max height** definen el tamaño de la miniatura. La imagen original permanece sin cambios en el centro de archivos.
:::

:::note
**Click enlarge** sin **Gallery image** abre la imagen ampliada en una ventana emergente.
:::

:::note
**Gallery image** abre la imagen ampliada en una caja de luz y permite a los visitantes moverse entre todas las imágenes de la galería.
:::

:::tip
**Images max.** y **Select images randomly** funcionan juntos. Por ejemplo, selecciona 20 imágenes, activa **Select images randomly** y define **Images max.** en 3 para mostrar 3 imágenes aleatorias.
:::

:::tip
**Image space** solo afecta al espaciado cuando **Table** está activado. Sin **Table**, la plantilla controla el espaciado.
:::

:::warning
Si una línea de pie de foto contiene un destino de enlace, hacer clic en la imagen abre ese enlace en lugar de la imagen ampliada.
:::

:::warning
**Select images randomly** se ejecuta cada vez que se carga la página. El orden puede cambiar entre visitas.
:::

## Véase también {/* #see-also */}

- [Imágenes `<div>`](10-images-div.md) e [Imágenes especiales](11-images-special.md) para galerías con más opciones de layout
- [Imágenes rollover](14-rollover-images.md)
- [Centro de archivos](../files-images/01-file-center.md)
