---
title: "Imágenes <div>"
description: "Muestra una galería de imágenes en un layout de cuadrícula o deslizador con texto de introducción opcional y campos personalizados."
sidebar_position: 10
---

# Imágenes &lt;div&gt;

Usa la parte de contenido **Images `<div>`** para mostrar una galería de imágenes creada a partir de secciones estructuradas de plantilla. Puedes elegir una plantilla de cuadrícula o deslizador, añadir un texto de introducción encima de la galería y rellenar campos personalizados definidos por la plantilla; la parte de contenido no tiene selector de posición, así que la plantilla controla la ubicación.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Images div con las opciones de galería y la lista de imágenes](/img/manual/es/images-div/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la galería, por ejemplo una plantilla de cuadrícula, de cuadrícula de tarjetas o de deslizador. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Image alignment | Centra las imágenes horizontalmente, verticalmente o en ambos sentidos. La opción solo está disponible cuando **Ancho máx.** y **Altura máx.** están definidos. |
| Max width | Define el ancho máximo de la miniatura en píxeles. |
| Max height | Define la altura máxima de la miniatura en píxeles. |
| Crop thumbnail | Recorta las miniaturas al tamaño dado en lugar de escalarlas proporcionalmente. La opción solo está disponible cuando ambos tamaños están definidos. |
| Images max. | Limita cuántas imágenes se muestran. Deja el campo vacío para mostrar todas las imágenes. |
| Select images randomly | Mezcla las imágenes antes de mostrarlas. |
| Column | Define cuántas imágenes aparecen por fila. |
| Image space | Define el valor de espaciado que usa la plantilla entre imágenes. |
| Click enlarge | Enlaza cada imagen a una versión más grande. |
| Gallery image | Agrupa las imágenes para la caja de luz. Esta opción también activa **Clic para ampliar**. |
| Hide caption for thumbnails | No muestra los pies de foto de las imágenes. |
| Images | Selecciona las imágenes del centro de archivos. Usa los botones de flecha para cambiar el orden y el botón de quitar para eliminar una imagen. |
| Caption | Introduce una línea por imagen. El número de línea coincide con el número de imagen. Separa las partes con una barra: `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Rellena los campos que la plantilla de layout del artículo define para la plantilla seleccionada. |
| Text | Añade un texto de introducción. Aparece donde lo coloca la plantilla, normalmente encima de la galería. |

## Notas {/* #notes */}

:::note
Una línea de pie de foto puede definir el texto alternativo, el destino del enlace, el título y los derechos de autor. Las partes vacías usan los valores almacenados para la imagen en el centro de archivos.
:::

:::note
Cuando una imagen no tiene texto de pie de foto, la plantilla puede mostrar en su lugar un bloque alternativo.
:::

:::note
Las plantillas de deslizador usan los valores **Columna** e **Espacio de imagen** para crear sus diapositivas e indicadores.
:::

:::note
Los campos personalizados pertenecen a la plantilla seleccionada. Cambia la plantilla para ver los campos que proporciona.
:::

:::note
El campo **Texto** aparece donde lo coloca la plantilla seleccionada. Las plantillas de cuadrícula lo muestran encima de la galería.
:::

:::warning
La galería no se renderiza cuando no se encuentra ninguna plantilla. Asegúrate de que haya una plantilla disponible para el conjunto de plantillas seleccionado.
:::

:::tip
**Alineación de imagen** y **Recortar miniatura** necesitan ambos campos de tamaño. Rellena primero **Ancho máx.** y **Altura máx.**.
:::

## Véase también {/* #see-also */}

- [Imágenes](09-images.md) para una galería sencilla basada en tabla
- [Imágenes especiales](11-images-special.md) para pestañas de información por imagen
- [Centro de archivos](../files-images/01-file-center.md)
