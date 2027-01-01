---
title: "List (HTML list)"
description: "Build nested ul, ol, or dl lists from tilde indent markers in plain text."
sidebar_position: 6
---

# List (HTML list)

Use the **List (HTML list)** content part to build a nested list from plain text. You enter one entry per line, and leading tildes mark the nesting depth; you also choose whether the list is unordered, numbered, or a definition list.

![The List (HTML list) content part form with list type options and text area](/img/manual/list-ul/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| List type | Select the output element: an unordered list, a numbered list, or a definition list. |
| List | Enter one entry per line. Use one tilde for the first level, two tildes for the second level, and so on. For a definition list, separate the term and the description with a vertical bar. |

## Example

Enter the list in the **List** field:

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

The two leading tildes produce an indented sublist.

For a definition list, write each entry as a term and a description:

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Notes

:::note
The first line starts with one tilde. Each extra tilde adds one level of nesting.
:::

:::note
The form hint reads: `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
If a line has no leading tilde, phpwcms adds one automatically.
:::

:::note
The **List** field accepts basic BBCode such as `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, and `[nowrap]`, and keeps single line breaks.
:::

:::note
For a definition list, a line without a vertical bar shows only the term.
:::

:::note
The output markup is fixed, and this content part has no template selection.
:::

:::warning
With no tilde anywhere in the text, the content is shown as plain escaped text instead of a list.
:::

## See also

- [List](05-list.md) for a flat bullet list with template-defined item markup
- [Link list](08-linklist.md) for a list of links
- [Plain text](00-plaintext.md)
