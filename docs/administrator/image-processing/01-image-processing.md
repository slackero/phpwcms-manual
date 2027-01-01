---
title: Image processing
description: Configure the graphics engine, image quality, WebP output, and media extensions in phpwcms.
sidebar_position: 1
---

# Image processing

phpwcms generates resized and cropped images on demand from the uploaded originals. The graphics engine and output quality are configuration settings. Edit them in **System → Configuration** under the **Images & media** group.

![The Images & media settings group in the Configuration page](/img/manual/image-processing/01-images-media.webp)

## Core settings

Open **System → Configuration** and expand **Images & media**:

| Setting | Default | Effect |
| --- | --- | --- |
| `image_library` | `GD2` | Graphics engine. Select from the option list. |
| `library_path` | empty | Binary directory for command-line engines such as ImageMagick, GraphicsMagick, or NetPBM. Not needed for GD2 or Imagick. |
| `jpg_quality` | `85` | JPEG output quality from 25 to 100. |
| `webp_enable` | `1` | Delivers resized images as WebP when the browser supports it. The original file stays unchanged. |
| `webp_quality` | `85` | WebP output quality. |
| `resize_animated_gif` | `true` | Resizes animated GIF frames. This can make files larger. |
| `sharpen_level` | `1` | Sharpening from 0 (off) to 5 (extra sharp). Applies to ImageMagick, GraphicsMagick, and Imagick only. GD2 ignores it. |
| `imgext_disabled` | empty | Comma-separated image types to exclude from handling, for example `pdf,ps`. |
| `multimedia_ext` | list | Comma-separated file extensions that the file browser treats as multimedia entries. |

Change the values and click **Save values**.

## Graphics engines

| Engine | Requirement | Notes |
| --- | --- | --- |
| `GD2` | PHP GD extension | Default. Handles JPG, GIF, PNG, WebP, and AVIF when GD supports AVIF. No sharpening. Cannot read TIFF, PSD, PDF, EPS, or AI sources. |
| `Imagick` | PHP Imagick extension | Recommended when installed. Handles all common formats. |
| `ImageMagick` | ImageMagick command-line tool | Set `library_path` to the binary directory. |
| `GraphicsMagick` or `GM` | GraphicsMagick command-line tool | Set `library_path` to the binary directory. |
| `NetPBM` | NetPBM command-line tools | Set `library_path` to the binary directory. |

Imagick has the highest priority recommendation, followed by ImageMagick, GraphicsMagick, and GD2.

## Source format support

| Source | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Supported | Supported |
| TIFF, PSD, BMP, TGA, ICO, and similar | Not supported | Converted to JPG |
| EPS, PS, AI, PDF | Not supported | Rendered to PNG. Requires Ghostscript and a policy that allows read access. |

Add an extension to `imgext_disabled` when those source types should not be processed as images.

## Apply new image settings

1. Open **System → Configuration** and change the values under **Images & media**.
2. Click **Save values**.
3. Open **System → Flush image cache**.
4. Confirm the dialog.

The flush deletes generated resized and cropped files only. Uploaded originals stay in the file storage. New sizes are generated on the next request.

## Image aliases

**Admin → Pictures Alias** lists image files without an alias. Use it to generate aliases in batches from the file names, optionally with a prefix. Aliases stay editable per file in the file center.

:::note
- The PHP memory limit affects GD2 resizing. Raise it when large images fail to process.
- `imgext_disabled` is a list of file extensions. Separate values with commas and do not add spaces.
- Command-line engines need the configured `library_path` to point to the directory that contains the binaries.
:::

:::tip
- If colors look wrong with ImageMagick-based engines, try switching the image colorspace to SRGB.
- The image cache stores one file per size, crop, quality, sharpen, and colorspace combination. Changing a value does not update existing cached files until you flush the cache.
:::

## See also

- [File storage](../file-storage/01-file-storage.md)
- [Cache and performance](../cache-performance/01-cache-performance.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
