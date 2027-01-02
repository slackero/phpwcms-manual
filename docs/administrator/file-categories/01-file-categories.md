---
title: File categories
description: Define keyword categories and selectable keys for files in the Admin menu, and assign them when uploading or taking over files.
sidebar_position: 1
---

# File categories

**Admin → File categories** defines the keyword categories and keys that appear as **Keywords** selects in the file upload form, the edit file form and the FTP takeover form. Each category holds any number of keys; editors pick one key per category for a file.

![The File categories page with the category tree and a category form](/img/manual/file-categories/01-file-categories.webp)

## Before you start

- You are signed in with an account that has the **File categories** permission. See [Users and usergroups](../users-usergroups/01-users-and-usergroups.md).
- You are not working with **Tags**. Free tags are typed per file and share their pool with article keywords. See [Upload files](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Create a category

1. Open **Admin → File categories**.
2. Click **Create new file category**.
3. Fill in the fields:

   | Field | Purpose |
   | --- | --- |
   | Category name | Name shown as the label of the **Keywords** select in file forms. Required |
   | Sorting | Sort value of the category in the list |
   | Active | Inactive categories and keys are not offered for selection |
   | Needed | Makes the category required: a file form rejects the save until a key of this category is selected |

4. Click **Update** or **Create**.

## Add a key to a category

1. In the category overview, click the key button on the category row. The buttons show a tooltip with the action.
2. Choose **File category** when the key form opens for a new key.
3. Enter the **File key name** and an optional **Sorting** value.
4. Keep **Active** on to offer the key for selection.
5. Click **Update** or **Create**.

Keys appear indented below their category with a sort badge. Use the eye button to toggle the active state of a category or key, and the trash button to delete one after a confirmation.

## Category tree actions

| Action | Effect |
| --- | --- |
| Expand triangle | Shows or hides the keys of a category |
| Key button | Adds a key to this category |
| Pencil button | Edits the category name, sort value and switches |
| Eye button | Toggles active state |
| Trash button | Deletes the category |
| **Create new file category** | Opens the empty category form |

:::note
Deleting a category or key removes it from the selection lists. Files that already store the key keep their stored value.
:::

:::warning
A file form with a **Needed** category rejects the upload or save when no key of that category is selected. Keep the category active with at least one active key, or turn **Needed** off, before editors upload files.
:::

## Where keywords appear

The categories and keys you define here show up in these forms:

- **Upload file** and **Edit file info** in the file center (`Keywords` row, one select per active category). See [Upload files](../../editor/files-images/02-upload-files.md).
- **FTP takeover** in **Files → Multiple file upload**, where the **Keywords** row offers the same categories for every marked file. See [Multiple file upload](../../editor/files-images/03-multiple-upload.md).

Editors pick one key per category. The category name labels the select and the key names appear as option labels, so choose self-explanatory key names.

## See also

- [Upload files](../../editor/files-images/02-upload-files.md)
- [Multiple file upload](../../editor/files-images/03-multiple-upload.md)
- [File center](../../editor/files-images/01-file-center.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
