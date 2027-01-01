---
title: Sitemap
description: Show the structure levels below a start level as a nested list with optional article links.
sidebar_position: 21
---

# Sitemap

Use the **Sitemap** content part to walk the structure levels below a start level and print them as a nested list. You can add the sitemap-flagged articles of every level.

![Sitemap content part form](/img/manual/sitemap/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Before | Optional HTML shown before the sitemap. |
| After | Optional HTML shown after the sitemap. |
| Level icon | Image URL used as the bullet icon of each structure level entry. |
| Article icon | Image URL used as the bullet icon of each article entry. |
| Start at | Structure level where the list begins. **Index (website start)** starts at the top level. |
| Display | Choose **Structure levels only** or **Structure levels + articles**. |
| Without start level | Do not print the start level as the first entry; print only its child levels. |
| Level class | CSS class for the list of levels. |
| Article class | CSS class for the list of articles. |
| Counter | Choose **Add to class name** to append the nesting depth number to both class names. |

## Configure the sitemap

1. Choose the **Start at** level. **Index (website start)** starts at the top level of the structure.
2. Choose **Display**: **Structure levels only** or **Structure levels + articles**.
3. Optional: turn on **Without start level** to omit the start level and print only its child levels.
4. Optional: enter the **Before** and **After** HTML shown around the sitemap.
5. Optional: enter the **Level icon** and **Article icon** image URLs used as bullet icons.
6. Optional: enter a **Level class** and **Article class**, and choose **Add to class name** under **Counter**.
7. Click **Save & close**.

## Notes

:::note
A level with a redirect links directly to its redirect target.
:::

:::note
A level lists its articles only when more than one article is flagged for the sitemap.
:::

:::note
Articles follow the article order of the structure level. Articles with a priority are listed first.
:::

:::warning
Only levels that are visible to visitors appear. Hidden levels, levels that only registered users may open, and levels flagged **No sitemap** are skipped.
:::

:::warning
Articles appear only when the article is active, visible, and has the **Sitemap** status switch enabled.
:::

## See also

- [Article menu](18-article-menu.md)
- [Structure tree](../structure/01-structure-tree.md)
- [Move and sort](../articles/03-move-and-sort.md)
