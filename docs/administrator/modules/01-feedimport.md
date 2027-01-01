---
title: "Feed to article"
description: "Import items from an RSS or Atom feed as articles in a structure level."
sidebar_position: 1
---

# Feed to article

The Feed to article module imports items from an RSS or Atom feed as articles. You create a feed source, choose the target structure level and templates, and run imports by requesting the import trigger URL. The module does not schedule imports itself.

![Feed to article module listing (empty search result)](/img/manual/feedimport/01-feedimport.webp)

## Before you start

- A valid and reachable RSS or Atom feed URL.
- A target structure level, templates for the imported articles, and a file folder for enclosure images.

## Create a feed source

1. Open **Modules** in the main menu and choose **Feed to article**.
2. Click **Add feed source**.
3. Enter a **Title** for the feed source and the **Feed source URL**.
4. Select the **Category** where imported articles land.
5. Select **Article detail** and **Article listing** templates, the image folder, and the author.
6. Set the update interval and import options.
7. Click **Create** to save and keep editing, or **Save & close** to return to the listing. Existing feed sources show **Update** instead of **Create**.

## Fields

| Field | Purpose |
| --- | --- |
| Title | Name of the feed source in the listing. |
| Feed source URL | Address of the RSS or Atom feed. The URL must be valid and reachable. |
| Category | Structure level where imported articles are created. |
| Article detail | Detail template for imported articles. **Default** uses the template of the active template set. |
| Article listing | Listing template for imported articles. **Default** uses the template of the active template set. |
| Import image to folder | File folder where images from feed enclosures are stored. |
| Image-URL replace search string | Search and replace pair in the form `search>replace` for enclosure image URLs. |
| Enable custom update intervals | Enables the interval check for this feed source. |
| Update interval | Time between two imports. You can choose from 1 Minute to 1 Month. Default is 4 Hours. |
| Set new articles visible by default | Shows imported articles on the frontend immediately. Leave off to import them hidden. |
| Article owner | Backend user set as owner of imported articles. |
| Fallback Author | Author name used when a feed item has no author. The article owner is set separately. |
| Add feed item source link | Appends a link to the original feed item to the article text. |
| Source link text | Label of the source link. The default text is `@@Source@@`. |
| Import status email | Email address that receives the import log after each run. |
| Activate | Makes the feed source participate in imports. |
| Import trigger URL | Read-only URL that starts the import. It appears after you save the feed source. |

## Run an import

1. Open the feed source and copy the **Import trigger URL**.
2. Request the URL in a browser, or point an external scheduler at it at regular intervals.
3. The import runs only when the update interval has passed since the last import.
4. Add `-now` to the end of the trigger URL to run the import immediately and ignore the interval.
5. Check the article in the selected **Category**, or read the log in the email address set in **Import status email**.

## Manage feed sources

- Click the feed name or the pencil button to edit a feed source.
- Click the eye button to toggle **Activate** on or off.
- Click the trash button to delete a feed source. Confirm the message to delete it.
- The listing shows the **Name**, the **Source Host**, and the available actions.

:::note
- The feed source URL is checked when you save the form. Invalid or unreachable URLs show an error.
- Each import skips items that were imported earlier. The feed URL, item title, and item date identify an item.
- The item date becomes the article start date, and the item summary becomes the article summary.
- The cleaned item body is stored in the first content part of the new article.
- Enclosure images are downloaded to the folder set in **Import image to folder**.
- The update interval applies only when **Enable custom update intervals** is on. Otherwise imports run on every request to the trigger URL.
- Access to the module follows the module group settings in the usergroup editor.
:::

:::warning
Inactive feed sources are not imported and their trigger URLs do nothing.
:::

## See also

- [SEO Log](02-seolog.md)
- [Statistics](03-statistic.md)
- [RSS feed content part](../../editor/content-parts/22-rss-feed.md)
