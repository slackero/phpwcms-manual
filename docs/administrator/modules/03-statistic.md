---
title: "Statistics"
description: "View reports on article status, downloads, newsletter subscriptions, SEO log, polls, guestbook entries, and logins."
sidebar_position: 3
---

# Statistics

The Statistics module reports on data that other parts of phpwcms already store. Use it to check article status, download traffic, newsletter subscriptions, search engine referrers, poll votes, guestbook entries, and backend logins. The module does not record statistics itself.

![Statistics module overview with tabs and article status counts](/img/manual/statistic/01-statistics.webp)

## Open a report

1. Open **Modules** in the main menu and choose **Statistics**.
2. The **Overview** tab opens.
3. Choose a tab at the top of the page.
4. Some tabs appear only when matching data exists. The **User** tab is visible to administrators only.
5. In the **Downloads** and **SEO Log** tabs, use the **Search...** field and the filter button to search.
6. Select a value in the rows per page list, or use the page field and arrows, to move through long lists.

## Fields

| Field | Purpose |
| --- | --- |
| Overview | Article status counts, image aliases, content parts used, and expired articles. |
| Downloads | Files from the file center with download traffic. Shows filename, download starts, completed downloads, and upload date. |
| Newsletter | Newsletter subscriptions with subscriber counts, activation counts, and the subscriber mutations log. |
| SEO Log | Each search engine hit with date, domain, position, and search term, plus the **Top 20** query list. |
| Polls | Poll content parts with participant counts. |
| Guestbook | Guestbook content parts with entry counts. |
| User | Last 100 backend logins with user name and login date. Administrators only. |

## Overview tab

- The **Overview** card shows active articles and article status counts: start date not reached, end date reached, missing alias, and missing description.
- Click **Add missing aliases or descriptions** to open the maintenance page for missing aliases and descriptions.
- The **Image aliases** card shows images in the file center and images without alias.
- The **Content parts used** card counts active content parts by type. Click a content part name to list the articles that use it.
- The **Expired articles** card lists articles whose end date has passed and active articles with no end date. Click a row or the pencil button to open the article.

## Newsletter tab

- The **Newsletter** card lists subscription lists with subscriber counts.
- The **Activations** card shows activated and deactivated subscribers.
- The **Subscriber mutations** card lists recent subscriber changes. The legend explains the action numbers: 1 = Re-subscribed, 2 = First time subscribed, 3 = Subscription confirmed, 4 = Unsubscribed.
- Click the trash button to delete a log entry.
- Click the ban button to add the subscriber address to the blacklist.
- Click the status button to switch an address between verified and unverified.

:::note
- The **Downloads** tab appears only when files have download traffic.
- The **Newsletter** tab appears only when newsletter addresses exist.
- The **Polls** tab appears only when active poll content parts exist.
- The **Guestbook** tab appears only when active guestbook content parts exist.
- The **SEO Log** tab uses its own filter, separate from the SEO Log module.
- The **Downloads** list can be sorted by filename, download starts, completed downloads, or upload date.
- Report views do not change content data. Actions on the **Newsletter** tab change newsletter address data.
- Access to the module follows the module group settings in the usergroup editor.
:::

## See also

- [SEO Log](02-seolog.md)
- [Feed to article](01-feedimport.md)
- [SEO settings](../seo-settings/01-seo-settings.md)
