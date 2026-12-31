---
title: Frontend scripts
description: Run custom PHP in every page render with frontend init scripts, frontend render scripts and content part triggers.
sidebar_position: 1
---

# Frontend scripts

Frontend scripts let you run your own PHP inside every frontend page render without editing core files. Two hook directories cover the page lifecycle: init scripts run early and render scripts run near the end.

## Script directories

| Directory | Runs | Configuration gate |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | After the template and page layout load, before article rendering | `allow_ext_init`, enabled by default |
| `template/inc_script/frontend_render/` | After the replacement cascade, before the final device rendering pass | `allow_ext_render`, enabled by default |

Place your script files directly in either directory. Both directories carry an `.htaccess` file that blocks direct HTTP access.

Shipped examples live in the `disabled/` subdirectory. Move an example file one level up to activate it.

## Execution order

1. phpwcms loads configuration, template and page layout.
2. Scripts in `template/inc_script/frontend_init/` load.
3. Active modules add their module init scripts.
4. The article and its content parts render.
5. The replacement tag cascade processes the page.
6. Scripts in `template/inc_script/frontend_render/` load.
7. Active modules add their module render scripts.
8. The final device rendering pass runs.

Files load once per request in alphabetical order by file name. Subdirectories are ignored. Only files with the `.php` extension load. Other files in the directory stay available as data.

## Init scripts

Init scripts run before any page markup exists. The page context is ready: configuration, structure data, breadcrumb levels, template settings, page layout and template defaults.

Typical uses:

- Redirect a visitor based on the structure level or domain.
- Handle frontend language selection and redirects.
- Set the body ID from the first structure level.
- Prepare frontend user context for the login content part.
- Register content part trigger callbacks.

Shipped examples include a language redirect script, a domain check script, a body ID injection script and the frontend login init script.

## Render scripts

Render scripts receive the almost finished page markup on the `all` content entry and modify it in place. They also receive the rendered content, configuration, template settings, page layout and template defaults.

Typical uses:

- Replace custom `{MYTAG}` placeholders in the page markup.
- Rewrite links or shortcodes after all content parts render.
- Add generated markup to the page.
- Register custom replacement tags for a later parsing pass (requires `parse_html_mode` set to `after` or `before+after`).
- Add scripts or styles to the page head.

Render scripts run before the final device pass and before the meta and OpenGraph insertion. Markup they write still passes the remaining parsing steps.

## Custom replacement tags in render scripts

A render script can register custom global replacement tags in the `globalRT` content entry. phpwcms replaces these tags in the `html_parser()` pass that also processes `globalRT`. With the default `parse_html_mode` value `before`, that pass runs before render scripts, so tags registered by a render script are not replaced. Set `parse_html_mode` to `after` or `before+after` to run the pass after render scripts, or replace the placeholders in `$content['all']` directly.

## Content part triggers

Init and render scripts can register a content part trigger callback with the trigger registration function. phpwcms calls every registered callback for each rendered content part and passes the content part markup and its database record.

Use a content part trigger when a placeholder needs values from the content part record, such as a creation date or a custom field value. The glossary module uses a render script to replace glossary shortcodes with abbreviation markup.

## Module scripts

Modules register hook scripts in their module default file. phpwcms collects the scripts of all active modules and includes them right after the template directory scripts.

| Flag | Module script |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Module render scripts follow the same rules and use the same globals as scripts in `template/inc_script/frontend_render/`.

## Available data

| Variable | Available in | Typical use |
| --- | --- | --- |
| `$phpwcms` | Both | Configuration values and user agent data |
| `$content` | Both | Structure data, main content, articles, content blocks |
| `$content['all']` | Render only | Complete page markup |
| `$content['globalRT']` | Render only | Custom replacement tags, replaced only when `parse_html_mode` includes `after` |
| `$template_default` | Both | Classes, attributes and settings arrays |
| `$block` | Both | Layout template settings and custom head entries |
| `$pagelayout` | Both | Page layout values |

Head building helpers work in both layers: meta tags, inline JavaScript, DOM-ready scripts, library initialization and direct entries in the custom head array. Custom head entries with keys prefixed `head_` stay in the page head even when scripts move to the body.

## Security

1. Every script must check that `PHPWCMS_ROOT` is defined at its top and stop otherwise.
2. Treat both directories as deployed code, not media storage. Scripts run with full request rights and can read sessions or redirect responses.
3. Disable a layer by setting its configuration gate to `0`.

Both layers are off when their gate is disabled. A hardened public installation can run without them.

## When to use frontend scripts

| Need | Use |
| --- | --- |
| Redirect or set context before rendering | `frontend_init` |
| Modify final page markup | `frontend_render` |
| Add a global replacement tag | `frontend_render` with `globalRT` (requires `parse_html_mode` `after` or `before+after`) |
| Add content part values from the database record | Content part trigger |
| Extend behavior for a module | Module init or render script |

Use a content part template or a layout tag first. Add a frontend script only when the template system cannot express the change.

## Related pages

- [Layout tags](../layout-tags/01-layout-tags.md)
- [Template system](../templates/01-template-system.md)
