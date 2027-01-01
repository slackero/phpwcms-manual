---
title: Date and time
description: Documents the fixed and parametric date and time replacement tags and their formatting options.
sidebar_position: 8
---

# Date and time

Two groups of date tags exist: fixed tags that take their format from the configuration, and parametric tags that name the PHP `date()` format right inside the tag.

## Syntax

```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Fixed tags

| Tag | Default format | Description |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Current date, verbose (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Current date, medium (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Current date. |
| `{DATE_ARTICLE}` | `Y/m/d` | Date of the shown article, formatted with the article date template default. |
| `{TIME_LONG}` | `H:i:s` | Current time with seconds. |
| `{TIME_SHORT}` | `H:i` | Current time. |
| `{TIME_ARTICLE}` | `H:i` (short time format) | Time of the shown article. |

The fixed date tags format with the date template defaults, so the date language setting localizes month and day names. All values default from the configuration; in the template defaults you configure the language key and the format strings.

## Parametric tags

The parametric date pass runs over the assembled page after article rendering and per entry inside article list templates, replacing:

| Tag | Date used |
| --- | --------- |
| `{DATE:format}` | Article date in article view, current time otherwise. |
| `{NOW:format}` | Always the current time. |
| `{LIVEDATE:format}` | Article live date. `[LIVEDATE]…[/LIVEDATE]` content stays only when set. |
| `{KILLDATE:format}` | Article kill date. `[KILLDATE]…[/KILLDATE]` content stays only when set. |

Outside article detail view the pass uses the current time for all four values, so `{LIVEDATE:…}` and `{KILLDATE:…}` render the current time there.

The format follows PHP `date()` codes.

### lang parameter

```
{DATE:j. F Y lang=de}
```

When the tag ends with ` lang=<two letters>`, the renderer switches to localized weekday and month names for that language. Shipped date language files cover the phpwcms languages, with aliases `cz` to `cs`, `se` to `sv`, `vn` to `vi`, `el` to `gr`, `uk` to `ua`, `zh` to `zh-cn` and `in` to `id`. An empty language uses `{DOCTYPE_LANG}`.

Without the `lang` parameter, weekday and month format letters still localize automatically when the document language is not `en` and the format contains `M`, `F`, `D` or `l`; otherwise the plain `date()` format runs.

### set option

```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

The date callbacks accept a trailing ` set=` in the format part: a numeric value is the direct timestamp, a string is parsed to a timestamp. Without it the tag uses the article date.

## GMDATE variant

One more parametric pair applies only to newsletter mail text and frontend verification, not to normal pages:

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` takes a timestamp or a date string; `{GMDATE:…}` renders UTC. Use the `{DATE:…}` family above on normal pages.

## SORTDATE

The news content part adds `{SORTDATE:format}` inside its entry templates, bound to the entry's sort date — a content part scoped tag. The tag resolves through the same date callbacks as above.

## Examples

```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- Older documentation lists `{DATE_M_<format>}` and similar month variants; no such handler exists in phpwcms 2.x. Use `{DATE:format lang=xx}` to get localized output.
- `{DOCTYPE_LANG}` sets the default document language for date localization; see [meta and head tags](07-meta.md).
- The article dates that feed the parametric tags are described in [article tags](05-article.md).
:::

## See also

- [Article tags](05-article.md)
- [Meta and head tags](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
