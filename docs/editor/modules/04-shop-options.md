---
title: Shop preferences
description: Set currency, VAT, shipping, discounts, payment methods, and product options for the shop.
sidebar_position: 4
---

# Shop preferences

The **Preferences** tab holds all shared settings of the Shop/Products module: currency, VAT rates, mail addresses, shipping tiers, surcharges, discounts, payment methods, terms, and API access. Open **Modules** > **Shop/Products** and choose the **Preferences** tab.

![Preferences tab with currency, VAT, shipping, discounts, payment methods, and terms settings](/img/manual/shop-options/01-preferences.webp)

## Edit preferences

1. Open **Modules** > **Shop/Products** and choose **Preferences**.
2. Change the settings you need.
3. Click **Save & close**. The button becomes active after the first change.
4. Click **Reset button** to discard unsaved changes.

## Fields

| Field | Purpose |
| --- | --- |
| Frontend language support | Creates per-language product records and keeps a separate cart per language. |
| Currency | Currency symbol used in prices and summaries. |
| Unit - Weight | Weight unit suffix. Examples: `kg`, `oz`, `g`. |
| VAT rates | VAT rates offered on products, one rate per line. `0.00`, `7.00`, and `19.00` ship as defaults. |
| Email new order (To) | Recipients of new-order mails. Separate several addresses with `;`. |
| Email sender (From) | Sender address of order mails. |
| Shop target | Page ID or URL of the shop start page for category and product links. |
| Cart target | Page ID or URL of the cart page. |
| Shipping | Shipping mode and fee tiers. See **Shipping modes** below. |
| Self pickup | Allows self pickup at checkout. Turn on **free shipping** to drop shipping costs for pickup orders. |
| Starting address | Base address for distance shipping. |
| Low order | Adds a surcharge to orders below the given net amount. Set threshold, surcharge, and VAT. |
| Inventory | **do NOT reduce inventory on order** stops stock subtraction after an order. |
| Discount | Up to three tiers, each with percent, minimum net amount, and **free shipping**. The highest matching tier applies. |
| Payment method | Enables payment methods at checkout. See **Payment methods** below. |
| Terms & conditions | Terms text for the checkout. Choose **TEXT** or **HTML** as format. |
| API | **enable access** turns on the JSON order API. The **API key** protects requests. |

## Shipping modes

Choose one radio button. Each mode has five tier rows:

- **Weight, max.** sets fees by cart weight in kilograms.
- **Price, Net** sets fees by order subtotal.
- **Distance (km)** sets fees by distance from **Starting address** to the delivery address. Enter a title per tier. This mode needs an internet connection to look up addresses.

## Payment methods

Enable the methods offered at checkout:

- **Advance payment**
- **Cash on delivery**
- **On account**
- **Cash**

The form also lists **PayPal** and **Credit card** with **PayPal email** and supported card brands. The module stores these choices and records the selection in the order, but it has no payment gateway. No card or PayPal payment is charged.

## Product options

Enter options in the option 1 or option 2 textarea on the product form. Each textarea holds one option per line:

- The first line is the dropdown title, for example `Size`.
- Every following line uses `Description|price|suffix`.

Examples:

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` is the dropdown label.
- `price` is optional. `-50.00` subtracts from the base price, `=99.00` replaces the base price, and any other value adds to it.
- `suffix` is optional and is appended to the product order number in the cart.
- Without an option line, the product skips the dropdown.
- When a product has options, the visitor must choose a value before adding it to the cart.

## Shop content part settings

On the **Plug-in** content part, choose the shop module and fill in:

| Setting | Purpose |
| --- | --- |
| Shop template | Template file for the shop output. Leave empty for the default template. |
| Shop action | **Category list**, **Single category**, **Product list**, **Cart / order**, or **Small cart**. |
| Action settings | Options for the selected action. |
| Configuration | **Custom INI overrides** for the chosen template. |

The **Action settings** panel changes with the selected action:

- Category actions: **All products label**, position, **Show product count**, **List products under category**, and **Sort products by**.
- **Single category** adds **Category ID** for the menu root.
- **Product list** adds **Thumbnail size**, **Crop thumbnail**, and **Thumbnail lightbox**.
- **Cart / order** adds **Order number format**, for example `EN%05s` or `RANDOM`.
- **Small cart** adds **Custom Cart URL**.

## Next steps

- Read the module overview: [Shop/Products](01-shop.md).
- Manage products and categories: [Products and categories](02-shop-catalog.md).
- Review incoming orders: [Orders](03-shop-ordering.md).
