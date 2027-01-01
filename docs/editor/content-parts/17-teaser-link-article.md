---
title: Teaser/link article
description: List selected or automatically collected articles as teasers with summary, image and sorting options.
sidebar_position: 17
---

# Teaser/link article

Use the **Teaser/link article** content part to list articles as teasers. You can pick the articles one by one or collect them automatically by structure level, sorting rule and keyword tags; each teaser shows the article title, summary and image in a format that the selected template controls.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Teaser/link article content part form with selection lists and sorting options](/img/manual/teaser-link-article/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the template for the teaser list. The option **default** uses the template of the active template set. |
| Show teaser/link article only once per page | Skip articles that another teaser content part on the same page has already shown. |
| Column | Set how many teasers appear per row. |
| Link single article inside structure level with structure level | When an article is the only article in its structure level, link to the structure level instead of the article. The option sits beside the **[More…] link** row label. |
| Summary | Enter the word limit shown inline as **Max. words for summary**. Truncate the summary after this many words. A negative value counts characters instead of words. |
| Hide summary text | Do not show the summary for any teaser. |
| Allowed tags | Set the HTML tags that stay in the summary. Leave it empty to remove all tags. |
| Max width | Set the width of the list image in pixels. |
| Max height | Set the height of the list image in pixels. |
| Crop thumbnail | Crop the list image to the given size instead of scaling it proportionally. |
| Selector | Choose how the articles are ordered. **Manual (arrow up/down)** uses the order of the selection list. Other values sort by date, title, keywords, article sort order or random. |
| Use prio | Sort articles with a higher priority first. |
| Selection | Move articles between the available list and the selected list. Use the arrow buttons to change the order of the selected articles. |
| Filter | Restrict the available list to a structure level and, optionally, to articles with matching tags. |
| Max articles | Set how many articles the automatic collection returns. |
| Site level | Select the structure levels that the automatic collection reads. |
| Tags | Select keyword tags for the automatic collection. |
| And/or | Choose how the tags combine: **Or** keeps articles with at least one tag, **AND** keeps articles with all tags, **Not** excludes articles with all tags, **None** keeps articles with no tag. |

## Notes

:::note
**Selection** and **Filter** appear when **Selector** is set to **Manual (arrow up/down)**. **Max articles** and **Site level** appear in automatic mode.
:::

:::note
Choose **Manual (arrow up/down)** in **Selector** to use the articles in the **Selection** list in their listed order. Any other value collects articles automatically and ignores the manual list.
:::

:::note
The list image comes from the article summary image options. Set an image in the article settings to show one.
:::

:::note
The **Summary** word limit and **Max width** / **Max height** override the article settings for the teasers in this content part.
:::

:::warning
The automatic collection shows only published articles that are not set as no teaser. Scheduled start and end dates apply outside preview mode.
:::

:::warning
A teaser shows the link to the article only when the article has the more-link option enabled.
:::

:::warning
When no article matches the selection or filter, the content part shows nothing.
:::

## See also

- [Article menu](18-article-menu.md)
- [News](19-news.md)
- [Edit and publish an article](../articles/02-edit-and-publish.md)
