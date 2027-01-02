---
title: FAQ
description: Muestra una pregunta con una respuesta con formato y una imagen opcional.
sidebar_position: 33
---

# FAQ

Usa la parte de contenido **Preguntas frecuentes (faq)** para mostrar una pregunta con su respuesta, y añade una parte de contenido FAQ por pregunta para crear una lista. Los layouts incluidos pueden mostrar las entradas como tarjetas o como acordeones plegables.

![Ajustes de FAQ en el editor de artículos](/img/manual/es/faq/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout de la pregunta y la respuesta, como tarjetas o un acordeón plegable. |
| Question | Pregunta en texto plano. Se muestra como encabezado. |
| Answer | Respuesta con formato en el editor de texto enriquecido. |
| Image | Imagen opcional seleccionada del centro de archivos. Usa el botón de eliminar para quitarla. |
| Size | **Ancho máx.** y **Altura máx.** limitan la imagen en píxeles. **Clic para ampliar** enlaza la imagen a una vista más grande. |
| Caption | Texto bajo la imagen. La primera línea se muestra como texto del pie de foto. Las líneas adicionales definen los datos de enlace y título del pie de foto. |

### Imagen y pie de foto {/* #image-and-caption */}

- Selecciona una imagen del centro de archivos. La vista previa aparece junto al campo de pie de foto.
- La primera línea del pie de foto se imprime bajo la imagen.
- Las líneas adicionales del pie de foto definen el enlace y el título de la imagen.
- Un enlace en el pie de foto reemplaza el enlace **Clic para ampliar**.

## Notas {/* #notes */}

:::note
El campo Question es texto plano. Usa el campo Answer para formato, listas y enlaces.
:::

:::note
La lista **Plantilla** ofrece las plantillas del conjunto de plantillas activo (por ejemplo `bootstrap-5:accordion.tmpl`) más `default.tmpl`. Cuando no hay ninguna plantilla almacenada, phpwcms usa `faq.tmpl` del conjunto de plantillas activo como alternativa, que imprime el título y el subtítulo de la parte de contenido cuando están rellenos. Solo la alternativa integrada y `default.tmpl` los ocultan.
:::

:::note
Si dejas vacío el campo de imagen, la entrada FAQ muestra solo la pregunta y la respuesta.
:::

:::note
Los layouts de acordeón incluidos permiten que cada entrada se abra por separado. Las tarjetas muestran todo el contenido a la vez.
:::

:::note
La plantilla controla si la pregunta aparece como encabezado o como botón.
:::

:::note
**Ancho máx.** y **Altura máx.** limitan la imagen mostrada con la respuesta.
:::

:::note
El campo **Respuesta** acepta el mismo formato de texto enriquecido que otros campos de texto enriquecido.
:::

:::note
Un enlace en el pie de foto tiene prioridad sobre **Clic para ampliar**.
:::

:::tip
Añade una parte de contenido por cada pregunta. Usa la misma **Plantilla** para todas las entradas de una lista FAQ.
:::

:::tip
Usa el botón de eliminar junto a **Imagen** para quitar una imagen antes de guardar.
:::

:::tip
Comprueba la lista FAQ en el frontend después de cambiar la **Plantilla** de una entrada.
:::

:::tip
Mantén el texto de la pregunta breve para que el encabezado o el botón del acordeón siga siendo legible.
:::

## Véase también {/* #see-also */}

- [Receta](32-recipe.md)
- [Custom CP](36-custom-cp.md)
- [Tabs](35-tabs.md)
