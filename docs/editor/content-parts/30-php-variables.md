---
title: PHP variables
description: Set custom values for an article that site scripts and replacement tags can read.
sidebar_position: 30
---

# PHP variables

Use the **PHP variables** content part to store custom values for the page. It does not show anything on the page; site scripts and replacement tags read the values, so you can set options for each article without changing code.

![PHP variables block in the article editor](/img/manual/php-variables/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Variables | Custom values in `key = value` format, one pair per line. Put text values in quotation marks. Numbers and `true` or `false` values are accepted. |

Example:

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Writing values

- Put each `key = value` pair on its own line.
- Put text values in double quotes, especially text with spaces or punctuation.
- Write numbers without quotes and switches as `true` or `false`.
- Leave out a key when the article should not provide a value for it.

## Notes

:::note
The content part has no frontend output. It merges its values into the global custom values array for the current page.
:::

:::note
An empty field adds no values.
:::

:::note
Key names depend on the site setup.
:::

:::note
Reuse key names from other articles that work with the same site script.
:::

:::note
The content part itself adds no visible title or content. The common **Space before** and **Space after** settings still apply.
:::

:::note
If you remove the content part, the values are no longer provided for the page.
:::

:::note
The values can be read by site scripts and replacement tags. Changes to the script behavior are made outside the article editor.
:::

:::tip
Ask the site integrator which keys are available.
:::

:::warning
If two content parts on the same page use the same key, the content part that appears later on the page wins.
:::

:::warning
Values are available for the whole page, not only to the article where this content part appears.
:::

## See also

- [Replacement tags](../../integrator/replacement-tags/01-overview.md)
- [Frontend scripts](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Contentpart alias](29-contentpart-alias.md)
