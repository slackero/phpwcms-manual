---
title: Preferencias de la tienda
description: Define moneda, IVA, envío, descuentos, métodos de pago y opciones de producto para la tienda.
sidebar_position: 4
---

# Preferencias de la tienda

La pestaña **Preferencias** contiene todos los ajustes compartidos del módulo Shop/Products: moneda, tipos de IVA, direcciones de correo, tramos de envío, recargos, descuentos, métodos de pago, condiciones y acceso API. Abre **Módulos** > **Tienda/Productos** y elige la pestaña **Preferencias**.

![Pestaña Preferences con ajustes de moneda, IVA, envío, descuentos, métodos de pago y condiciones](/img/manual/es/shop-options/01-preferences.webp)

## Editar preferencias {/* #edit-preferences */}

1. Abre **Módulos** > **Tienda/Productos** y elige **Preferencias**.
2. Cambia los ajustes que necesites.
3. Haz clic en **Guardar & cerrar**. El botón se activa tras el primer cambio.
4. Haz clic en **Botón de restablecer** para descartar los cambios no guardados.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Frontend language support | Crea registros de producto por idioma y mantiene un carrito separado por idioma. |
| Currency | Símbolo de moneda usado en precios y resúmenes. |
| Unit - Weight | Sufijo de unidad de peso. Ejemplos: `kg`, `oz`, `g`. |
| VAT rates | Tipos de IVA ofrecidos en los productos, un tipo por línea. `0.00`, `7.00` y `19.00` vienen como valores predeterminados. |
| Email new order (To) | Destinatarios de los correos de pedido nuevo. Separa varias direcciones con `;`. |
| Email sender (From) | Dirección del remitente de los correos de pedido. |
| Shop target | ID de página o URL de la página de inicio de la tienda para enlaces de categorías y productos. |
| Cart target | ID de página o URL de la página del carrito. |
| Shipping | Modo de envío y tramos de tarifa. Consulta **Shipping modes** abajo. |
| Self pickup | Permite la recogida propia en la caja. Activa **Envío gratuito** para quitar los costes de envío en pedidos de recogida. |
| Starting address | Dirección base para el envío por distancia. |
| Low order | Añade un recargo a los pedidos por debajo del importe neto dado. Define umbral, recargo e IVA. |
| Inventory | **NO reducir inventario al pedir** detiene la resta de existencias tras un pedido. |
| Discount | Hasta tres tramos, cada uno con porcentaje, importe neto mínimo y **Envío gratuito**. Se aplica el tramo coincidente más alto. |
| Payment method | Habilita métodos de pago en la caja. Consulta **Payment methods** abajo. |
| Terms & conditions | Texto de condiciones para la caja. Elige **Texto** o **HTML** como formato. |
| API | **Permitir acceso** activa la API JSON de pedidos. La **Clave API (API key)** protege las solicitudes. |

## Modos de envío {/* #shipping-modes */}

Elige un botón de opción. Cada modo tiene cinco filas de tramo:

- **Weight, max.** define tarifas por peso del carrito en kilogramos.
- **Price, Net** define tarifas por subtotal del pedido.
- **Distancia (km)** define tarifas por distancia desde la **Dirección de origen** hasta la dirección de entrega. Introduce un título por tramo. Este modo necesita conexión a internet para buscar direcciones.

## Métodos de pago {/* #payment-methods */}

Habilita los métodos ofrecidos en la caja:

- **Pago por adelantado**
- **Pago contra reembolso**
- **Factura**
- **Efectivo**

El formulario también enumera **PayPal** y **Tarjeta de crédito** con **Correo PayPal** y las marcas de tarjeta compatibles. El módulo almacena estas elecciones y registra la selección en el pedido, pero no tiene pasarela de pago. No se cobra ningún pago con tarjeta ni PayPal.

## Opciones de producto {/* #product-options */}

Introduce opciones en el área de texto de opción 1 u opción 2 del formulario de producto. Cada área de texto contiene una opción por línea:

- La primera línea es el título desplegable, por ejemplo `Size`.
- Cada línea siguiente usa `Description|price|suffix`.

Ejemplos:

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` es la etiqueta desplegable.
- `price` es opcional. `-50.00` resta del precio base, `=99.00` reemplaza el precio base y cualquier otro valor se suma a él.
- `suffix` es opcional y se añade al número de pedido del producto en el carrito.
- Sin una línea de opción, el producto omite el desplegable.
- Cuando un producto tiene opciones, el visitante debe elegir un valor antes de añadirlo al carrito.

## Ajustes de la parte de contenido de tienda {/* #shop-content-part-settings */}

En la parte de contenido **Complemento (plug-in)**, elige el módulo de tienda y rellena:

| Ajuste | Finalidad |
| --- | --- |
| Shop template | Archivo de plantilla para la salida de la tienda. Déjalo vacío para la plantilla predeterminada. |
| Shop action | **Lista de categorías**, **Categoría única**, **Lista de productos**, **Carrito / pedido** o **Carrito pequeño**. |
| Action settings | Opciones para la acción seleccionada. |
| Configuration | **Anulaciones INI personalizadas** para la plantilla elegida. |

El panel **Ajustes de acción** cambia según la acción seleccionada:

- Acciones de categoría: **Etiqueta «Todos los productos»**, posición, **Mostrar número de productos**, **Listar productos bajo la categoría** y **Ordenar productos por**.
- **Categoría única** añade **ID de categoría** para la raíz del menú.
- **Lista de productos** añade **Tamaño de miniatura**, **Recortar miniatura** y **Lightbox de miniatura**.
- **Carrito / pedido** añade **Formato de número de pedido**, por ejemplo `EN%05s` o `RANDOM`.
- **Carrito pequeño** añade **URL personalizada del carrito**.

## Pasos siguientes {/* #next-steps */}

- Lee la descripción general del módulo: [Tienda/Productos](01-shop.md).
- Gestiona productos y categorías: [Productos y categorías](02-shop-catalog.md).
- Revisa pedidos entrantes: [Pedidos](03-shop-ordering.md).
