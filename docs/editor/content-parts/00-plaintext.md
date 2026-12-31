---
title: "Plain text"
description: "Enter unformatted text and render it with plain text, Markdown or Textile formatting."
sidebar_position: 0
---

# Plain text

Use the **Plain text** content part to add a text block without a rich text editor. You type plain text, and phpwcms converts it to formatted HTML when the page is shown. A **Format** option decides which formatting rules apply.

![The Plain text content part form with the Format option and text area](/img/manual/plaintext/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| Format | Select how the text is converted for output: **Plain text**, **MarkDown**, or **Textile**. |
| Plain text | Enter the text. The editor uses a code-style input whose highlighting follows the selected format. |

## Formatting examples

With **Plain text** as the format, a single line break becomes a line break on the page, and a blank line starts a new paragraph. Basic BBCode is recognized:

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

With **MarkDown**, you use Markdown syntax such as headings, lists, and emphasis. With **Textile**, you use Textile syntax.

## Notes

- **Plain text** format keeps your line breaks: a single line break becomes a line break on the page, and a blank line starts a new paragraph. HTML is escaped and not interpreted.
- **Plain text** format also recognizes basic BBCode: `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]`, and `[nowrap]`.
- **MarkDown** format converts Markdown syntax such as headings, lists, and emphasis.
- **Textile** format converts Textile syntax.
- Your text is stored exactly as typed. Leading and trailing whitespace is not removed.
- You can use replacement tags in the text, for example `{TITLE}` or `{SUBTITLE}`, if the chosen template displays them. Wrap tag-like placeholders in backticks when you document them.
- If a format is not available or the stored value is invalid, the output falls back to **Plain text**.
- The editor highlighting follows the selected format, so you can spot syntax errors while typing.
- The content part title and subtitle are filled from the article content part fields, not from the text area.
- For formatted text with headings and inline styling, use the **WYSIWYG HTML** content part. For text mixed with an image, use **Text w/image**.
- For source code that must be shown exactly as typed, use **Code**.
