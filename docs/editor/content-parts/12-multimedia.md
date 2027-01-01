---
title: Multimedia
description: Embed a video, audio or Flash media file from the file center or an external URL.
sidebar_position: 12
---

# Multimedia

Use the **Multimedia** content part to insert one video or audio file into an article from the file center or an external URL. You can set the player type, the size and the position, and add a fallback image and text.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![Multimedia content part form with media type, player and source options](/img/manual/multimedia/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the template for the player output. The option **default** uses the template of the active template set. |
| Media type | Choose **Video**, **Audio** or **Flash**. Choosing **Flash** switches the player to **Flash Plugin**. Choosing **Video** or **Audio** switches the player back to an HTML5 player. |
| Player | Choose **Quicktime**, **RealPlayer**, **MediaPlayer** or **Flash Plugin**. The first three show the media in an HTML5 player. **Flash Plugin** uses a Flash object. |
| Show control bar | Show the player controls. |
| Autoplay | Start playback as soon as the page loads. |
| Flash transparent | Show the Flash background as transparent instead of opaque. This option applies to Flash only. |
| Source | Choose **Internal** and pick a file from the file center, or choose **External** and enter a full URL. |
| Position | Place the player at the top left, top center, top right, float left or float right of the article flow. |
| Width | Set the width of the player in pixels. |
| Height | Set the height of the player in pixels. |
| Alt. image | Select an image that appears as fallback content inside the player. |
| Alt. text | Add a text that appears below the fallback image. |

## Notes

:::note
A media file from the file center is played from the file archive. Check that the file is available there.
:::

:::note
Choosing **Flash** switches the player to **Flash Plugin**. To use an HTML5 player again, choose **Video** or **Audio**.
:::

:::note
**Show control bar** adds play and pause buttons to the HTML5 player. Turn it off for a player without controls.
:::

:::note
Use the size preset buttons to fill common sizes, or enter **Width** and **Height** yourself. The clear button empties both fields.
:::

:::note
**Alt. image** and **Alt. text** are shown while the media loads, and in browsers that cannot play the file.
:::

:::note
**Flash transparent** lets the page background show through the Flash player, for example behind transparent video.
:::

:::note
Only one media file fits in this content part. For a player with several format sources, use **HTML5/Flash media player**.
:::

:::tip
For a single MP3 or video file without extra options, this content part is enough.
:::

:::warning
An external URL is used before an internal file when both are set.
:::

:::warning
Internal files must be public and active in the file center. Files that need a frontend login only play for logged-in visitors.
:::

:::warning
**Autoplay** starts the media on page load. Many browsers block autoplay with sound until the visitor interacts with the page.
:::

:::warning
If no media source is set, only the title and subtitle of the content part are shown.
:::

## See also

- [HTML5/Flash media player](13-flashplayer.md)
- [File center](../files-images/01-file-center.md)
- [Edit and publish an article](../articles/02-edit-and-publish.md)
