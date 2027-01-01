---
title: Troubleshooting
description: "Diagnose the most common phpwcms 2.x problems: blank pages, headers already sent, memory errors, update failures, missing images, login loops and vanished articles."
sidebar_position: 5
---

# Troubleshooting

Most phpwcms problems have a small set of causes. This page collects the recurring ones from the support forum and shows how to diagnose them with phpwcms 2.x paths and tools.

## Blank frontend or backend page

Work through these checks in order:

1. **A placeholder `index.html` in the document root.** Web servers load `index.html` before `index.php`. Delete a host-provided `index.html` in the web root and reload the site.
2. **PHP version.** phpwcms 2.x requires PHP 8.5 or newer. Check the PHP version your host serves.
3. **PHP error display.** A fatal PHP error with hidden display produces a white page. Enable error display temporarily by adding these lines at the end of `include/config/conf.inc.php`:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Reload the page, note the error, and remove the lines afterwards. The server's PHP error log works the same way and stays active.

4. **Configuration syntax error.** A missing semicolon or quote in `include/config/conf.inc.php` produces a blank page. Compare against your backup or restore it.
5. **Missing files.** If the backend loads but the frontend is blank, check that the layout template assigned to the start page exists and that the selected template set directory is present.

## "Headers already sent" or broken redirects

`Cannot modify header information – headers already sent` means output happened before phpwcms could send headers.

- Check the files you edited last: `include/config/conf.inc.php`, template override files, scripts in `template/inc_script/frontend_init/` and `frontend_render/`.
- Save PHP files as plain UTF-8 without BOM. A BOM before `<?php` counts as output.
- No blank lines or spaces before `<?php` or after a closing `?>`.
- Custom scripts must not echo or print anything; they edit `$content['all']` instead.

## Out of memory while resizing images

The message usually appears when GD2 resizes a large source image.

1. Raise PHP's `memory_limit` on the server or in your hosting panel.
2. Prefer the Imagick engine in **System → Configuration** under **Images & media**.
3. Flush the image cache after switching engines.
4. Only set `gd_memcheck_off` when you know the server has enough memory; it skips phpwcms' memory pre-check before resizing.

## Backend actions fail silently, login redirects back to the frontend

Database errors are hidden from the frontend by default.

1. Set `$phpwcms['db_errorlog'] = true;` in `include/config/conf.inc.php`.
2. Reproduce the problem: sign in, save a structure level, or delete a user.
3. Read the log file `phpwcms_db_error.log` in the `log/` folder of the private storage directory.
4. Fix the reported SQL error, for example a missing `AUTO_INCREMENT` or a table with the wrong engine, then switch logging off again.

Also check that the private storage directory is writable and that the table prefix in `conf.inc.php` matches the existing tables.

## Update fails or the backend returns error 500 after an update

1. Check for pending database revisions. They run on the next backend login; sign out completely and sign back in.
2. If the login keeps failing, delete the stale revision marker files `r*.checked.tmp` in the `tmp/` folder of the private storage directory, then sign in again. They live under `storage_path`, not in `content/tmp`.
3. Enable `$phpwcms['db_errorlog'] = true;` and read the log in the private `log/` folder.
4. Do not import an old database dump into a newer installation; the schema no longer matches.
5. For larger problems, use the previous version restore in **System → System Update** or restore your own backup. See [Updates](../administrator/updates/01-updates.md).

## Kicked out with "CSRF check failed"

The security token did not match, usually because of scheme or host differences.

- Sign in via the exact URL you configured, consistently with `https://`.
- Leave `$phpwcms['site']` empty so phpwcms detects the site URL, or enter the real HTTPS URL.
- When several host names reach the installation, list the canonical ones in `$phpwcms['trusted_hosts']`.
- Check cookies: the backend needs working session cookies. Ensure your browser accepts them for the domain.
- Broken image generation can abort a backend page before the token field is rendered; fix image errors too.

## An article or page disappeared or returns 404

1. **Article dates:** open the article and check its start and end date fields. An article outside the date window is hidden; a past end date makes the page vanish. Older phpwcms 1.x versions set a default end date ten years after creation, which caused exactly this. New 2.x articles have no end date by default.
2. **Visibility:** check that the level and article are active and public in the structure tree.
3. **Redirect entries:** check **Admin → Link & Redirect** for a redirect that matches the URL.
4. **Browser cache:** if you changed redirects or URLs, test in another browser or clear the cache; browsers remember 301 redirects.
5. **Friendly URL rules:** check that your `.htaccess` exclusions for real directories are intact.

## Thumbnails are missing

1. Open a test URL directly: `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. No image output means the graphics engine is unavailable, the size is not allowed by `cmsimage_settings`, or file permissions are wrong.
3. Check that `content/images/` is writable.
4. Flush the image cache after changing engine, quality or size settings.
5. Legacy `image_resized.php` URLs are rewritten on output; use `cmsimage.php` links for new content.

## Custom CSS or assets return 404 after moving or updating

- Check file permissions and ownership; files copied without read permission are not served.
- Check the exact file name on Linux: file names are case-sensitive.
- Stylesheets selected in the layout template are looked up in `template/inc_css/`. Template set assets live in `template/sets/<slug>/`.
- Flush the browser cache; `cache_timeout` can send long-lived cache headers.

## Frontend login loop or "session not writable"

- PHP must be able to write session files; check PHP's `session.save_path` in your hosting panel.
- Leave the session name unset in `conf.inc.php`; phpwcms derives a per-installation cookie name.
- Frontend sessions are off by default (`SESSION_FEinit`). Enable them only when you use the frontend login. The [Frontend login content part](../editor/content-parts/34-frontend-login.md) needs them.
- Serve the site over a single scheme and host so the session cookie stays valid.

## Changes are not visible in the browser

phpwcms renders every page fresh, so visible old content usually comes from browser or proxy caching.

- Check the response headers: `cache_timeout` sends `Cache-Control: public, max-age=…`.
- Set `cache_timeout` to `0` in **System → Configuration** under **Cache** unless you want cached pages.
- Old image sizes persist until you run **System → Flush image cache**.

## Mail does not arrive

See the mail section on [Administrator tips](administrator-tips.md#mail-delivery-and-smtp): check the From address and SPF/DKIM, test with **Send Test Email**, try port 25 without encryption first, then 587 with STARTTLS or 465 with SSL, and enable `SMTP_DEBUG` for protocol output.

## Still stuck

- Enable debug switches temporarily: `db_errorlog`, `log_404error`, error display. Turn them all off after diagnosis.
- Compare against the [reference pages](../index.md) for the feature involved.
- Ask in the [phpwcms support forum](https://forum.phpwcms.org/) with the phpwcms version, PHP version, steps to reproduce and the exact error message.

## See also

- [Administrator tips](administrator-tips.md)
- [Moving from phpwcms 1.x](migrating-from-1x.md)
- [Cache and performance](../administrator/cache-performance/01-cache-performance.md)
- [Updates](../administrator/updates/01-updates.md)
