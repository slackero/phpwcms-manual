---
title: "SEO Log"
description: "Review search engine referrers, query terms, and hit counts collected on the frontend."
sidebar_position: 2
---

# SEO Log

The SEO Log module lists visitors that arrived from search engine results. Each row combines repeated hits for one domain and query, so you can see which search engines refer visitors and which search terms they use. The log is filled automatically when visitors click a search result.

![SEO Log module listing with search filter and empty result table](/img/manual/seolog/01-seolog.webp)

## View the log

1. Open **Modules** in the main menu and choose **SEO Log**.
2. Read the table. Rows are sorted by hit count, highest first.
3. Click a domain to open the full referrer URL in a new window.
4. Enter one or more search terms in the **Search...** field to filter the list.
5. Click the filter button to apply the filter.
6. Use the page field and the arrow buttons to move between pages.
7. Select a value in the rows per page list to change the number of entries per page.

## Filter and paginate

1. Enter a word or phrase, for example a search term or a domain name, in the **Search...** field.
2. Click the **Filter** button. The list shows rows where the domain or query contains any of the entered terms.
3. Enter several terms separated by spaces to match rows with any of the terms.
4. Clear the field and click **Filter** again to show all rows.
5. Change the value in the rows per page list to adjust the page size.
6. Enter a page number in the page field or click the arrow buttons to change pages.

## Fields

| Field | Purpose |
| --- | --- |
| Count | Number of hits for the same domain and query. |
| Domain / Referrer | Search engine domain. The link opens the full referrer URL. |
| Query | Search terms the visitor entered. |
| Search... | Filter field. Separate several terms with spaces. The list shows rows that match any term. |
| Page | Current page number and total number of pages. |
| Rows per page | Number of rows on each page: 10, 25, 50, 100, 250, or All. |

:::note
- The log stores search engine referrers only. Direct visits and referrers without a recognizable search query are not recorded.
- Filtering matches the domain and the query together. Clear the field and apply the filter to show all rows again.
- The filter stays active until you clear it or end your session.
- The log has no automatic cleanup. Entries remain until they are removed from the database.
- The module has no delete button for log entries.
- Repeated hits for the same domain and query are grouped in one row. The **Count** column shows the total number of those hits.
- The **SEO Log** tab of the Statistics module shows the same data with dates and positions.
- Access to the module follows the module group settings in the usergroup editor.
:::

:::tip
If the list stays empty, check that search engine referrer logging is enabled in the site configuration.
:::

## See also

- [Statistics](03-statistic.md)
- [Feed to article](01-feedimport.md)
- [SEO settings](../seo-settings/01-seo-settings.md)
