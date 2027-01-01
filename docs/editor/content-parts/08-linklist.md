---
title: "Link list"
description: "Render one entry per line as a template-driven list of links with targets and titles."
sidebar_position: 8
---

# Link list

Use the **Link list** content part to add a list of links. You enter one entry per line in plain text, with a name, a URL, and an optional tooltip title; the chosen template defines how each link is rendered.

![The Link list content part form with the Link list text area](/img/manual/linklist/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. |
| Link list | Enter one entry per line in the form `name \| link \| title`. The title is optional. |

## Line syntax

Separate the fields with a vertical bar `|`. The third field, the title, is optional.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- A line with a name, a link, and a title shows the name as the link text and the title as a tooltip.
- A line with only a URL uses the URL as both the link target and the link text.
- To add a frame target, write it as the second word of the link field, for example `https://example.org/ _blank`.

## Notes

:::note
If the title is empty, the link has no tooltip.
:::

:::note
Multiple spaces in a line are collapsed to one before saving.
:::

:::note
The frame target is taken from the second whitespace-separated word of the link field.
:::

:::note
The template controls the list wrapper and the markup of each entry. The shipped templates render an unordered list of links.
:::

:::note
The content part title and subtitle appear above the list when the template displays them.
:::

:::warning
With no entries, the list block is not output at all.
:::

## See also

- [Link & email](07-link-email.md) for one direct link or an email address
- [File list](16-filelist.md) for a list of downloads
- [Teaser/link article](17-teaser-link-article.md)
