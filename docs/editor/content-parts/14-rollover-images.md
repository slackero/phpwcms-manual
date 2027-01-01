---
title: Rollover images
description: Show a large image that changes when a visitor moves the mouse over a row of thumbnails.
sidebar_position: 14
---

# Rollover images

Use the **Rollover images** content part to show a large image with a row of small thumbnails. The first image in the list is the large view; when a visitor moves the mouse over a thumbnail, the large image changes to that image and the caption layer updates.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Rollover images content part form with image list and reference image sizes](/img/manual/rollover-images/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the template for the output. The option **default** uses the template of the active template set. |
| Plain text | Add a text that appears right of the images. Line breaks are kept. |
| Image | Select the images from the file center. Use the arrow buttons to change the order. The first image is the large view. |
| Caption | Enter one line per image. The line number matches the image number. The line is used as alt text, title and caption layer text. |
| Zoom | Open the enlarged image in a popup window when a thumbnail is clicked. |
| **Large reference image** |  |
| Max width | Set the maximum width of the large image in pixels. |
| Max height | Set the maximum height of the large image in pixels. |
| Border | Set the border width of the large image in pixels. |
| **Small reference images** |  |
| Alignment | Choose **Horizontal** to place all thumbnails in one row, or **Vertical** to place one thumbnail per row. |
| Cell position | Set the alignment of each thumbnail cell. Choose a combination of left, center or right and top, middle or bottom. |
| Block w | Set the available width for the thumbnail row in pixels. |
| Block h | Set the available height for the thumbnail row in pixels. |
| Image space | Set the spacing in pixels between the thumbnails. |
| Border | Set the border width of the thumbnails in pixels. |

## Notes

:::note
Every image, including the first one, appears as a thumbnail. Moving the mouse over a thumbnail replaces the large image.
:::

:::note
The thumbnail size is calculated from the **Block w** and **Block h** values, the **Image space** and the number of thumbnails. The result is at least 10 pixels.
:::

:::note
The large image width is capped to the width of the content area.
:::

:::note
**Zoom** opens a popup window. This content part does not use a lightbox.
:::

:::note
The caption layer shows only the first caption line.
:::

:::tip
The large image is swapped with the thumbnail shown at large size. For best quality, use images of similar size.
:::

:::tip
The **Plain text** field appears right of the image block. Keep it short so the images have room.
:::

:::tip
Change the **Alignment** to **Vertical** when you have many thumbnails and they do not fit in one row.
:::

:::warning
You need at least two images. With only one image, the thumbnail row does not appear.
:::

## See also

- [Images](09-images.md) and [Images `<div>`](10-images-div.md) for galleries with lightbox and more layout options
- [Images special](11-images-special.md)
