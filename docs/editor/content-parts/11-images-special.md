---
title: Images special
description: Show a gallery where each image has its own thumbnail, zoom image, caption, info text and URL.
sidebar_position: 11
---

# Images special

Use the **Images special** content part to show a gallery where each image is an entry with its own settings. Every entry can have a separate thumbnail image and zoom image, a caption, an info text, a URL and custom fields, so you can show one file as the small preview and another file as the enlarged view.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Images special content part form with global options and image entries](/img/manual/images-special/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the gallery template. The option **default** uses the template of the active template set. |
| Image alignment | Center the images horizontally, vertically, or both. The option is available only when the thumbnail size is set. |
| Column | Set how many images appear per row. |
| Image space | Set the spacing value that the template uses between images. |
| Thumbnail Width | Set the width of the small view in pixels. |
| Thumbnail Height | Set the height of the small view in pixels. |
| Thumbnail Crop | Crop the thumbnail to the given size instead of scaling it proportionally. |
| Zoom Width | Set the width of the enlarged view in pixels. |
| Zoom Height | Set the height of the enlarged view in pixels. |
| Zoom Crop image | Crop the enlarged view to the given size instead of scaling it proportionally. |
| Click enlarge | Link each thumbnail to its enlarged view. |
| Gallery image | Group the images for the lightbox. This option also turns on **Click enlarge**. |
| Hide caption for thumbnails | Do not show captions for the thumbnails. |
| Effect 1 | Enable the first optional template effect block. |
| Effect 2 | Enable the second optional template effect block. |
| Effect 3 | Enable the third optional template effect block. |
| Thumbnail | Select the image shown as the small view. An entry without a thumbnail is not shown. |
| Zoomed view | Select the image shown as the enlarged view. If you leave it empty, the thumbnail file is used. |
| Caption | Enter the caption line with pipe-separated parts: `caption \| alt \| link target \| title \| copyright`. Empty parts use the file center values of the thumbnail image. |
| Info text | Add a text for this image. It appears below or beside the image where the template places it. |
| URL | Enter a website address for this image. Add a target as a second word to set where the link opens. |
| Custom fields | Fill the fields that the article layout template defines for the selected template. |
| Active | Turn an entry off to hide it without deleting it. |
| HTML editor | Add a text that fills the template's main text area. |

## Notes

:::note
The thumbnail and the zoomed view are independent files. You can show a small preview and a different, larger file on click.
:::

:::note
The three effect switches only work when the selected template contains a matching effect block.
:::

:::tip
To make the image clickable, set the link target in the **Caption** line. The **URL** field is available to the template as a link and does not wrap the image itself.
:::

:::warning
An entry with **Active** off stays in the backend but is not shown on the website.
:::

:::warning
The gallery does not render when no template is found.
:::

## See also

- [Images `<div>`](10-images-div.md) for a standard gallery
- [Images](09-images.md) for the classic table gallery
- [File center](../files-images/01-file-center.md)
