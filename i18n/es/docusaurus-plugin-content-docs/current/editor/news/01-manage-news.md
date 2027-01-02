---
title: Gestionar entradas de noticias
description: Crea, edita, filtra y ordena registros de noticias en la página News del backend y muéstralos con la parte de contenido News.
sidebar_position: 1
---

# Gestionar entradas de noticias

Las entradas de noticias son registros que viven aparte de los artículos. Los creas y editas en la página del backend **Noticias**, y una parte de contenido **Noticias** en un artículo los enumera y los abre como páginas de detalle. Los mismos registros alimentan la búsqueda, los filtros de etiquetas de teasers y los feeds RSS.

![La página News con la lista de entradas, los filtros y el botón Create news entry](/img/manual/es/news-backend/01-news-list.webp)

## Antes de empezar {/* #before-you-start */}

- Tu cuenta tiene el permiso **Noticias**. Pregunta a un administrador cuando la entrada falte en el menú **Artículos**. Consulta [Usuarios y grupos de usuarios](../../administrator/users-usergroups/01-users-and-usergroups.md).
- Sabes qué artículo contiene la lista. La parte de contenido **Noticias** crea la lista y la vista de detalle. Consulta [Parte de contenido News](../content-parts/19-news.md).

## Abrir la página News {/* #open-the-news-page */}

1. Abre **Artículos** en el menú principal.
2. Elige **Noticias** en el submenú.

La página enumera cada entrada de noticias con su título, fecha de inicio, fecha de fin, fecha de ordenación, prioridad y acciones de fila. La barra de herramientas encima de la lista la filtra:

| Control | Efecto |
| --- | --- |
| Botones de ojo y ojo tachado | Alternan si se enumeran las entradas activas, las inactivas o ambas. Ambos están iluminados de forma predeterminada |
| Lista desplegable **Orden** | Ordena por priorización, título, fecha de inicio, fecha de fin o fecha de ordenación, ascendente o descendente |
| Lista desplegable **Tag** | Limita la lista a entradas que llevan una etiqueta de noticias |
| Campo de búsqueda y botón **Filtro** | Limita la lista a entradas cuyo título o texto contiene el término |
| Lista desplegable de elementos por página | Número de entradas por página de la lista |
| **Crear entrada de noticias** | Abre el formulario de noticias vacío |

![Formulario de entrada de noticias con título, formato de texto, fechas, etiquetas e interruptores de estado](/img/manual/es/news-backend/02-news-form.webp)

## Crear o editar una entrada de noticias {/* #create-or-edit-a-news-entry */}

1. Haz clic en **Crear entrada de noticias**, o en el botón de edición de una fila de la lista.
2. Rellena los campos del formulario, consulta la tabla de abajo.
3. Haz clic en **Crear contenido** (entrada existente: **Actualizar el contenido**) para permanecer en el formulario, o en **Guardar & cerrar** para volver a la lista.

| Campo | Finalidad |
| --- | --- |
| Content title | Titular de la entrada. Obligatorio; el guardado se rechaza cuando está vacío |
| Subtitle | Segunda línea opcional debajo del título |
| Text format | Formato del texto teaser: **Texto simple**, **Markdown**, **Textile** o **Line breaks** (`br`) |
| Teaser text | Resumen mostrado en la lista y usado como descripción de la página en la vista de detalle |
| Start date and time | Fecha a partir de la cual aparece la entrada; las entradas con fecha de inicio futura permanecen ocultas |
| End date and time | Fecha después de la cual la entrada cuenta como archivada |
| Sorting date and time | Fecha usada por la ordenación **Fecha de ordenamiento** de la parte de contenido News |
| Title | Título de URL usado para el alias y los enlaces |
| Alias | Nombre de URL de la vista de detalle. Haz clic en la etiqueta del alias para rellenarlo a partir del título |
| Author | Nombre mostrado como autor |
| Place | Línea de ubicación para la entrada; disponible como campo de ordenación en la parte de contenido |
| Tags | Etiquetas de noticias separadas por comas. Se sugieren las etiquetas existentes; confirma cada una con la tecla de tabulación |
| Language | Idioma de la entrada. Se muestra cuando la instalación usa más de un idioma |
| Prioritization | Valor de prioridad; **Aplicar priorización** en la parte de contenido enumera primero los valores más altos |
| Template | Plantilla de parte de contenido para el marcado de lista y detalle. **Estándar** usa el conjunto de plantillas activo |
| More URL/ID | Destino del enlace de leer más, por ejemplo una URL externa o un artículo |
| Template image, file and caption | Imagen y archivo de descarga opcionales con título, descripción, derechos de autor y texto alternativo para la entrada |
| [More…] link | Activa el enlace de detalle. Los enlaces de detalle solo funcionan para entradas con este interruptor activado |
| No search | Mantiene la entrada fuera del índice de búsqueda y de la búsqueda del sitio |
| Allow Social Sharing | Añade metadatos OpenGraph para la entrada |
| Available after end date (archive) | Mantiene la entrada disponible después de su fecha de fin en lugar de ocultarla |
| Save entry as duplicate | Guarda el formulario como una entrada nueva en lugar de sobrescribir la actual |
| Publish | Hace la entrada activa en el frontend y en la lista |

El formulario también ofrece los botones **Abrir explorador de imágenes** y **Abrir explorador de archivos** para elegir la imagen de plantilla y el archivo del centro de archivos, además de los campos **Descripción** y **Sitio web** para los metadatos de la entrada.

## Copiar, alternar y eliminar {/* #copy-toggle-and-delete */}

Cada fila de la lista ofrece cuatro botones: el botón de ojo alterna la entrada entre activa e inactiva, el lápiz abre el formulario de edición, el botón de copiar abre el formulario relleno con los mismos datos para que puedas guardarlo como una entrada nueva, y el botón de papelera elimina la entrada tras una confirmación. El interruptor de publicación también está disponible en el formulario de edición como **Publicar**; el interruptor **Guardar entrada como duplicado** allí crea una entrada duplicada.

:::note
Las etiquetas de noticias se almacenan en su propio tipo de categoría `news` y no son las etiquetas de archivos ni las palabras clave de artículos. El formulario News sugiere solo nombres de etiquetas de noticias. Los campos de palabras clave de artículos y etiquetas de archivos sugieren del conjunto completo de categorías, así que los nombres de etiquetas de noticias también pueden aparecer allí. Las palabras clave del glosario son un sistema independiente. Escribe las etiquetas por las que quieres filtrar en la parte de contenido News.
:::

:::warning
Una entrada de noticias aparece en el frontend solo cuando su fecha de inicio ha pasado y el ajuste de archivo lo permite. El campo **Más URL/ID** controla a dónde va el enlace de detalle; sin **Read more** la entrada no tiene enlace de detalle.
:::

## Cómo muestra las entradas la parte de contenido News {/* #how-the-news-content-part-shows-entries */}

La parte de contenido **Noticias** en un artículo enumera las entradas y abre **Más URL/ID** o la vista de detalle integrada. La ordenación, los filtros de etiquetas, el filtro de idioma, el archivo, los límites de elementos, el recuento de omisión y la paginación se configuran por parte de contenido, no globalmente. Consulta [Parte de contenido News](../content-parts/19-news.md).

Las partes de contenido relacionadas leen los mismos registros:

- **Buscar** puede incluir resultados de noticias y filtrarlos por etiquetas.
- **Link a artículo** recopila registros de noticias que llevan las etiquetas seleccionadas.
- **Feed RSS** puede publicar entradas de noticias como elementos del feed.

## Véase también {/* #see-also */}

- [Parte de contenido News](../content-parts/19-news.md)
- [Parte de contenido Search](../content-parts/20-search.md)
- [Artículo teaser/enlace](../content-parts/17-teaser-link-article.md)
- [Usuarios y grupos de usuarios](../../administrator/users-usergroups/01-users-and-usergroups.md)
