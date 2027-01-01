---
title: Tabs
description: Show titled tabs or accordion sections inside one content part, or group several content parts.
sidebar_position: 35
---

# Tabs

Use the **Tabs** content part to show several titled sections that switch without reloading the page, for product details, instructions, or questions. You can also group separate content parts into a tab or accordion block.

![Tabs content part settings in the article editor](/img/manual/tabs/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout of the tab block, such as tabs or an accordion. |
| Disable WYSIWYG editor | Use a plain text field for tab bodies instead of the rich-text editor. |
| Add tab | Adds a new tab to the list. Drag the handle to reorder tabs. Use the trash button to delete a tab. |
| Tab | Title shown on the tab or accordion heading. |
| Headline | Optional heading above the tab body. |
| Link | Optional read-more link for the tab. |
| Text (multi-line) | Body of the tab. The label is **WYSIWYG HTML** when **Disable WYSIWYG editor** is checked, and **Text (multi-line)** when the editor is enabled. |
| Eye button | Shows or hides the tab in the frontend. A hidden tab keeps its content. |
| Custom fields | Extra fields defined by the selected template appear for each tab. |

## Notes

:::note
Tab text is included in the article search.
:::

:::note
The active eye button shows the tab. A crossed-out eye hides the tab without deleting its content.
:::

:::note
Add a **Headline** when the tab body needs its own heading. This heading is separate from the tab title.
:::

:::note
A **Link** adds a read-more link to the tab. It does not replace the tab body.
:::

:::note
Custom fields appear only when the selected template defines them. The field labels come from the template definition.
:::

:::note
Tab titles and custom text accept `@@...@@` language tags. phpwcms replaces them with the translation for the visitor's language.
:::

## Group content parts with Subsection

Use the **Subsection** setting in the common content part settings to combine several content parts into one tab or accordion block.

1. Set **Display** of each content part to the same area, usually **Main column**.
2. Set **Subsection** to **Tabs** or **Group (accordion)**.
3. Enter the same **Number** for all content parts that belong together.
4. Enter a **Subsection title** when the block needs a heading.
5. Save the content parts. They appear together in one block in the order of the article.

Content parts with different **Number** values form separate tab or accordion blocks.

## See also

- [FAQ](33-faq.md)
- [Languages](../languages/01-languages.md)
- [Edit and publish an article](../articles/02-edit-and-publish.md)
