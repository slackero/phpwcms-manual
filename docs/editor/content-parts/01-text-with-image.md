---
title: "Text w/image"
description: "Insert rich text with one image and choose its position, size, caption, and zoom behavior."
sidebar_position: 1
---

# Text w/image

Use the **Text w/image** content part to combine a block of rich text with one image from the file center. You choose where the image sits relative to the text, its size, and how the caption behaves. Without an image, the content part shows the text alone.

![The Text w/image content part form with text editor, image selector, and position options](/img/manual/text-with-image/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| HTML text | Enter the main text. The field uses the rich text editor you configured for your account, or its source mode. |
| Image | Choose an image from the file center with the image browser, or remove the current image. |
| Position | Select one of ten placements: top left, top center, top right, bottom left, bottom center, bottom right, float left, float right, column left, or column right. |
| Max width | Enter the maximum image width in pixels. Leave it empty to use the default content width. |
| Max height | Enter the maximum image height in pixels. Leave both size fields at 0 to scale proportionally. |
| Crop thumbnail | Turn on to crop the image to the given size instead of scaling it proportionally. |
| Click enlarge | Turn on to link the image to the original file. Requires a lightbox on the page. |
| Gallery image | Turn on to force the lightbox script for this image. This option also enables **Click enlarge**. |
| Hide caption for thumbnails | Turn on to hide the caption for this image. |
| Title | Enter the first line of the caption, in the **Caption** section. |
| Description | Enter the alternative text for the image. It is also shown as the second caption line. |
| Link | Enter a URL to wrap around the caption. |
| Target | Choose where the caption link opens: in a new window, in the parent frame, in the same window without frames, or in the same frame or window. Leave it blank for the default. |

## Image positions

- **Top** placements put the image above the text.
- **Bottom** placements put the image below the text.
- **Float** placements make the text wrap around the image on the left or right.
- **Column** placements put the image and the text side by side in two columns.

## Notes

- The ten positions map to CSS classes defined by your template. Only the chosen position block is output.
- With no image selected, the content part renders the rich text on its own.
- **Gallery image** implies **Click enlarge**, so you do not need to enable both.
- An enlarged image opens in a lightbox only when the page has an enabled lightbox script.
- If you set a maximum width and height both to 0, the image scales proportionally to fit.
- Float placements use a narrower maximum width so that wrapped text remains readable.
- **Hide caption for thumbnails** suppresses all caption output, including the **Description** text.
- The **Description** value also serves as the image alternative text for accessibility.
- **Target** applies to the **Link** value around the caption, not to the image itself.
- For image-only content parts, use **Images**, **Images &lt;div&gt;**, or **Images special**. For plain text with a single link, use **Link & email**.
