---
title: Search
description: Show a search form and a ranked result list for articles, news records, and modules.
sidebar_position: 20
---

# Search

Use the **Search** content part to show a search form and the matching result list. The same content part serves both states: it shows the form first and the results after a visitor submits a search.

![Search content part form](/img/manual/search/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout for the form and the result list. **Default** uses the template of the active template set. |
| Per page (if empty show max. 25) | Number of results on one page. Leave the field empty for 25 results. |
| Open new window | Open result links in a new browser window. |
| Max. words for summary | Length of the summary shown for each result. |
| Highlight | Mark the searched words in the result summary and in the target page. |
| Minimum number of chars of search input | Words shorter than this length are not used for highlighting. Default is 3. |
| Hide search teaser text | Do not show the summary line under each result. |
| Search start | Limit the search to the selected structure levels. |
| Search type | Choose **Or** to match any search word, or **AND** to require every search word. |
| No search for | Leave out matches in **Filename**, **Author**, **Caption**, or **Keywords** data. |
| Search also | Include results from enabled modules in the search. |
| News | Also search news records. |
| Language | Limit the news search to the selected languages. |
| Tags | Limit the news search to records with these news tags. |
| Not | Choose how several news tags combine: **Or**, **AND**, or **Not**. |
| Target | Article that opens the news detail view. Enter an alias or use the article browser. |
| Input | Label text for the search field. |
| CSS class | CSS class for the search field. |
| Button text | Text on the submit button. Defaults to the word for Search. |
| CSS class | CSS class for the submit button. |
| Result | Label text for the result list. |
| CSS class | CSS class for the result list. |
| Search navi | Check **Show always**, **Top**, **Bottom**, **Previous (also if no link)**, or **Next (also if no link)** to control the page links. |
| Search navi text | Custom line for the page links. Leave the field empty to use the built-in line. |
| Align | Alignment of the search form: **Left (default)**, **Right**, or **Center**. |
| Text / HTML | Show the intro, result, and no-result texts as HTML or as plain text. |
| Intro | Text shown while the form is open and no search has run. |
| Result | Text shown above the result list after a successful search. |
| No result | Text shown when no entry matches the search. |

## Configure the search

1. Pick the **Template** for the form and result list. Leave **Default** to use the template of the active template set.
2. Optional: change **Per page (if empty show max. 25)** and **Max. words for summary**.
3. Optional: turn on **Open new window** and **Highlight**, and set the **Minimum number of chars of search input**.
4. Optional: limit the search with **Search start**, choose **Search type**, and exclude data under **No search for**.
5. Optional: turn on **News** and set the **Language**, **Tags**, **Not**, and **Target** fields for news records.
6. Optional: in **Search also**, pick the modules whose results should appear in the list.
7. Enter the **Input** and **Button text** labels and their CSS classes, and the **Intro**, **Result**, and **No result** texts.
8. Configure the **Search navi** switches and optional custom page line, then click **Save & close**.

## Notes

:::note
Results are sorted by how often the search words occur. With **Search type** set to **AND**, only results that contain every word are shown.
:::

:::note
Visitors can use `?` and `*` as wildcards in a search word.
:::

:::tip
The pagination line supports the placeholders `{PREV:Back}`, `{NEXT:Next}`, `#` for the current page, `##` for the total page count, `{NAVI:123}` for numbered page links, and `{NAVI:1-3}` for result ranges, for example `{PREV:Back} page #/##`.
:::

:::warning
Articles flagged with **No search** and structure levels flagged **No search** are never found.
:::

## See also

- [Sitemap](21-sitemap.md)
- [News](19-news.md)
- [Teaser/link article](17-teaser-link-article.md)
