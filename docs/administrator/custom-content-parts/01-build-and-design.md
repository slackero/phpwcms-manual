---
title: Build and design Custom Content Parts
description: Create Custom Content Part definitions with fields, modes, presets and starter templates, and design their output markup in template/inc_cntpart/custom/.
sidebar_position: 1
---

# Build and design Custom Content Parts

A Custom Content Part is a reusable data structure that editors fill in through the **Custom CP** content part. As an administrator you build the definition in **Design → Custom Content Parts**: you name it, choose whether it shows one record or a list, and define the fields. As an integrator you design the output in a template file or start from the generated boilerplate.

![The Custom Content Parts list in the Design menu](/img/manual/custom-content-parts/01-list.webp)

## Before you start

- You are signed in with an account that has the **Custom Content Parts** permission. See [Users and usergroups](../users-usergroups/01-users-and-usergroups.md).
- You know which data editors need to enter. Definitions are shared: changing one changes every content part that uses it.

## Open the builder

1. In the backend, open **Design** → **Custom Content Parts**.
2. The list shows every configured definition with columns **Status**, **Title**, **Identifier Key**, **Mode**, **Fields** and **Actions**.
3. Click **New Custom Content Part** to add a definition, or the pencil button on a row to edit one.

The list also shows definitions that come from elsewhere and cannot be edited in the backend:

| Badge | Meaning |
| --- | --- |
| **Preset** | A JSON file preset shipped or dropped into the preset folder; listed for use, read-only |
| **Legacy** | A definition registered through a legacy config array; listed for use, read-only |

Read-only entries show **Read-only (File)** instead of action buttons.

## Definition settings

![Editing the Team Members definition with field table and starter template switch](/img/manual/custom-content-parts/02-edit.webp)

| Field | Purpose |
| --- | --- |
| Title / Display Name | Name shown to editors in the content type list as `Custom CP: <title>`. Supports `@@…@@` language tokens |
| Identifier Key / Alias | Lowercase key for URLs, templates and JSON. Allowed characters: `a-z`, `0-9`, `-` and `_`. Must be unique |
| Mode | **Repeater (List)** shows one or more sortable records (the default); **Single Item** shows exactly one record |
| Description | Short instruction line shown below the title in the **Custom Content Parts** admin list |
| Icon | FontAwesome class shown next to the title in the admin list, for example `fa-cube` or `fa-star` |
| Active | Inactive definitions stay in the list but are not offered to editors |

:::note
When the key is lowercased and stripped of other characters on save. When at least one content part uses the key, the field is locked and shows a lock badge with the usage count. Create a new definition instead of renaming a key that content already uses.
:::

:::note
A title without a key derives the key from the title. Two definitions cannot share a key.
:::

## Field definitions

The card **Field Definitions** holds the field table. Click **Add Field** to add a row, drag the grip handle to reorder rows, and click the trash button to remove one. Row order is the order editors see.

| Column | Purpose |
| --- | --- |
| Key (Tag) | Lowercase field key. The table previews the template tag as `{FIELD_KEY}` |
| Label / Title | Field label in the editor form. The second line holds the optional placeholder text |
| Type | Field type, see the table below |
| Divider | Renders an `<hr>` divider before this field in the editor form |
| Options / Config | Values for **Dropdown** and **Radio**, and the optional default value for every type |
| Action | Deletes the row after a confirmation |

### Field types

| Type | Template tag value |
| --- | --- |
| Text (Single line) | Plain text |
| Textarea | Multi-line text, optionally rendered as HTML or Markdown |
| WYSIWYG Editor | Rich-text HTML from the configured editor |
| Dropdown (Select) | Stored option key; per-option conditionals, see below |
| Radio (Option) | Stored option key; per-option conditionals, see below |
| Checkbox / Toggle | A space when on, empty when off; use the `[FIELD]` conditional for fixed text |
| Integer Number | Whole number |
| Decimal / Float | Number with decimals |
| Color Picker | Color value |
| Date | Date value |
| File Download | File URL resolved from the file center selection |
| Image Picker | Image URL resolved from the file center selection |
| URL / Link | Web address or link |

The form exposes the option values and the default value only. Imported JSON definitions can also carry `class`, `attributes`, `wrapper_class` and `label_class` for a field; `attributes` are inserted verbatim and must come from trusted configuration only.

For **Dropdown** and **Radio**, fill **Options / Config** with one option per line as `key:Label`. The `=` separator is accepted as well, and a line without a separator uses the same text as key and label. A text value with a colon is split at the first colon only.

`{FIELD_KEY}` renders the stored option **key**, not its label. For each option the renderer also fills a conditional tag named `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, where `OPTKEY` is the uppercased option key. Use these blocks to print labels or markup per choice:

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

The inner text of the block is inserted only for the matching option. `{STYLE_STYLE1}` works as a plain placeholder as well: it renders the option key when it matches and is empty otherwise.

### Reserved keys

Field keys must not be standard phpwcms content part tag names. These keys are rejected:

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Pick a domain-specific key such as `headline`, `subline` or `cta_label` instead. The save is rejected with a message naming the offending key.

:::warning
Changing a field key breaks existing data: stored records keep the old key and the new key stays empty. Prefer adding a new field over renaming one that editors already filled.
:::

## Starter template and template files

phpwcms renders a Custom Content Part through a template file. A template file is required: without one the content part renders no output. phpwcms looks for the following files in order and uses the first match:

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` of the active template set as last fallback

The folder form wins when both `default.tmpl` and a flat file exist. The starter template switch always writes the folder form.

### Create a starter template

1. Save the definition so the key exists.
2. On the edit form, keep the switch **Automatically create starter template file** on to write the boilerplate on save. When the file already exists the switch is labelled **Overwrite template file** and is off by default.
3. Alternatively copy the **Starter Template Boilerplate** textarea with **Copy to Clipboard** and save it manually under the path shown above.

The form shows a green badge with the path once the template file exists.

### Template syntax

The generated boilerplate shows the tags the renderer supports. Every section tag has an `_ELSE` counterpart (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`) that renders when the tag is empty:

| Tag | Value |
| --- | --- |
| `{FIELD_KEY}` | Value of field `field_key`, key uppercased |
| `[FIELD_KEY]…[/FIELD_KEY]` | Section rendered only when the field has a value |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Prefixed forms of the same tags; use them when a field key would collide with a standard content part tag |
| `[TITLE]…[/TITLE]` | Section around the content part title |
| `{TITLE}`, `{SUBTITLE}` | Content part title and subtitle |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Section around the `class` attribute value, so an empty attribute class leaves no stray markup |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Attribute class and ID from the content part settings |
| `{TEXT}`, `{HTML}` | Content from the plain text and HTML fields of the content part form |
| `{BEFORE}`, `{AFTER}` | Spacing values of the content part |
| `{ANCHOR}`, `{ID}` | Anchor switch and content part ID |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Definition key, title and description of the content part |

In **Repeater (List)** mode the template also uses record sections:

| Section | Wraps |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Markup before the first record |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | One record; repeated for every entry |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Markup after the last record |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Optional markup inserted between two records; a line break when absent |

Inside the entry template these loop tags are available:

| Tag | Value |
| --- | --- |
| `{ITEM_INDEX}` | Zero-based index of the current record |
| `{ITEM_NUM}` | One-based number of the current record |
| `{ITEM_TOTAL}` | Total number of records |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Render for the first record only, or for all others |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Render for the last record only, or for all others |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Kept per record and collected; `[DATA]…[/DATA]` in the header or footer receives all collected entry data |

Single Item mode renders the template once without the three record sections.

:::tip
The boilerplate picks markup per field type: checkboxes render a badge, images an `<img>` tag and URLs a link. Replace the example markup and classes with the markup your site needs, and keep the section tags around them.
:::

:::note
Custom templates in `template/inc_cntpart/custom/` are installation files. They stay in place across updates. Keep a copy with your template backups.
:::

## Import and export

- **Export JSON** on a list row downloads the definition as `custom_cpt_<key>.json`.
- **Import JSON** on the list page accepts an uploaded file or pasted JSON. The import creates a new definition and ignores the stored ID; a definition with the same key is not overwritten.
- Invalid JSON is rejected with a message and nothing is saved.

Use export and import to move a definition between installations. Ship the template file with it, and check field keys and options in the imported copy.

## Delete a definition

Use the trash button on the list row and confirm. Deleting removes the definition row from **Custom Content Parts** and from the content type list. Content parts that already use the key keep their stored records, and existing pages keep rendering through the template file under `template/inc_cntpart/custom/<key>/`. Editors can no longer add new content parts of that type. Create a definition with the same key again to edit the stored values in the form.

:::warning
Deleting a definition is not reversible in the backend. Export it first when content parts use it.
:::

## Editor view

Editors add the Custom CP content part and pick the definition by its title and icon. The form and its record handling are described in [Custom CP](../../editor/content-parts/36-custom-cp.md).

## See also

- [Custom CP content part](../../editor/content-parts/36-custom-cp.md)
- [Template system](../../integrator/templates/01-template-system.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
