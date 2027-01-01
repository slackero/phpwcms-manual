---
title: Replacement tags
description: Explains what replacement tags are, where they work, and how the tag groups are organized.
sidebar_position: 1
---

# Replacement tags

Replacement tags are `{NAME}` or `{NAME:parameter}` markers that phpwcms resolves to generated HTML, text or values. They are the template developer's layer between raw content and the finished page. phpwcms resolves them late in the request, after every content part has rendered, so a tag placed anywhere in a template — or pasted into a content field — gets the same treatment.

## Where replacement tags work

Everything the renderer produces ends up in one assembled page string, and the replacement pass runs over that string. Tags therefore work wherever you can write template text:

- **Layout templates** — the page skeleton managed in the admin panel.
- **Content part templates** — templates in the active template set, custom templates, and the shipped defaults.
- **Admin header and footer code of a template** — the `HEADER` and `FOOTER` block fields stored in the template record.
- **Custom blocks** — additional blocks a layout template defines.
- **Structure level and article fields** — for example level keywords or a custom canonical value.

Layout block tags such as `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` and `{FOOTER}` are filled directly from the rendered article stack before the replacement pass runs. See the [layout tags](../layout-tags/index.md) for those.

## Syntax

| Form | Purpose |
| ---- | ------- |
| `{NAME}` | Plain tag without parameters. |
| `{NAME:parameter}` | Tag with one parameter. |
| `{NAME:a,b,c}` | Tag with comma separated parameters; leave trailing parameters empty (`,,`) when you skip them. |
| `[NAME]…[/NAME]` | Section that keeps its content when a value or condition exists. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Section that keeps its content when the value or condition does not exist. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Comment section markers; the inner content is kept or removed as a whole. |
| `[comment]…[/comment]` | Removed before the replacement pass; use it for explanations or to hide markup. |

Parameters are separated by commas unless a tag documents a different separator. Do not wrap class names or values in braces. Tag names are case-sensitive: write `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` and `{SHOW_CONTENT:…}` exactly as shown. Template blocks rendered by the content part template engine, such as `[IMAGE]…[/IMAGE]`, and the `{URL:…}` tag match regardless of case; all other tags and blocks, including `{SOCIAL_SHARE}` and `[PRINT]`, are case-sensitive.

## Processing order

phpwcms renders all content parts of the current article (or the article list of the level), assembles the layout, and then resolves the page in this order:

1. `[404]…[/404]` and `[404_ELSE]…[/404_ELSE]` blocks.
2. Layout render or print layout; `{CONTENT}` is replaced by the rendered content, `{CURRENT_URL}` in print mode.
3. Custom blocks: `{KEY}` filled from the block value, wrapped by `[KEY]…[/KEY]` and `[KEY_ELSE]…[/KEY_ELSE]`.
4. `[comment]…[/comment]` blocks removed.
5. Content part tab markers.
6. `[IF_LIST_MODE]` and `[ELSE_LIST_MODE]` sections.
7. Device conditionals `<!--if:…-->…<!--/if-->` (first pass).
8. `{CURRENT_ARTICLEID}` and `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` with `{LEVEL<n>_ID}`.
10. `[IF_CAT:id,id]` and `[IF_NOTCAT:…]` sections with `{IF_CAT_ID}` and `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` and `{TEMPLATE}`; then inline PHP tags when inline PHP is enabled.
13. `{BREADCRUMB…}`, then `{NAV_LIST_UL:…}`, then deprecated navigation tags when deprecated mode is set.
14. Fixed date and time tags: `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Search form placeholders `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. The text markup layer — BBCode, Markdown and similar input formatting — plus all registered global replacement pairs. The config option `parse_html_mode` decides whether this runs here (empty or `before`, the default), later (`after`), or twice (`before+after`).
18. Frontend render scripts and module frontend renders; scripts can add their own global replacement pairs here.
19. Device conditionals (final pass), inline PHP again, `{LAZY_LOADING}`.
20. Automatic `description` and `keywords` meta, Open Graph and Twitter Cards, and the `generator` meta.
21. `[PRINT]` and `[PRINT_PDF]` links, then `{AUTHOR}`, the `{DATE:…}` family and `{CATEGORY}`.
22. `{SOCIAL_SHARE…}`, and head injection comments for JS and CSS.
23. Content part pagination: `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` and `[CP_PAGINATE_MENU]`.
24. `LOGGED_IN` and `LOGGED_OUT` sections, `[HTML]` and `[HTML_SPECIAL]` conversion.
25. Cookie consent, tracking codes, alias URL rewriting, language blocks `[LANG:xx]` and `@@Text@@` tokens.
26. Late `[comment]…[/comment]` cleanup and removal of ordinary inline HTML comments.
27. Document assembly: doctype with `{DOCTYPE_LANG}`, base href, `title`, CSS files, custom head code, body tag and body JS.

The fixed `{DATE_*}` and `{TIME_*}` tags and the parametric `{DATE:…}` family run over the whole page, so date tags resolve anywhere — layout, header and footer, and content part output alike.

## Custom replacement tags

A frontend render script registers its own tags by adding key and value pairs to the global replacement list:

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

The pairs are applied with plain string replacement during the text markup layer and after the scripts, so keep the key a literal string with braces. A frontend render script lives in the active script folder and runs on every frontend request.

## Examples

Tag in a layout template:

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Section guard around an optional value:

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Tag groups

| Page | Group |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | ul/li navigation from the structure tree |
| [Site and server tags](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | embed articles and content parts |
| [Article tags](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, article summary fields |
| [Content part pagination](06-cp-paginate.md) | `{CP_PAGINATE}` and related tags |
| [Meta and head tags](07-meta.md) | page title, canonical, Open Graph, `{DOCTYPE_LANG}` |
| [Date and time](08-date-time.md) | `{DATE_*}`, `{TIME_*}`, `{DATE:…}` family |
| [Login functions](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, frontend login tags |
| [RSS](10-rss.md) | `{RSSIMG}`, feed links |
| [Functions and misc tags](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, search form, language blocks, `@@Text@@` |

## Deprecated replacement tags

The following tags still exist but render only when deprecated mode is enabled in the configuration file:

- Navigation: `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Images: `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Two further legacy behaviors do not depend on that switch: `{GT:…}` renders only when the Google translation module option is set, and legacy resized-image URLs are rewritten to the current resize path on output. Do not use deprecated tags in new templates.

## See also

- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Functions and misc tags](11-functions-misc.md)
- [Layout tags](../layout-tags/01-layout-tags.md)
