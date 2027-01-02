---
title: Menú de artículos
description: Enumera los artículos de un nivel de estructura como un menú simple con resúmenes opcionales.
sidebar_position: 18
---

# Menú de artículos

Usa la parte de contenido **Menú de artículos** para enumerar los artículos de un nivel de estructura como un menú simple. Puedes mostrar texto de resumen opcional debajo de cada entrada y marcar el artículo que está abierto en ese momento.

![Formulario de la parte de contenido Article menu](/img/manual/es/article-menu/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Site level | Elige **Nivel actual del sitio** para enumerar los artículos del nivel donde se encuentra esta parte de contenido, o selecciona otro nivel de la lista de estructura. |
| Display | Elige el formato de salida de la lista: `ul`, `div`, `dl`, `span` o **Tabla**. |
| CSS class | Nombre de una clase CSS para el envoltorio de la lista. La entrada activa recibe el nombre de clase con `-active` añadido. |
| Numbered instead of article titles | Muestra el número de posición de cada entrada en lugar de su título. |
| Label | Texto opcional mostrado una vez dentro de la lista antes de las entradas. |
| Break | Texto opcional insertado entre dos entradas. |
| Summary | Muestra el resumen del artículo debajo de cada entrada de menú. |
| Max. Chars | Limita el resumen a este número de caracteres. |
| [More…] link | Texto de enlace añadido a un resumen abreviado y que apunta al artículo. |
| Wrap article title | Envuelve cada enlace en una etiqueta HTML como `p`, `div`, `span`, un encabezado, `pre`, `blockquote` o `em`. |
| Hide active article in article menu | Omite de la lista el artículo que se muestra actualmente. |

## Configurar el menú {/* #configure-the-menu */}

1. Elige el **Nivel del sitio**. **Nivel actual del sitio** enumera los artículos del nivel que contiene esta parte de contenido.
2. Elige el formato **Mostrar**. Selecciona `ul` o `div` para un menú simple, `dl` para listas de definición, `span` para un menú en línea o **Tabla** para un layout de tabla.
3. Opcional: introduce una **Clase CSS** para estilizar la lista y la entrada activa.
4. Opcional: activa **Resumen**, después define **Máx. caracteres** y el texto **[More…] link** para abreviar resúmenes largos.
5. Opcional: introduce una **Etiqueta** y un texto **Separador** para separar entradas.
6. Opcional: activa **Ocultar artículo activo en el menú de artículos** para mantener el artículo abierto fuera de la lista.
7. Haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
Las entradas siguen el orden de artículos que definiste para el nivel de estructura. Los artículos marcados con una prioridad se enumeran primero.
:::

:::note
El enlace del artículo abierto recibe el nombre de clase `-active`, por ejemplo `menu-active` cuando tu clase CSS es `menu`. Sin clase CSS, el sufijo es `alink-active`.
:::

:::warning
Solo aparecen los artículos activos y visibles. Se omiten las entradas ocultas y las que están fuera de su rango de fechas.
:::

## Véase también {/* #see-also */}

- [Artículo teaser/enlace](17-teaser-link-article.md)
- [Noticias](19-news.md)
- [Sitemap](21-sitemap.md)
