---
title: Manage news entries
description: Create, edit, filter and sort news records in the backend News page and show them with the News content part.
sidebar_position: 1
---

# Manage news entries

News entries are records that live apart from articles. You create and edit them in the backend page **News**, and a **News** content part on an article lists them and opens them as detail pages. The same records feed search, teaser tag filters and RSS feeds.

![The News page with the entry list, filters and Create news entry button](/img/manual/news-backend/01-news-list.webp)

## Before you start

- Your account has the **News** permission. Ask an administrator when the entry is missing in the **Articles** menu. See [Users and usergroups](../../administrator/users-usergroups/01-users-and-usergroups.md).
- You know which article holds the list. The **News** content part builds the list and detail view. See [News content part](../content-parts/19-news.md).

## Open the News page

1. Open **Articles** in the main menu.
2. Choose **News** in the submenu.

The page lists every news entry with its title, start date, end date, sorting date, priority and row actions. The toolbar above the list filters it:

| Control | Effect |
| --- | --- |
| Eye and crossed-eye buttons | Toggle whether active entries, inactive entries or both are listed. Both are lit by default |
| **Sort** drop-down | Orders by prioritization, title, start date, end date or sorting date, ascending or descending |
| **Tag** drop-down | Limits the list to entries that carry one news tag |
| Search field and **Filter** button | Limits the list to entries whose title or text contains the term |
| Items-per-page drop-down | Number of entries per list page |
| **Create news entry** | Opens the empty news form |

![News entry form with title, text format, dates, tags and status switches](/img/manual/news-backend/02-news-form.webp)

## Create or edit a news entry

1. Click **Create news entry**, or the edit button on a list row.
2. Fill in the form fields, see the table below.
3. Click **Create** (existing entry: **Update**) to stay on the form, or **Save & close** to return to the list.

| Field | Purpose |
| --- | --- |
| Content title | Headline of the entry. Required; the save is rejected when it is empty |
| Subtitle | Optional second line below the title |
| Text format | Format of the teaser text: **Plain**, **Markdown**, **Textile** or **Line breaks** (`br`) |
| Teaser text | Summary shown in the list and used as the page description in the detail view |
| Start date and time | Date from which the entry appears; entries with a start date in the future stay hidden |
| End date and time | Date after which the entry counts as archived |
| Sorting date and time | Date used by the **Sort date** sorting of the News content part |
| Title | URL title used for the alias and links |
| Alias | URL name of the detail view. Click the alias label to fill it from the title |
| Author | Name shown as the author |
| Place | Location line for the entry; available as a sorting field in the content part |
| Tags | Comma-separated news tags. Existing tags are suggested; confirm each with the tab key |
| Language | Language of the entry. Shown when the installation uses more than one language |
| Prioritization | Priority value; **Apply priorization** in the content part lists higher values first |
| Template | Content part template for the list and detail markup. **Default** uses the active template set |
| More URL/ID | Target of the read-more link, for example an external URL or an article |
| Template image, file and caption | Optional image and download file with title, description, copyright and alternative text for the entry |
| [More…] link | Switches the detail link on. Detail links work only for entries with this switch on |
| No search | Keeps the entry out of the search index and the site search |
| Allow Social Sharing | Adds OpenGraph metadata for the entry |
| Available after end date (archive) | Keeps the entry available after its end date instead of hiding it |
| Save entry as duplicate | Saves the form as a new entry instead of overwriting the current one |
| Publish | Makes the entry active in the frontend and the list |

The form also offers **Open image browser** and **Open file browser** buttons to pick template image and file from the file center, plus **Description** and **Website** fields for the entry metadata.

## Copy, toggle and delete

Each list row offers four buttons: the eye button toggles the entry between active and inactive, the pencil opens the edit form, the copy button opens the form prefilled with the same data so you can save it as a new entry, and the trash button deletes the entry after a confirmation. The publish switch is also available on the edit form as **Publish**; the **Save entry as duplicate** switch there creates a duplicate entry.

:::note
News tags are stored in their own category type `news` and are not the file tags or article keywords. The News form suggests only news tag names. The article keyword and file tag fields suggest from the whole categories pool, so news tag names can appear there too. Glossary keywords are a separate system. Type the tags you want to filter on in the News content part.
:::

:::warning
A news entry appears in the frontend only when its start date has passed and the archive setting allows it. The **More URL/ID** field controls where the detail link goes; without **Read more** the entry has no detail link.
:::

## How the News content part shows entries

The **News** content part on an article lists the entries and opens **More URL/ID** or the built-in detail view. Sorting, tag filters, language filter, archiving, item limits, skip count and pagination are configured per content part, not globally. See [News content part](../content-parts/19-news.md).

Related content parts read the same records:

- **Search** can include news results and filter them by tags.
- **Teaser/link article** collects news records that carry selected tags.
- **RSS feed** can publish news entries as feed items.

## See also

- [News content part](../content-parts/19-news.md)
- [Search content part](../content-parts/20-search.md)
- [Teaser/link article](../content-parts/17-teaser-link-article.md)
- [Users and usergroups](../../administrator/users-usergroups/01-users-and-usergroups.md)
