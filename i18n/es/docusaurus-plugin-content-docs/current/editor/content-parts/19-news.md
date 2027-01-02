---
title: Noticias
description: Enumera registros de noticias como teasers y abre un registro individual como página de detalle.
sidebar_position: 19
---

# Noticias

Usa la parte de contenido **News** para enumerar registros de noticias en el frontend. Actúa como vista de lista y de detalle al mismo tiempo: los visitantes ven la lista de forma predeterminada y abren un registro cuando siguen su enlace de detalle.

Los registros en sí se crean y editan en la página del backend **Articles → News**. Consulta [Gestionar entradas de noticias](../news/01-manage-news.md) para los campos de entrada, etiquetas, fechas e interruptores de estado.

![Formulario de la parte de contenido News](/img/manual/es/news/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Articles** en el menú principal y elige **Article center**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Add new content part**.
4. Rellena el formulario y haz clic en **Save & close**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout para la vista de lista y de detalle. **Default** usa la plantilla del conjunto de plantillas activo. |
| Sorting | Campo y dirección para el orden de las entradas, por ejemplo **Sort date**, **Creation date**, **Change date**, **Start date**, **End date**, **Content title**, **Author**, **Title** o **Place**, ascendente o descendente. |
| Apply priorization | Enumera primero los registros con mayor prioridad, antes de la ordenación elegida. |
| Tags | Limita la lista a registros que llevan estas etiquetas de noticias. |
| Or / AND / Not | Elige cómo se combinan varias etiquetas: registros con cualquier etiqueta, todas las etiquetas o ninguna de las etiquetas. |
| Language | Limita la lista a registros en los idiomas seleccionados. Se muestra solo cuando la instalación usa más de un idioma. |
| Archived items | Elige **Include**, **Exclude** o **Solely** registros archivados, o enumera todos los registros cuya fecha de inicio ha pasado. |
| Items | Número máximo de entradas en la lista. Deja el campo vacío para mostrar todas las entradas. |
| Skip top items | Número de entradas iniciales que se omiten. |
| Pagination | Añade enlaces de página debajo de la lista. |
| Pagination basis | Elige cómo se dividen las páginas: por **Count**, **Day**, **Week**, **Month** o **Year**. |
| Items (next to Pagination basis) | Número de entradas por página. Se usa cuando la base de paginación es **Count**. |
| Archive | Artículo de destino para el enlace de archivo. El formulario almacena este valor, pero el renderizador de noticias no lo evalúa, así que el ajuste no tiene efecto. |
| News article | Artículo de destino que abre la vista de detalle. Deja el campo vacío para abrir los detalles en el artículo que contiene esta parte de contenido. |

## Configurar la lista {/* #configure-the-list */}

1. Elige la **Template** para la vista de lista y de detalle. Deja **Default** para usar la plantilla del conjunto de plantillas activo.
2. Elige el campo y la dirección de **Sorting**. Activa **Apply priorization** para enumerar primero los registros de mayor prioridad.
3. Opcional: introduce **Tags** y elige **Or**, **AND** o **Not** para filtrar registros por etiqueta.
4. Opcional: elige el **Language** cuando existan registros en más de un idioma.
5. Elige el comportamiento de **Archived items**: **Include**, **Exclude**, **Solely**, o enumera todos los registros cuya fecha de inicio ha pasado.
6. Opcional: limita la lista con **Items** y **Skip top items**.
7. Opcional: activa **Pagination** y elige la **Pagination basis** y el número de **Items** por página.
8. Opcional: introduce el artículo de destino **News article** con el explorador de artículos. El destino **Archive** se almacena pero el renderizador de noticias no lo evalúa, así que no tiene efecto en los enlaces.
9. Haz clic en **Save & close**.

## Notas {/* #notes */}

:::note
En la vista de detalle, el título del registro reemplaza el título de la página y el texto teaser se usa como descripción de la página para los motores de búsqueda.
:::

:::note
Usa **News article** con un alias de artículo o un ID de artículo. Puedes seleccionar el artículo con el explorador de artículos junto al campo. El destino **Archive** no tiene efecto.
:::

:::warning
Un registro aparece solo cuando su fecha de inicio ha pasado y el ajuste de archivo lo permite.
:::

:::warning
Los enlaces de detalle solo funcionan para registros que permiten la opción de leer más.
:::

## Véase también {/* #see-also */}

- [Gestionar entradas de noticias](../news/01-manage-news.md)
- [Artículo teaser/enlace](17-teaser-link-article.md)
- [Menú de artículos](18-article-menu.md)
- [Feed RSS](22-rss-feed.md)
