---
title: Glossary
description: Manage glossary terms and show them as highlighted keywords and a glossary content part on the frontend.
sidebar_position: 13
---

# Glossary

The Glossary module stores term definitions and highlights matching keywords on frontend pages as tooltips. It also provides a **Plug-in** content part that lists glossary terms with an alphabet filter. Open **Modules** in the main menu and choose **Glossary**.

![Glossary backend with Create glossary entry button, search, and Title, Keyword, Tag, and Actions columns](/img/manual/glossary/01-glossary.webp)

## Create a glossary entry

1. Open **Modules** > **Glossary**.
2. Click **Create glossary entry**.
3. Enter the term in **Glossary title**.
4. Enter the comma-separated keywords in **Glossary keyword**.
5. Fill in **Glossary tag** when you filter entries by tag.
6. Write the definition in **Glossary description**.
7. Turn on **Tag glossary keyword in frontend** to highlight matching keywords on pages.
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
| Tag glossary keyword in frontend | Highlights matching keywords on frontend pages. |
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

## Frontend highlighting

Active entries with **Tag glossary keyword in frontend** on replace keyword matches in page text with a tooltip. You can also mark terms directly in content with the glossary tag:

```text
[glossary CMS]content management system[/glossary]
```

The matching entry supplies the title and description for the tooltip. When several entries match, the entry with the most matching keywords wins. The tooltip uses the CSS class `glossary` on the output element.

## Notes

- A tooltip needs an active entry with **Tag glossary keyword in frontend** on.
- Keyword matching is exact per comma-separated keyword. Use the keyword forms that appear in your text.
- The glossary content part lists entries and supports the alphabet filter. It does not replace the automatic highlighting.
- Glossary text also participates in the frontend search.
- For the content part form, add the **Plug-in** content part and choose the glossary module.
