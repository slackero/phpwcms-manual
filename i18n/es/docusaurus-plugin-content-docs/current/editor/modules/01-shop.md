---
title: Tienda/Productos
description: Gestiona productos, categorías, pedidos y preferencias de la tienda desde el módulo Shop/Products.
sidebar_position: 1
---

# Tienda/Productos

El módulo Shop/Products añade una pequeña tienda en línea a phpwcms. Contiene productos y categorías, un carrito y una caja, correos de pedido y un backend de pedidos. Abre **Módulos** en el menú principal y elige **Tienda/Productos**. El módulo está disponible cuando tu grupo de usuarios tiene acceso a la tienda.

![Backend de Shop/Products con las pestañas Orders, Products, Categories y Preferences](/img/manual/es/shop/01-shop.webp)

## Pestañas del backend {/* #backend-tabs */}

La página del módulo se titula **Tienda/Productos** y tiene cuatro pestañas. La pestaña **Pedidos** se abre primero.

| Pestaña | Finalidad |
| --- | --- |
| Orders | Consulta pedidos entrantes, abre detalles de pedido, cambia el estado del pedido, escribe al cliente y elimina pedidos. |
| Products | Crea y edita productos, incluidas precios, existencias, descripciones, imágenes, archivos y opciones. |
| Categories | Crea el árbol de categorías de productos. |
| Preferences | Define moneda, tipos de IVA, direcciones de correo, envío, descuentos, métodos de pago, condiciones y acceso API. |

:::note
Productos, categorías, pedidos y preferencias permanecen en la misma página del módulo.
:::

## Conceptos básicos del frontend {/* #frontend-basics */}

1. Crea las páginas de la tienda, la lista de productos y el carrito.
2. Abre **Artículos** y edita el artículo que muestra la tienda.
3. Añade la parte de contenido **Complemento (plug-in)** y selecciona el módulo de tienda.
4. Elige la **Acción de la tienda** para la página: **Lista de categorías**, **Categoría única**, **Lista de productos**, **Carrito / pedido** o **Carrito pequeño**.
5. Define **Destino tienda** y **Destino cesta** en la pestaña **Preferencias** con los ID de página o URL de tus páginas de tienda y carrito.

Una página de tienda muestra el menú de categorías, una lista o detalle de productos, o el carrito y la caja. Varias partes de contenido de tienda en la misma página usan la plantilla y los ajustes de la primera.

:::note
Los enlaces de categorías y productos usan la página **Destino tienda**. Los enlaces del carrito usan la página **Destino cesta**.
:::

:::note
El carrito se conserva en la sesión del visitante y se vacía cuando termina la sesión.
:::

## Métodos de pago {/* #payment-methods */}

La caja ofrece los métodos de pago habilitados en la pestaña **Preferencias**. De forma predeterminada, los seis métodos están habilitados:

- **PayPal**
- **Tarjeta de crédito**
- **Pago por adelantado**
- **Pago contra reembolso**
- **Factura**
- **Efectivo**

El módulo no tiene pasarela de pago. Registra el método seleccionado en el pedido y lo incluye en los correos de pedido. Cualquier pago en línea con tarjeta o PayPal necesita una integración separada.

:::note
Los números de pedido y los valores de estado se definen cuando se crea un pedido y se cambian en la pestaña **Pedidos**.
:::

## Pasos siguientes {/* #next-steps */}

- Añade productos y crea el árbol de categorías: [Productos y categorías](02-shop-catalog.md).
- Revisa y gestiona pedidos: [Pedidos](03-shop-ordering.md).
- Define ajustes de la tienda y opciones de la parte de contenido: [Preferencias de la tienda](04-shop-options.md).
