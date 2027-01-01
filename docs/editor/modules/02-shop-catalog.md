---
title: Products and categories
description: Add products and build the product category tree in the Shop/Products module.
sidebar_position: 2
---

# Products and categories

The **Products** tab lists all shop products, and the **Categories** tab builds the category tree. Both tabs sit inside **Modules** > **Shop/Products**.

![Products tab with the Add product button, filters, search, and product list](/img/manual/shop-catalog/01-products.webp)

## Add a product

1. Open **Modules** > **Shop/Products** and choose the **Products** tab.
2. Click **Add product**.
3. Fill in the product fields. **Order number** and **Product** are required.
4. Select at least one category in **Product category**.
5. Select images and files from the file center.
6. Click **Save & close**.

## Product list

- Use the two status buttons to show active products, inactive products, or both.
- Type in the search field and click the search button to filter by order number, model, product name, tag, price, or description.
- Choose the number of products per page in the list selector.
- Use the pencil button to edit a product, the eye button to switch its visibility, and the delete button to remove it.

## Fields

| Field | Purpose |
| --- | --- |
| Order number | Required product number, unique among products of the same language. |
| Model/type | Optional model or type name. |
| Language | Language of the product when **Frontend language support** is active. |
| Product | Required product name shown in lists, page title, and mails. |
| Additional | Optional second name line. |
| Weight | Product weight in the unit set on the **Preferences** tab. |
| Inventory | Stock count. Orders reduce it unless inventory reduction is turned off in preferences. |
| Unit | Sales unit shown with the price. |
| Price | Product price. |
| Gross | Off: enter the price without VAT. On: enter the price with VAT. |
| VAT | VAT rate for the product. |
| e.g. size | Option 1 textarea. The first line is the dropdown title. |
| e.g. color | Option 2 textarea. Uses the same line format as option 1. |
| Short description | Teaser text for product lists and fallback meta description. |
| Description | Full product text in the WYSIWYG editor. |
| Product info 1 | Additional plain text field. |
| Product info 2 | Additional plain text field. |
| Image | Product images from the file center. The first image is the list image. |
| Caption | Caption lines for the selected images. |
| Files | Downloadable files selected from the file center. |
| Description | Caption lines for the selected files. |
| Product link | Optional external product URL. |
| Product category | One or more shop categories for the product. |
| Tag (*,*) | Comma-separated tags. |
| Order on request | Replaces the cart button with a request link. Enter the link in **Request URL**. |
| Status | **Activated** turns the product on. |
| List under "All products" | Shows the product without an active category filter. |
| Product detail overwrites metadata | Product data replaces the article metadata on the detail page. |
| Allow Social Sharing | Adds OpenGraph product data to the detail page. |
| Save entry as duplicate | Stores a copy of the product. Shown only while editing. |

## Add a category

1. Choose the **Categories** tab and click **Add category**.
2. Enter the category name in **Category**.
3. Select the parent in **Sub category of**, or leave it empty for a top-level category.
4. Fill in **Info text** and **Sorting**.
5. Keep **Activated** on and click **Save & close**.

Categories support one nesting level. A category can be the child of a top-level category only. Category names must be unique.

:::warning
Deleting a category also deletes its subcategories.
:::

:::note
Inactive and deleted categories disappear from product selection and frontend lists.
:::

:::tip
Option lines use the format `Description|price|suffix`. See [Shop preferences](04-shop-options.md) for the option rules.
:::

:::note
Products without an active category still show when **List under "All products"** is on.
:::

:::note
Product image sizes come from the shop template, not from product fields.
:::

:::note
Only the first image appears in product lists. The detail view shows all images.
:::

:::note
The delete action hides a product. It does not remove the record from the database.
:::

## Next steps

- Read the module overview: [Shop/Products](01-shop.md).
- Review incoming orders: [Orders](03-shop-ordering.md).
- Set currency, VAT, and shipping: [Shop preferences](04-shop-options.md).
