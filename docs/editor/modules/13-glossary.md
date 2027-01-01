---
title: Glossary
description: Manage glossary terms and show them as highlighted keywords and a glossary content part on the frontend.
sidebar_position: 13
---

# Glossary

The Glossary module stores term definitions and turns explicit glossary tags in frontend content into tooltips. It also provides a **Plug-in** content part that lists glossary terms with an alphabet filter. Open **Modules** in the main menu and choose **Glossary**.

![Glossary backend with Create glossary entry button, search, and Title, Keyword, Tag, and Actions columns](/img/manual/glossary/01-glossary.webp)

## Create a glossary entry

1. Open **Modules** > **Glossary**.
2. Click **Create glossary entry**.
3. Enter the term in **Glossary title**.
4. Enter the comma-separated keywords in **Glossary keyword**.
5. Fill in **Glossary tag** when you filter entries by tag.
6. Write the definition in **Glossary description**.
7. Turn on **Tag glossary keyword in frontend** to make the entry available for glossary tags on pages.
8. Turn on **Activated** and save the entry.

## List view

The list shows **Title**, **Keyword**, **Tag**, and **Actions**.

- Type in the search field and click the search button to filter entries.
- Use the status buttons to switch between active and inactive entries.
- Choose the number of rows per page in the list selector.
- Use the actions to edit or delete an entry.

## Fields

| Field | Purpose |
| --- | --- |
| Glossary title | Term name shown in lists and tooltips. |
| Glossary keyword | Comma-separated keywords that trigger the tooltip. |
| Glossary tag | Tag for filtering in the glossary content part. |
| Glossary description | Definition text shown in the tooltip and lists. |
| Tag glossary keyword in frontend | Required for glossary tags: only entries with this flag on resolve into tooltips. |
| Activated | Entry state. Inactive entries do not appear on the frontend. |

## Use the Glossary content part

1. Open **Articles** and edit the article that should show the glossary.
2. Add the **Plug-in** content part and select the **glossary** module.
3. Fill in the fields.
4. Click **Save & close**.

| Setting | Purpose |
| --- | --- |
| Template | Template file for the keyword list. Leave empty for the default template. |
| Glossary filter | Alphabet navigation groups, for example `A B C D E ... Z` or `A-D E-H ... W-Z`. |
| List view | **Max. number of words from description** limits the definition length in the list. |
| Glossary tag | Shows only entries with this tag. |
| No entry found text | Message shown when the filter returns no entries. |

## Frontend tooltips

Mark a term in content with the glossary tag:

```text
[glossary CMS]content management system[/glossary]
```

The module turns this markup into a tooltip. The keyword between `[glossary ` and `]` must match one keyword of an active entry that has **Tag glossary keyword in frontend** on. The matching entry supplies the title and description for the tooltip. The visible text between the tags is wrapped in an element with the CSS class `glossary`. The module does not scan page text for keywords automatically; only explicit glossary tags create tooltips.

:::note
A tooltip needs an active entry with **Tag glossary keyword in frontend** on.
:::

:::note
Keyword matching is exact per comma-separated keyword. The glossary tag must use the exact keyword form of the entry.
:::

:::note
The glossary content part lists entries and supports the alphabet filter. It does not add glossary tags to page text.
:::

:::note
Glossary text also participates in the frontend search.
:::

:::tip
For the content part form, add the **Plug-in** content part and choose the glossary module. See [Edit and publish an article](../articles/02-edit-and-publish.md).
:::

## See also

- Add the glossary content part to a page: [Edit and publish an article](../articles/02-edit-and-publish.md).
- Browse the content part types: [Content parts](../content-parts/index.md).
- Look up replacement tags: [Replacement tags](../../integrator/replacement-tags/01-overview.md).
