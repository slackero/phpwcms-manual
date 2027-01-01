---
title: Calendar
description: Manage dated events and repeat rules in the calendar module and show them on the frontend.
sidebar_position: 5
---

# Calendar

The calendar module stores events with date, time, location, description, and image. The backend shows events in a month view. Open **Modules** in the main menu and choose **calendar/events**.

![Calendar overview with month navigation, week numbers, day rows, and add buttons per day](/img/manual/calendar/01-calendar.webp)

## Backend overview

The page heading is **calendar** and the main panel is **calendar overview**. It shows the current month with one row per day and week numbers in the left column.

- Click the left or right arrow to change the month.
- Click **today** to return to the current month.
- Click the calendar-plus button on a day row to create an event on that day.
- Click the pencil button on an event to edit it, and the delete button to remove it.

## Create an event

1. Open **Modules** > **calendar/events**.
2. Click the calendar-plus button on the day row.
3. Fill in **what** and the date in **when**.
4. Set **to** for the end date and time.
5. Turn on **all day** when the event has no time.
6. Choose the repeat rule in **repeats**, and set **time period** and **till** when it repeats.
7. Fill in **where**, **calendar**, and the optional link.
8. Add **teaser text**, **description**, and an **image**.
9. Turn on **Activated** and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| what | Required event title. |
| when | Start date and time. |
| to | End date and time. Defaults to one hour after the start. |
| all day | Hides the time fields and marks the event as all day. |
| repeats | Repeat rule. Choose **Does not repeat**, **Daily**, **Weekly**, **Monthly**, **Yearly**, or a weekday rule. |
| time period / till | Start and end date of the repeat range. Shown when a repeat rule is selected. |
| where | Event location. Also used as the frontend place filter value. |
| calendar | Comma-separated tags for filtering events. |
| AID/alias/url | Frontend target for the event link. Generates the following link in the frontend. |
| teaser text | Short text for list views. |
| description | Full event text in the WYSIWYG editor. |
| Image | Event image with **Enlarge**, **Lightbox**, **Caption**, and link options. |
| Status | **Activated** shows the event on the frontend. |
| Save entry as duplicate | Stores the event again as a new copy. |

:::note
The module has no content part. Show events on a page with the `{CALENDAR}` replacement tag in an article or template.
:::

:::note
Tag entries are managed on the event form. There is no separate tag management page.
:::

:::note
Repeat rules include daily, weekdays only, Monday to Friday, single weekdays, weekly, monthly, yearly, Wednesday to Sunday, and weekends.
:::

:::note
Repeat dates only apply inside **time period** and **till**.
:::

:::note
**AID/alias/url** accepts a page ID, an article alias, or a full URL.
:::

:::note
Events need an active status and a date inside the selected range to appear in frontend queries.
:::

:::note
Visitors can change the date range and place filter on the frontend when the template offers these controls.
:::

## See also

- Add the replacement tag to a page: [Edit and publish an article](../articles/02-edit-and-publish.md).
- Look up replacement tags: [Replacement tags](../../integrator/replacement-tags/01-overview.md).
- Browse the content part types: [Content parts](../content-parts/index.md).
