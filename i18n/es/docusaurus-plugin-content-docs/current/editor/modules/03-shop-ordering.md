---
title: Pedidos
description: Revisa pedidos entrantes, abre detalles de pedido y cambia el estado del pedido en el módulo Shop/Products.
sidebar_position: 3
---

# Pedidos

La pestaña **Pedidos** enumera todos los pedidos abiertos del módulo Shop/Products. Abre un pedido para ver la dirección del cliente, los productos pedidos, los totales, el método de pago seleccionado y ambos correos de pedido almacenados. La pestaña se abre primero cuando seleccionas **Módulos** > **Tienda/Productos**.

![Página Shop/Products con la pestaña Orders abierta y una lista de pedidos vacía](/img/manual/es/shop-ordering/01-orders.webp)

## Ver y gestionar pedidos {/* #view-and-handle-orders */}

1. Abre **Módulos** > **Tienda/Productos**. La pestaña **Pedidos** está activa.
2. Lee la lista de pedidos. Los pedidos se ordenan por fecha, los más recientes primero.
3. Haz clic en el botón de lápiz de una fila de pedido para abrir **Detalles del pedido**.
4. Comprueba la dirección, las posiciones del pedido, los totales y los correos almacenados.
5. Usa los botones de estado para actualizar el pedido.

## Columnas de la lista de pedidos {/* #order-list-columns */}

| Columna | Contenido |
| --- | --- |
| ord# | Número de pedido. Aparece una bandera de idioma cuando el soporte de idiomas está activado. |
| date | Fecha y hora del pedido. |
| customer | Nombre del cliente. |
| net total | Total del pedido sin IVA. |
| gross total | Total del pedido con IVA. |
| pay by | Método de pago elegido en la caja. |

## Acciones de fila {/* #row-actions */}

| Acción | Finalidad |
| --- | --- |
| Edit order | Abre la página de detalle del pedido. |
| Mail to customer | Abre tu programa de correo con la dirección del cliente y el número de pedido como asunto. |
| Delete | Cierra el pedido. La fila del pedido se conserva en la base de datos. |

## Detalle del pedido {/* #order-detail */}

El detalle del pedido muestra la dirección de facturación, incluidos los campos personalizados de la caja, la tabla de posiciones con precios, las filas de suma y los dos correos de pedido. Los correos siguen siendo legibles después del envío.

Usa los botones de estado para marcar el pedido:

| Botón de estado | Significado |
| --- | --- |
| Paid | El pago llegó. |
| Sent/Picked up | La mercancía se envió o se recogió. |
| Completed | El pedido está completo. |
| Return | La mercancía volvió. |

Un pedido nuevo comienza con el estado **NEW-ORDER**. Los botones de estado combinan sus indicadores, así que un pedido puede estar pagado y enviado al mismo tiempo. El mensaje **El estado del pedido se ha actualizado.** confirma la actualización.

## Pasos de la caja {/* #checkout-steps */}

La parte de contenido **Carrito / pedido** ejecuta tres pasos:

1. El visitante revisa el carrito y abre la caja.
2. El visitante rellena la dirección de facturación, el correo, el teléfono y el método de pago.
3. El visitante acepta los **Términos y condiciones** y envía el pedido.

Tras un envío correcto, el cliente ve la confirmación y se crean ambos correos de pedido. En caso de error, el cliente ve una sección de error con un correo alternativo.

:::note
El carrito vive en la sesión del visitante. No tiene vista en el backend.
:::

:::note
El número de pedido es aleatorio o sigue el **Formato de número de pedido** definido en la parte de contenido del carrito, por ejemplo `EN%05s`.
:::

:::note
Los pedidos cerrados y archivados no aparecen en la lista.
:::

:::note
Las existencias bajan con un pedido correcto salvo que **NO reducir inventario al pedir** esté activo en las preferencias.
:::

:::note
Los costes de envío, los descuentos y el recargo por pedido bajo proceden de la pestaña **Preferencias**.
:::

:::note
La caja ofrece todos los métodos de pago habilitados en la pestaña **Preferencias**. De forma predeterminada, los seis están habilitados: **PayPal**, **Tarjeta de crédito**, **Pago por adelantado**, **Pago contra reembolso**, **Factura** y **Efectivo**. El módulo no tiene pasarela de pago.
:::

:::note
Los correos de pedido usan los asuntos definidos en la plantilla de la tienda y se envían desde la dirección **Correo del remitente** de las preferencias.
:::

## Pasos siguientes {/* #next-steps */}

- Lee la descripción general del módulo: [Tienda/Productos](01-shop.md).
- Gestiona productos y categorías: [Productos y categorías](02-shop-catalog.md).
- Cambia envío, descuentos y métodos de pago: [Preferencias de la tienda](04-shop-options.md).
