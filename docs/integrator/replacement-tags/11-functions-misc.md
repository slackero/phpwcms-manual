---
title: Functions and misc tags
description: Collects article list, related and keyword links, external URL include, breadcrumb, browse, search, language blocks and other page wide tags.
sidebar_position: 11
---

# Functions and misc tags

This page collects the replacement tags outside the groups with dedicated pages. All of them run in the late cascade, after [SHOW_CONTENT](04-show-content.md) and navigation.

## NEW and RELATED

### `{NEW:max[:category]}`

Lists the newest articles of the installation or of one category.

| # | Parameter | Default | Description |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maximum number of links; `0` lists without limit. |
| 2 | `category` | *(empty)* | Structure level ID to restrict the list to. |

Output comes from the `news` template defaults: wrapper `before` (`<div class="news">`) and `after`, per link `link_before` (`<p>`) and `link_after` (`</p>`), optional `link_symbol`, `link_target`, title cut at `link_length` with `cut_title_add`, and — when `date_format` is set — a date prefix wrapped by `date_before` and `date_after` (`<span class="datelink">…</span>`, separator ` - `). Sorting follows the `news` `sort_by` setting: `cdate` (creation), `ldate` (live date), `kdate` (kill date), otherwise change date. Articles without a read-more link are skipped; redirected articles link to their redirect target.

### `{RELATED:max}` and `{RELATED:max:keywords}`

Lists articles whose keyword field matches.

| # | Parameter | Default | Description |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maximum number of links; `0` without limit. |
| 2 | `keywords` | current article keywords | Comma separated list; `ALLKEYWORDS` expands to the page keyword collection; a leading `-` excludes a keyword; keywords shorter than 3 characters drop out. |

Matching is `LIKE %KEY%` against every keyword; visible mode, deletion and live/kill window apply, the current article is excluded. Output uses the `related` template defaults: wrapper, link prefix and suffix, symbol, target, title cut — analogous to `{NEW}`. Sorting follows the `related` `sort_by` setting: `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, default change date descending.

## `{KEYWORD:keyword[,keyword]}`

Matches articles whose keyword field contains `*keyword*` markers and returns a link. One matching article renders as a single link with the keyword list as the link text. Several matches render the keyword as plain text followed by one bracket pair with pipe separated numbered links: `Keyword [1|2]`. No match renders the keywords as text. The output wraps with the `article` `keyword_before` and `keyword_after` template defaults.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` and `{BROWSE:PREV:text:flag}`

| Tag | Behavior | Flag |
| --- | -------- | ---- |
| `{BROWSE:UP:text}` | Link to the parent structure level. | — |
| `{BROWSE:NEXT:text:flag}` | Link to the next article of the current level. | `1` continues into sub levels and then to the next level of the same parent depth. |
| `{BROWSE:PREV:text:flag}` | Link to the previous article of the current level. | Same continuation behavior. |

The `text` parameter is the link text (`UP`, `NEXT`, `PREV` when empty). When no target exists the text renders as plain text; with a target it becomes an `a` element. Hidden levels without alias use level ID URLs.

## `{URL:address [CACHE=seconds]}`

The `address` and `CACHE=seconds` parts are separated by a space. Includes an external HTML page — but only the part between `body` and `body` end tags. Relative `href`, `src` and `action` attributes become absolute. The markup is filtered against an allowlist that removes scripts, styles, event handlers, unknown elements and unsafe URLs, prefixes all `id` values with `ext-` so they cannot override the layout's own IDs, and allows `target` (`_blank`, `_self`, `_parent`, `_top`). Other attributes such as `data-*` are dropped, the charset converts to the installation charset, and PHP markers are HTML escaped before insertion.

```
{URL:https://example.com/news.html CACHE=3600}
```

With `CACHE=seconds` the content is stored in the temporary storage folder and reused until the timeout expires. Remote loading writes no content when the request fails. Do not confuse this with the plain URL field inside download content part templates.

## `{BREADCRUMB}`

Renders the path of structure levels from the current level up to the root.

| # | Parameter | Default | Description |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | Level ID where the path stops (inclusive). A negative value never stops early and walks to root. |
| 2 | `category only` | `0` | `1` omits the article title — without it, article pages name the article after the path. |

Output: level names in path order. The current position is linked too, with the `breadcrumb-active` class, unless the level's breadcrumb setting disables links; hidden level rules and the breadcrumb setting of each level decide whether a level appears and whether it links. The active part carries the breadcrumb active prefix and suffix (default `<strong aria-current="page">`), non-linking entries wrap with the breadcrumb no-link prefix and suffix, and parts separate by the breadcrumb spacer template default (default ` <span class="breadcrumb-spacer">&gt;</span> `).

## Search form placeholders

The search content part form uses obfuscated placeholders the cascade rewrites late:

| Placeholder | Replaced by |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — the real input name. |
| `###search_input_value###` | Current search words from the request, the value attribute of the input. |
| `###search_input_action:<article id>###` | URL of the article that carries the search content part; resolves only while that article exists and is active. |

Search result highlighting works with the markers `<!--SEARCH_HIGHLIGHT_START//-->` and `<!--SEARCH_HIGHLIGHT_END//-->` — with a `highlight` GET parameter the text between them gets wrapped by the configured highlight markup, otherwise the markers are removed.

## Language blocks and @@Text@@

| Tag | Description |
| --- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Language split markup, kept for the active frontend language with `lang_parse` enabled; the legacy `[xx]…[/xx]` form works as well. |
| `@@Text@@` | i18n substitution, applied when `i18n_parse` is enabled; tokens are stored per frontend language in the template language folder. |

:::note
Since 2.0, an `@@Text@@` token above `i18n_token_max_length` characters or containing control characters renders as plain text and is not written to the language file. A language file above `i18n_lang_file_max_size` stops receiving new entries.
:::

Language block example:

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` and inline HTML comments

`[comment]…[/comment]` removes everything between the tags at template load and as the first step of template parsing, before global replacement tags run, so it can hold explanations or hide markup and tags without rendering them or parsing anything inside. Tags are case-insensitive and nested blocks are supported; an unclosed `[comment]` is left unchanged.

```
[comment]Draft section kept out of the rendered page[/comment]
```

Shipped template set and content part templates use `[comment]<!-- … -->[/comment]` for explanatory comments while structural and settings comments stay HTML comments; the inner comment delimiters keep raw template output commented if rendered outside phpwcms. Ordinary inline HTML comments (`<!-- … -->`) are resolved (removed) from the rendered content at the end of the replacement cascade. Comments used for template structure or settings are preserved: section markers (`<!--NAME_START//-->` / `<!--NAME_END//-->`), head injection comments (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, device conditionals (`<!--if:…-->`, `<!--!if:…-->`), IE conditional comments and SSI directives (`<!--#…-->`).

## Other page wide tags

| Tag | Description |
| --- | ----------- |
| `{CURRENT_URL}` | Absolute page URL; only the print/PDF layout template applies it. |
| `[PRINT]…[/PRINT]` | Print link, `print=1`, class `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | PDF link, `print=2`, class `link-print-pdf`; requires PDF output enabled and the optional mPDF addon, or the legacy external converter setting. |
| `[BACK]…[/BACK]` | Browser history back link, class `link-back`; content is the link text. |
| `[HTML]…[/HTML]` | Inner text through HTML entity encoding. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Inner text through HTML escaping. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Keeps inner content when the current level ID matches; `{IF_CAT_ID}` prints the matched ID. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Negated variant; `{IF_NOTCAT_ID}` prints the current level ID. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Level guard tag; `{LEVEL<n>_ID}` resolves to the level ID at depth `n` (root = 0). |
| `{LAZY_LOADING}` | Lazy loading attribute, see [site tags](03-site.md). |
| `{RSSIMG}` | RSS icon, see [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Image resize path, see [site tags](03-site.md). |
| `{GT:style}text{/GT}` | Deprecated: wraps text in an element with the `gt-style` class; renders only with the Google translation module option enabled. |

## Examples

```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- Older documentation lists more tags in this group that have no handler in phpwcms 2.x: `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` and `{EMAIL_*}`. The `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` and `{RANDOM_PNG}` image tags exist only when deprecated mode is enabled.
- The article list pagination fields `{PREV}`, `{NEXT}` and `{NAVI}` are described in [article tags](05-article.md).
:::

## See also

- [Replacement tags overview](01-overview.md)
- [Site and server tags](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Date and time](08-date-time.md)
