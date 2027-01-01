---
title: Orders
description: Review incoming orders, open order details, and change order status in the Shop/Products module.
sidebar_position: 3
---

# Orders

The **Orders** tab lists all open orders of the Shop/Products module. Open an order to see the customer address, the ordered products, the totals, the selected payment method, and both stored order mails. The tab opens first when you select **Modules** > **Shop/Products**.

![Shop/Products page with Orders tab open and an empty order list](/img/manual/shop-ordering/01-orders.webp)

## View and handle orders

1. Open **Modules** > **Shop/Products**. The **Orders** tab is active.
2. Read the order list. Orders are sorted by date, newest first.
3. Click the pencil button on an order row to open **Order details**.
4. Check the address, the order positions, the totals, and the stored mails.
5. Use the status buttons to update the order.

## Order list columns

| Column | Contents |
| --- | --- |
| ord# | Order number. A language flag appears when language support is on. |
| date | Date and time of the order. |
| customer | Customer name. |
| net total | Order total without VAT. |
| gross total | Order total with VAT. |
| pay by | Payment method chosen at checkout. |

## Row actions

| Action | Purpose |
| --- | --- |
| Edit order | Opens the order detail page. |
| Mail to customer | Opens your mail program with the customer address and the order number as subject. |
| Delete | Closes the order. The order row is kept in the database. |

## Order detail

The order detail shows the invoice address, including custom checkout fields, the position table with prices, the sum rows, and the two order mails. The mails stay readable after sending.

Use the status buttons to mark the order:

| Status button | Meaning |
| --- | --- |
| Paid | Payment arrived. |
| Sent/Picked up | Goods were sent or picked up. |
| Completed | Order is complete. |
| Return | Goods came back. |

A new order starts with status **NEW-ORDER**. Status buttons combine their flags, so an order can be paid and sent at the same time. The message **Order status changed.** confirms the update.

## Checkout steps

The **Cart / order** content part runs three steps:

1. The visitor reviews the cart and opens the checkout.
2. The visitor fills in the invoice address, email, phone, and payment method.
3. The visitor accepts the **Terms & conditions** and submits the order.

After a successful submit, the customer sees the confirmation and both order mails are created. On failure, the customer sees an error section with a mail fallback.

:::note
The cart lives in the visitor session. It has no backend view.
:::

:::note
The order number is random or follows the **Order number format** set in the cart content part, for example `EN%05s`.
:::

:::note
Closed and archived orders do not appear in the list.
:::

:::note
Stock counts drop on a successful order unless **do NOT reduce inventory on order** is active in preferences.
:::

:::note
Shipping costs, discounts, and the low order surcharge come from the **Preferences** tab.
:::

:::note
The checkout offers all payment methods enabled on the **Preferences** tab. By default, all six are enabled: **PayPal**, **Credit card**, **Advance payment**, **Cash on delivery**, **On account**, and **Cash**. The module has no payment gateway.
:::

:::note
The order mails use the subjects set in the shop template and send from the **Email sender (From)** address in preferences.
:::

## Next steps

- Read the module overview: [Shop/Products](01-shop.md).
- Manage products and categories: [Products and categories](02-shop-catalog.md).
- Change shipping, discounts, and payment methods: [Shop preferences](04-shop-options.md).
