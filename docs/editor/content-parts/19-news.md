---
title: News
description: List news records as teasers and open a single record as a detail page.
sidebar_position: 19
---

# News

Use the **News** content part to list news records in the frontend. It acts as list and detail view at the same time: visitors see the list by default, and open one record when they follow its detail link.

The records themselves are created and edited in the backend page **Articles → News**. See [Manage news entries](../news/01-manage-news.md) for the entry fields, tags, dates and status switches.

![News content part form](/img/manual/news/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout for the list and detail view. **Default** uses the template of the active template set. |
| Sorting | Field and direction for the entry order, for example **Sort date**, **Creation date**, **Change date**, **Start date**, **End date**, **Content title**, **Author**, **Title**, or **Place**, ascending or descending. |
| Apply priorization | List records with a higher priority first, before the chosen sorting. |
| Tags | Limit the list to records that carry these news tags. |
| Or / AND / Not | Choose how several tags combine: records with any tag, all tags, or none of the tags. |
| Language | Limit the list to records in the selected languages. Shown only when the installation uses more than one language. |
| Archived items | Choose **Include**, **Exclude**, or **Solely** archived records, or list all records whose start date has passed. |
| Items | Maximum number of entries in the list. Leave the field empty to show all entries. |
| Skip top items | Number of leading entries to skip. |
| Pagination | Add page links below the list. |
| Pagination basis | Choose how pages split: by **Count**, **Day**, **Week**, **Month**, or **Year**. |
| Items (next to Pagination basis) | Number of entries per page. Used when the pagination basis is **Count**. |
| Archive | Target article for the archive link. The form stores this value, but the news renderer does not evaluate it, so the setting has no effect. |
| News article | Target article that opens the detail view. Leave the field empty to open details on the article that holds this content part. |

## Configure the list

1. Pick the **Template** for the list and detail view. Leave **Default** to use the template of the active template set.
2. Choose the **Sorting** field and direction. Turn on **Apply priorization** to list higher-priority records first.
3. Optional: enter **Tags** and choose **Or**, **AND**, or **Not** to filter records by tag.
4. Optional: pick the **Language** when records exist in more than one language.
5. Choose the **Archived items** behavior: **Include**, **Exclude**, **Solely**, or list all records whose start date has passed.
6. Optional: limit the list with **Items** and **Skip top items**.
7. Optional: turn on **Pagination** and choose the **Pagination basis** and the number of **Items** per page.
8. Optional: enter the **News article** target article with the article browser. The **Archive** target is stored but not evaluated by the news renderer, so it has no effect on links.
9. Click **Save & close**.

## Notes

:::note
In the detail view, the record title replaces the page title and the teaser text is used as the page description for search engines.
:::

:::note
Use **News article** with an article alias or an article ID. You can pick the article with the article browser next to the field. The **Archive** target has no effect.
:::

:::warning
A record appears only when its start date has passed and the archive setting allows it.
:::

:::warning
Detail links work only for records that allow the read-more option.
:::

## See also

- [Manage news entries](../news/01-manage-news.md)
- [Teaser/link article](17-teaser-link-article.md)
- [Article menu](18-article-menu.md)
- [RSS feed](22-rss-feed.md)
