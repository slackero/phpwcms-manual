---
title: Ext. content
description: Include the content of a local page file or a remote web address in an article.
sidebar_position: 23
---

# Ext. content

Use the **Ext. content** content part to pull the content of a file or a web address into the article. You can pick a file from the page files or enter a custom path or URL.

![Ext. content content part form](/img/manual/ext-content/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| File from structure | Use the file you picked in the file list below. |
| Custom path/file or URL | Use the path or web address typed in the text field next to the radio buttons. |
| File/URL | Text field for the custom path or web address. Enter a file path or a full URL, for example `https://example.com/page.html`. |
| Select file | File list of the available page files. Click a radio button to pick a file. Accepted files are HTML, text, template, and PHP files. |

## Configure the source

1. Choose **File from structure** to use a file from the page file list.
2. Click the radio button next to a file under **Select file**. The selected file is stored directly; the **File/URL** field is not used in this mode.
3. Or choose **Custom path/file or URL** and type a path or web address in the **File/URL** field.
4. Click **Save & close**.

## Notes

:::note
Text from a remote web address is cleaned before output. Scripts, styles, event handlers, and unknown elements are removed. Links and images keep working because relative addresses become absolute.
:::

:::note
HTML from a remote page shows only the content between the body tags, not the surrounding page.
:::

:::note
The content part has no template. The included text shows as is after cleaning.
:::

:::note
Plain text files are HTML-encoded when shown as text. Line breaks are not converted, so they collapse into a single line.
:::

:::note
HTML files show the content between the body tags. Markup without a body tag shows as it is.
:::

:::note
The content part title and subtitle show above the included content like in other content parts.
:::

:::note
Edit or replace a page file at the source. The content part does not copy the file into the article.
:::

:::tip
Add `CACHE=seconds` as a second space-separated word after a web address to store the fetched content for that many seconds, for example `https://example.com/page.html CACHE=3600`.
:::

:::tip
The content part shows the same file on every page request. Use the cache option in manual URL mode to reduce remote requests.
:::

:::warning
In **Custom path/file or URL** mode, the address is checked when you save. A malformed address or an address that does not use HTTP or HTTPS is rejected and the field is cleared. A valid address that cannot be reached is kept.
:::

:::warning
Only files inside the page files folder are accepted. A path that leaves this folder is cleared when you save.
:::

:::warning
When the installation does not allow inline PHP, local PHP files show as plain text instead of running. A warning below the file list reminds you of this.
:::

:::warning
Contact the administrator when a remote web address is rejected. The installation can block remote content.
:::

## See also

- [HTML](02-html.md)
- [Code](04-code.md)
- [Plain text](00-plaintext.md)
