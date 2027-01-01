---
title: Page layout
description: Create and edit page layouts that control how header, main, left, right and footer blocks are assembled in the frontend.
sidebar_position: 2
---

# Page layout

A page layout controls how the frontend assembles the blocks of a page. It stores the render mode, the column style and the width, color, background and class of each block.

![Page layout list in the phpwcms backend](/img/manual/layout-templates/01-page-layout.webp)

## Open the page layout list

1. In the backend, open **Design** → **Page layout**.
2. The list shows the existing page layouts. A standard installation ships **Default Pagelayout (Default)**.
3. Click **Create new pagelayout** to add a layout, or click a layout name to edit it.

## Create a page layout

1. Click **Create new pagelayout**.
2. Enter a **Layout name**.
3. Select the **Rendering** mode: **Table**, **CSS div** or **Custom**.
4. Select the column style for table or div rendering.
5. Select the default flag when this layout should be used for layout templates without a page layout. Only one page layout carries the default flag.
6. Define custom blocks in the **Custom** field when you need block names beyond the predefined blocks.
7. Fill in the block dimensions, colors, backgrounds and classes for the blocks you use.
8. Click **Save page layout**.

## Rendering modes

| Mode | Behavior |
| --- | --- |
| **Table** | Wraps header, left, content, right and footer into a classic table structure |
| **CSS div** | Wraps the same blocks into a div-based column structure |
| **Custom** | Uses the block texts of the layout template as written; the layout template controls the markup |

Table and div modes add the classic page fields: alignment, margins, background, text and link colors, column style and block dimensions. Custom mode hides those fields.

## Blocks

All page layouts offer the fixed blocks header, main, left, right, footer, plus top space, left space, right space and bottom space for the classic render modes.

| Block field | Purpose |
| --- | --- |
| **Width** / **Height** | Block dimension in pixels or percent |
| **Color** | Background color of the block |
| **Background** | Background image of the block |
| **Class** | CSS class applied to the block wrapper |
| **Header** | Header block |
| **Footer** | Footer block |
| **Main** | Main content block |
| **Left** / **Right** | Side blocks |
| **Left space** / **Right space** | Spacer blocks in classic render modes |
| **Top space** / **Bottom space** | Top and bottom spacer blocks in classic render modes |

The classic column styles are **3 Column layout**, **2 Column layout (main column right, nav column left)**, **2 Column layout (main column left, nav column right)** and **1 Column layout**.

## Custom blocks

Enter comma-separated block names in the **Custom** field to create additional blocks for content parts.

- Block names are uppercased and spaces are normalized.
- Each name is limited to 20 characters.
- The reserved names `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` and `SYSTEM` are rejected.

A content part assigned to a custom block renders at the matching tag such as `{SIDEBAR}`.

## Page title settings

| Field | Purpose |
| --- | --- |
| **Page title** | Base title used when no level or article title overrides it |
| **Add to title** | Order of page title, level name and article name in the composed title |
| **Break** | Separator between the title parts, default space, pipe, space |

The title is composed automatically. There is no `{TITLE}` layout tag.

## Layout template tags in page layouts

The block texts of the layout template use layout tags. The main ones are:

| Tag | Content |
| --- | --- |
| `{HEADER}` | Content parts assigned to the header block |
| `{LEFT}` | Content parts assigned to the left block |
| `{CONTENT}` | Rendered article stack |
| `{RIGHT}` | Content parts assigned to the right block |
| `{FOOTER}` | Content parts assigned to the footer block |
| `{<CUSTOMBLOCK>}` | Content parts assigned to a custom block |

Each block also supports the conditional sections `[BLOCK]…[/BLOCK]` and `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Tags such as `{CONTENT_LEFT}` or `{CONTENT_TOP}` do not exist. Use the plain block names instead. The full tag reference is on the [Layout tags](../layout-tags/01-layout-tags.md) page.

## Example block text

```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Assign a page layout

1. Open **Design** → **Templates**.
2. Edit the layout template that should use the page layout.
3. Select the page layout in the **Layout** field.
4. Save the template.

A layout template stores one page layout. Several layout templates can share the same page layout.

## See also

- [Template system](01-template-system.md)
- [Template sets](03-template-sets.md)
- [Template editor](../template-editor/01-template-editor.md)
- [Layout tags](../layout-tags/01-layout-tags.md)
