---
title: Cache and performance
description: Understand how phpwcms delivers pages, what the cache settings control, and which maintenance actions clear cached data.
sidebar_position: 1
---

# Cache and performance

phpwcms 2.x renders every page on request. There is no full-page cache table in the database and no `phpwcms_cache` table. The cache settings in **System → Configuration** steer HTTP headers and timeouts, not stored page copies.

![The Cache settings group in the Configuration page](/img/manual/cache-performance/01-cache.webp)

## Cache settings

Open **System → Configuration** and expand **Cache**:

| Setting | Default | Effect |
| --- | --- | --- |
| `cache_enabled` | `0` | Legacy switch kept for configuration compatibility. It does not enable page caching in 2.x. |
| `cache_timeout` | `0` | When set to a value in seconds, pages send HTTP cache headers with a maximum age of that value. `0` disables these headers. |

When `cache_timeout` is set, the frontend sends `Expires`, `Last-Modified`, `Cache-Control`, and `Pragma` headers with each page. A value of `0` sends none of them.

Output compression is not handled by phpwcms. The web server handles gzip or Brotli compression.

## Data caches

| Cache | Location | Cleared or rebuilt |
| --- | --- | --- |
| Image cache | Generated files in the image cache directory | **System → Flush image cache**. New sizes regenerate on the next request. |
| Structure meta cache | Database system values | Rebuilt automatically during page rendering. No manual action is needed. |
| Sitemap cache | Sitemap file in the private storage cache folder | Rebuilt after 12 hours, or immediately when you delete the file. |
| Image conversion cache | Files in the image cache directory | Cleared with the image cache. |

## Maintenance actions

**System → Flush image cache** asks for confirmation and deletes every generated JPG, PNG, GIF, SVG, and WebP file in the image cache directory. It reports the deleted file count. Source files in the file storage stay untouched.

**System → Remove delete files** asks for confirmation and processes files marked as deleted. Depending on the `trash_delete_files` setting, each file is either deleted or moved to the deletion folder in the file storage. Empty the deletion folder manually.

## Lazy loading

The `lazy_loading` setting in the **Images & media** group controls how images and iframes load:

| Value | Effect |
| --- | --- |
| `lazy` | Loads images when they enter the viewport. This is the default and recommended value. |
| `eager` | Loads images right away. |
| `auto` | Leaves the decision to the browser. |

Templates place the lazy loading value with a replacement tag in the image markup.

## Performance switches

| Setting | Default | Effect |
| --- | --- | --- |
| `version_check` | `1` | Checks for new phpwcms releases online. Set to `0` on servers without internet access. |
| `gd_memcheck_off` | `0` | Set to `1` to skip the PHP memory pre-check before GD image resizing. |
| `render_clean_html` | `0` | Compatibility switch for HTML comment handling. |

## Debug switches

| Setting | Default | Effect |
| --- | --- | --- |
| `db_errorlog` | `false` | Logs database queries and errors. Enable only while diagnosing a problem. |
| `log_404error` | `false` | Logs 404 hits for the redirect editor. |
| `disable_generator` | `false` | Removes the generator meta tag and the release response header. |
| `disable_processed_in` | `false` | Removes the page processing time response header. |

Turn debug switches off after diagnosis. Whitelabel mode removes the generator and processing time headers regardless of these settings.

:::tip
- After you change image settings, flush the image cache. Old sizes otherwise keep serving the previous dimensions and quality.
- The image cache directory grows with every distinct size, crop, quality, and sharpen combination. Flush it after large content changes.
:::

:::note
- Frontend login areas start sessions per request. Keep frontend session initialization off when no frontend login is used. Bot user agents never start sessions.
- Deleting the sitemap cache file forces a fresh sitemap after publishing content.
:::

## See also

- [Image processing](../image-processing/01-image-processing.md)
- [File storage](../file-storage/01-file-storage.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
