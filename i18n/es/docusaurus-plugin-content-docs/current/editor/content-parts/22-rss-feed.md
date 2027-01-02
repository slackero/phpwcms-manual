---
title: Feed RSS
description: Importa un feed RSS o Atom externo y muestra sus elementos en una página de artículo.
sidebar_position: 22
---

# Feed RSS

Usa la parte de contenido **Feed RSS** para cargar un feed RSS o Atom externo y mostrar el título, la descripción y los elementos del feed. La parte de contenido permanece vacía cuando no se puede leer el feed.

![Formulario de la parte de contenido RSS feed](/img/manual/es/rss-feed/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout para la información del feed y la lista de elementos. **Estándar** usa la plantilla del conjunto de plantillas activo. |
| RSS url | Dirección web del feed que se importa. Sin una URL, la parte de contenido no muestra nada. |
| Items | Número máximo de elementos del feed que se muestran. Deja el campo vacío para mostrar todos los elementos, o define un valor **Máx.** |
| Source Content-type | Juego de caracteres del feed, usado cuando el feed no declara uno. **Automático (Sistema)** es el valor predeterminado. |
| Cache | Deja **Desactivado** sin marcar para almacenar el feed obtenido y reutilizarlo. Marca **Desactivado** para obtener el feed en cada solicitud. |
| Timeout | Cuánto tiempo permanece válido el feed en caché, de **Minuto** a **Mes**. El valor predeterminado es una hora. Elegir un valor vuelve a activar el almacenamiento en caché. |

## Configurar el feed {/* #configure-the-feed */}

1. Elige la **Plantilla** para la información del feed y la lista de elementos. Deja **Estándar** para usar la plantilla del conjunto de plantillas activo.
2. Introduce la **URL de RSS** del feed, por ejemplo `https://example.com/feed.xml`.
3. Opcional: introduce el número máximo de **Elementos**. Deja el campo vacío para mostrar todos los elementos.
4. Opcional: elige el juego de caracteres **Source Content-type** cuando el feed no declare uno. Deja **Automático (Sistema)** si no estás seguro.
5. Deja la casilla **Caché** sin marcar para reutilizar los elementos obtenidos. Introduce un **Tiempo de expiración (timeout)** para la caché, o marca **Desactivado** para obtener el feed en cada solicitud.
6. Haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
El feed se obtiene del servidor remoto cuando se muestra la página, salvo que una copia en caché siga siendo válida.
:::

:::note
Las etiquetas HTML de los títulos, descripciones y contenido de los elementos del feed se eliminan antes de la salida. El texto del feed se muestra como texto plano.
:::

:::note
Elegir un tiempo de espera de caché desactiva automáticamente la casilla **Desactivado**; no necesitas cambiar ambos campos.
:::

:::note
Los logotipos del feed y las miniaturas de los elementos solo se muestran cuando el feed proporciona imágenes en formato JPG, JPEG, PNG o GIF.
:::

:::note
La parte de contenido muestra los elementos en el orden en que los entrega el feed. No ordena, filtra ni almacena elementos.
:::

:::note
Las fechas de los elementos se muestran en el idioma del sitio cuando la plantilla las muestra.
:::

:::note
El texto del feed se convierte al juego de caracteres del sitio antes de la salida.
:::

:::note
La parte de contenido muestra el título, la descripción y una imagen del feed en la parte superior cuando la plantilla los contiene.
:::

:::warning
Un feed inaccesible o que no se puede analizar no muestra nada en la página. Comprueba la **URL de RSS** en un navegador cuando la parte de contenido permanezca vacía.
:::

## Véase también {/* #see-also */}

- [Noticias](19-news.md) para registros que escribes en el backend
- [Feed a artículo](../../administrator/modules/01-feedimport.md)
- [Búsqueda](20-search.md)
