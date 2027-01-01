---
title: Layout tags
description: Reference of the layout template tags, sections, parameters and practical examples for header, main, left, right, footer, navigation, dates and content selection.
sidebar_position: 1
---

# Layout tags

Layout tags are placeholders in layout template block texts and page markup. A tag either inserts a value or wraps a conditional section.

Two notations exist: `{TAG}` inserts a value, optionally with parameters as `{TAG:parameter}`. `[TAG]…[/TAG]` keeps its content when the value exists, and `[TAG_ELSE]…[/TAG_ELSE]` renders when the value is empty.

Tags work in layout template blocks and content part templates alike. Most tags are case-sensitive and must be written in uppercase; only a few handlers accept mixed case, such as `{URL:…}`.

## Content blocks

| Tag | Description |
| --- | --- |
| `{CONTENT}` | Rendered article stack, in list mode or article detail mode |
| `{HEADER}` | Content parts assigned to the header block |
| `{LEFT}` | Content parts assigned to the left block |
| `{RIGHT}` | Content parts assigned to the right block |
| `{FOOTER}` | Content parts assigned to the footer block |
| `{<CUSTOMBLOCK>}` | Content parts assigned to a custom block, using the uppercase block name |

Each block also understands `[BLOCK]…[/BLOCK]` and `[BLOCK_ELSE]…[/BLOCK_ELSE]` for empty or filled blocks. When a block text is empty, the raw content parts insert at the page layout cell. Tags such as `{CONTENT_LEFT}` or `{CONTENT_TOP}` do not exist.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Page context

| Tag | Description |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | Current article ID (`0` in list mode) and current structure level ID |
| `{LEVEL<n>_ID}` | Structure level ID at breadcrumb depth `<n>`; depth `0` is the root; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` keeps content when the level exists |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Keeps content when the current level matches one of the IDs; the tag holds the matching ID |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Keeps content when the current level matches none of the IDs; the tag holds the matching ID |

## Site paths

| Tag | Description |
| --- | --- |
| `{SITE}` | Absolute site URL including the installation folder. `{PHPWCMS_URL}` is an alias only in `replaceGlobalRT()` contexts such as newsletter and verification mail. |
| `{TEMPLATE}` | Relative template directory path. `{PHPWCMS_TEMPLATE}` is an alias only in `replaceGlobalRT()` contexts such as newsletter and verification mail. |
| `{SITE_URL}` | Host name in mail and system contexts |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` or `loading="auto"` with `decoding="async"`; empty only when the setting is invalid or empty |
| `{PHPWCMS_RESIZE_IMAGE}` | Image resizer path, or `im` when URL rewriting is on |

## Navigation and structure

| Tag | Description |
| --- | --- |
| `{NAV_LIST_UL:…}` | Primary list navigation; accepts the `NAV_LIST_UL` parameters |
| `{BREADCRUMB}` | Breadcrumb path from the level tree |
| `{BREADCRUMB:<depth>}` | Breadcrumb limited to the given depth |
| `{BREADCRUMB:<depth>,<flag>}` | Breadcrumb with `<flag>` `1` showing the current page as plain text |
| `[PRINT]…[/PRINT]` | Link to the print view of the current page |
| `[PRINT_PDF]…[/PRINT_PDF]` | Link to the PDF view when PDF output is enabled |
| `{SOCIAL_SHARE}` | Social share links |
| `{SOCIAL_SHARE:options}` | Social share links with options |
| `{RSSIMG}` | Default RSS icon |

## Dates and article information

| Tag | Description |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Current date in the configured formats |
| `{DATE_ARTICLE}` | Article date in short format |
| `{TIME_LONG}`, `{TIME_SHORT}` | Current time |
| `{TIME_ARTICLE}` | Article time |
| `{DATE:<format>}` | Current date in any PHP date format |
| `{NOW:<format>}` | Current date; accepts lowercase `set=<timestamp>` |
| `{LIVEDATE:<format>}` | Article start date |
| `{KILLDATE:<format>}` | Article end date |
| `{AUTHOR}` | Article author name or level fallback |
| `{CATEGORY}` | Current level name |

In page templates, date tags accept a lowercase `set=<timestamp>` suffix, for example `{DATE:d.m.Y set=1700000000}`. The uppercase `SET:<timestamp>` form is handled only by `replaceGlobalRT()` for `{DATE:…}` and `{GMDATE:…}` in mail contexts.

## Content selection

| Tag | Description |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Pulls articles or content parts into any block |
| `{RELATED:<count>}` | Articles sharing keywords with the current article |
| `{RELATED:<count>:<opts>}` | Related articles with options |
| `{NEW:<count>[:<category-id>]}` | Newest articles; the optional structure-level category ID limits the list |
| `{KEYWORD:<keywords>}` | Turns a keyword list into links to matching articles |
| `{URL:<url>}` | Includes the body of an external HTML page. Disabled unless `enable_url_rptag = true`. Cache with a space: `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Link to the parent level; `{BROWSE:NEXT:<text>:<catdown>}` and `{BROWSE:PREV:<text>:<catup>}` link to the next and previous article; the flag `0` or `1` controls descending into sublevels |

`SHOW_CONTENT` modes include `AS`, sort variants such as `ASL`, `AST`, `ASC` and `ASR` (random), optional `D` on the sort variants for descending, `CP` for content part IDs, `CPS`, `CPC`, `CPAD`, `CPAS` and `CPASD`. Append pipe options to the `AS` mode: `{SHOW_CONTENT:AS|5,new}` limits the count, and `{SHOW_CONTENT:AS|5|template.tmpl,…}` also selects a list template.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Search form markers

Hand-built search forms use `###search_input_field###`, `###search_input_value###` and `###search_input_action:<article-id>###`. The last marker points the form at the search article.

## Print sections

| Section or tag | Description |
| --- | --- |
| `{CURRENT_URL}` | URL of the current page in print and PDF output |
| `[NO_PRINT]…[/NO_PRINT]` | Removed in print and PDF output |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | INI options for PDF output: `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Print and PDF views use the active set's `print.tmpl` or `pdf.tmpl`.

## Login state

`[LOGGED_IN]…[/LOGGED_IN]` renders for logged-in frontend users, `[LOGGED_OUT]…[/LOGGED_OUT]` for anonymous visitors. There are no `{LOGIN_*}` layout tags; the login form is a content part.

## List mode, pagination and errors

| Section or tag | Description |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Content while the level renders an article list; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` renders in article detail mode |
| `[404]…[/404]` | Error block content when a 404 was detected; `[404_ELSE]…[/404_ELSE]` renders when no content renders |
| `{CP_PAGINATE}` | Page numbers of the content part pagination |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | Previous and next page URLs |
| `[CP_PAGINATE_MENU]` | Title menu of paginated content parts |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Wraps the pagination list |

## Comments, head injection and language blocks

`[comment]…[/comment]` removes its content at template load. Use it for template notes.

Head injection comments place scripts and stylesheets in the page head:

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

A `.js` or `.css` path is emitted as written. Use `{TEMPLATE}` or a root-relative path for script and stylesheet files; a bare `.css` name resolves under `template/inc_css/`. A JS value that contains `;`, `//` or `/*` is treated as inline code and emitted once per unique code; prefix it with `ready`, `domready` or `onload` (followed by whitespace or `:`) to merge it into the DOM-ready block. Any other JS value is treated as a plugin name from `template/lib/jquery/plugin/`. CSS without the `.css` extension becomes an inline style block.

With frontend language parsing enabled, `[LANG:de]…[/LANG:de]` and the legacy `[de]…[/de]` keep content for the active frontend language. The token `@@Text@@` resolves against the translation tables when translation token parsing is enabled.

## Deprecated tags

Tags such as `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` and `{GT:…}` render only when deprecated tag support is enabled.

## See also

- [Replacement tags](../replacement-tags/01-overview.md)
- [Template system](../templates/01-template-system.md)
- [Template editor](../template-editor/01-template-editor.md)
- [Page layout](../templates/02-layout-templates.md)
