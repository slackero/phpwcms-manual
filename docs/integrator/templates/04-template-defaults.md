---
title: Template defaults
description: Understand conf.template_default.inc.php, the template_default array, its load and overwrite order, and the settings array with form markup and custom field groups.
sidebar_position: 4
---

# Template defaults

`$template_default` is the array that controls the markup phpwcms wraps around content: headlines, spacers, image tables, navigation tables, breadcrumbs, date formats and the settings that switch form or content part behavior. It lives in `include/config/conf.template_default.inc.php` and is seeded from the shipped `include/config/dist.conf.template_default.inc.php`.

## The two files

| File | Role |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Shipped template. Documents every key and its default value. Never edit it; updates replace it |
| `include/config/conf.template_default.inc.php` | Installation copy created by the setup wizard from the shipped template. Survives updates. Edit it for a site-wide change |

The shipped file starts with the simple navigation table defaults and continues through article, image, date, news, related and RSS markup, ending with `$template_default['settings']` and `$template_default['tracking']`.

:::tip
Change one value in `conf.template_default.inc.php` only when the change should apply to every page of the site. The active template set loads after this file and overrides `classes`, `attributes`, `search_highlight` and `settings.form_field_markup` in its own `template_default.php`. When the set sets the key you want to change, use a layout template or level overwrite file instead.
:::

## Load order

phpwcms builds `$template_default` in this order; later files override earlier values:

1. Your `conf.template_default.inc.php` (seeded from `dist.conf.template_default.inc.php`). When that file is missing, phpwcms falls back to the shipped `dist.conf.template_default.inc.php`.
2. Core classes and attributes from `$phpwcms['default_template_classes']` and `$phpwcms['default_template_attributes']`, merged with any `$template_default['classes']` and `$template_default['attributes']` you define. `data-gallery` defaults to `gallery`.
3. The active template set: `template/sets/<slug>/template_default.php`, then `template/sets/<slug>/custom/template_default.php` when present.
4. The **Settings** file selected in the layout template: `template/inc_settings/template_default/<file>`, falling back to the set's settings file.
5. The **Settings** file selected on the structure level, resolved the same way.

Sources: `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

The **Settings** drop-downs of the layout template and the structure level list only `.php` files from `template/inc_settings/template_default/`; an overwrite file must use the `.php` extension to appear there. The stored value is the plain file name; phpwcms strips slashes from the value before resolving it. A file that is not found is skipped silently.

:::warning
An overwrite file is plain PHP included at render time. It can change any `$template_default` key, including keys another template relies on. Keep overwrite files focused on the keys the layout or level needs.
:::

## Top-level keys

| Key | Controls |
| --- | --- |
| `nav_row` | Simple text navigation: before, after and between markup, active and hover link wrappers |
| `nav_table_simple_struct` | Simple table navigation: width, border, cell padding and spacing |
| `nav_table_struct` | Full table navigation: table, cell, row, hover and active markup, spacer images, per-level `array_struct` overrides |
| `top_*` | Top article listing: entry wrapper, headline, subheadline, text and read-more markup, spaces, `top_count` |
| `list_*` | List entries in structure levels: start image, headline markup |
| `article` | Article rendering: title, subtitle and summary wrappers, spacers, content head and subhead, text and code classes, link and bullet signs, top link, file and form cells, image and image list table markup and default sizes |
| `article_order` | Default ordering of articles in a level: `0` manual, `2` creation date, `4` start date, plus `1` for descending |
| `article_paginate_navi`, `article_paginate_show` | Markup of the article pagination and where it appears (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` renders the article `jumpID` anchor |
| `breadcrumb_*` | Spacer, active and not-linked wrappers for breadcrumbs |
| `date`, `time` | Default language and format strings: `date` for long, medium, short and article dates, `time` for long and short times |
| `imagegallery_default_*` | Column count, width, height and spacing for image galleries |
| `news` | News list wrappers, link markup, title cut settings, date format and language, sort field (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Related articles markup and the RSS icon |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Spacing placeholders between page sections |
| `body` | `id` and `class` values for the `<body>` tag; useful in overwrite files |
| `search_highlight` | Prefix and suffix markup around search matches; default `<mark class="highlight">` and `</mark>` |
| `classes`, `attributes` | Class names and attributes merged with the core defaults |
| `settings` | Behavior switches and custom field groups, see below |

The shipped `dist.conf.template_default.inc.php` comments each key inline. Read that file for the exact default value of a key.

## The settings array

`$template_default['settings']` holds switches and repeating definitions that do not fit the markup keys. Every key is optional; the shipped file ships the defaults shown here.

### `force_article_list_mode`

Default `0`. When a structure level contains exactly one article, phpwcms switches to article detail mode and shows the article directly. Set the value to `1` to keep the list view in that case (`content.func.inc.php:710`).

### `form_field_markup`

Default empty array. Sets default markup for form fields across all form content parts. The keys are form element types plus field wrapper keys (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`):

| Key | Markup |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Wrapper and attributes for checkboxes and radios that use Bootstrap markup (form layout values B3/B4/B5) |
| `checkbox`, `radio` | Same for all other markup |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | Default `class` and `attributes` |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | Default `class` for the field label, field wrapper, error and success message wrappers and the field group wrapper; core defaults are `form-label`, `form-field`, `form-error`, `form-success` and empty |
| `form` | Default `class` for the form element |

Checkbox and radio subkeys: `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (boolean; `true` lets the inline wrapper replace the normal wrapper instead of appending), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` and `label_position` (`wrap` puts the input inside the label, `after` places the label after the input). `*_attributes` values are inserted verbatim, so they must come from template configuration only. A class set on the individual field in the form always wins over the default here.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player`

Default lists the preset sizes for the **Flashplayer** content part (HTML5 player): `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` plus four 21:9 presets (`640x267`, `854x356`, `1280x533`, `1920x800`). Each entry maps a `widthxheight` key to the label shown in the editor. Add or remove entries under `html5_player` → `sizes` to change the list in the content part size selector. When `sizes` is empty, phpwcms falls back to a built-in list that still contains outdated sizes.

### Custom field groups

Five keys register additional form fields for content part types. They share the field definition syntax of Custom Content Parts:

| Key | Content part | Tag prefix |
| --- | --- | --- |
| `tabs_custom_fields` | Tabs | `TAB_` |
| `imagespecial_custom_fields` | Images special | `IMGSPCL_` |
| `wysiwyg_custom_fields` | WYSIWYG HTML | `WYSIWYG_` |
| `customctp_custom_fields` | Custom CP, legacy file-based field groups | `CUSTCTP_` |
| `imgdiv_custom_fields` | Images `<div>` | `IMGDIV_` |

Each key holds a map of group names to group definitions:

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Group and field rules:

- `legend` is the group label shown in the content part form; `template` binds the group to a content part template name, and `default` is the group active while the content part uses the default template (no template selected).
- `fields` uses the field definition syntax of Custom Content Parts, but legacy renderers support fewer types. Tabs, for example, accepts `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` and `file`; any other type falls back to `str` (`cnt32.inc.php:122`). Supported options include `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (preselects option, radio and checkbox values), `class` and `hr` (divider). Check the form template of the content part before using a type outside that list.
- For `select` and `option`, define `values` as a `key => label` array. The selected key renders in `{TAB_OPTIONNAME}` and each option has a matching `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]` block.
- Field tags use the prefix of the content part, for example `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` for a field named `string1` in a tabs group. The commented examples in `dist.conf.template_default.inc.php` show the tags for each content part.

:::note
Custom Content Parts created in **Design → Custom Content Parts** no longer need `customctp_custom_fields`. The key remains for installations that still use file-based field groups; `customctp_custom_fields` is the fallback when a Custom CP has no matching definition row.
:::

### `tracking`

Holds patterns for Google Analytics, Google Tag Manager and Matomo tracking codes. The shipped file leaves every pattern commented out and warns against overriding them. Configure tracking through the layout template's **Tracking & Cookie Consent** tab instead. See [Template editor](../template-editor/01-template-editor.md).

## Practical examples

Change the body class for one layout template only: create `template/inc_settings/template_default/theme-dark.php`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Then enter `theme-dark.php` in the **Settings** field of the layout template. Only pages that use that template get the class.

Change the default image size for every page, in `include/config/conf.template_default.inc.php` (template sets do not override `article` image defaults):

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Keep a copy of `conf.template_default.inc.php` with your template backups. After an update it stays untouched, but a site restore needs the file back.
:::

## See also

- [Template system](01-template-system.md)
- [Page layout](02-layout-templates.md)
- [Template sets](03-template-sets.md)
- [Template editor](../template-editor/01-template-editor.md)
- [Configuration and environment](../../getting-started/07-configuration.md)
- [Build and design Custom Content Parts](../../administrator/custom-content-parts/01-build-and-design.md)
