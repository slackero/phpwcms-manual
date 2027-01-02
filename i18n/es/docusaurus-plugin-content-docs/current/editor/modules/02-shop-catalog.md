---
title: Productos y categorías
description: Añade productos y crea el árbol de categorías de productos en el módulo Shop/Products.
sidebar_position: 2
---

# Productos y categorías

La pestaña **Products** enumera todos los productos de la tienda, y la pestaña **Categories** crea el árbol de categorías. Ambas pestañas están dentro de **Modules** > **Shop/Products**.

![Pestaña Products con el botón Add product, filtros, búsqueda y lista de productos](/img/manual/es/shop-catalog/01-products.webp)

## Añadir un producto {/* #add-a-product */}

1. Abre **Modules** > **Shop/Products** y elige la pestaña **Products**.
2. Haz clic en **Add product**.
3. Rellena los campos del producto. **Order number** y **Product** son obligatorios.
4. Selecciona al menos una categoría en **Product category**.
5. Selecciona imágenes y archivos del centro de archivos.
6. Haz clic en **Save & close**.

## Lista de productos {/* #product-list */}

- Usa los dos botones de estado para mostrar productos activos, productos inactivos o ambos.
- Escribe en el campo de búsqueda y haz clic en el botón de búsqueda para filtrar por número de pedido, modelo, nombre de producto, etiqueta, precio o descripción.
- Elige el número de productos por página en el selector de la lista.
- Usa el botón de lápiz para editar un producto, el botón de ojo para alternar su visibilidad y el botón de eliminar para quitarlo.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Order number | Número de producto obligatorio, único entre los productos del mismo idioma. |
| Model/type | Nombre de modelo o tipo opcional. |
| Language | Idioma del producto cuando **Frontend language support** está activo. |
| Product | Nombre de producto obligatorio mostrado en listas, título de página y correos. |
| Additional | Segunda línea de nombre opcional. |
| Weight | Peso del producto en la unidad definida en la pestaña **Preferences**. |
| Inventory | Cantidad de existencias. Los pedidos la reducen salvo que la reducción de existencias esté desactivada en las preferencias. |
| Unit | Unidad de venta mostrada con el precio. |
| Price | Precio del producto. |
| Gross | Desactivado: introduce el precio sin IVA. Activado: introduce el precio con IVA. |
| VAT | Tipo de IVA del producto. |
| e.g. size | Área de texto de la opción 1. La primera línea es el título desplegable. |
| e.g. color | Área de texto de la opción 2. Usa el mismo formato de línea que la opción 1. |
| Short description | Texto teaser para listas de productos y meta descripción alternativa. |
| Description | Texto completo del producto en el editor WYSIWYG. |
| Product info 1 | Campo de texto plano adicional. |
| Product info 2 | Campo de texto plano adicional. |
| Image | Imágenes de producto del centro de archivos. La primera imagen es la imagen de lista. |
| Caption | Líneas de pie de foto para las imágenes seleccionadas. |
| Files | Archivos descargables seleccionados del centro de archivos. |
| Description | Líneas de pie de foto para los archivos seleccionados. |
| Product link | URL externa opcional del producto. |
| Product category | Una o más categorías de tienda para el producto. |
| Tag (*,*) | Etiquetas separadas por comas. |
| Order on request | Reemplaza el botón del carrito por un enlace de solicitud. Introduce el enlace en **Request URL**. |
| Status | **Activated** activa el producto. |
| List under "All products" | Muestra el producto sin un filtro de categoría activo. |
| Product detail overwrites metadata | Los datos del producto reemplazan los metadatos del artículo en la página de detalle. |
| Allow Social Sharing | Añade datos OpenGraph del producto a la página de detalle. |
| Save entry as duplicate | Almacena una copia del producto. Se muestra solo al editar. |

## Añadir una categoría {/* #add-a-category */}

1. Elige la pestaña **Categories** y haz clic en **Add category**.
2. Introduce el nombre de la categoría en **Category**.
3. Selecciona el padre en **Sub category of**, o déjalo vacío para una categoría de nivel superior.
4. Rellena **Info text** y **Sorting**.
5. Mantén **Activated** activado y haz clic en **Save & close**.

Las categorías admiten un nivel de anidamiento. Una categoría solo puede ser hija de una categoría de nivel superior. Los nombres de categoría deben ser únicos.

:::warning
Eliminar una categoría también elimina sus subcategorías.
:::

:::note
Las categorías inactivas y eliminadas desaparecen de la selección de productos y de las listas del frontend.
:::

:::tip
Las líneas de opción usan el formato `Description|price|suffix`. Consulta [Preferencias de la tienda](04-shop-options.md) para las reglas de opciones.
:::

:::note
Los productos sin una categoría activa siguen mostrándose cuando **List under "All products"** está activado.
:::

:::note
Los tamaños de imagen de producto proceden de la plantilla de la tienda, no de los campos del producto.
:::

:::note
Solo la primera imagen aparece en las listas de productos. La vista de detalle muestra todas las imágenes.
:::

:::note
La acción de eliminar oculta un producto. No elimina el registro de la base de datos.
:::

## Pasos siguientes {/* #next-steps */}

- Lee la descripción general del módulo: [Tienda/Productos](01-shop.md).
- Revisa los pedidos entrantes: [Pedidos](03-shop-ordering.md).
- Define moneda, IVA y envío: [Preferencias de la tienda](04-shop-options.md).
