---
title: Mapa
description: Muestra un mapa de ubicaciones sobre un gráfico subido con marcadores clicables y entradas de información.
sidebar_position: 15
---

# Mapa

Usa la parte de contenido **Mapa** para mostrar un mapa de ubicaciones sobre una imagen de mapa estática proporcionada por la plantilla, con cada ubicación colocada como un punto sobre esa imagen. Los visitantes ven marcadores y pueden hacer clic en uno para leer el título, el código postal, la ciudad y el texto de información de la ubicación; la parte de contenido está basada en archivos y no se conecta a Google Maps ni a OpenStreetMap.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Map con el selector de imagen de mapa y la lista de ubicaciones](/img/manual/es/map/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona un archivo de plantilla de mapa de la lista, por ejemplo `default_map.html`. La lista muestra los archivos de plantilla de mapa disponibles en el conjunto de plantillas y no ofrece opción predeterminada. |
| Map | Selecciona la imagen del mapa entre las imágenes JPG, GIF y PNG disponibles. Las ubicaciones se pueden añadir solo después de seleccionar una imagen. |
| X | Define la posición horizontal en píxeles de la nueva ubicación sobre la imagen del mapa. |
| Y | Define la posición vertical en píxeles de la nueva ubicación sobre la imagen del mapa. |
| Location title | Introduce el nombre de la ubicación. Este campo es obligatorio. |
| Zip, postal code | Introduce el código postal de la ubicación. |
| City | Introduce la ciudad de la ubicación. |
| Entry/info | Añade la descripción de la ubicación. |
| Location list | Muestra las ubicaciones existentes con sus posiciones X e Y y su título. Usa el botón de editar o eliminar para cambiar una ubicación. |
| Text | Añade un texto de introducción que aparece con el mapa. |

## Notas {/* #notes */}

:::note
Haz clic en **open map** junto a los campos **X** e **Y** para elegir la posición con un clic sobre la imagen del mapa. Esto rellena ambos campos.
:::

:::note
La **Lista de ubicaciones** se guarda con el botón **Guardar** de la parte de contenido. Haz clic en **Guardar & cerrar** después de añadir o editar ubicaciones.
:::

:::note
Cada marcador de ubicación del mapa es clicable. Abre la entrada de información de esa ubicación.
:::

:::note
La lista de ubicaciones se ordena por código postal y ciudad.
:::

:::note
Usa el campo **Texto** para una introducción encima o junto al mapa, según la plantilla.
:::

:::note
Los valores **X** e **Y** son posiciones en píxeles sobre la imagen del mapa. La posición 0 es la esquina superior izquierda de la imagen.
:::

:::note
El mapa y sus marcadores se dibujan a partir de la imagen seleccionada y las coordenadas almacenadas. El marcador se dibuja como un pequeño rectángulo centrado en la posición definida. La imagen del mapa en sí permanece sin cambios.
:::

:::note
Un marcador abre la entrada de información de su ubicación en la misma página. La página muestra el título, el código postal, la ciudad y el texto **Entrada/información** de esa ubicación.
:::

:::note
Haz clic de nuevo en un marcador para mostrar otra ubicación. El mapa conserva la ubicación seleccionada en la dirección de la página.
:::

:::note
El ajuste **Plantilla** controla el marco y el cuadro de información alrededor del mapa. La lista muestra los archivos de plantilla de mapa disponibles en el conjunto de plantillas.
:::

:::note
Si el conjunto de plantillas no tiene ninguna plantilla de mapa, la parte de contenido usa su layout integrado.
:::

:::tip
Las imágenes de mapa residen en la carpeta de mapas de la plantilla. Pide al administrador que añada la imagen del mapa a la plantilla antes de crear la parte de contenido.
:::

:::warning
Debes seleccionar una imagen **Mapa** antes de poder añadir ubicaciones.
:::

:::warning
Introduce un **Título de la ubicación**. Guardar una ubicación sin título falla con un error.
:::

:::warning
**Eliminar** en la lista de ubicaciones elimina una ubicación del mapa. La ubicación ya no se muestra en el sitio web.
:::

## Véase también {/* #see-also */}

- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
- [Crear un artículo](../articles/01-create-article.md)
- [Partes de contenido](index.md)
