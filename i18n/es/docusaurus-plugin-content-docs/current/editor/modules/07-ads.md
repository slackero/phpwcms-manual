---
title: Anuncios de banner
description: Crea campañas de banner y espacios publicitarios, y muestra banners en el frontend con el código de banner.
sidebar_position: 7
---

# Anuncios de banner

El módulo Banner ads gestiona campañas de banner y espacios publicitarios. Un espacio publicitario es el hueco de una página. Una campaña proporciona el medio del banner y la URL de destino. Abre **Módulos** en el menú principal y elige **Gestión de anuncios/banners**.

![Backend de Banner ads con Create new campaign, Create ad place y las pestañas Campaign y Banner ads format](/img/manual/es/ads/01-ads.webp)

## Crear un espacio publicitario {/* #create-an-ad-place */}

1. Abre **Módulos** > **Gestión de anuncios/banners**.
2. Haz clic en **Crear espacio publicitario**.
3. Introduce el **Título del espacio publicitario**.
4. Selecciona un **Formato publicitario**, por ejemplo Leaderboard o Banner. El tamaño en píxeles procede del formato.
5. Rellena **Prefijo HTML** y **Sufijo HTML** cuando la salida necesite marcado de envoltorio.
6. Mantén **Activado** activado y haz clic en **Guardar & cerrar**.
7. Copia el **Código de banner** y pégalo en un artículo o plantilla donde deba aparecer el banner.

:::tip
Para el código de banner, pégalo en la misma posición donde debe aparecer el anuncio.
:::

## Crear una campaña {/* #create-a-campaign */}

1. Abre **Módulos** > **Gestión de anuncios/banners** y haz clic en **Crear nueva campaña**.
2. Introduce el **Nombre de la campaña** y selecciona el **Espacio publicitario**.
3. Introduce la **URL de destino** y elige la ventana **Objetivo**, por ejemplo `_blank`.
4. Define el inicio en **Inicio** y el fin en **Fin**.
5. Introduce **Impresiones máx.**, **Clics máx.** y **Impresiones máx./visitante** para limitar la entrega.
6. Elige el **Tipo de banner** y sube o introduce el medio.
7. Rellena **Texto ALT**, **Texto TITLE**, **Color de fondo** y **Color de borde** cuando sea necesario.
8. Mantén **Activado** activado y haz clic en **Guardar & cerrar**.

:::warning
La subida y selección de archivos multimedia solo es posible cuando creas una campaña nueva.
:::

El formulario también almacena una nota **Anotaciones** y una opción de copia **Guardar entrada como duplicado**.

## Campos de campaña {/* #campaign-fields */}

| Campo | Finalidad |
| --- | --- |
| Title of campaign | Nombre interno de la campaña. |
| Ad place | Espacio donde se entrega la campaña. El tamaño del espacio se muestra en solo lectura. |
| Target URL | Destino del enlace del banner. |
| Target | Ventana en la que se abre el enlace: `_blank`, `_top`, `_self` o `_parent`. |
| When / To | Fecha y hora de inicio y fin de la entrega. |
| Limit to | Límites de entrega: **Impresiones máx.**, **Clics máx.** y **Impresiones máx./visitante** con conteo **Único (Cookie)**. |
| Ad type | **Imagen**, **Flash (obsoleto)**, **HTML**, **Capa Flash (obsoleto)** o **HTML remoto**. |
| Media | Imagen (`gif`, `jpg`, `jpeg`, `png`, `webp`), vídeo (`mp4`, `webm`) o paquete zip HTML5 con archivo CSS opcional. |
| HTML | HTML sin procesar para campañas **HTML** y **HTML remoto**. |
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

- **Campaña** enumera todas las campañas con el título de campaña, el rango de fechas `from–to`, el espacio publicitario y las acciones.
- **Formato publicitario** enumera todos los espacios publicitarios con título, formato, tamaño, código de banner y acciones.
- Usa el campo de búsqueda y los botones de estado para filtrar entradas.
- Duplicar una campaña copia sus ajustes y referencias de medios.
- Eliminar una campaña la oculta y renombra sus archivos multimedia con un prefijo de eliminado.

:::note
El marcador de posición `{ADS_<id>}` activa la entrega del banner en el frontend. Cada espacio publicitario tiene su propio ID, mostrado en **Código de banner**.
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
El seguimiento de clics reenvía al visitante a la **URL de destino**.
:::

:::note
Los medios de campaña subidos se almacenan en el directorio de contenido y no pueden ejecutar scripts PHP.
:::

## Véase también {/* #see-also */}

- Añade el código de banner a una página: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Consulta las etiquetas de reemplazo: [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
