---
title: Banner ads
description: Create banner campaigns and ad places, then show banners on the frontend with the banner code.
sidebar_position: 7
---

# Banner ads

The Banner ads module manages banner campaigns and ad places. An ad place is the slot on a page. A campaign supplies the banner media and the target URL. Open **Modules** in the main menu and choose **Banner ads**.

![Banner ads backend with Create new campaign, Create ad place, and the Campaign and Banner ads format tabs](/img/manual/ads/01-ads.webp)

## Create an ad place

1. Open **Modules** > **Banner ads**.
2. Click **Create ad place**.
3. Enter the **Ad place title**.
4. Select a **Banner ads format**, for example Leaderboard or Banner. The size in pixels comes from the format.
5. Fill in **HTML prefix** and **HTML suffix** when the output needs wrapper markup.
6. Keep **Activated** on and click **Save & close**.
7. Copy the **banner code** and paste it into an article or template where the banner should appear.

:::tip
For the banner code, paste it in the same position where the ad should appear.
:::

## Create a campaign

1. Open **Modules** > **Banner ads** and click **Create new campaign**.
2. Enter the **Title of campaign** and select the **Ad place**.
3. Enter the **Target URL** and choose the **Target** window, for example `_blank`.
4. Set the start in **When** and the end in **To**.
5. Enter **Max. views**, **Max. clicks**, and **Max. views/visitor** to limit delivery.
6. Choose the **Ad type** and upload or enter the media.
7. Fill in **ALT text**, **TITLE text**, **Background color**, and **Border color** when needed.
8. Keep **Activated** on and click **Save & close**.

:::warning
Upload and selection of media files is possible only when you create a new campaign.
:::

The form also stores an **Annotations** note and a **Save entry as duplicate** copy option.

## Campaign fields

| Field | Purpose |
| --- | --- |
| Title of campaign | Internal campaign name. |
| Ad place | Slot where the campaign is delivered. The place size is shown read-only. |
| Target URL | Link target of the banner. |
| Target | Window in which the link opens: `_blank`, `_top`, `_self`, or `_parent`. |
| When / To | Start and end date and time of delivery. |
| Limit to | Delivery limits: **Max. views**, **Max. clicks**, and **Max. views/visitor** with **Unique (cookie)** counting. |
| Ad type | **Image**, **Video**, **HTML**, **HTML5 Package**, or **Remote HTML**. |
| Media | Image (`gif`, `jpg`, `jpeg`, `png`, `webp`), video (`mp4`, `webm`), or HTML5 zip package with optional CSS file. |
| HTML | Raw HTML for **HTML** and **Remote HTML** campaigns. |
| ALT text / TITLE text | Image attributes. |
| Background color / Border color | Wrapper box colors. |
| Annotations | Internal note. |
| Activated | Campaign state. |
| Save entry as duplicate | Stores a copy on save. |

## Ad place fields

| Field | Purpose |
| --- | --- |
| Ad place title | Name of the slot. |
| Banner ads format | Format with fixed width and height. |
| HTML prefix / HTML suffix | Optional markup around the banner output. |
| banner code | Ready-to-copy placeholder in the form `{ADS_<id>}`. |
| Activated | Ad place state. |

## Tabs

- **Campaign** lists all campaigns with campaign title, `from–to` date range, ad place, and actions.
- **Banner ads format** lists all ad places with title, format, size, banner code, and actions.
- Use the search field and the status buttons to filter entries.
- Duplicating a campaign copies its settings and media references.
- Deleting a campaign hides it and renames its media files with a deleted prefix.

:::note
The `{ADS_<id>}` placeholder triggers banner delivery on the frontend. Each ad place has its own ID, shown in **banner code**.
:::

:::note
Delivery picks a random matching campaign that is active, inside its date window, and below all limits.
:::

:::note
Bots and unknown browsers receive no banner.
:::

:::note
View and click counters are stored per visitor and campaign.
:::

:::note
Click tracking forwards the visitor to the **Target URL**.
:::

:::note
Uploaded campaign media is stored in the content directory and cannot run PHP scripts.
:::

## See also

- Add the banner code to a page: [Edit and publish an article](../articles/02-edit-and-publish.md).
- Look up replacement tags: [Replacement tags](../../integrator/replacement-tags/01-overview.md).
- Browse the content part types: [Content parts](../content-parts/index.md).
