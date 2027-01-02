---
title: Artículo teaser/enlace
description: Enumera artículos seleccionados o recopilados automáticamente como teasers con opciones de resumen, imagen y ordenación.
sidebar_position: 17
---

# Artículo teaser/enlace

Usa la parte de contenido **Link a artículo** para enumerar artículos como teasers. Puedes elegir los artículos uno a uno o recopilarlos automáticamente por nivel de estructura, regla de ordenación y etiquetas de palabras clave; cada teaser muestra el título, el resumen y la imagen del artículo con un formato controlado por la plantilla seleccionada.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Teaser/link article con listas de selección y opciones de ordenación](/img/manual/es/teaser-link-article/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la lista de teasers. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Show teaser/link article only once per page | Omite los artículos que otra parte de contenido teaser de la misma página ya haya mostrado. |
| Column | Define cuántos teasers aparecen por fila. |
| Link single article inside structure level with structure level | Cuando un artículo es el único artículo de su nivel de estructura, enlaza al nivel de estructura en lugar de al artículo. La opción está junto a la etiqueta de fila **[More…] link**. |
| Summary | Introduce el límite de palabras mostrado en línea como **Máx. palabras para el resumen**. Trunca el resumen después de este número de palabras. Un valor negativo cuenta caracteres en lugar de palabras. |
| Hide summary text | No muestra el resumen de ningún teaser. |
| Allowed tags | Define las etiquetas HTML que permanecen en el resumen. Déjalo vacío para eliminar todas las etiquetas. |
| Max width | Define el ancho de la imagen de lista en píxeles. |
| Max height | Define la altura de la imagen de lista en píxeles. |
| Crop thumbnail | Recorta la imagen de lista al tamaño dado en lugar de escalarla proporcionalmente. |
| Selector | Elige cómo se ordenan los artículos. **Manual (flecha arriba/abajo)** usa el orden de la lista de selección. Otros valores ordenan por fecha, título, palabras clave, orden de artículo o aleatoriamente. |
| Use prio | Ordena primero los artículos con mayor prioridad. |
| Selection | Mueve artículos entre la lista disponible y la lista seleccionada. Usa los botones de flecha para cambiar el orden de los artículos seleccionados. |
| Filter | Restringe la lista disponible a un nivel de estructura y, opcionalmente, a artículos con etiquetas coincidentes. |
| Max articles | Define cuántos artículos devuelve la recopilación automática. |
| Site level | Selecciona los niveles de estructura que lee la recopilación automática. |
| Tags | Selecciona etiquetas de palabras clave para la recopilación automática. |
| And/or | Elige cómo se combinan las etiquetas: **O** conserva artículos con al menos una etiqueta, **Y** conserva artículos con todas las etiquetas, **No** excluye artículos con todas las etiquetas, **Ninguno** conserva artículos sin ninguna etiqueta. |

## Notas {/* #notes */}

:::note
**Selección** y **Filtro** aparecen cuando **Selector** está definido en **Manual (flecha arriba/abajo)**. **Max articles** y **Nivel del sitio** aparecen en modo automático.
:::

:::note
Elige **Manual (flecha arriba/abajo)** en **Selector** para usar los artículos de la lista **Selección** en el orden indicado. Cualquier otro valor recopila artículos automáticamente e ignora la lista manual.
:::

:::note
La imagen de lista procede de las opciones de imagen de resumen del artículo. Define una imagen en los ajustes del artículo para mostrar una.
:::

:::note
El límite de palabras **Resumen** y **Ancho máx.** / **Altura máx.** sobrescriben los ajustes del artículo para los teasers de esta parte de contenido.
:::

:::warning
La recopilación automática muestra solo artículos publicados que no estén marcados como sin teaser. Las fechas de inicio y fin programadas se aplican fuera del modo de vista previa.
:::

:::warning
Un teaser muestra el enlace al artículo solo cuando el artículo tiene habilitada la opción de más enlace.
:::

:::warning
Cuando ningún artículo coincide con la selección o el filtro, la parte de contenido no muestra nada.
:::

## Véase también {/* #see-also */}

- [Menú de artículos](18-article-menu.md)
- [Noticias](19-news.md)
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
