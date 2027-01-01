---
title: "Tips and tricks"
description: "Practical recipes, gotchas and troubleshooting collected from the phpwcms community and updated for phpwcms 2.x."
sidebar_position: 0
---

# Tips and tricks

This section collects practical recipes that go beyond the reference pages. The material comes from the former phpwcms community wiki, the restored documentation site and recurring answers in the support forum, rewritten and checked against phpwcms 2.x.

:::note[About this section]

Older community material was written for phpwcms 1.x: paths like `content/tmp` or `include/inc_conf`, MooTools scripts and inline PHP are outdated. Everything here uses the 2.x file layout, TinyMCE 8, template sets and the private storage directory. The [migration table](migrating-from-1x.md) maps the old locations and features to their current counterparts.

:::

## Find the right page

| Page | For | Typical questions |
| --- | --- | --- |
| [Editor tips](editor-tips.md) | Editors | Deep links to content parts, paginating and grouping content, file center images, forms, multilingual content |
| [Administrator tips](administrator-tips.md) | Administrators | Locked-out accounts, redirects and 404 pages, caching, mail and SMTP, image maintenance, robots and sitemap |
| [Integrator tips](integrator-tips.md) | Integrators and template builders | Conditional layout sections, file-based template sections, head entries, meta control, custom tags, navigation and languages |
| [Frontend script recipes](frontend-scripts.md) | Integrators | Using the shipped scripts in `disabled/`, writing custom tags and content part triggers |
| [Troubleshooting](troubleshooting.md) | Everyone | Blank pages, headers-already-sent errors, memory errors, update problems, missing images, login loops |
| [Moving from phpwcms 1.x](migrating-from-1x.md) | Upgraders | Old paths and features mapped to 2.x, deprecated tags, inline PHP, editor changes |

## How the tips are organized

- Every recipe names the backend place or file it touches.
- Code snippets are complete for phpwcms 2.x: PHP 8.5, `PHPWCMS_ROOT` guard and output escaping.
- Where a reference page already explains a mechanism in detail, the tip links to it instead of repeating it.

## Next steps

- [Editor tips](editor-tips.md)
- [Administrator tips](administrator-tips.md)
- [Integrator tips](integrator-tips.md)
- [Troubleshooting](troubleshooting.md)
