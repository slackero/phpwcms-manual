---
title: Shop/Products
description: Manage products, categories, orders, and shop preferences from the Shop/Products module.
sidebar_position: 1
---

# Shop/Products

The Shop/Products module adds a small online store to phpwcms. It holds products and categories, a cart and checkout, order emails, and an order backend. Open **Modules** in the main menu and choose **Shop/Products**. The module is available when your usergroup has shop access.

![Shop/Products backend with the Orders, Products, Categories, and Preferences tabs](/img/manual/shop/01-shop.webp)

## Backend tabs

The module page is titled **Shop/Products** and has four tabs. The **Orders** tab opens first.

| Tab | Purpose |
| --- | --- |
| Orders | View incoming orders, open order details, change the order status, write to the customer, and delete orders. |
| Products | Create and edit products, including prices, stock, descriptions, images, files, and options. |
| Categories | Build the product category tree. |
| Preferences | Set currency, VAT rates, email addresses, shipping, discounts, payment methods, terms, and API access. |

:::note
Products, categories, orders, and preferences stay in the same module page.
:::

## Frontend basics

1. Create the pages for the shop, the product list, and the cart.
2. Open **Articles** and edit the article that shows the shop.
3. Add the **Plug-in** content part and select the shop module.
4. Choose the **Shop action** for the page: **Category list**, **Single category**, **Product list**, **Cart / order**, or **Small cart**.
5. Set **Shop target** and **Cart target** on the **Preferences** tab to the page IDs or URLs of your shop and cart pages.

A shop page shows the category menu, a product list or product detail, or the cart and checkout. Multiple shop content parts on the same page use the template and settings of the first one.

:::note
Category and product links use the **Shop target** page. Cart links use the **Cart target** page.
:::

:::note
The cart is kept in the visitor session and is cleared when the session ends.
:::

## Payment methods

The checkout offers the payment methods enabled on the **Preferences** tab. By default, all six methods are enabled:

- **PayPal**
- **Credit card**
- **Advance payment**
- **Cash on delivery**
- **On account**
- **Cash**

The module has no payment gateway. It records the selected method in the order and includes it in the order mails. Any online card or PayPal payment needs a separate integration.

:::note
Order numbers and status values are set when an order is created and changed on the **Orders** tab.
:::

## Next steps

- Add products and build the category tree: [Products and categories](02-shop-catalog.md).
- Review and handle orders: [Orders](03-shop-ordering.md).
- Set shop settings and content part options: [Shop preferences](04-shop-options.md).
