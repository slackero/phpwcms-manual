---
title: NAV_LIST_UL
description: Renders the structure level tree as ul/li navigation with folding, Bootstrap and article-menu variants.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` is the primary navigation replacement tag. It renders the structure level tree as `ul/li` markup. It works in layout templates, content part templates and admin header/footer code alike; you can place it as often as needed.

## Syntax

```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

All parameters are comma separated. Unset trailing parameters can be left empty (`,,`). Do not wrap class names or values in braces.

## Parameters

| # | Name | Default | Description |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(empty)* | Output variant, see the menu types table below. |
| 2 | `start_id` | `0` | Structure level ID to start from; `0` = root. |
| 3 | `max_depth` | `0` | Maximum level depth; `0` = all levels. |
| 4 | `class_path` | *(empty)* | Active path and list classes, `\|` separated: first value is the active path and active `<li>` class, the following values are the `<ul>` classes per depth (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(empty)* | Active classes, `\|` separated: first value on the active `<li>`, second on the active `<a>` (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(empty)* | Prefix for element IDs: each list gets `id="<name>_<level_id>"`, each item `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` off, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (default class prefix `nav-level-` plus depth). Values above 3 fall back to `2`, values below 0 to `0`. |
| 8 | `wrap_link_text` | *(empty)* | Link text wrapper: `prefix\|suffix` around the text inside the `<a>` element. |
| 9 | `articlemenu` | *(empty)* | Article list options, only relevant for article-menu types — see below. |

## Menu types

| Type | Behavior |
| ---- | -------- |
| *(empty)* | Plain full menu, all levels unfolded. |
| `A` | Include article titles of each level as menu items. |
| `AH` | `A`, but skip the first article (avoids doubling the parent link). |
| `B` | Bootstrap dropdown compatible `<li class="dropdown">` markup. |
| `BA` / `BAH` | Bootstrap plus articles, optionally with the first article hidden. |
| `P` | Also render a parent-level link. |
| `PB` | Parent-level link plus Bootstrap dropdown markup. |
| `PA` / `PBA` / `PBAH` | Parent variants of the article types. |
| `F` | Folded: only the active path unfolds. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Folded combined variants (fold plus articles or parent link). |
| `HCSS` / `HCSSP` | Horizontal sample CSS menu, optionally with parent link. |
| `VCSS` / `VCSSP` | Vertical sample CSS menu, optionally with parent link. |

`HCSS`, `HCSSP`, `VCSS` and `VCSSP` emit a wrapping `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` or `<div class="vcssp_menu">` scaffold (lowercased type plus `_menu`) intended as a starting point for your own CSS.

## Article menu options

The 9th parameter is used only by types containing `A`. It is pipe separated, with colon separated sub-values. The illustrative composition below shows all slots in one tag:

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Slot | Values | Purpose |
| ---- | ------ | ------- |
| 1 | integer start depth | Article menu renders from this recursion depth onward; empty or `0` renders at every depth. |
| 2 | `W×H[×1]` | Article summary image size; the trailing `×1` enables cropping. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Text source: summary description, article menutitle or teaser text; the link text falls back to the article title when no menutitle is set. Positive `N` = word limit, negative `N` = character limit. |
| 4 | `inside` | Render the summary span inside the link instead of after it. |
| 5 | HTML | Custom wrap template for the summary with `[%IMAGE%]`, `[%IMAGE_NAME%]` and `[%TEXT%]` placeholders; default is `<span class="amenu-extended">…</span>`. |

## Output

The renderer produces nested `<ul>` elements, one class per depth (`nav-level-<depth>` naming when `wrap_ul_div` is `3`), with the active path marked by the classes from parameters 4 and 5. Article entries reuse the summary image and teaser text configured in the article menu options.

Typical layout template usage:

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Examples

Full unfolded menu starting at the root, two levels deep:

```
{NAV_LIST_UL:,0,2}
```

Folded menu with an active path class and an active link class:

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Bootstrap dropdown with article titles and summary images:

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
Deprecated navigation tags — `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` and `{NAV_TABLE_COLUMN}` — still exist but render only when deprecated mode is enabled in the configuration file. Do not use them in new templates.
:::

:::note
The felogin logout link appears as a virtual last level in navigation when the logout link is configured in the login INI file; the navigation renderer picks it up as a normal entry.
:::

## See also

- [Replacement tags overview](01-overview.md)
- [Site and server tags](03-site.md)
- [Functions and misc tags](11-functions-misc.md)
- [Layout tags](../layout-tags/01-layout-tags.md)
