---
title: Administrator tips
description: "Practical recipes for site administrators: account recovery, redirects and 404 pages, cache control, mail and SMTP, image maintenance, crawler files and security."
sidebar_position: 2
---

# Administrator tips

Recipes for running a phpwcms 2.x site: recovering a locked-out account, cleaning up 404 hits, controlling browser caching, getting mail delivered, keeping images healthy and protecting the installation.

## Locked out: reset the administrator account

Backend passwords are stored as `password_hash()` hashes since phpwcms 2.x. Login names and passwords are case-sensitive.

If you still can sign in with another administrator, open **Users** and reset the password there. If no administrator can sign in, reset the password in the database:

1. Generate a new hash on the server, using PHP 8.5:

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Open the user table, by default `phpwcms_user` (your installation may use another table prefix), in a database tool.
3. Find the administrator row and replace `usr_pass` with the full hash, including the `$2y$…` prefix.
4. Save and sign in with the new password.

:::warning
Never paste an old MD5 value or a plain-text password into `usr_pass`. Only the hashed value works. Replace the temporary password immediately after signing in.
:::

Frontend user passwords are separate. Users of the [Frontend login content part](../editor/content-parts/34-frontend-login.md) reset their password through its forgot-password flow.

## Redirects and 404 pages

phpwcms 2.x has a redirect manager, so old PHP redirect scripts are no longer needed.

1. Set `$phpwcms['log_404error'] = true;` in `include/config/conf.inc.php` to record missing URLs.
2. Let visitors hit the old addresses, then open **Admin → Link & Redirect** in the backend.
3. Create redirect entries with status `301` for permanent moves, `302` or `307` for temporary ones. Targets can be a structure level, article, alias or free URL.
4. Turn `log_404error` off again when you are done.

For a custom error page, create an article in a hidden level and give it the alias `r404`. Point the web server at it:

```apache
ErrorDocument 404 /index.php?r404
```

Adjust the path for a subdirectory installation. The page renders the `[404]…[/404]` block of your template, so it can include a search form or helpful links.

To let phpwcms canonicalise duplicate URLs, use `force301_id2alias` (ID URLs redirect to the alias URL) and `force301_2struct` (articles in single-article levels redirect to the level URL). Both are described in [SEO settings](../administrator/seo-settings/01-seo-settings.md).

## Control browser caching

phpwcms 2.x renders every page on request. There is no page cache table. The cache settings only control HTTP cache headers, and with the defaults nothing is cached by browsers.

- **Site-wide:** `cache_timeout` in **System → Configuration** under **Cache**. `0` sends no cache headers; a value in seconds sends `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` and `Pragma`.
- **Per structure level:** the level's cache setting overrides the global default, or switches caching off for that level.
- **Per article:** the article's cache setting overrides again.

Pages with frontend login, forms or other session data send no-cache headers automatically.

:::tip
If visitors still see old content after an edit, browsers or a proxy hold a cached copy. Check the response headers first; set `cache_timeout` to `0` unless you intentionally publish cacheable pages.
:::

The image cache is different: generated thumbnails are files in `content/images/`. **System → Flush image cache** removes them; they rebuild on the next request. See [Cache and performance](../administrator/cache-performance/01-cache-performance.md).

## Mail delivery and SMTP

Open **System → Configuration**, group **Email**, and use **Send Test Email** after every change.

1. **From / Reply-To Email** must belong to your domain, otherwise providers reject or rewrite the mail. Configure SPF and DKIM for the domain.
2. **PHP mail()** works only when the host allows it. **SMTP Server** is the reliable choice.
3. For SMTP, ask your provider for the exact host. Common combinations:
   - Port `25`, encryption **None** — try this first; it works on many hosts.
   - Port `587`, encryption **STARTTLS (TLS)**
   - Port `465`, encryption **SMTPS (SSL)**
4. Enable **Use SMTP Authentication** when the server requires a login, and enter user and password.
5. For Microsoft 365, Exchange Online or Google accounts, choose OAuth2 as authentication type and select the provider. Generate the refresh token on the server:

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

For Google use `--provider=google`; supply the client ID and secret from your OAuth2 app.

If mail still fails, set `SMTP_DEBUG` to `1`–`4` in `include/config/conf.inc.php` to get protocol output, reproduce the send, and remove the setting afterwards. Also check that the hosting provider is not blocking outgoing mail.

:::note
The old [Email form generator (old)](../editor/content-parts/26-email-form-old.md) is legacy. Build new forms with the current [Form content part](../editor/content-parts/25-form.md).
:::

## Spam protection

- **Forms:** add one protection field to each form. **Math spam protect** and the two captcha field types are local and need no third-party service; reCAPTCHA needs keys. See [Form](../editor/content-parts/25-form.md).
- **Form tracking:** keeps sender, time and duration in a separate table and rejects suspicious repeats. It stores personal data; disable it per form when you do not need it. `enable_GDPR` is on by default and anonymises stored IP addresses.
- **Email addresses in content:** activate the shipped `makeEmailSpamSave.php` render script. It obfuscates `mailto:` links and written email addresses. The old `{NOSPAM_EMAIL}` replacement tag does not exist in 2.x.
- **Guestbook:** flood and time checks are part of the content part settings; see [Guestbook](../editor/content-parts/28-guestbook.md).

## Image maintenance

**System → Flush image cache** deletes every generated image file in `content/images/` and reports the count. Originals in `filearchive/` stay untouched; images regenerate on the next request.

- Changing JPEG or WebP quality, preview sizes or the graphics engine requires a cache flush. Otherwise old files with the previous settings keep serving.
- The quality settings apply to GD2 as well as to Imagick and the command line tools.
- A direct test URL isolates the resize pipeline: open `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` in the browser. No image means the engine is unavailable, permissions are wrong or the size is not allowed.
- Administrators can restrict dynamic sizes with `cmsimage_settings`; an unlisted size then fails. `cmsimage_redirect` redirects to the generated image URL instead of streaming it.

If the file center list stops loading after uploading an image, switch the list thumbnails off for your session by opening `include/inc_act/act_file.php?thumbnail=0` while logged in, delete the broken image, then re-enable with `?thumbnail=1`.

## Crawler files and sitemap

- Copy `example.robots.txt` to `robots.txt` and adapt it. It excludes backend and internal paths. Download URLs under `download.php` are intentionally not indexed; to have files indexed you would have to expose `filearchive/`, which is not recommended.
- The XML sitemap is generated by `sitemap.php`. Only levels and articles with the **Sitemap** switch enabled appear. Submit `https://<your-site>/sitemap.php` to search engines.
- The sitemap is cached for 12 hours in the private storage `cache/` folder. Delete the cache file there to force a refresh after large changes.
- Static extra URLs go into `include/config/sitemap.custom.ini` and `sitemap.custom.php`.

Details are in [SEO settings](../administrator/seo-settings/01-seo-settings.md).

## Alias collisions and reserved names

Aliases colliding with internal names (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …) are not rejected: phpwcms appends a suffix such as `-view`, `_20261013` or `-12`. Add your own blocked names with `$phpwcms['reserved_alias']`:

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Security routine

1. Keep phpwcms and PHP current. See [Updates](../administrator/updates/01-updates.md).
2. After every update open **System → Security Check** and run *Repair safe findings*. Updates skip `content/`, `upload/`, `filearchive/` and `include/config/`, so protector files in those folders are not refreshed automatically.
3. Delete the `setup/` directory after installation; see [Install phpwcms](../getting-started/01-install.md).
4. Report vulnerabilities through the project security policy: [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) and the published advisories.

## What you learned

- How to recover administrator access.
- How redirects, 404 pages and cache headers work in 2.x.
- Which SMTP settings and test tools get mail delivered.
- How to clean and diagnose images and which crawler files matter.

## Next steps

- [Troubleshooting](troubleshooting.md)
- [Integrator tips](integrator-tips.md)
- [Updates](../administrator/updates/01-updates.md)
