---
title: "Code"
description: "Publish source code snippets escaped for display as code."
sidebar_position: 4
---

# Code

Use the **Code** content part to show source code as source code: phpwcms escapes the text and displays it inside a code block. The snippet is never executed, and markers such as replacement tags are shown literally.

![The Code content part form with the code source editor](/img/manual/code/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| Code | Enter the source code. The field opens a code editor with PHP syntax highlighting. |

## Example

Enter the snippet directly in the **Code** field:

```php
<?php
echo "Hello world";
?>
```

The snippet is displayed as typed and is not executed.

## Notes

:::note
The code is stored without trimming. Leading blank lines in the snippet survive.
:::

:::note
HTML characters such as `<`, `>`, and `&` are escaped, so the markup is displayed instead of interpreted.
:::

:::note
Spaces are preserved, and each tab is shown as four spaces.
:::

:::note
Square and curly brackets are turned into HTML entities, so replacement tag syntax in the snippet is shown literally and never processed.
:::

:::note
If the template does not wrap the code in a `<pre>` element, line breaks are converted to HTML line breaks.
:::

:::note
The syntax highlighting in the editor follows PHP syntax. It is an editing aid only and does not affect the stored text.
:::

:::note
The content part title and subtitle appear above the code block when the template displays them.
:::

:::note
Long lines are not wrapped unless the template provides wrapping.
:::

:::tip
Check the page after saving to confirm that the code block sits in the intended layout.
:::

## See also

- [HTML](02-html.md) and [WYSIWYG HTML](03-wysiwyg-html.md) to render markup instead of showing it
- [Plain text](00-plaintext.md) for unformatted text without a code block
