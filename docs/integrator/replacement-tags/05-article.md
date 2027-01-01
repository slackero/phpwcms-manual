---
title: Article tags
description: Resolves article level values such as author, category and dates, and lists the article summary template fields.
sidebar_position: 5
---

# Article tags

When the request shows an article, phpwcms stores the article data in the page context and adds an article specific pass to the replacement cascade. The tags below resolve on the whole page — layout template, header and footer code, and content part output.

## Syntax

```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Tags

| Tag | Default | Description |
| --- | ------- | ----------- |
| `{AUTHOR}` | article author | Author name of the shown article, guard with `[AUTHOR]…[/AUTHOR]`; empty in list mode. |
| `{CATEGORY}` | current level name | Name of the article's structure level in article view, name of the current level in list mode. |
| `{DATE_ARTICLE}` | — | Article date formatted with the article date template default; see [date tags](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Article time formatted with the short time template default. |
| `{CURRENT_ARTICLEID}` | `0` | Numeric ID of the article being rendered, `0` on level pages. |
| `{CURRENT_CATEGORYID}` | `0` | Numeric ID of the current structure level. |

In list mode without an article detail view, `{AUTHOR}` renders empty and the date tags fall back to the current time.

Sections follow the standard guard pattern: `[AUTHOR]…[/AUTHOR]` keeps content only when the value exists, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` keeps it otherwise.

## Date fields of the article

The parametric date pass receives the article date plus the live and kill dates of the shown article and renders the [date tags](08-date-time.md) page wide:

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` and `[KILLDATE]…[/KILLDATE]` keep their inner content only while the live or kill date is set, so a template can hide a date row for timeless articles.

## Article summary template fields

The article detail renders through the active template set fallback, then the legacy set fallback, or through a custom summary template. The detail renderer fills:

| Field | Content |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | article title and subtitle |
| `{SUMMARY}` | summary text, suppressed when the article hides the summary |
| `{IMAGE}` | summary image `img` element |
| `{ZOOMIMAGE}` | zoom link markup when configured |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | image target URL and target from the caption info |
| `{THUMB_*}` / `{IMAGE_*}` | thumbnail and zoom image values (name, relative, absolute, width, height, extension) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | original file identity |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | caption values from the file info |
| `{EDITOR}` | author name |
| `{MORE}` | a single space while the article has a read-more link |
| `{CLASS}` | CSS class from `*CSS-class*` keywords and article meta |
| `[SYSTEM]…[/SYSTEM]` | `SYSTEM` block content parts of the article |

The list rendering used by [SHOW_CONTENT](04-show-content.md) adds fields on top: `{SUMMARY:n}` word capped summary, `{CATEGORYID}`, `{ARTICLELINK}` and `{TARGET}`, `{ARTICLEID}`, `{MORE}` as the full read-more markup, and `{SPACE}` between entries.

The article list navigation is a separate template string placed at list top or bottom; inside it `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` or `{NAVI:1-3}` build the page links and `{POS}` tells whether it sits on top or bottom. Details for the analogous content part pagination live in [content part pagination](06-cp-paginate.md).

## Page title

For the article view, phpwcms builds the page title from three parts: layout title, article level name and article title. They merge in the order configured by `layout_title_order` (`0` to `14`, default `0` = layout title, level, article), joined by `layout_title_spacer` (default ` | `). A custom title set for the article or level overrides the composed one. See [meta and head tags](07-meta.md).

## Examples

Show the author line only when an author exists:

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Show the level name and a formatted article date:

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- `{ARTICLE:FIELD}` variants known from older documentation do not exist in phpwcms 2.x. Article fields reach templates through the summary template fields above, or through article meta values — description and keywords — described in [meta and head tags](07-meta.md).
- The date tags are resolved page wide, so you can place `{DATE_ARTICLE}` and `{TIME_ARTICLE}` in the layout template too.
:::

## See also

- [SHOW_CONTENT](04-show-content.md)
- [Meta and head tags](07-meta.md)
- [Date and time](08-date-time.md)
- [Replacement tags overview](01-overview.md)
