---
title: Custom CP
description: Display structured data rows using fields and layouts defined in Custom Content Parts.
sidebar_position: 36
---

# Custom CP

Use the **Custom CP** content part to display data records based on a definition from the admin area **Custom Content Parts**. An administrator sets the fields, mode, and layout; editors fill in the values for each article.

![Custom CP settings in the article editor](/img/manual/custom-cp/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout for this custom content part. Templates for the same definition appear first. |
| Item | One data record. In **Single Item** mode, the form shows one record. In **Repeater (List)** mode, click **Add** to create more records, drag the handle to reorder them, and use the trash button to delete a record. |
| Definition fields | The fields defined by the administrator. Each label, field type, and instruction comes from the definition. |

### Field types

| Field | Purpose |
| --- | --- |
| Text (Single line) | Single-line text. |
| Textarea | Multi-line text, optionally rendered as HTML or Markdown. |
| WYSIWYG Editor | Rich-text content in the editor. |
| Dropdown (Select) | Select one option from a menu. |
| Radio (Option) | Select one option from radio buttons. |
| Checkbox / Toggle | On or off switch. |
| Integer Number | Whole number. |
| Decimal / Float | Number with decimals. |
| Color Picker | Color value. |
| Date | Date value. |
| File Download | File selected from the file center. |
| Image Picker | Image selected from the file center. |
| URL / Link | Web address or link. |

## Notes

:::note
Definitions are created and edited in **Design → Custom Content Parts**. Administrators build the fields and modes there and design the output template. See [Build and design Custom Content Parts](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Single Item** shows one record with all fields. **Repeater (List)** shows one or more records in a sortable list.
:::

:::note
The form shows only the fields defined for the selected custom content part. Field labels and instructions come from the definition.
:::

:::note
Text fields can render as plain text, HTML, Markdown, or WYSIWYG depending on the field definition. Use the field as configured by the administrator.
:::

:::note
Values can use `@@...@@` language tags. phpwcms replaces each tag with the translation for the visitor's language.
:::

:::note
Select **Template** to use a layout prepared for this definition. The default layout applies when no template is selected.
:::

:::warning
Changes to a definition affect all content parts that use it.
:::

## See also

- [Build and design Custom Content Parts](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Recipe](32-recipe.md)
- [Tabs](35-tabs.md)
- [Languages](../languages/01-languages.md)
