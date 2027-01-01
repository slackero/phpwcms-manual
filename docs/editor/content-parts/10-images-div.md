---
title: "Images <div>"
description: "Show an image gallery in a grid or slider layout with optional intro text and custom fields."
sidebar_position: 10
---

# Images &lt;div&gt;

Use the **Images `<div>`** content part to show an image gallery built from structured template sections. You can choose a grid or slider template, add an intro text above the gallery, and fill custom fields that the template defines; the content part has no position selector, so the template controls the placement.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Images div content part form with gallery options and image list](/img/manual/images-div/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the gallery template, for example a grid, card grid or slider template. The option **default** uses the template of the active template set. |
| Image alignment | Center the images horizontally, vertically, or both. The option is available only when **Max width** and **Max height** are both set. |
| Max width | Set the maximum thumbnail width in pixels. |
| Max height | Set the maximum thumbnail height in pixels. |
| Crop thumbnail | Crop thumbnails to the given size instead of scaling them proportionally. The option is available only when both sizes are set. |
| Images max. | Limit how many images are shown. Leave the field empty to show every image. |
| Select images randomly | Shuffle the images before they are shown. |
| Column | Set how many images appear per row. |
| Image space | Set the spacing value that the template uses between images. |
| Click enlarge | Link each image to a larger version. |
| Gallery image | Group the images for the lightbox. This option also turns on **Click enlarge**. |
| Hide caption for thumbnails | Do not show captions for the images. |
| Images | Select the images from the file center. Use the arrow buttons to change the order and the remove button to drop an image. |
| Caption | Enter one line per image. The line number matches the image number. Separate the parts with a pipe: `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Fill the fields that the article layout template defines for the selected template. |
| Text | Add an intro text. It appears where the template places it, usually above the gallery. |

## Notes

:::note
A caption line can set the alt text, the link target, the title and the copyright. Empty parts use the values stored for the image in the file center.
:::

:::note
When an image has no caption text, the template can show a fallback block instead.
:::

:::note
Slider templates use the **Column** and **Image space** values to build their slides and indicators.
:::

:::note
Custom fields belong to the selected template. Switch the template to see the fields that it provides.
:::

:::note
The **Text** field appears where the selected template places it. Grid templates show it above the gallery.
:::

:::warning
The gallery does not render when no template is found. Make sure that a template is available for the selected template set.
:::

:::tip
**Image alignment** and **Crop thumbnail** need both size fields. Fill in **Max width** and **Max height** first.
:::

## See also

- [Images](09-images.md) for a simple table-based gallery
- [Images special](11-images-special.md) for per-image info tabs
- [File center](../files-images/01-file-center.md)
