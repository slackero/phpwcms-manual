---
title: RSS
description: Documents the RSS icon replacement tag and the feed link markup for frontend templates.
sidebar_position: 10
---

# RSS

phpwcms serves feeds from its feed endpoint, and the template layer offers the RSS icon tag plus feed link markup.

## Syntax

```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Tags

| Tag | Default | Description |
| --- | ------- | ----------- |
| `{RSSIMG}` | inline SVG feed icon | Replaced by the RSS image template default. The default value is an inline SVG feed icon (`width="14" height="14"`, fill `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Text markup that becomes a link to `feeds.php?feed=<id>`; the inner text is the link label. |

## `{RSSIMG}`

```
{RSSIMG}
```

Overwrite the RSS image template default in a template default override file to place your own icon markup. `{RSSIMG}` is resolved in the late cascade block with the other global tags (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` and `{BROWSE}`), after the search form placeholders.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Feed link markup

The text markup layer converts the pattern below into a link to `feeds.php?feed=<id>`:

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

The link class comes from the `link-rss` class template default (`link-rss` by default). Feed IDs and their definitions come from the feed configuration file.

## Examples

Link a feed with the shipped icon:

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Use the text markup form inside a content part:

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Feed listing template (content part 22)

The RSS feed import content part ships its own template fields, resolved within that content part — `{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` and the entry fields inside `{ITEMS}`. They belong to the content part reference, not to the global tag cascade.

The news content part wraps its output in `[NEWS_ENTRIES]…[/NEWS_ENTRIES]` for the same reason.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` and other per-feed replacement tags from older documentation have no handler in phpwcms 2.x. Generate feed pages through the feed endpoint or a frontend render script.
- `{RSSIMG}` is also listed among the global [site and server tags](03-site.md).
- The search and browse tags share the same cascade slot; see [functions and misc tags](11-functions-misc.md).
:::

## See also

- [Site and server tags](03-site.md)
- [Functions and misc tags](11-functions-misc.md)
- [Replacement tags overview](01-overview.md)
- [RSS feed content part](../../editor/content-parts/22-rss-feed.md)
