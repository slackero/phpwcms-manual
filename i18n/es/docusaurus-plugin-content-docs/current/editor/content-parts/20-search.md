---
title: Búsqueda
description: Muestra un formulario de búsqueda y una lista de resultados clasificada para artículos, registros de noticias y módulos.
sidebar_position: 20
---

# Búsqueda

Usa la parte de contenido **Buscar** para mostrar un formulario de búsqueda y la lista de resultados coincidentes. La misma parte de contenido sirve para ambos estados: primero muestra el formulario y los resultados después de que un visitante envía una búsqueda.

![Formulario de la parte de contenido Search](/img/manual/es/search/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout para el formulario y la lista de resultados. **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Per page (if empty show max. 25) | Número de resultados en una página. Deja el campo vacío para 25 resultados. |
| Open new window | Abre los enlaces de resultados en una ventana nueva del navegador. |
| Max. words for summary | Longitud del resumen mostrado para cada resultado. |
| Highlight | Marca las palabras buscadas en el resumen del resultado y en la página de destino. |
| Minimum number of chars of search input | Las palabras más cortas que esta longitud no se usan para el resaltado. El valor predeterminado es 3. |
| Hide search teaser text | No muestra la línea de resumen bajo cada resultado. |
| Search start | Limita la búsqueda a los niveles de estructura seleccionados. |
| Search type | Elige **O** para coincidir con cualquier palabra de búsqueda, o **Y** para exigir todas las palabras de búsqueda. |
| No search for | Omite coincidencias en los datos **Nombre de archivo**, **Autor**, **Descripción** o **Palabras clave**. |
| Search also | Incluye en la búsqueda resultados de módulos habilitados. |
| News | Busca también en registros de noticias. |
| Language | Limita la búsqueda de noticias a los idiomas seleccionados. |
| Tags | Limita la búsqueda de noticias a registros con estas etiquetas de noticias. |
| Not | Elige cómo se combinan varias etiquetas de noticias: **O**, **Y** o **No**. |
| Target | Artículo que abre la vista de detalle de noticias. Introduce un alias o usa el explorador de artículos. |
| Input | Texto de etiqueta para el campo de búsqueda. |
| CSS class | Clase CSS para el campo de búsqueda. |
| Button text | Texto del botón de envío. Por defecto es la palabra para Search. |
| CSS class | Clase CSS para el botón de envío. |
| Result | Texto de etiqueta para la lista de resultados. |
| CSS class | Clase CSS para la lista de resultados. |
| Search navi | Marca **Mostrar siempre**, **Arriba**, **Abajo**, **Anterior (también si no hay enlace)** o **Siguiente (también si no hay enlace)** para controlar los enlaces de página. |
| Search navi text | Línea personalizada para los enlaces de página. Deja el campo vacío para usar la línea integrada. |
| Align | Alineación del formulario de búsqueda: **Izquierdo (default)**, **Derecha** o **Centro**. |
| Text / HTML | Muestra los textos de introducción, resultado y sin resultado como HTML o como texto plano. |
| Intro | Texto mostrado mientras el formulario está abierto y no se ha ejecutado ninguna búsqueda. |
| Result | Texto mostrado encima de la lista de resultados tras una búsqueda correcta. |
| No result | Texto mostrado cuando ninguna entrada coincide con la búsqueda. |

## Configurar la búsqueda {/* #configure-the-search */}

1. Elige la **Plantilla** para el formulario y la lista de resultados. Deja **Estándar** para usar la plantilla del conjunto de plantillas activo.
2. Opcional: cambia **Por página (si está vacío mostrar todo)** y **Máx. palabras para el resumen**.
3. Opcional: activa **Abrir nueva ventana** y **Resaltar**, y define el **Número mínimo de caracteres en la entrada de búsqueda**.
4. Opcional: limita la búsqueda con **Inicio de búsqueda**, elige **Tipo de búsqueda** y excluye datos en **No buscar**.
5. Opcional: activa **Noticias** y define los campos **Idioma**, **Etiquetas**, **No** y **Objetivo** para registros de noticias.
6. Opcional: en **Buscar también**, elige los módulos cuyos resultados deben aparecer en la lista.
7. Introduce las etiquetas **Input** y **Texto del botón** y sus clases CSS, y los textos **Intro**, **Resultado** y **Sin resultados**.
8. Configura los interruptores **Navegación de búsqueda** y la línea de página personalizada opcional, después haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
Los resultados se ordenan por la frecuencia con que aparecen las palabras de búsqueda. Con **Tipo de búsqueda** definido en **Y**, solo se muestran los resultados que contienen todas las palabras.
:::

:::note
Los visitantes pueden usar `?` y `*` como comodines en una palabra de búsqueda.
:::

:::tip
La línea de paginación admite los marcadores de posición `{PREV:Back}`, `{NEXT:Next}`, `#` para la página actual, `##` para el número total de páginas, `{NAVI:123}` para enlaces de página numerados y `{NAVI:1-3}` para rangos de resultados, por ejemplo `{PREV:Back} page #/##`.
:::

:::warning
Los artículos marcados con **Sin búsqueda** y los niveles de estructura marcados con **Sin búsqueda** nunca se encuentran.
:::

## Véase también {/* #see-also */}

- [Sitemap](21-sitemap.md)
- [Noticias](19-news.md)
- [Artículo teaser/enlace](17-teaser-link-article.md)
