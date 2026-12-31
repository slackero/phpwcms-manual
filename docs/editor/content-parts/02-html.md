---
title: "HTML"
description: "Output a raw HTML block edited in a source code editor."
sidebar_position: 2
---

# HTML

Use the **HTML** content part to place your own HTML markup on a page. You edit the markup in a source editor, and the frontend outputs it unchanged. phpwcms does not clean, reformat, or escape the markup in this content part.

![The HTML content part form with the Plain html source editor](/img/manual/html/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| Plain html | Enter the HTML markup. The field opens a code editor with HTML syntax highlighting. |

## Example

Enter markup directly in the **Plain html** field:

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

The markup is placed on the page as entered, without editor cleanup.

## Notes

- The markup is stored exactly as you type it. Line breaks, indentation, and trailing markup are preserved.
- This content part has no rich text editor, so no editor cleanup runs when you save.
- The output is not sanitized. Enter only markup you trust, and check the page after saving.
- Markup tags and replacement tags in the text are output as entered. Wrap tag-like placeholders in backticks when you document them.
- If a template is selected, its title and subtitle are shown around the markup when the template defines them.
- The editor applies HTML syntax highlighting while you type. The highlighting is an editing aid only and does not change the stored markup.
- Check the page after saving, because malformed or unbalanced tags can affect the surrounding layout.
- To edit formatted text with a rich text editor instead, use **WYSIWYG HTML**.
- To display code as code rather than render it, use **Code**.
- If you need plain text without markup, use **Plain text**.
