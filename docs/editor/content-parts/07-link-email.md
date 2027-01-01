---
title: "Link & email"
description: "Output one direct link or mailto address as a single anchor."
sidebar_position: 7
---

# Link & email

Use the **Link & email** content part to output one link on the page. The link can be an external URL or an email address, and the link text and the link target are the same value, so an external URL is shown as its own address.

![The Link & email content part form with the Direct link and Target fields](/img/manual/link-email/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select a content part template from the list, or leave it empty to use the default. This content part uses fixed output markup, so the selection does not change the result. |
| Direct link | Enter the URL or the `mailto:` email address. |
| Target | Choose where the link opens: in a new window, in the parent frame, in the same window without frames, or in the same frame or window. Leave it blank for the default. |

## Examples

Enter an email address with the `mailto:` prefix:

```text
mailto:name@example.com
```

The page shows the address without the prefix, and the link opens a mail program.

Enter an external URL:

```text
https://www.phpwcms.org/
```

The full address is shown as the link text.

## Notes

:::note
For an email address, enter `mailto:` followed by the address. The page shows the address without the `mailto:` prefix.
:::

:::note
For an external URL, the address doubles as the visible link text.
:::

:::note
The target attribute is added only when you select a target.
:::

:::note
The output is wrapped by the layout defaults of your template, so the link appears in its own block.
:::

:::note
The **Template** selection has no effect on this content part because its markup is fixed.
:::

:::tip
The link is stored as you enter it. Check the result on the page after saving.
:::

## See also

- [Link list](08-linklist.md) for several links
- [Teaser/link article](17-teaser-link-article.md) for a teaser that links to an article
- [Edit and publish an article](../articles/02-edit-and-publish.md)
