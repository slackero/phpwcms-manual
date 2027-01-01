---
title: RSS feed
description: Import an external RSS or Atom feed and show its items on an article page.
sidebar_position: 22
---

# RSS feed

Use the **RSS feed** content part to load an external RSS or Atom feed and show the feed title, description, and its items. The content part stays empty when the feed cannot be read.

![RSS feed content part form](/img/manual/rss-feed/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout for the feed information and item list. **Default** uses the template of the active template set. |
| RSS url | Web address of the feed to import. Without a URL the content part shows nothing. |
| Items | Maximum number of feed items to show. Leave the field empty to show all items, or set a **Max.** value. |
| Source Content-type | Character set of the feed, used when the feed does not declare one. **Automatic** is the default. |
| Cache | Leave **Off** unchecked to store the fetched feed for reuse. Check **Off** to fetch the feed on every request. |
| Timeout | How long the cached feed stays valid, from **Minute** to **Month**. The default is one hour. Picking a value switches caching back on. |

## Configure the feed

1. Pick the **Template** for the feed information and item list. Leave **Default** to use the template of the active template set.
2. Enter the **RSS url** of the feed, for example `https://example.com/feed.xml`.
3. Optional: enter the maximum number of **Items**. Leave the field empty to show all items.
4. Optional: choose the **Source Content-type** character set when the feed does not declare one. Leave **Automatic** when unsure.
5. Leave the **Cache** checkbox unchecked to reuse fetched items. Enter a **Timeout** for the cache, or check **Off** to fetch the feed on every request.
6. Click **Save & close**.

## Notes

:::note
The feed is fetched from the remote server when the page is shown, unless a cached copy is still valid.
:::

:::note
HTML tags in feed titles, descriptions, and item content are removed before output. Feed text shows as plain text.
:::

:::note
Picking a cache timeout switches the **Off** checkbox off automatically; you do not need to change both fields.
:::

:::note
Feed logos and item thumbnails show only when the feed provides images in JPG, JPEG, PNG, or GIF format.
:::

:::note
The content part shows items in the order the feed delivers them. It does not sort, filter, or store items.
:::

:::note
Item dates show in the language of the site when the template displays them.
:::

:::note
Feed text is converted to the character set of the site before output.
:::

:::note
The content part shows the feed title, description, and a feed image at the top when the template contains them.
:::

:::warning
A feed that cannot be reached or parsed shows nothing on the page. Check the **RSS url** in a browser when the content part stays empty.
:::

## See also

- [News](19-news.md) for records that you write in the backend
- [Feed to article](../../administrator/modules/01-feedimport.md)
- [Search](20-search.md)
