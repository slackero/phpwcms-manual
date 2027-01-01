---
title: SHOW_CONTENT
description: Embeds article summaries or rendered content parts from other articles into the current page.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` pulls rendered content into the current page: whole article summary teasers (`AS*` modes) or the output of single content parts (`CP*` modes). It evaluates once per assembled page, so the embedded content cannot contain another `{SHOW_CONTENT}`.

## Syntax

```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` selects what to fetch and how to sort; the remaining comma separated values are article IDs (for `AS*`) or content part IDs (for `CP*`).

## Parameters

| # | Parameter | Default | Description |
| - | --------- | ------- | ----------- |
| 1 | mode, optional `\|count` or `\|template` | — | Mode from the tables below; the part before the first comma may carry `\|count` and/or `\|template` in `AS` modes. |
| 2…n | id list | — | Article IDs (`AS*`) or content part IDs (`CP*`). Non-numeric entries are dropped; only numeric IDs greater than 0 load. |

The `|count` and `|template` suffixes apply to `AS` modes: `AS|10` limits output to 10 articles, `AS|10|custom.tmpl` also names a list template, `AS|custom.tmpl` names the template only. A template name is accepted when a list template with that name exists in the active template set or in custom templates, or when it is the literal `default`.

## AS modes — article summaries

`AS` returns article summaries rendered through a list template. Sorting suffixes (`L` = live, `K` = kill, `C` = change date, `R` = random, `T` = keyword):

| Mode | Sort | Note |
| ---- | ---- | ---- |
| `AS` | no explicit sort, order of the given IDs | |
| `AS*P` (append `P` to a base mode) | same as the base mode | adds article priority in front of the sort column |
| `ASL` / `ASLD` | live date ascending / descending | live date |
| `ASK` / `ASKD` | kill date ascending / descending | kill date |
| `ASC` / `ASCD` | change date ascending / descending | change date |
| `AST` / `ASTD` | keyword ascending / descending | keyword |
| `ASR` | random | random |

### AS selection options

Instead of an ID list, the second parameter may be a keyword:

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Keyword | Behavior |
| ------- | -------- |
| `new` (default) | Most recent articles, creation date descending; limit the count with the `\|count` suffix in the mode block. |
| `random` | Random pick from the matching set; same count handling. |
| `related` | Matches the article keyword field against every following keyword; `\|AND` requires every keyword, `\|OR` (default) any. The current article is excluded automatically. |

All `AS` requests automatically exclude deleted articles, respect the visibility mode and the live/kill window, and drop the current article ID.

## CP modes — content parts

| Mode | Behavior |
| ---- | -------- |
| `CP` | Renders one content part by its CP ID. Skips content parts assigned to the `CPSET` or `SYSTEM` blocks. |
| `CPA` | Renders the article's own content parts (IDs = article IDs), excluding `CPSET` and `SYSTEM`, in manual sort order. |
| `CPAD` | As `CPA`, descending. |
| `CPS` | Renders one content part by CP ID, `SYSTEM` block only. |
| `CPAS` / `CPASD` | As `CPA`, but only `SYSTEM` block content parts, ascending or descending. |

Content part output re-runs the full content part renderer with the spacing, top link and frontend edit link each content part configures. Alias content parts resolve their target, and module content parts render only while the module is active. Inside content part templates you can print the content part ID with `{CPID}` or `[%CPID%]`.

Access control applies: content parts whose grant setting denies the current frontend login state are skipped.

## Output

`AS` output comes from the article summary list renderer. The default template reads the active template set fallback, then the legacy set fallback; the mode block may name another template. The template fields:

| Field | Content |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | article title and subtitle, guarded by `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | summary text, capped at `n` words (negative value: characters) |
| `{CATEGORYID}` | article level ID |
| `{CLASS}` | article class from `*CSS-class*` keywords and article meta |
| `{IMAGE}` | list image `img` element |
| `{ZOOMIMAGE}` | zoom or link popup markup when configured |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | generated thumbnail values |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | zoom image values |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | original file values |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | image caption parts from the file info |
| `{ARTICLELINK}` / `{TARGET}` | link target of the article, target attribute |
| `{EDITOR}` / `{ARTICLEID}` | author name, article ID |
| `{MORE}` | read-more markup from the read-more link template default |
| `{SPACE}` | set for every entry after the first |
| `[SYSTEM]…[/SYSTEM]` | renders `SYSTEM` block content parts of the article (detail or list scope) |
| date fields | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, see [date tags](08-date-time.md) |

Pagination: the article list renderer also renders the article list navigation when the level paginates. The list top/bottom placement and a global tag name are configured with the article pagination template default; with a `rt{RT}` value the navigation is exposed to the page as the global tag `{RT}`.

## Examples

```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
Do not nest `{SHOW_CONTENT}` inside content it embeds; the tag is resolved once per page.
:::

:::tip
For a single article's detail view, use the [article tags](05-article.md) and the summary template fields instead.
:::

## See also

- [Article tags](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Date and time](08-date-time.md)
- [Replacement tags overview](01-overview.md)
