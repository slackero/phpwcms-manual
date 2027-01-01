---
title: Contentpart alias
description: Show another content part on this page without duplicating its content.
sidebar_position: 29
---

# Contentpart alias

Use the **Contentpart alias** content part to show an existing content part on another article. It uses the same content, so changes to the original content part appear everywhere the alias is used.

![Contentpart alias settings in the article editor](/img/manual/contentpart-alias/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Alias ID | Number of the content part to show. Enter the number or use the sitemap button to select the content part. |
| Display (block) setting of contentpart alias | Checked: the original content part keeps its own display area. Unchecked: this alias content part's display area applies. |
| Spaces of contentpart alias | Checked: the original content part keeps its own spacing. Unchecked: this alias content part's spacing applies. |
| Titles of contentpart alias | Checked: the original content part keeps its own title and subtitle. Unchecked: this alias content part's title and subtitle apply. |
| Top link setting of contentpart alias | Checked: the original content part keeps its own top link setting. Unchecked: this alias content part's top link setting applies. |
| Visibility of contentpart alias | Checked: the original content part must be visible. If it is hidden, this alias content part shows nothing. |

### Take-over checkboxes

Each take-over checkbox uses the same rule:

- Checked: the original content part keeps its own value.
- Unchecked: this alias content part's value applies.

For **Visibility of contentpart alias**, checked adds a check: the original content part must be visible, or the alias shows nothing.

## Notes

:::note
The alias content part creates no content of its own. Edit the original content part to change its text or settings.
:::

:::note
When the alias has a valid target, an edit button next to **Alias ID** opens the original content part.
:::

:::note
The type of the original content part is shown next to the edit button.
:::

:::note
The alias uses the original content part's layout and settings, except for unchecked take-over values.
:::

:::note
The Alias ID selects a content part, not a whole article. Use Teaser/link article to show an article.
:::

:::note
Deleting or changing an alias does not change the original content part.
:::

:::warning
A missing, deleted, or trashed target shows nothing. A saved ID that no longer exists is cleared when you save the alias.
:::

:::warning
Do not point an alias at another alias. A chain of aliases shows no content.
:::

:::warning
If the original content part is a module part and the module is not installed, the form shows a warning.
:::

## See also

- [Teaser/link article](17-teaser-link-article.md)
- [Edit and publish an article](../articles/02-edit-and-publish.md)
- [Content parts](index.md)
