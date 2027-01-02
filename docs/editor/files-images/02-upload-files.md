---
title: Upload files
description: Upload a single file with its title, description, copyright, alternative text, tags and status settings.
sidebar_position: 2
---

# Upload files

Use the upload form to add a single file to a file center folder and to describe it directly. The stored file gets an entry in the file list with all metadata you enter here.

## Before you start

- You are signed in to the backend with access to **Files** in the main menu. See [Log in to the backend](../../getting-started/02-login.md).

![Upload form with directory, file selection, metadata fields and status switches](/img/manual/upload-files/01-upload-form.webp)

1. Open **Files** in the main menu and choose **File center**.
2. Click the upload button in the toolbar of **Private files** to upload into the root directory, or open the action menu of a folder and choose **Upload file**.
3. Choose the target in **Directory** and select the file in **Upload**.
4. Fill in the metadata, check the status switches and click **Upload files**.
5. Click **Close** to return to the file list without uploading.

## Fields

| Field | Purpose |
| --- | --- |
| Directory | Target folder for the upload. **Root directory** is the base level of your private files. |
| Upload | The file to upload. You upload one file per submit. |
| IPTC data | Checkbox **Use for caption, copyright etc. as long yet unset** fills title, description, copyright and alternative text from the IPTC data of an image, but only for fields that are still empty. |
| Title (attribute) | Title of the file and title attribute for files shown in content parts. |
| Description | Longer description of the file. |
| Copyright | Copyright note for the file. |
| Alternative text | Alternative text for images. |
| Keywords | Predefined keyword categories. A category marked **Required (select at least one file)** needs a selected value. |
| Additional | Short additional info line for the file. |
| Tags | Free tags for the file. Enter a term and confirm with the tab key; existing tags are suggested. |
| Sorting | Sort value inside the folder. Files with the same value sort by name. |
| Status | Switches **Active**, **Secured frontend download only**, **Public** and **Allow download in gallery**. |
| Replace eponymous files | When an active file with the same name exists in the target folder, the upload replaces its content and keeps the file ID and link. |

The switches work as follows:

- **Active** makes the file visible in listings. Inactive files stay in the file center but are not offered.
- **Public** shows the file in the public file list and makes it available to other backend users.
- **Secured frontend download only** restricts frontend downloads to visitors who are logged in.
- **Allow download in gallery** marks the file for download handling in galleries.
- **Replace eponymous files** replaces the content of a file with the same name instead of adding a second file. The old upload is marked as a replaced file and does not appear in the trash can. A super admin removes replaced files with **System** → **Remove delete files**. Cached thumbnails of the replaced file are cleared.

## Keywords versus tags

The form has two fields that look similar but work differently:

| Field | Kind | Source |
| --- | --- | --- |
| **Keywords** | Predefined categories, one select per category with fixed keys | Defined by an administrator in **Admin → File categories** |
| **Tags** | Free comma-separated terms | Typed per file, with suggestions from existing tags |

**Tags** offer suggestions from the shared categories pool: all stored tag names except `module_shop` entries, so article keywords, file tags, news tags and calendar tags can show up as suggestions. Each item still stores its own list: file tags are saved as categories of type `file`, article keywords as type `article`. File center **Search** matches file names, **Additional**, **Description** and **Keywords**. Free **Tags** are not searched.

**Keywords** are structured metadata: a category marked **Required** rejects the save until a key is chosen. They are defined in **Admin → File categories**. See [File categories](../../administrator/file-categories/01-file-categories.md).

The **Secured frontend download only** switch hides files from anonymous visitors; see [Protect content with frontend login](../protect-content/01-protect-content.md).

When the site allows more than one language, the metadata fields show one tab per language. The **Default** tab holds the default language, and the other tabs hold translations of the title, description, copyright and alternative text.

## Upload restrictions

:::note
Files named `.htaccess`, `web.config`, `lighttpd.conf` or `nginx.conf`, and names that start with a dot, are rejected for security reasons.
:::

:::note
Files without an extension and files with an extension outside the allowed upload list are rejected with a message that names the allowed extensions.
:::

:::note
The upload size is limited by the server upload limit and by the configured maximum file size. A larger file is rejected with a message that names the maximum allowed size.
:::

:::warning
If a file with the same name exists in the target folder and **Replace eponymous files** is off, the upload is rejected with a message that names the existing file.
:::

## Next steps

- Organize files and folders: [File center](01-file-center.md).
- Upload many files at once: [Multiple file upload](03-multiple-upload.md).
- Use images in an article: [Images](../content-parts/09-images.md).
- Define keyword categories: [File categories](../../administrator/file-categories/01-file-categories.md).
- Hide files from anonymous visitors: [Protect content with frontend login](../protect-content/01-protect-content.md).
