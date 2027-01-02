---
title: Noticias
description: Enumera registros de noticias como teasers y abre un registro individual como página de detalle.
sidebar_position: 19
---

# Noticias

Usa la parte de contenido **Noticias** para enumerar registros de noticias en el frontend. Actúa como vista de lista y de detalle al mismo tiempo: los visitantes ven la lista de forma predeterminada y abren un registro cuando siguen su enlace de detalle.

Los registros en sí se crean y editan en la página del backend **Artículos → Noticias**. Consulta [Gestionar entradas de noticias](../news/01-manage-news.md) para los campos de entrada, etiquetas, fechas e interruptores de estado.

![Formulario de la parte de contenido News](/img/manual/es/news/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout para la vista de lista y de detalle. **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Sorting | Campo y dirección para el orden de las entradas, por ejemplo **Fecha de ordenamiento**, **Fecha de creación**, **Fecha de modificación**, **Fecha de comienzo**, **Fecha de terminación**, **Título del contenido**, **Autor**, **Título** o **Lugar**, ascendente o descendente. |
| Apply priorization | Enumera primero los registros con mayor prioridad, antes de la ordenación elegida. |
| Tags | Limita la lista a registros que llevan estas etiquetas de noticias. |
| Or / AND / Not | Elige cómo se combinan varias etiquetas: registros con cualquier etiqueta, todas las etiquetas o ninguna de las etiquetas. |
| Language | Limita la lista a registros en los idiomas seleccionados. Se muestra solo cuando la instalación usa más de un idioma. |
| Archived items | Elige **Incluir**, **Excluir** o **Nicamente** registros archivados, o enumera todos los registros cuya fecha de inicio ha pasado. |
| Items | Número máximo de entradas en la lista. Deja el campo vacío para mostrar todas las entradas. |
| Skip top items | Número de entradas iniciales que se omiten. |
| Pagination | Añade enlaces de página debajo de la lista. |
| Pagination basis | Elige cómo se dividen las páginas: por **Cantidad**, **Día**, **Semana**, **Mes** o **Año**. |
| Items (next to Pagination basis) | Número de entradas por página. Se usa cuando la base de paginación es **Cantidad**. |
| Archive | Artículo de destino para el enlace de archivo. El formulario almacena este valor, pero el renderizador de noticias no lo evalúa, así que el ajuste no tiene efecto. |
| News article | Artículo de destino que abre la vista de detalle. Deja el campo vacío para abrir los detalles en el artículo que contiene esta parte de contenido. |

## Configurar la lista {/* #configure-the-list */}

1. Elige la **Plantilla** para la vista de lista y de detalle. Deja **Estándar** para usar la plantilla del conjunto de plantillas activo.
2. Elige el campo y la dirección de **Ordenamiento**. Activa **Aplicar priorización** para enumerar primero los registros de mayor prioridad.
3. Opcional: introduce **Etiquetas** y elige **O**, **Y** o **No** para filtrar registros por etiqueta.
4. Opcional: elige el **Idioma** cuando existan registros en más de un idioma.
5. Elige el comportamiento de **Elementos archivados**: **Incluir**, **Excluir**, **Nicamente**, o enumera todos los registros cuya fecha de inicio ha pasado.
6. Opcional: limita la lista con **Elementos** y **Omitir elementos superiores**.
7. Opcional: activa **Paginación** y elige la **Base de paginación** y el número de **Elementos** por página.
8. Opcional: introduce el artículo de destino **Artículo de noticias** con el explorador de artículos. El destino **Archivo** se almacena pero el renderizador de noticias no lo evalúa, así que no tiene efecto en los enlaces.
9. Haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
En la vista de detalle, el título del registro reemplaza el título de la página y el texto teaser se usa como descripción de la página para los motores de búsqueda.
:::

:::note
Usa **Artículo de noticias** con un alias de artículo o un ID de artículo. Puedes seleccionar el artículo con el explorador de artículos junto al campo. El destino **Archivo** no tiene efecto.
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
