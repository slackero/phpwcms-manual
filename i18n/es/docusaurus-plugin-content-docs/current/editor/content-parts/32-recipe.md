---
title: Receta
description: Muestra una receta estructurada con ingredientes, tiempo de preparación, nutrición y dificultad.
sidebar_position: 32
---

# Receta

Usa la parte de contenido **Receta** para almacenar una receta con ingredientes, tiempos, nutrición, dificultad y pasos de preparación. Usa las palabras clave y los campos para filtrar o enumerar recetas.

![Ajustes de receta en el editor de artículos](/img/manual/es/recipe/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Keywords | Palabras clave separadas por comas para categorías y filtros. Reutiliza palabras clave de recetas anteriores con el selector de palabras clave. |
| Template | Layout de la receta. |
| Zutaten (Ingredients) | Líneas de ingredientes. Una línea que empieza por `*` inicia un encabezado de grupo. Un `\|` separa la cantidad y el ingrediente. |
| Zuber.Zeit (Preparation time) | Tiempo de preparación en minutos, más texto **Adicional** opcional. |
| Nährwert (Nutritional value) | Valor energético en kJ, más texto **Adicional** opcional. |
| Schwierigkeit (Difficulty) | Dificultad de 1 a 5. |
| Zubereitung (Preparation) | Instrucciones paso a paso en el editor de texto enriquecido. |

Líneas de ingredientes de ejemplo:

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Notas {/* #notes */}

:::note
Una línea sin `|` muestra toda la línea sin cantidad.
:::

:::note
Escribe un ingrediente por línea. La cantidad y el ingrediente se dividen en la primera `|`.
:::

:::note
Inicia un grupo de ingredientes nuevo con `*` seguido del texto del encabezado en la misma línea, por ejemplo `* Dough`. Un `*` solo produce un encabezado vacío.
:::

:::note
El valor de dificultad se pasa al layout como un número de 1 a 5.
:::

:::note
El título y el subtítulo de la parte de contenido aparecen solo cuando el layout seleccionado los imprime.
:::

:::note
La energía se almacena en kJ. El layout también puede mostrar el valor en kcal.
:::

:::note
Las palabras clave ayudan a los filtros y listas a encontrar recetas. Separa varias palabras clave con comas.
:::

:::note
Algunos campos de receta usan etiquetas en alemán en el formulario. Las etiquetas de la tabla anterior coinciden con el texto del formulario.
:::

## Véase también {/* #see-also */}

- [FAQ](33-faq.md)
- [Custom CP](36-custom-cp.md)
- [Artículo teaser/enlace](17-teaser-link-article.md)
