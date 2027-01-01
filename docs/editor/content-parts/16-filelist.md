---
title: File list
description: Publish selected files from the file center as a download list with optional text.
sidebar_position: 16
---

# File list

Use the **File list** content part to publish files from the file center as an ordered download list. You choose the files, set their display name, title, target, thumbnail size and copyright line, and add an intro text above the list.

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

![File list content part form with template, file selection and description field](/img/manual/filelist/01-editor.webp)

## Fields

| Field | Purpose |
| --- | --- |
| Template | Select the template for the download list. The option **default** uses the template of the active template set. |
| Download | Turn on **Direct (not recommend!)** to link directly to the file instead of using the download handler. This option is disabled when the file archive blocks direct access. |
| Files | Select the files from the file center. Use the arrow buttons to change the order and the remove button to drop a file. |
| Description | Enter one line per file. Separate the parts with a pipe: `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Add a text that appears above the file list. |

## Notes

:::note
The **Description** line belongs to the file at the same position in the **Files** list. The hint under the field lists the columns in order.
:::

:::note
In the **target** part, enter `_blank`, `_parent` or `_self`. If it is empty, the link opens in a new window. Any other value is treated as a custom link URL, and the next word is its target.
:::

:::note
Set the **imagesize** part for image files to show a thumbnail of that size. Leave it empty to show the file icon instead.
:::

:::note
The template set offers variants such as card grids and compact single-line lists. Select the variant in the **Template** field.
:::

:::note
The **display name** part replaces the real file name in the list. Leave it empty to show the real file name.
:::

:::note
The **title** part appears as the link title. Leave it empty to show no title.
:::

:::note
The **copyright** part appears next to the file entry where the template places it.
:::

:::note
The **custom URL** part makes the file name link to that address instead of the download. Add a target after the URL if needed.
:::

:::note
Each file entry shows its extension, size, date and download counter where the template places them. The download counter of each file counts the clicks on the download link.
:::

:::note
The **Files** list order is the order on the website. Use the arrow buttons to move a file up or down.
:::

:::tip
The **Description** line stays with the file at the same position. Reorder the files and check that the lines still match.
:::

:::tip
The **Text** field is shown above the download list. Use it to explain the files.
:::

:::tip
Set the file to public and active in the file center before you select it here.
:::

:::warning
Only files that are public, active and in a public category appear in the file selection dialog. Files that need a frontend login are not listed in the selection dialog. Check the access of the file in the file center first.
:::

:::warning
With **Direct (not recommend!)** on, the link points to the file in the file archive. This only works when the file archive allows direct access.
:::

:::warning
If the file list is empty, the content part shows nothing.
:::

## See also

- [Link list](08-linklist.md) to list links instead of files
- [File center](../files-images/01-file-center.md)
- [Upload files](../files-images/02-upload-files.md)
