---
title: Template system
description: Learn how phpwcms assembles frontend pages from layout templates, page layouts, template sets and content part templates.
sidebar_position: 1
---

# Template system

phpwcms separates page layout from content. Every frontend page is assembled from a layout template, a page layout and the templates of the content parts on the page.

![Template overview in the phpwcms backend](/img/manual/template-system/01-templates.webp)

## Building blocks

| Piece | Purpose | Managed in |
| --- | --- | --- |
| Layout template | Holds the HTML skeleton, block texts, CSS, JavaScript and tracking settings | **Design** → **Templates** |
| Page layout | Defines how blocks are assembled and how wide or styled each block is | **Design** → **Page layout** |
| Template set | Provides fallback templates and framework CSS/JS for a whole layout template | **Template set** selector in the layout template |
| Content part template | Controls the markup of one content part | Template selector in the content part dialog |

Both a layout template and a page layout are required. If no page layout exists, the frontend cannot assemble the page.

## How a page is assembled

1. The structure level opens an article.
2. The layout template supplies the block texts for header, main, left, right, footer, custom blocks and the error block.
3. The block texts contain layout tags such as `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` and `{FOOTER}`.
4. Content parts assigned to a block land at the matching tag.
5. Each content part renders through its selected content part template.
6. The page layout decides the render mode and the block dimensions around the block texts.

Content part block assignment uses the block selector in the content part dialog. The reserved names `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` and `SYSTEM` cannot be used as custom block names.

## Layout template and page layout

The layout template holds editable block texts. You write the HTML head extensions and the content of the header, main, left, right, footer and error blocks in the template editor.

The page layout holds the assembly rules. It selects custom, table or div rendering and stores widths, colors, backgrounds and classes per block. In the custom render mode, block texts are output as written. In table and div modes, the page layout wraps the blocks into a fixed column structure.

## Where templates live

All templates live under the `template/` directory of the installation:

| Location | Content |
| --- | --- |
| `template/sets/<slug>/` | Self-contained template sets with `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` and optional `module/` |
| `template/inc_cntpart/<type>/` | Site content part templates; files here win over set files |
| `template/inc_settings/template_default/` | Overwrite files for template defaults |
| `template/inc_cntpart/template-sections/` | Text files that can replace block texts in the layout template |
| `template/inc_css/` | Stylesheets selectable in the layout template |
| `template/inc_js/` | Site-specific frontend scripts |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Frontend hook scripts |
| `template/lib/` | Bundled libraries for template markup |

Site directories such as `template/inc_cntpart/` and `template/inc_settings/template_default/` stay outside the template sets. Your customizations survive set updates.

## Template sets and fallbacks

Each layout template selects one template set. The set supplies framework assets and fallback templates for content parts that have no explicit template.

The fallback order for a content part template is:

1. The selected template: a set-qualified name `<set>:<name>` resolves to that set's `custom/cntpart/<type>/<name>`. An unqualified name resolves to `template/inc_cntpart/<type>/<name>`, then to the active set's `custom/cntpart/<type>/<name>`.
2. The active set fallback `custom/tmpl/<name>.tmpl`, then `tmpl/<name>.tmpl`.
3. The legacy set fallback `sets/legacy/custom/tmpl/<name>.tmpl`, then `sets/legacy/tmpl/<name>.tmpl`.
4. The built-in minimal markup of the renderer, when one exists.

If a structure level has no layout template assigned, the template flagged as default is used. If the layout template references no page layout, the page layout flagged as default is used.

## Default template set

The default set is `bootstrap-5`. It bundles Bootstrap 5 and Bootstrap Icons and ships fallback templates for all content parts.

The `legacy` set contains the original fallback templates without framework assets. Existing layout templates without a selected set resolve to `legacy`.

Fresh installations create layout templates from the page layout presets of the selected sets during setup. The presets `Full width`, `Left sidebar` and `Right sidebar` cover the common layouts.

## Check the assignment of a page

1. Open **Design** → **Page layout** and verify that a default page layout exists.
2. Open **Design** → **Templates** and select the layout template.
3. Check the **Layout** and **Template set** fields.
4. Open the structure level and check the selected template.
5. Open an article and verify the block and template of each content part.

## Related pages

- [Page layout](02-layout-templates.md)
- [Template sets](03-template-sets.md)
- [Template defaults](04-template-defaults.md) — `$template_default`, overwrite files and the settings array
- [Template editor](../template-editor/01-template-editor.md)
- [Layout tags](../layout-tags/01-layout-tags.md)
