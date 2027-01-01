---
title: FAQ
description: Show one question with a formatted answer and an optional image.
sidebar_position: 33
---

# FAQ

Use the **FAQ** content part to show one question with its answer, and add one FAQ content part per question to build a list. Shipped layouts can show entries as cards or as collapsible accordions.

![FAQ settings in the article editor](/img/manual/faq/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout of the question and answer, such as cards or a collapsible accordion. |
| Question | Plain-text question. It is shown as a heading. |
| Answer | Formatted answer in the rich-text editor. |
| Image | Optional image selected from the file center. Use the delete button to remove it. |
| Size | **Max. width** and **Max. height** limit the image in pixels. **Click enlarge** links the image to a larger view. |
| Caption | Text under the image. The first line is shown as caption text. Further lines set caption link and title data. |

### Image and caption

- Select an image from the file center. The preview appears beside the caption field.
- The first caption line prints under the image.
- Further caption lines set the image link and title.
- A caption link replaces the **Click enlarge** link.

## Notes

:::note
The Question field is plain text. Use the Answer field for formatting, lists, and links.
:::

:::note
The **Template** list offers the templates of the active template set (for example `bootstrap-5:accordion.tmpl`) plus `default.tmpl`. When no template is stored, phpwcms falls back to `faq.tmpl` from the active template set, which prints the content part title and subtitle when they are filled. Only the built-in fallback and `default.tmpl` hide them.
:::

:::note
If you leave the image field empty, the FAQ entry shows only the question and answer.
:::

:::note
Shipped accordion layouts let each entry open on its own. Cards show all content at once.
:::

:::note
The template controls whether the question appears as a heading or a button.
:::

:::note
**Max. width** and **Max. height** limit the image shown with the answer.
:::

:::note
The **Answer** field accepts the same rich text formatting as other rich text fields.
:::

:::note
A link in the caption takes priority over **Click enlarge**.
:::

:::tip
Add one content part for each question. Use the same **Template** for all entries in one FAQ list.
:::

:::tip
Use the delete button next to **Image** to remove an image before you save.
:::

:::tip
Check the FAQ list on the frontend after you change the **Template** of one entry.
:::

:::tip
Keep question text short so the heading or accordion button stays readable.
:::

## See also

- [Recipe](32-recipe.md)
- [Custom CP](36-custom-cp.md)
- [Tabs](35-tabs.md)
