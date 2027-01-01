---
title: Article menu
description: List the articles of one structure level as a simple menu with optional summaries.
sidebar_position: 18
---

# Article menu

Use the **Article menu** content part to list the articles of one structure level as a simple menu. You can show optional summary text below each entry and mark the article that is currently open.

![Article menu content part form](/img/manual/article-menu/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Site level | Choose **Current site level** to list the articles of the level where this content part sits, or pick another level from the structure list. |
| Display | Choose the output format of the list: `ul`, `div`, `dl`, `span`, or **Table**. |
| CSS class | Name of a CSS class for the list wrapper. The active entry gets the class name with `-active` appended. |
| Numbered instead of article titles | Show the position number of each entry instead of its title. |
| Label | Optional text shown once inside the list before the entries. |
| Break | Optional text inserted between two entries. |
| Summary | Show the article summary below each menu entry. |
| Max. Chars | Limit the summary to this number of characters. |
| [More…] link | Link text appended to a shortened summary and pointing to the article. |
| Wrap article title | Wrap each link in an HTML tag such as `p`, `div`, `span`, a heading, `pre`, `blockquote`, or `em`. |
| Hide active article in article menu | Leave out the article that is currently shown from the list. |

## Configure the menu

1. Choose the **Site level**. **Current site level** lists the articles of the level that holds this content part.
2. Choose the **Display** format. Pick `ul` or `div` for a plain menu, `dl` for definition lists, `span` for an inline menu, or **Table** for a table layout.
3. Optional: enter a **CSS class** to style the list and the active entry.
4. Optional: turn on **Summary**, then set **Max. Chars** and the **[More…] link** text to shorten long summaries.
5. Optional: enter a **Label** and a **Break** text to separate entries.
6. Optional: turn on **Hide active article in article menu** to keep the open article out of the list.
7. Click **Save & close**.

## Notes

:::note
Entries follow the article order you set for the structure level. Articles marked with a priority are listed first.
:::

:::note
The link of the open article receives the class name `-active`, for example `menu-active` when your CSS class is `menu`. Without a CSS class the suffix is `alink-active`.
:::

:::warning
Only active, visible articles appear. Hidden entries and entries outside their date range are skipped.
:::

## See also

- [Teaser/link article](17-teaser-link-article.md)
- [News](19-news.md)
- [Sitemap](21-sitemap.md)
