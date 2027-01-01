---
title: Site and server tags
description: Resolves installation URLs, template paths, request values and image helper output.
sidebar_position: 3
---

# Site and server tags

These tags stand for installation-wide paths and request values. They work everywhere the replacement pass runs — layout templates, content part templates and admin header/footer code.

## Syntax

```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

All are plain tags without parameters.

## Tags

| Tag | Resolves to | Description |
| --- | ----------- | ----------- |
| `{SITE}` | installation URL | Absolute installation URL, protocol aware. See [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | template path | URL path of the current template directory, for example `template/`. |
| `{PHPWCMS_URL}` | installation URL | Same value as `{SITE}`; see [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | template path | Same value as `{TEMPLATE}`. |
| `{IP}` | visitor IP | Client IP, anonymized in GDPR mode. See [GDPR mode](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | image resize path | `img/cmsimage.php` or, with URL rewriting enabled, `im`. |
| `{LAZY_LOADING}` | loading attribute string | `loading="…" decoding="async"` from the `lazy_loading` config value (`lazy`, `eager` or `auto`, default `lazy`); empty when disabled. Content parts append it to their `img` tags. |
| `{RSSIMG}` | RSS icon markup | Value of the RSS image template default, an inline SVG feed icon. |

`{RSSIMG}` belongs to the [RSS group](10-rss.md) and is listed here only for completeness.

## Examples

`{SITE}` and `{TEMPLATE}` are replaced twice so that both the final page and the text markup layer see them:

- In the main replacement pass, before navigation is rendered.
- Inside the text markup layer after content part text is parsed, so a `{SITE}` inside article text also resolves.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` runs as a single pass at the end of the replacement cascade, because content parts embed it into image tags while rendering.

## PHPWCMS_URL

`{SITE}` and `{PHPWCMS_URL}` carry the same value, but run on different stages:

| Tag | Used in | Runs for |
| --- | ------- | -------- |
| `{SITE}` | page output and the text markup layer | every frontend request |
| `{PHPWCMS_URL}` | the global replacement pass | newsletter mail text and frontend verification output |

Use `{PHPWCMS_URL}` in templates that ship both to the browser and into mail text, for example a newsletter confirmation template. Otherwise use `{SITE}`.

## GDPR mode

With GDPR mode enabled in the configuration file, `{IP}` returns an anonymized address — the second half of the address is zeroed (IPv4 `76.97.0.0` style) — instead of the raw client address. The tag resolves only inside the global replacement pass, so it is available in newsletter mail text and in frontend verification, not in the main page output.

## Tags not present in 2.x

Older releases and third party documentation list additional site tags that no longer exist. Do not use them; the table shows what replaced them:

| Removed tag | Replacement |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | plain template text; level names come from the structure, navigation from [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | not available as a replacement tag |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | not handled; use device conditionals `<!--if:…-->` or a frontend render script |
| `{PHPWCMS_DOMAIN}` | not handled |

## See also

- [Meta and head tags](07-meta.md)
- [Login functions](09-login-functions.md)
- [RSS](10-rss.md)
- [Functions and misc tags](11-functions-misc.md)
