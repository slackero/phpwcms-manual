---
title: Tabs
description: Muestra pestañas o secciones de acordeón con título dentro de una parte de contenido, o agrupa varias partes de contenido.
sidebar_position: 35
---

# Tabs

Usa la parte de contenido **Pestañas** para mostrar varias secciones con título que cambian sin recargar la página, para detalles de productos, instrucciones o preguntas. También puedes agrupar partes de contenido separadas en un bloque de pestañas o acordeón.

![Ajustes de la parte de contenido Tabs en el editor de artículos](/img/manual/es/tabs/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout del bloque de pestañas, como pestañas o un acordeón. |
| Disable WYSIWYG editor | Usa un campo de texto plano para los cuerpos de las pestañas en lugar del editor de texto enriquecido. |
| Add tab | Añade una pestaña nueva a la lista. Arrastra el asa para reordenar las pestañas. Usa el botón de papelera para eliminar una pestaña. |
| Tab | Título mostrado en la pestaña o en el encabezado del acordeón. |
| Headline | Encabezado opcional encima del cuerpo de la pestaña. |
| Link | Enlace opcional de leer más para la pestaña. |
| Text (multi-line) | Cuerpo de la pestaña. La etiqueta es **WYSIWYG HTML** cuando **Desactivar editor WYSIWYG** está marcado, y **Texto (multilínea)** cuando el editor está habilitado. |
| Eye button | Muestra u oculta la pestaña en el frontend. Una pestaña oculta conserva su contenido. |
| Custom fields | Los campos adicionales definidos por la plantilla seleccionada aparecen para cada pestaña. |

## Notas {/* #notes */}

:::note
El texto de las pestañas se incluye en la búsqueda del artículo.
:::

:::note
El botón de ojo activo muestra la pestaña. Un ojo tachado oculta la pestaña sin eliminar su contenido.
:::

:::note
Añade un **Titular** cuando el cuerpo de la pestaña necesite su propio encabezado. Este encabezado es independiente del título de la pestaña.
:::

:::note
Un **Link** añade un enlace de leer más a la pestaña. No reemplaza el cuerpo de la pestaña.
:::

:::note
Los campos personalizados aparecen solo cuando la plantilla seleccionada los define. Las etiquetas de campo proceden de la definición de la plantilla.
:::

:::note
Los títulos de pestaña y el texto personalizado aceptan etiquetas de idioma `@@...@@`. phpwcms las sustituye por la traducción para el idioma del visitante.
:::

## Agrupar partes de contenido con Subsection {/* #group-content-parts-with-subsection */}

Usa el ajuste **Subsección** en los ajustes comunes de la parte de contenido para combinar varias partes de contenido en un bloque de pestañas o acordeón.

1. Define **Mostrar** de cada parte de contenido en la misma área, normalmente **Columna principal**.
2. Define **Subsección** como **Pestañas** o **Grupo (acordeón)**.
3. Introduce el mismo **Número** para todas las partes de contenido que van juntas.
4. Introduce un **Título de subsección** cuando el bloque necesite un encabezado.
5. Guarda las partes de contenido. Aparecen juntas en un bloque en el orden del artículo.

Las partes de contenido con valores **Número** diferentes forman bloques de pestañas o acordeón separados.

## Véase también {/* #see-also */}

- [FAQ](33-faq.md)
- [Idiomas](../languages/01-languages.md)
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
