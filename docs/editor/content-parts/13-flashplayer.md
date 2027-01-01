---
title: HTML5/Flash media player
description: Play video or audio with a media player that supports several format sources and optional Flash fallback.
sidebar_position: 13
---

# HTML5/Flash media player

Use the **HTML5/Flash media player** content part to add a media player for video or audio. You can add a source file for each format so the player works in more browsers, and set a poster image, captions, markers and the player behavior.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![HTML5/Flash media player content part form with format sources and player settings](/img/manual/flashplayer/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the template for the player output. The option **default** uses the template of the active template set. |
| Player size | Choose a preset size or enter **Width** and **Height** in pixels. Presets cover 240p to 4k and 21:9 formats. |
| HTML5 H.264 | Add a source file or URL for H.264 video and audio formats, such as MP4, MOV, M4A or MP3. |
| HTML5 WebM | Add a source file or URL in WebM format. |
| HTML5 Ogg | Add a source file or URL in Ogg format, such as OGV or OGA. |
| Flash | Add a fallback source file or URL. Accepts media and image formats such as MP4, MP3, FLV, SWF, JPG or PNG. |
| Caption | Add a text that appears with the player where the template places it. |
| Link | Add a URL and, as a second word, a target for the caption link. |
| Thumbnail | Select a poster image that appears before playback. |
| Markers | Add one line per marker. The parts are pipe-separated: `time \| text \| overlay text \| css class`. The time is in seconds, for example `10.5`. |
| HTML5 only | Show a plain HTML5 player without the Video.js script and without Flash fallback. |
| Audio only | Show an audio player and treat the sources as audio files. |
| Autostart | Start playback as soon as the page loads. |
| Loop | Repeat the media after it ends. |
| Hide HTML5 download button | Hide the download button in the player controls. |
| Preload | Set how the browser loads the media: **Automatic**, **Metadata**, or **Off**. |
| Skin HTML5 | Choose the style of the HTML5 player controls. |
| Controlbar | Choose **Default**, **Hide**, or **Over** for the control bar. **Hide** hides the bar. |
| Volume | Set the start volume from 0 to 100. The value 0 starts the player muted. |
| Background color (HEX) | Set the background color of the Flash control bar. |
| Foreground color (HEX) | Set the text and icon color of the Flash control bar. |
| Watermark (URL) | Add a logo image for the Flash player as an overlay. |

## Notes

:::note
Add as many format sources as your browsers need. The player picks a source that the visitor's browser can play.
:::

:::note
Use **Thumbnail** to show a preview image before playback. A source with an image extension cancels the poster image.
:::

:::note
The **Flash**, **Background color**, **Foreground color** and **Watermark** options only affect the Flash fallback. With **HTML5 only** on, they are ignored.
:::

:::note
Markers seek to a time in seconds. A link can jump to a player position with the URL parameter `?fmp=<content part ID>-<seconds>`.
:::

:::note
Set **Audio only** for MP3 and other audio files so the browser treats the source as audio.
:::

:::tip
For a single simple media file, use **Multimedia**.
:::

:::warning
Files from the file center play through the download link of the file. Make sure that the file is public and active.
:::

## See also

- [Multimedia](12-multimedia.md)
- [File center](../files-images/01-file-center.md)
- [Edit and publish an article](../articles/02-edit-and-publish.md)
