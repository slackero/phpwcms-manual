---
title: Frontend script recipes
description: "Use the frontend scripts shipped with phpwcms 2.x: activate the ready-made samples, write custom replacement tags and content part triggers."
sidebar_position: 4
---

# Frontend script recipes

phpwcms 2.x ships a set of ready-made frontend scripts in the `disabled/` folders of the hook directories. Many features that needed community add-ons in phpwcms 1.x are now one moved file away. This page lists the shipped scripts, shows how to activate them and how to write your own.

## What you will do

- Activate a shipped script by moving it out of `disabled/`.
- Pick the right sample for a task.
- Write your own render script with a custom replacement tag or content part trigger.

## How frontend scripts load

The mechanics are described on [Frontend scripts](../integrator/frontend-scripts/01-frontend-scripts.md). The short version:

- `template/inc_script/frontend_init/` runs before the article renders. Use it for redirects, language and context.
- `template/inc_script/frontend_render/` runs on the finished page markup in `$content['all']`. Use it for replacements and added markup.
- Only `.php` files directly in the directory load, in alphabetical order. Subdirectories such as `disabled/` are ignored.
- The switches `allow_ext_init` and `allow_ext_render` in `include/config/conf.inc.php` are on by default.

To activate a sample, move the file one level up:

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Every script runs on every frontend request. Two scripts that both replace the same tag or rewrite `$content['all']` can fight each other. Activate only what you need, and check the page after each new script.
:::

## Shipped init scripts

All samples live in `template/inc_script/frontend_init/disabled/`.

| Script | What it does |
| --- | --- |
| `lang_redirect.php` | Maps domains to language trees and redirects with 301; optional browser language detection. Edit the `$_DOMAIN_REDIRECT` array at the top. |
| `domaincheck.php` | Redirects requests whose host does not match the level's domain to the correct domain. |
| `lang.init.php` | Defines the `$phpwcms['id_lang']` level-to-language map and sets the frontend language from the current tree. |
| `inject_body_id.php` | Sets the first-level structure ID as `<body id>`, handy for per-section CSS. |
| `trigger_test.php` | Example content part trigger that replaces `{CPDATE}` with the content part creation date. |
| `felogin.init.php` | Init part of the optional frontend login script set; see `template/inc_script/felogin/README.txt`. |

## Shipped render scripts

All samples live in `template/inc_script/frontend_render/disabled/`.

| Script | What it does |
| --- | --- |
| `h3_menu.php` | Replaces `{H3_MENU}` with a footer or sidebar menu: each top level as `<h3>` plus its submenu. |
| `customPageTitle.php` | Composes the page title from level name, layout title and article title. Edit the order and separators in the array at the top. |
| `keywords.php` | Example for `set_meta()`: extends keywords and sets description, robots and http-equiv tags. |
| `email_subject.php` | Replaces the hidden form field value `[%GLOBAL_FORM_SUBJECT%]` with `web form: <page title>`. |
| `makeEmailSpamSave.php` | Obfuscates email addresses and `mailto:` links in the finished page. |
| `logged_in.php` | Example for `[LOGGED_IN]…[/LOGGED_IN]` conditional content via `render_cnt_template()`. |
| `switchCSS.php` | Cookie-based stylesheet switcher: `?switchCSS=<name>` picks `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Cookie-based font size switcher for templates that provide the matching links. |
| `breadcrumb.php` | Alternative breadcrumb `{BREADCRUMB_ARTICLE}` that includes the article title. |
| `list_form_entries.php` | Renders stored form entries into `{FORM_RESULT_LISTING}` using your own header, entry and footer markup. Set `FORM_ID` and `FIELDS`. |
| `fe_user.php` | Registration and management helper for frontend users (uses `feuser_regkey`). |
| `grouped-accordion.php` | Vanilla JavaScript accordion for content part groups. |
| `gallery.php` | Folder-based image gallery class `phpwcmsImageGallery`. |
| `calendar.php` | Replaces `{CALENDAR}` with a dynamic calendar built from `template/calendar/calendar.ini`. |
| `vgwort.php` | Counting pixel for VG Wort: reads `VGW:<code>` from article keywords and replaces `{VGWort}`. |
| `memory_usage.php` | Appends the PHP memory usage to the page; for debugging only. |
| `menuStructure.php` | Dumps `$LEVEL_ID` and structures with `dumpVar()`; for debugging only. |
| `felogin.render.php` | Render part of the optional frontend login script set. |
| `lang.render.php`, `lang_replace.php` | Language switch tags `{SWITCH_LANG}`, `{LANG}` and `[en]…[/en]` block filtering. See the comments in the files and [Languages](../editor/languages/01-languages.md). |

:::note
`email_subject.php` works with the current Form content part: add a hidden field whose value is `[%GLOBAL_FORM_SUBJECT%]`, then use that field as the mail subject or as part of it.
:::

## Write your own render script

Start from the same pattern every shipped script uses:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Rules of thumb:

- Never print or echo directly. Output before the template renders breaks redirects and cookies (`headers already sent`).
- Escape dynamic values with `html_specialchars()` when you build markup.
- Guard expensive work with `str_contains()` so pages without the placeholder pay nothing.
- Keep database queries rare; `_dbQuery()` is available when you need data.
- Delete the file or rename it to `*.php.off` to deactivate a script.

## Add a content part trigger

A content part trigger receives each rendered content part and its database record. Use it when a placeholder needs record values such as the creation date, the comment or the granted flag.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Useful record fields include `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` and `acontent_granted`. The trigger registration supports ordering modes (`FIRST`, `LAST`, `RFIRST`, `RLAST`) and runs from an init or render script.

## Debugging values

- `dumpVar($value)` prints a readable dump of any value; use it temporarily on a development copy only.
- `memory_usage.php` shows how much memory a render takes.
- `menuStructure.php` dumps `$LEVEL_ID` and structure data.
- For quick checks, add a temporary render script that appends a comment to `$content['all']`, then remove it.

Never enable inline PHP in content parts for debugging on a site with several editors. See [Moving from phpwcms 1.x](migrating-from-1x.md).

## What you learned

- How to activate the shipped scripts without touching core files.
- Which sample covers which common task.
- How to write a safe render script and a content part trigger.

## Next steps

- [Integrator tips](integrator-tips.md)
- [Frontend scripts reference](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Troubleshooting](troubleshooting.md)
