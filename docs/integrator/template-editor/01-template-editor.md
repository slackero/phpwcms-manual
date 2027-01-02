---
title: Template editor
description: Edit layout templates in the phpwcms backend to manage block texts, template variables, CSS, JavaScript, tracking and cookie consent.
sidebar_position: 1
---

# Template editor

The template editor edits a layout template. A layout template holds the HTML skeleton and block texts that wrap all pages using it.

![Template editor in the phpwcms backend](/img/manual/template-editor/01-editor.webp)

## Open the template editor

1. In the backend, open **Design** → **Templates**.
2. The list shows all layout templates.
3. Click a template name to edit it, or click **Create new** to add a template.
4. The editor shows the fields for the selected layout template in four tabs: **Layout** (base settings), **Blocks** (block texts), **HTML head** (head markup and JavaScript library) and **Tracking & Cookie Consent** (cookie consent templates and the consent gate for tracking codes). The matching sections below follow that order; the **Tracking** fields belong to the **Tracking & Cookie Consent** tab and are documented next to the cookie consent settings.

## Base settings

| Field | Purpose |
| --- | --- |
| **Name** | Label shown in the template list |
| **Default** | Used for structure levels without a selected template |
| **Layout** | Page layout used to assemble the blocks |
| **Template set** | Fallback templates and framework assets from `template/sets/<slug>/` |
| **Treat as OnePage template** | Links all structure levels as `#<alias>` anchors on one page |
| **Settings** | File from `template/inc_settings/template_default/` that overrides template defaults |
| **CSS file** | Multi-select of files from `template/inc_css/`; each file renders as a stylesheet link |
| **FE login url** | Redirect target for registered-only levels; `{SITE}` is replaced by the site URL |

Changing the page layout can change the available blocks. The editor shows a warning and asks for confirmation when block-relevant differences exist.

## Blocks

The editor shows one code textarea per block: header, main, left, right, footer, the error block and every custom block defined in the linked page layout.

Each block offers a file selector. The selector lists files in `template/inc_cntpart/template-sections/<dir>/`, using one directory per block such as `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` and `error/`. When a file is selected, its content replaces the textarea content.

The error block understands two sections:

| Section | Content |
| --- | --- |
| `[404]…[/404]` | Shown when a 404 was detected |
| `[404_ELSE]…[/404_ELSE]` | Shown when the page renders with no content |

## Template variables

Write layout tags and content part output tags inside the block texts. The main block tags are:

| Tag | Output |
| --- | --- |
| `{HEADER}` | Header content parts |
| `{LEFT}` | Left block content parts |
| `{CONTENT}` | Rendered article stack |
| `{RIGHT}` | Right block content parts |
| `{FOOTER}` | Footer content parts |
| `{<CUSTOMBLOCK>}` | Content parts of a custom block |

The block texts also accept navigation tags such as `{NAV_LIST_UL:…}`, site tags such as `{SITE}` and `{TEMPLATE}`, date tags, conditionals and the head injection comments. See [Layout tags](../layout-tags/01-layout-tags.md) for the complete list.

## HTML head and JavaScript

| Field | Purpose |
| --- | --- |
| **HTML head** | Markup emitted into the page head as written, such as meta tags, links and scripts |
| **JS Library** | Base JavaScript library for the template |
| **Always load** | Loads the base library on every page |
| **Use CDN** | Loads the JavaScript library from a CDN when available |
| **Js onload** | JavaScript calls merged into the DOM-ready block |
| **Load frontend.js (more for historical reasons)** | Always loads `template/inc_js/frontend.js` |

An invalid library value falls back to `jquery-3.8-migrate`.

## Tracking

The editor offers enable switches and ID fields for Google Analytics with gtag.js, Google Tag Manager and Matomo or Piwik.

| Service | Required values |
| --- | --- |
| Google Analytics | Enable switch, **Tracking ID** (legacy `UA-XXXXX-Y` placeholder), optional anonymize IP and cookie options |
| Google Tag Manager | Enable switch and container ID |
| Matomo / Piwik | Enable switch, host URL without scheme and site ID |

Tracking scripts render only when a matching ID is set.

## Cookie consent

The editor supports two consent variants. When both are enabled, version 3 takes precedence.

| Group | Settings |
| --- | --- |
| Version 2 | Message, dismiss, more and link texts, link target and theme |
| Version 3 | Enable, reload on change, button and modal texts, theme, modal layout and per-category texts |

Version 3 categories are General, Necessary, Functional, Analytics, Marketing, Social and More. Each category has an active flag, a title and a description. Translations load from `template/lib/cookieconsent3/lang/<lang>.json` with English fallback.

| Option | Purpose |
| --- | --- |
| **Deactivate tracking code without consent** | Suppresses tracking scripts until the consent cookie with the configured name and value exists. Other script rendering is not affected. |

## Save, copy and delete

1. Click **Save template** to store the layout template.
2. The editor updates the backend cache, so list views and structure forms see the change immediately.
3. Use **Copy template** to create a new template with the same settings.
4. Delete a layout template from the template list.

The template editor merges stored values with current defaults on load. New options added in a phpwcms update stay available for old templates.

## Related pages

- [Template system](../templates/01-template-system.md)
- [Page layout](../templates/02-layout-templates.md)
- [Layout tags](../layout-tags/01-layout-tags.md)
