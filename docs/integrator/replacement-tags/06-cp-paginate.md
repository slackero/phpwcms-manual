---
title: Content part pagination
description: Splits an article into pages with the content part paginate tags and menu options.
sidebar_position: 6
---

# Content part pagination

Content part pagination turns one article into several pages: each content part belongs to a paginate page, and the reader moves with numbered links or previous/next links. The tags below render only when the article uses pagination; when the article has no second page, the whole `CP_PAGINATE` section of the template is removed.

## Syntax

```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Place them inside the article summary template — the active template set fallback, a custom summary template, or a paginate variant. Guard them with the matching bracket sections, for example `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, so markup disappears when a direction does not exist.

## How pages are collected

For each content part the backend stores a paginate page number and an optional page title. Page `0` and page `1` are the same page; content parts without a paginate number belong to it. The renderer collects distinct pages only from content parts in the `CONTENT` block that are visible and within their live/kill window. The requested page arrives as the part after the first dash of the article ID, so `index.php?aid=12-2` shows page 2 of article 12.

While a page greater than 1 is shown, the article summary template falls back to the paginate variant when one exists: a paginate template in the selected template folder, the active template set paginate fallback, the legacy set fallback, or else a built-in fallback with previous, next and numbered links.

## Tags

| Tag | Default | Description |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | One link per page, label = page number. Link classes from `cp-paginate-link` and `cp-paginate-link-active`. Guard with `[CP_PAGINATE]…[/CP_PAGINATE]`. |
| `{CP_PAGINATE_PREV}` | — | Absolute URL of the previous page, empty on page 1. |
| `{CP_PAGINATE_NEXT}` | — | Absolute URL of the next page, empty on the last page. |
| `{CP_PAGINATE_CLASS}` | — | Value of the class `cp-paginate-link`, a convenience for templates outside the standard list rendering. |

Numbered links are built from the `cp-paginate` template attributes: each link is wrapped by `link-prefix` and `link-suffix`, and its label by `value-prefix` and `value-suffix`. Active-page handling uses the `cp-paginate-link-active` class.

When next/previous links are not disabled in the configuration, the renderer also writes `rel="prev"` and `rel="next"` `link` elements into the document head for the current page.

## CP_PAGINATE_MENU

`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` renders one link per page using each page's stored page title as the label (fallback: `#n` page number). Custom parameters override the defaults:

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Parameter | Default | Description |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML before each item link. |
| 2 | `item_suffix` | `link-suffix` | HTML after each item link. |
| 3 | `active_class` | `cp-paginate-link-active` | Class for the active page link; when empty, the default `cp-paginate-link-active` class (`page-link active`) is used. |
| 4 | `hide_active` | `0` | `1` drops the active page from the menu instead of marking it. |

With custom parameters the outer wrap (`wrap-prefix` and `wrap-suffix`) is dropped; without them the defaults apply, so the menu renders as a `<ul class="pagination">` list by default.

## Examples

Template with default markup:

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Output for a two-page article where the requested page arrives as `aid=12-2`:

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Previous and next links guarded by sections:

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menu with page titles and the active page hidden:

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- Page 1 links back to the page alias — article alias when the article has one, else level alias, else the article ID; all other pages use the article ID and page number even when the article has an alias.
- Default class and attribute names come from the default configuration: classes `page-link`, `page-link active` and `page-link disabled`, and the `cp-paginate` attributes `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), with empty `value-prefix`, `value-suffix` and `href-disabled`. A template can overwrite them in its template default include.
- The `CP_PAGINATE_START` and `CP_PAGINATE_END` comment markers around the pagination block are stripped while pagination works, and the complete section disappears when the article has no pages.
- The article's canonical link uses the paginated URL (`aid=<id>-<page>`); see [meta and head tags](07-meta.md).
:::

## See also

- [Article tags](05-article.md)
- [Meta and head tags](07-meta.md)
- [Replacement tags overview](01-overview.md)
