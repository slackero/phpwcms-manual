---
title: Images
description: Place a gallery of images from the file center in columns with captions, zoom and a lightbox.
sidebar_position: 9
---

# Images

Use the **Images** content part to show a gallery of images from the file center. You choose the images, arrange them in columns, add one caption line per image, and can enlarge images on click in a popup or lightbox and crop thumbnails to a fixed size.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Images content part form with image list and gallery options](/img/manual/images/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the gallery template. The option **default** uses the template of the active template set. |
| Images | Select the images from the file center. Use the arrow buttons to change the order and the remove button to drop an image. The list order is the display order. |
| Position | Place the gallery at the top left, top center, top right, bottom left, bottom center, bottom right, float left or float right of the article flow. |
| Table | Output the images in an HTML table instead of `div` wrappers. Turn this on when you need a table layout. |
| Max width | Set the maximum thumbnail width in pixels. |
| Max height | Set the maximum thumbnail height in pixels. |
| Crop thumbnail | Crop thumbnails to the given size instead of scaling them proportionally. |
| Images max. | Show only the first images of the list. Choose **All** to show every image. |
| Select images randomly | Shuffle the images before they are shown. Combine it with **Images max.** for a random teaser. |
| Column | Set how many images appear per row. |
| Image space | Set the spacing in pixels between the image columns in table mode. |
| Click enlarge | Link each thumbnail to a larger version of the image. |
| Gallery image | Group the images for the lightbox. This option also turns on **Click enlarge**. |
| Hide caption for thumbnails | Do not show captions below the thumbnails. |
| Caption | Enter one line per image. The line number matches the image number. Separate the parts with a pipe: `caption \| alt \| link target \| title \| copyright`. |

## Notes

:::note
The images appear in the same order as in the **Images** list.
:::

:::note
When **Gallery image** is on, all images of the content part open in one lightbox group.
:::

:::note
**Max width** and **Max height** set the thumbnail size. The original image stays unchanged in the file center.
:::

:::note
**Click enlarge** without **Gallery image** opens the enlarged image in a popup window.
:::

:::note
**Gallery image** opens the enlarged image in a lightbox and lets visitors move between all images of the gallery.
:::

:::tip
**Images max.** and **Select images randomly** work together. For example, select 20 images, turn on **Select images randomly**, and set **Images max.** to 3 to show 3 random images.
:::

:::tip
**Image space** only affects the spacing when **Table** is on. Without **Table**, the template controls the spacing.
:::

:::warning
If a caption line contains a link target, clicking the image opens that link instead of the enlarged image.
:::

:::warning
**Select images randomly** runs each time the page is loaded. The order can change between visits.
:::

## See also

- [Images `<div>`](10-images-div.md) and [Images special](11-images-special.md) for galleries with more layout options
- [Rollover images](14-rollover-images.md)
- [File center](../files-images/01-file-center.md)
