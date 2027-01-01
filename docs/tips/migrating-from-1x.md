---
title: Moving from phpwcms 1.x
description: "Map old phpwcms 1.x paths, tags and features to phpwcms 2.x: file locations, deprecated replacement tags, inline PHP, editor changes and modules."
sidebar_position: 6
---

# Moving from phpwcms 1.x

Most old community tips, wiki pages and forum answers describe phpwcms 1.x. Before following any of them, check this page: paths moved, some replacement tags are deprecated and inline PHP is off by default. This page maps the old world to phpwcms 2.x.

## Old path, new path

| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` for existing layouts; new layouts use a template set |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` and `content/images/` for thumbnails | `content/images/` for generated images; `filearchive/` for uploaded files |
| `content/tmp/`, `content/log/`, `content/cache/` | Private storage directory: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Private storage directory: `storage_path/form/` |
| `image_resized.php` URLs | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (legacy URLs are rewritten on output) |
| `config/phpwcms/` custom scripts | Keep scripts in `template/inc_script/`; nothing belongs in `include/config/` except configuration files |

The migration guide in the repository covers upgrading the database and files: [Updating](../administrator/updates/01-updates.md).

## Replacement tags and inline PHP

- **Deprecated navigation and image tags** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — render only when `enable_deprecated` is switched on. Do not switch it on in production. Replace them with `{NAV_LIST_UL}`, content part templates and image content parts. See [Replacement tags](../integrator/replacement-tags/01-overview.md).
- **Old helper scripts** such as `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` and `[downloadx…]` are user scripts from the wiki. Their features are built in: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` and `[download=ID]`.
- **Inline PHP in content** — `[PHP]…[/PHP]`, `{PHP:file}` and `{PHPVAR:…}` are disabled by default. They only run when both `allow_cntPHP_rt = 1` and `enable_inline_php = true` are set in `conf.inc.php`. `enable_inline_php` grants full PHP execution to everyone who can edit content; never enable it on a site with several editors. Use a content part template or a frontend script instead.
- **External includes** — `{URL:…}` requires `enable_url_rptag = true`. Remote includes through `{PHP:…}` require `allow_remote_URL = 1`. Both are off by default.
- **Date tags** — `{DATEX_…}` was a user script. Use the built-in `{DATE:<format>}` and `{NOW:<format>}`.
- **Template CSS edits in the backend** — the backend CSS editor is gone. Edit CSS files in `template/inc_css/` or in the active template set and select them in the layout template.

## Editor changes

- The default WYSIWYG editor is **TinyMCE 8**. CKEditor 4 remains selectable as a legacy editor in the user profile. FCKeditor is gone; old FCK configuration advice does not apply.
- The editor's file and image browser opens the phpwcms file center through `filebrowser.php` and `articlebrowser.php`. The legacy setting name `FCK_FileBrowser` still controls this.
- Trailing empty paragraphs and line breaks from the editor are stripped on save with `wysiwyg_strip_trailing`.
- The old Email form generator is legacy. Use the current [Form content part](../editor/content-parts/25-form.md).

## Configuration keys that changed

| Old key | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) and `library_path` |
| `compress_page` | Gone; web server compression handles gzip and Brotli |
| `gt_mod` and Graphical Text module | Gone; `{GT:…}` no longer exists |
| `phpmyadmin` | Gone; use your host's database tool |
| `cache_enabled`, `cache_timeout`, `phpwcms_cache` table | No page cache table. `cache_timeout` sends HTTP cache headers only. See [Cache and performance](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` alone for inline PHP | Needs `enable_inline_php = true` as well; not recommended |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Leave `site` empty for automatic detection; set `trusted_hosts` for several domains |
| Editing `conf.indexpage.inc.php` by hand | Edit the Home level in the backend; the file is a mirror |
| `enable_deprecated = true` to restore features | Do not enable; migrate to the current tags |

## Modules and add-ons

Community modules and wiki add-ons from the 1.x era are not compatible with 2.x. The shipped modules — shop, calendar, newsletter, ads, address book, glossary, SEO log, statistics and feed import — are configured in the backend under **Modules**; see [Administrator modules](../administrator/modules/index.md).

## Frontend script examples

Old wiki and forum snippets that dropped a file into `include/inc_script/frontend_init/` or `frontend_render/` still describe the right idea. In 2.x:

- The folders are `template/inc_script/frontend_init/` and `template/inc_script/frontend_render/`.
- Many once-popular snippets now ship as ready examples in the `disabled/` subfolders. Check [Frontend script recipes](frontend-scripts.md) before porting code.
- MooTools and `initMootools()` no longer exist; template sets bring their own framework JavaScript or native `<details>` elements.

## PHP requirements

Each phpwcms line targets one PHP generation:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (current development) | 8.5 or newer |
| 1.12.x (stable) | 8.2 or newer |
| 1.9.x (legacy) | 7.4 or newer |

A server on an older PHP cannot run 2.x. Upgrade PHP first, or stay on the matching line. Historical 1.x advice about PHP 5.5 or 5.6 upgrade errors no longer applies.

## What you learned

- Where 1.x files, configuration and template defaults moved.
- Which old replacement tags and helper scripts are replaced by built-in features.
- Why inline PHP and deprecated mode should stay off.
- Which editor and module changes matter when migrating content.

## Next steps

- [Troubleshooting](troubleshooting.md)
- [Updates](../administrator/updates/01-updates.md)
- [Configuration and environment](../getting-started/07-configuration.md)
