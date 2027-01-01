---
title: "WYSIWYG HTML"
description: "Edit formatted rich text with the configured WYSIWYG editor and optional custom fields."
sidebar_position: 3
---

# WYSIWYG HTML

Use the **WYSIWYG HTML** content part to add formatted text with the rich text editor configured for your account. The editor produces HTML, which phpwcms stores and outputs as entered; depending on the chosen template, the form can show extra custom fields for structured content.

![The WYSIWYG HTML content part form with the rich text editor and optional custom fields](/img/manual/wysiwyg-html/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. Changing it reloads the form when the template has custom fields. |
| HTML text | Enter the main content with your configured rich text editor. |
| Custom fields | Optional fields defined by the template, such as text inputs, text areas, drop-down lists, checkboxes, or numeric fields. Their labels and options come from the template. |

## Custom fields

- A custom field can be a single line of text, a multi-line text area, a selection from a list, a number, or a yes/no switch.
- The template defines which custom fields appear in the form and how each value is shown on the page.
- A text area custom field can use your rich text editor or stay as plain text, depending on the template.
- A custom field can be shown as plain text, Markdown, HTML, or with the rich text editor.
- Values in a selection field come from a fixed list defined by the template.

## Notes

:::note
The editor you see depends on your backend user setting: TinyMCE, CKEditor, or a plain text input.
:::

:::note
On save, trailing empty editor markup is removed. Empty tags that carry a class, ID, or style are kept, so icons and spacers survive.
:::

:::note
Custom fields appear only when a template defines them for this content part.
:::

:::note
If you change the template, entered custom values remain in the form as hidden fields when their definition moves to another template.
:::

:::note
Your editor content is stored as entered, including line breaks.
:::

:::note
The content part title and subtitle appear above the text when the template displays them.
:::

:::note
If a custom field is a selection field, its options are fixed by the template. You can only choose from the list shown.
:::

:::note
If a custom field has a default value, the form shows that value until you change it.
:::

:::note
The editor height is fixed, and longer text scrolls inside the editor area.
:::

:::tip
You can leave optional custom fields empty. The template decides whether and how an empty field is shown.
:::

:::tip
You can paste formatted content from other programs. Review the result, because the editor may keep or drop some formatting.
:::

## See also

- [HTML](02-html.md) for raw markup
- [Plain text](00-plaintext.md) for unformatted text
- [Text w/image](01-text-with-image.md) for text with an image
- [Profile](../profile/01-profile.md) for your backend user editor setting
