---
title: Meta and head tags
description: Explains how phpwcms fills page title, description, keywords, canonical links, Open Graph and other head values.
sidebar_position: 7
---

# Meta and head tags

phpwcms builds the head of the document automatically: doctype and document language, content type, base href, page title, description, keywords, canonical link and social sharing meta. You add to it with head entries registered by a frontend render script, or with custom code in a template's head fields.

## Syntax

```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` is the only replacement tag in this group. The other head values are produced from the article, level and configuration settings described below.

## Document language

The `lang` attribute of the `html` element comes from the doctype language setting. The placeholder `{DOCTYPE_LANG}` sits inside the doctype template string and receives the two letter code of the frontend language (for example `en`, `de`). With `use_content_lang` enabled, a structure level language overrides the default, so a translated subtree serves a matching `lang` attribute. The same value feeds `og:locale` and the localized [date tags](08-date-time.md).

The XHTML doctypes (modes 1 and 2) additionally emit `xml:lang`; the HTML 4.01 and HTML5 forms emit `lang` only.

## Page title

phpwcms writes the page title into the `title` element. The value builds from three parts — layout title, structure level name and article title — merged in the order configured by `layout_title_order` (default `0`: layout title, level, article), joined by `layout_title_spacer` (default ` | `). Orders `1` to `14` produce other combinations up to a single part; empty parts drop out and duplicates collapse.

A custom title wins over the composed one: the article page title for the article, the level page title for the level. Replacement tag pairs inside the page title get cleaned before output — `{TAG}…{/TAG}` pairs are replaced by their inner content — so stray tags never leak into the title.

| Source | Priority |
| ------ | -------- |
| Article page title field | 1 — article detail view |
| Level page title field | 2 — level view and list mode |
| Composed title from layout, level and article | 3 — fallback |

## Description and keywords

| Value | Source | Behavior |
| ----- | ------ | -------- |
| `description` | Description field of the shown article | Added when the article defines one; feeds `og:description`. |
| `description` | Info text of the current level | Fallback when the page has no description yet and the level carries an info text. |
| `keywords` | Article keywords plus level keywords | Merged, `*CSS-…*` class keywords filtered out, added as one `keywords` meta when none was defined. |

Automatic description and keywords are added to the custom head block only when no `description` or `keywords` meta was set earlier — a template or a frontend render script can set the same entry earlier to keep its own value.

Robots: when the article meta defines `noindex` or `nofollow`, phpwcms emits a `robots` meta element and the matching `X-Robots-Tag` HTTP header.

## Canonical link

The canonical link resolves in this order:

| Source | Field or setting | Behavior |
| ------ | ---------------- | -------- |
| Article custom canonical | Article canonical field | Replaces any other canonical. |
| Level custom canonical | Level canonical field | Relative values resolve against the installation URL; a value starting `{SITE}` expands to the installation URL first. |
| Auto canonical | default, unless `canonical_off` | Points at the article alias, or at the level alias when the level shows exactly one article. |
| Off | `canonical_off` setting | No canonical link. |

With `force301_2struct` enabled, the auto canonical turns into a real 301 redirect to the level alias where the redirect is allowed. A level can exclude itself from the redirect, and POST requests and content-part-paginated views keep their URL. The level redirect to its alias runs earlier for plain level URLs (`force301_2struct`) and for article URLs with alias (`force301_id2alias`).

## Open Graph and social sharing

When social link rendering is enabled and the page allows sharing (per level or article), the renderer adds:

| Meta | Value |
| ---- | ----- |
| `og:type` | `website` on level pages, `article` on article pages. |
| `og:title` | Sanitized Open Graph title — article title, level name or layout title, with `{TAG}…{/TAG}` pairs cleaned. |
| `og:url` | Page URL without the GET values `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` and `subscribe`. |
| `og:site_name` | Layout title when set. |
| `og:locale` | Locale set by a frontend script, otherwise the canonical locale of `{DOCTYPE_LANG}` with the default language and `en` as fallbacks. |
| `og:description` | Article description when set. |
| `og:image` | Shop, news or article image in the configured Open Graph image size (default `1200x630x0`; `1200x630x1` is used only when the setting is empty), else the default Open Graph image when present. |

Twitter and X Cards: `twitter:card` defaults to `summary_large_image` when the page has an image, else `summary`. A template comment `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` or `<!--TWITTER:app-->` overrides it, as does the `twitter:card` value set by a frontend script. `twitter:site` comes from the configured Twitter site value; `twitter:creator` comes from the article author name when it starts with `@`.

## Generator meta

The `generator` meta element and the `X-phpwcms-Release` header render unless the generator is disabled in the configuration or the installation runs whitelabeled.

## Base href and viewport

phpwcms adds a base element when `base_href` is set (`true` uses the installation URL; a path uses that path), and a `viewport` meta from the `viewport` setting. The doctype pass also writes the content type meta from the installation charset, or the HTML5 short form `<meta charset="…">` in doctype mode 3 (`<!DOCTYPE html>`).

## Adding meta from scripts

Frontend render scripts register additional head entries with `set_meta($name, $content, $type, $return, $allow_multiple)`:

| Value | Default | Description |
| ----- | ------- | ----------- |
| Name or property | — | Meta name (`description`) or property (`og:image`). |
| Content | — | Value, HTML escaped on output. |
| Attribute type | `name` | `name`, `property`, `itemprop`, `http-equiv` or any attribute name. |
| Return markup | off | On, returns the built meta string instead of registering it in head code. |
| Allow multiple | off | On, appends instead of overwriting — used for several `og:image` values. |

## Examples

```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Custom head entries are inserted as written and are not passed through the replacement pass. Write a full URL for an `og:image` entry, for example `https://example.com/images/share.png`; a `{SITE}` tag inside head code stays literal.

:::note
- `{DOCTYPE_LANG}` also selects localized month and day names in the [date tags](08-date-time.md).
- `{SITE}` inside a canonical value expands to the installation URL; see [site and server tags](03-site.md).
- A value starting with `{SITE}` in a login form URL expands the same way; see [login functions](09-login-functions.md).
:::

## See also

- [Site and server tags](03-site.md)
- [Article tags](05-article.md)
- [Date and time](08-date-time.md)
- [Login functions](09-login-functions.md)
