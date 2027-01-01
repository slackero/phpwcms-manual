---
title: SEO settings
description: Configure URL rewriting, aliases, canonical links, social sharing, and sitemap settings in phpwcms.
sidebar_position: 1
---

# SEO settings

Search engine settings combine site-wide configuration values with per-page fields on structure levels and articles. Edit site-wide values in **System → Configuration** under the **URLs & aliases** group. Edit per-page values in the structure level form and the article form.

![The URLs & aliases settings group in the Configuration page](/img/manual/seo-settings/01-urls-aliases.webp)

## URLs and aliases

Open **System → Configuration** and expand **URLs & aliases**:

| Setting | Default | Effect |
| --- | --- | --- |
| `rewrite_url` | `1` | Enables rewritten URLs. Requires matching web server rewrite rules. |
| `rewrite_ext` | `.html` | URL suffix. A value of `/` produces URLs that end with a slash. |
| `alias_allow_slash` | `1` | Allows `/` inside structure and article aliases. |
| `alias_allow_utf8` | `1` | Keeps UTF-8 special characters in aliases. The character set must be UTF-8. |
| `alias_auto_path` | `0` | Builds aliases from the structure path, for example `folder/folder/article`. Requires `alias_allow_slash`. |
| `allow_empty_alias` | `false` | When `true`, leaves the alias empty when the field is left empty. |
| `force301_id2alias` | `false` | Redirects requests by article or structure ID to the alias. |
| `force301_2struct` | `false` | Redirects to the structure level when the level contains exactly one article. |
| `remove_empty_get_vars` | `true` | Removes empty GET parameters from URLs. |
| `disable_next_prev` | `false` | Suppresses the previous and next link tags from content part pagination. |

Change the values and click **Save values**. URL rewriting needs rewrite rules on the web server. Ask your hosting provider when rewritten URLs do not resolve.

`log_404error` (default `false`) logs 404 hits so you can create redirects from them. It is in the **Content defaults** group, not in **URLs & aliases**. `reserved_alias` (default empty) lists alias names that may never be used and belongs to the **Other settings** group.

## Rebuild aliases

1. Open **Admin → Alias**.
2. Choose whether to keep the current alias segment or regenerate it from the category name or article title.
3. Keep **Store 301 redirects from the old aliases** enabled to keep old URLs working.
4. Submit the form.
5. Review the preview window.
6. Confirm the preview within 15 minutes.

The preview is renewed when aliases changed in the meantime. Old redirect entries are never overwritten. Trashed items and the start page are skipped.

## Per-page SEO fields

Structure levels and articles carry their own SEO fields. Open the level form or the article form in the backend to edit them.

| Page | Fields | Result |
| --- | --- | --- |
| Structure level | Category title, alternative title, info text, keywords, page title, alias, canonical URL | Meta description, keywords, page title, canonical link, and URL for the level. |
| Article | Article title, description, keywords, alias, canonical URL, OpenGraph switch | Meta description, keywords, canonical link, social data, and URL for the article. |

Set an explicit canonical URL on the level or article to override the generated canonical link. A value on the article overrides the level value. Enable the site-wide canonical switch in the **URLs & aliases** group to turn canonical tags off.

## Social sharing

| Setting | Default | Effect |
| --- | --- | --- |
| `set_sociallink` | per type | Sets the default social sharing state for articles, structure levels, news, and shop entries. The render switch turns OpenGraph output on or off. |
| `opengraph_imagesize` | `1200x630x0` | Size of the generated share image. |
| `twitter_site` | empty | Website account handle for the Twitter site tag. |

The per-article and per-level OpenGraph switch overrides the defaults. The share image uses the first social image of the article or level.

## Sitemap and crawler files

- The sitemap is generated at `sitemap.php` in the document root. Add its URL to your robots.txt or your search console.
- A level or article is listed in the sitemap only when its **Sitemap** checkbox is set.
- The sitemap output is cached for 12 hours in the private storage cache folder. Delete that file to regenerate it immediately.
- Custom sitemap entries use the provided sitemap templates in the configuration directory.
- The shipped crawler files in the document root are plain files. `example.robots.txt` is an example to copy as `robots.txt`, while `ai.txt` and `llms.txt` are active files. Adapt them for your domain.

:::warning
`alias_auto_path` rebuilds subtree aliases when you rename or move a level.
:::

:::note
- Use **Admin → Link & Redirect** to manage redirect entries and 404 redirects.
- Search engine referrer logging is a separate configuration switch. Bot user agents do not start sessions.
:::

:::tip
Test a rewrite change on one URL before you rebuild all aliases.
:::

## See also

- [SEO Log](../modules/02-seolog.md)
- [Create an article](../../editor/articles/01-create-article.md)
- [Structure tree](../../editor/structure/01-structure-tree.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
