---
title: "List"
description: "Turn one entry per line into a simple template-driven unlinked bullet list."
sidebar_position: 5
---

# List

Use the **List** content part to add a flat bullet list. You enter one entry per line, and phpwcms renders each line as a list item through the chosen template; the list has no nesting levels and no links.

![The List content part form with the List text area](/img/manual/list/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| List (table) | Enter one list entry per line. |

## Example

Enter one entry per line in the **List (table)** field:

```text
First entry
Second entry
Third entry
```

Each line becomes one bullet item.

## Notes

:::note
Empty lines are ignored, and each line is trimmed before it is displayed. A line that contains only spaces is treated as empty and is ignored.
:::

:::note
Entries are stored and displayed as HTML-escaped text. HTML markup and replacement tags in an entry are shown literally, not processed.
:::

:::note
The template controls the list wrapper and the markup of each list item. The shipped templates wrap the entries in an unordered list.
:::

:::note
The backend labels both this content part and **List (HTML list)** as **List**. Check the form fields to tell them apart.
:::

:::note
The content part title and subtitle appear above the list when the template displays them.
:::

:::note
The order of lines in the field is the order of the items in the list.
:::

:::warning
With no entries, the list block is not output at all.
:::

:::tip
Check the list on the page after saving, because the template controls the final markup.
:::

## See also

- [List (HTML list)](06-list-ul.md) for nested lists, numbered lists, or definition lists
- [Link list](08-linklist.md) for a list of links
- [Plain text](00-plaintext.md)
