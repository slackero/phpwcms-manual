---
title: Anuncios de banner
description: Crea campañas de banner y espacios publicitarios, y muestra banners en el frontend con el código de banner.
sidebar_position: 7
---

# Anuncios de banner

El módulo Banner ads gestiona campañas de banner y espacios publicitarios. Un espacio publicitario es el hueco de una página. Una campaña proporciona el medio del banner y la URL de destino. Abre **Modules** en el menú principal y elige **Banner ads**.

![Backend de Banner ads con Create new campaign, Create ad place y las pestañas Campaign y Banner ads format](/img/manual/es/ads/01-ads.webp)

## Crear un espacio publicitario {/* #create-an-ad-place */}

1. Abre **Modules** > **Banner ads**.
2. Haz clic en **Create ad place**.
3. Introduce el **Ad place title**.
4. Selecciona un **Banner ads format**, por ejemplo Leaderboard o Banner. El tamaño en píxeles procede del formato.
5. Rellena **HTML prefix** y **HTML suffix** cuando la salida necesite marcado de envoltorio.
6. Mantén **Activated** activado y haz clic en **Save & close**.
7. Copia el **banner code** y pégalo en un artículo o plantilla donde deba aparecer el banner.

:::tip
Para el código de banner, pégalo en la misma posición donde debe aparecer el anuncio.
:::

## Crear una campaña {/* #create-a-campaign */}

1. Abre **Modules** > **Banner ads** y haz clic en **Create new campaign**.
2. Introduce el **Title of campaign** y selecciona el **Ad place**.
3. Introduce la **Target URL** y elige la ventana **Target**, por ejemplo `_blank`.
4. Define el inicio en **When** y el fin en **To**.
5. Introduce **Max. views**, **Max. clicks** y **Max. views/visitor** para limitar la entrega.
6. Elige el **Ad type** y sube o introduce el medio.
7. Rellena **ALT text**, **TITLE text**, **Background color** y **Border color** cuando sea necesario.
8. Mantén **Activated** activado y haz clic en **Save & close**.

:::warning
La subida y selección de archivos multimedia solo es posible cuando creas una campaña nueva.
:::

El formulario también almacena una nota **Annotations** y una opción de copia **Save entry as duplicate**.

## Campos de campaña {/* #campaign-fields */}

| Campo | Finalidad |
| --- | --- |
| Title of campaign | Nombre interno de la campaña. |
| Ad place | Espacio donde se entrega la campaña. El tamaño del espacio se muestra en solo lectura. |
| Target URL | Destino del enlace del banner. |
| Target | Ventana en la que se abre el enlace: `_blank`, `_top`, `_self` o `_parent`. |
| When / To | Fecha y hora de inicio y fin de la entrega. |
| Limit to | Límites de entrega: **Max. views**, **Max. clicks** y **Max. views/visitor** con conteo **Unique (cookie)**. |
| Ad type | **Image**, **Video**, **HTML**, **HTML5 Package** o **Remote HTML**. |
| Media | Imagen (`gif`, `jpg`, `jpeg`, `png`, `webp`), vídeo (`mp4`, `webm`) o paquete zip HTML5 con archivo CSS opcional. |
| HTML | HTML sin procesar para campañas **HTML** y **Remote HTML**. |
| ALT text / TITLE text | Atributos de imagen. |
| Background color / Border color | Colores de la caja de envoltorio. |
| Annotations | Nota interna. |
| Activated | Estado de la campaña. |
| Save entry as duplicate | Almacena una copia al guardar. |

## Campos del espacio publicitario {/* #ad-place-fields */}

| Campo | Finalidad |
| --- | --- |
| Ad place title | Nombre del espacio. |
| Banner ads format | Formato con ancho y altura fijos. |
| HTML prefix / HTML suffix | Marcado opcional alrededor de la salida del banner. |
| banner code | Marcador de posición listo para copiar con el formato `{ADS_<id>}`. |
| Activated | Estado del espacio publicitario. |

## Pestañas {/* #tabs */}

- **Campaign** enumera todas las campañas con el título de campaña, el rango de fechas `from–to`, el espacio publicitario y las acciones.
- **Banner ads format** enumera todos los espacios publicitarios con título, formato, tamaño, código de banner y acciones.
- Usa el campo de búsqueda y los botones de estado para filtrar entradas.
- Duplicar una campaña copia sus ajustes y referencias de medios.
- Eliminar una campaña la oculta y renombra sus archivos multimedia con un prefijo de eliminado.

:::note
El marcador de posición `{ADS_<id>}` activa la entrega del banner en el frontend. Cada espacio publicitario tiene su propio ID, mostrado en **banner code**.
:::

:::note
La entrega elige una campaña coincidente aleatoria que está activa, dentro de su ventana de fechas y por debajo de todos los límites.
:::

:::note
Los bots y navegadores desconocidos no reciben banner.
:::

:::note
Los contadores de vistas y clics se almacenan por visitante y campaña.
:::

:::note
El seguimiento de clics reenvía al visitante a la **Target URL**.
:::

:::note
Los medios de campaña subidos se almacenan en el directorio de contenido y no pueden ejecutar scripts PHP.
:::

## Véase también {/* #see-also */}

- Añade el código de banner a una página: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Consulta las etiquetas de reemplazo: [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
