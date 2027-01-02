---
title: Integrator tips
description: "Template and layout recipes for phpwcms 2.x: conditional layout blocks, file-based template sections, head entries, meta control, custom tags, navigation and languages."
sidebar_position: 3
---

# Integrator tips

Recipes for template builders: hiding empty columns, moving layout markup into files, injecting CSS and JavaScript, controlling titles and meta data, adding custom tags and building multilingual navigation.

## Show a column only when it has content

Each block in the layout template is a conditional section. The content between `[LEFT]` and `[/LEFT]` renders only when the left block contains content; `[LEFT_ELSE]…[/LEFT_ELSE]` renders when it is empty.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

The same works for `{HEADER}`, `{RIGHT}`, `{FOOTER}` and every custom block: use the uppercase block name as the tag and section name. Combine it with `[IF_CAT:id,id]` or `[LEVEL1_ID]` to restrict markup to specific levels.

See [Layout tags](../integrator/layout-tags/01-layout-tags.md) for the full block and section reference.

## Custom blocks and nested blocks

A custom block is defined per page layout and filled by content parts assigned to it.

1. Add the block name in the page layout's custom block field.
2. Use `{BLOCKNAME}` in the layout template section for that block.
3. In each content part, pick the block in the **Display** field.

Content parts assigned to a custom block only render inside a page layout that defines the block. A block name missing from the page layout therefore shows no output and does not appear in the content part's display list.

For collapsible blocks such as FAQs or accordions, prefer the [FAQ](../editor/content-parts/33-faq.md) or [Tabs](../editor/content-parts/35-tabs.md) content parts with their template set variants. They use native `<details>` elements or the framework's own JavaScript and need no MooTools or custom scripts.

## Keep layout markup in files

Layout template blocks can load their content from files instead of the database. This makes big layouts easier to version.

1. Put the markup in a file below `template/inc_cntpart/template-sections/<section>/`, for example `template/inc_cntpart/template-sections/main/default.html`.
2. Open **Design → Templates** and edit the layout template.
3. Select the file in the file selector next to the block textarea, for example **Main**.
4. Save the template.

The available sections are `head`, `header`, `main`, `footer`, `left`, `right` and `error`. Files in the active template set's `template-sections/` are resolved as fallback; site files win. A block with a selected file ignores the text in the database field, so keep the textarea empty to avoid confusion.

## Template sections and comment markers

Besides the bracket sections, phpwcms understands HTML comment markers for template ranges:

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

Print output switches to `print_layout.css`; the print layout template is the one with the print flag. `[LOGGED_IN]…[/LOGGED_IN]` and `[LOGGED_OUT]…[/LOGGED_OUT]` sections show content depending on the frontend login state.

Prefer the bracket forms `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]` where they exist; the comment form matters mostly when the marker must survive an HTML editor.

## Add CSS and JavaScript from the template

Head comments place files and snippets in the page head:

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- A bare `.css` name resolves under `template/inc_css/`.
- Paths with `{TEMPLATE}` or a root-relative path are emitted as written.
- Any other JS value without a file extension is treated as a plugin name from `template/lib/jquery/plugin/`.
- Inline JS containing `;`, `//` or `/*` is emitted once; prefix it with `ready`, `domready` or `onload` to wrap it in a DOM-ready handler.
- Remote URLs are allowed with an optional `|sha384-…` integrity hash.

The [layout tags reference](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks) lists the details.

## Meta data and page titles

phpwcms builds the title, description, keywords, canonical URL, Open Graph and Twitter Card tags automatically.

- Fill the title, description and keywords fields on structure levels and articles. Article values override level values.
- Remove hard-coded `<title>`, `description` or `keywords` tags from the layout template's **HTML head** field. Automatic tags are only added when the template does not already define them.
- Override or add meta tags from a render script with `set_meta()`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

To change the title format, activate the shipped `customPageTitle.php` sample: it composes the title from level name, layout title and article title.

Details: [SEO settings](../administrator/seo-settings/01-seo-settings.md) and [Meta and head tags](../integrator/replacement-tags/07-meta.md).

## Per-article body class from keywords

Articles can add a CSS class to the `<body>` element by storing a `*CSS-…*` token in the article keywords. phpwcms strips the token from the generated meta keywords automatically.

1. Put `*CSS-dark*` into the keywords field of the article.
2. Activate this render script in `template/inc_script/frontend_render/`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

The body tag then reads `<body class="theme-dark">`. To add the level ID as well, activate the shipped `inject_body_id.php` init script: it fills `$content['body_id']` with the first-level structure ID, and the body tag appends it to the id and the class attribute when they are set. End the class value with a space in that case, for example `'theme-dark level-'`, to get `<body class="theme-dark level-2">`. For pure section styling, `inject_body_id.php` alone is simpler — it sets the level ID as body id.

## Custom replacement tags

A render script replaces its own placeholders. The reliable way is a direct replacement on the finished page:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Registering tags in `$content['globalRT']` also works, but only when `parse_html_mode` is set to `after` or `before+after`. With the default `before`, the replacement pass runs before render scripts and the tag stays in the page. See [Frontend scripts](../integrator/frontend-scripts/01-frontend-scripts.md).

## Navigation starting at the current level

Hard-coded level IDs in `{NAV_LIST_UL:F,5,…}` break when the tree changes. Guard the tag with the level tag instead:

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

The navigation then starts at the first level of the current path, which works for every top-level section. The two trailing parameters add the active-path and active classes to the list items. The full parameter list is on [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

Do not enable deprecated tags to make old navigation tags like `{NAV_TABLE_COLUMN}` work. Replace them with `{NAV_LIST_UL}` plus CSS.

## Multilingual templates and multiple domains

- Give each language tree its own level and select the language for levels and articles. `[LANG:de]…[/LANG:de]` blocks in templates show text only for that frontend language.
- `@@Text@@` tokens resolve through **Design → Template Translations**; see [Languages](../editor/languages/01-languages.md).
- A level's language sets the `lang` attribute of the page automatically.
- The frontend language is chosen by `?lang=de`, the content language, the session, a cookie or the browser language.
- For browser or domain based redirects, activate the shipped samples `lang.init.php`, `lang_redirect.php` and `domaincheck.php`. They map domains or top-level IDs to language home URLs and use 301 redirects. See [Redirect visitors to their language](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- When one installation serves several domains, list them in `$phpwcms['trusted_hosts']` so generated links use the canonical host.

## Device-specific markup

With `$phpwcms['render_device'] = 1;` templates can contain device conditionals:

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Combine this with responsive template sets instead of building a separate mobile site.

## What you learned

- How conditional block sections hide empty columns and restrict markup.
- How file-based template sections, comment markers and head comments work.
- How to control meta data, custom tags and body classes from a render script.
- How to build level-relative navigation and multilingual templates.

## Next steps

- [Frontend script recipes](frontend-scripts.md)
- [Template system](../integrator/templates/01-template-system.md)
- [Replacement tags](../integrator/replacement-tags/01-overview.md)
