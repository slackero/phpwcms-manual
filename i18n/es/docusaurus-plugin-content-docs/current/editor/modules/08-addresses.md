---
title: Direcciones
description: Gestiona registros de direcciones y contactos en el backend y muéstralos en un localizador de direcciones del frontend.
sidebar_position: 8
---

# Direcciones

El módulo Addresses gestiona registros de empresas y contactos en el backend. Los registros públicos y activos aparecen en un localizador de direcciones filtrable en el frontend. Abre **Módulos** en el menú principal y elige **phpwcms Direcciones**.

![Gestión de direcciones de phpwcms con el botón Add entry, filtro de país y lista de direcciones](/img/manual/es/addresses/01-addresses.webp)

## Añadir una dirección {/* #add-an-address */}

1. Abre **Módulos** > **phpwcms Direcciones**.
2. Haz clic en **Añadir entrada**.
3. Rellena **Empresa** o **Nombre**. La empresa o el apellido es obligatorio.
4. Introduce la dirección postal y los datos de contacto.
5. Selecciona **País** y, cuando sea necesario, los países en **También para**.
6. Activa **Público** para mostrar la entrada en el localizador del frontend.
7. Mantén **Activo** activado y guarda la entrada.

## Vista de lista {/* #list-view */}

El encabezado de la página es **Gestión de direcciones phpwcms**. La lista muestra **Company/Name**, **Ciudad**, **C**, **S** y **Acciones**.

- Escribe en el campo de búsqueda para filtrar por nombre, apellido, empresa, ciudad, código postal, calle, complemento o correo.
- Selecciona un país en el filtro **País** para limitar la lista.
- Usa los botones de estado para cambiar entre entradas activas e inactivas.
- Elige el número de filas por página en el selector de la lista.
- Usa las acciones para editar, verificar o eliminar una entrada.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Representation office | Marca la entrada como oficina de representación. |
| Company | Nombre de la empresa. La empresa o **Nombre** es obligatorio. |
| Location | Nombre de ubicación para la entrada. |
| Title / Forename / Name | Campos de persona. |
| Street / Addition / City / Zip code / Region | Dirección postal. |
| Country | País principal de la entrada. |
| Also for | Países adicionales donde la entrada aparece en el localizador. |
| Phone / Fax / Mobile / Website / Email | Campos de contacto. Se valida el formato del correo. |
| Language | Idioma de la entrada. |
| Files | Archivos adjuntos con descripciones. |
| Annotation | Nota de texto libre. |
| Zip code area | Valor de agrupación para el localizador. |
| Geo latitude / Geo longitude | Coordenadas para la salida de mapa. |
| Get coordinates | Rellena la latitud y la longitud a partir de la dirección postal. |
| Show map | Abre un enlace de Google Maps a las coordenadas. |
| Sort | Orden de clasificación en el localizador del frontend. |
| Public | Solo las entradas públicas aparecen en el localizador del frontend. |
| Active | Estado del registro. |

## Localizador del frontend {/* #frontend-locator */}

1. Crea o edita el artículo que debe mostrar la lista de direcciones.
2. Añade el marcador de posición `{PHPWCMS-ADDRESS-LOCATOR}` al texto del artículo o a la plantilla.
3. Guarda y publica el artículo.

El localizador muestra solo registros con **Público** y **Activo** activados. Los visitantes pueden filtrar por continente, país, ciudad, código postal y texto libre. Cada tarjeta muestra los datos de contacto, y las personas de contacto opcionales y los archivos adjuntos se despliegan dentro de la tarjeta.

:::note
El layout del localizador es fijo y sigue los estilos Bootstrap del sitio. No tiene selección de plantilla.
:::

:::note
Las entradas se ordenan por **Orden**, código postal y empresa.
:::

:::tip
**Obtener coordenadas** necesita la calle, el código postal y la ciudad.
:::

:::note
Eliminar una entrada la oculta. No elimina el registro de la base de datos.
:::

:::note
No hay importación ni exportación CSV para registros de direcciones.
:::

:::note
Los suscriptores de newsletter son independientes de este módulo. Viven en **Mensajes**; consulta [Suscriptores de newsletter](../messaging/02-subscribers.md).
:::

## Véase también {/* #see-also */}

- Añade el marcador de posición a una página: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Consulta las etiquetas de reemplazo: [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
