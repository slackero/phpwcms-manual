---
title: Text formatting
description: Format text with plain text, MarkDown, Textile, BBCode, custom field render modes, language blocks and translation tokens.
sidebar_position: 1
---

# Text formatting

phpwcms formats text with plain text rules, MarkDown or Textile. Plain text supports basic BBCode tags. Custom fields choose their own render mode, and language parsing handles multi-language text.

![Plain text content part editor in the phpwcms backend](/img/manual/text-formatting/01-plaintext-editor.webp)

## Plain text content part

1. Add a **Plain text** content part to an article.
2. Select a content part template, or leave it empty to use the set default.
3. Select one of the format options: **Plain text**, **MarkDown** or **Textile**.
4. Enter the text in the editor.
5. Save the content part.

The editor syntax mode follows the selected format: plain text, Markdown or Textile.

| Format | Result |
| --- | --- |
| **Plain text** | Escapes HTML, converts single line breaks to `<br />`, makes paragraphs from blank lines and renders basic BBCode |
| **MarkDown** | Converts Markdown markup to HTML |
| **Textile** | Converts Textile markup to HTML |

The nested **List** content part (CP 100) also formats its entries as plain text. The flat template-driven **List** content part (CP 4, also labelled List) applies its selected template and only HTML-escapes its entries; it does not render BBCode.

## Basic BBCode in plain text

Plain text and nested **List** (CP 100) entries render these BBCode tags:

| Tag | Result |
| --- | --- |
| `[b]…[/b]` | Bold text |
| `[strong]…[/strong]` | Strong text |
| `[i]…[/i]` | Italic text |
| `[em]…[/em]` | Emphasis |
| `[u]…[/u]` | Underlined text |
| `[s]…[/s]` | Strikethrough text |
| `[p]…[/p]` | Paragraph |
| `[br]` | Line break |
| `[nowrap]` | Prevents line wrapping |

Example:

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

The BBCode tags work without MarkDown or Textile. In MarkDown or Textile mode the selected formatter handles the output.

## Nested lists

The **List** content part builds a nested list from plain text. Select the list type `<ul>`, `<ol>` or `<dl>`, then enter one entry per line. Leading tildes set the nesting depth.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| List type | Result |
| --- | --- |
| **Unordered list** | `<ul>` with one `<li>` per line |
| **Numbered list** | `<ol>` with one `<li>` per line |
| **Definition list** | `<dl>` with a pipe separating term and description |

Entries accept the basic BBCode tags. In a definition list, write `Term|Description` on one line.

## WYSIWYG HTML content part

The **WYSIWYG HTML** content part edits rich text in the configured editor and stores the resulting HTML as entered. The selected template controls the markup around the text and can add custom fields. Custom fields are defined in the template configuration and bound to a content part template.

## Custom field render modes

Custom fields in WYSIWYG HTML, Tabs, Images `<div>`, Images special and Custom CP content parts accept a render mode. The render mode decides how the stored value appears in the frontend.

| Render mode | Output |
| --- | --- |
| `html` | Stored markup as written |
| `markdown` | Stored value converted from Markdown |
| `plain` | Stored value escaped as plain text with line breaks converted |
| `wysiwyg` | Edited in a rich text editor in the backend and output as stored |

WYSIWYG HTML, Images `<div>` and Images special support `html`, `markdown`, `plain` and `wysiwyg`. Tabs supports `html`, `markdown` and `plain`, without `wysiwyg`. Custom CP supports `markdown`, `plain`, `html` and `wysiwyg`.

A field definition sets the render mode, for example on a textarea field. Fields without a render mode output their value HTML-escaped with line breaks converted. Option and select fields print the selected value/key and fill the option-specific conditional blocks.

| Field type | Behavior |
| --- | --- |
| Boolean | Toggles the conditional block |
| Integer, float | Prints the number |
| Textarea | Uses the render mode |
| Option, select | Prints the selected value/key and fills the block for the selected option |

## Custom CP text fields

The **Custom CP** content part renders field values through a template file. Textarea fields honor the render modes `markdown`, `plain`, `html` and `wysiwyg`. Other field types output their sanitized value:

| Field type | Output |
| --- | --- |
| Text | HTML-escaped text |
| Color, date, URL | HTML-escaped text |
| WYSIWYG or HTML textarea | Markup as stored |
| File, image | Download link or cached image URL |

Use a textarea field with a render mode when editors should write formatted text inside a structured content part.

## Backend language parsing

The setting `be_lang_parse` in **System** → **Configuration**, group **Language & charset**, selects how backend language blocks are parsed:

| Value | Meaning |
| --- | --- |
| `false` | Backend language block parsing is off; this is the default |
| `BBCode` | Backend language block parsing with BBCode-style language markup |
| `BraceCode` | Backend language block parsing with brace-style language markup |

In the current phpwcms 2.x code the setting is stored and shown in **Configuration**, but no backend text renderer reads it; the default `false` keeps backend language block parsing off. Leave it at `false` unless you run code that reads the setting.

## See also

- [Plain text content part](../../editor/content-parts/00-plaintext.md)
- [WYSIWYG HTML content part](../../editor/content-parts/03-wysiwyg-html.md)
- [List content part](../../editor/content-parts/05-list.md)
- [Functions and misc tags](../replacement-tags/11-functions-misc.md)
