---
title: File center
description: Browse, organize and manage your uploaded files from the backend file center.
sidebar_position: 1
---

# File center

The file center holds every file and folder your website uploads. Open **Files** in the main menu and choose **File center** to work with your private files, the public file list, the file search and the trash can.

## Before you start

- You are signed in to the backend with access to **Files** in the main menu. See [Log in to the backend](../../getting-started/02-login.md).

![File center with Private files, Public files, Search and Trash can tabs](/img/manual/file-center/01-file-center.webp)

## Tabs

| Tab | Purpose |
| --- | --- |
| Private files | Your own folder tree and files. A user with full admin rights sees files of all users. |
| Public files | Read-only list of files that are marked public. Files are grouped by user. |
| Search | Search file names, **Additional** info, **Description** and predefined **Keywords**. Select **AND** or **Or**, select **All files**, **Private** or **Public**, enter your term in **Search for** and click **Start search**. |
| Trash can | Files you moved to the trash. Restore a file with **Restore (undo trash)** or delete it with **Final deletion**. |

The toolbar on the right of the tab row is specific to the open tab. In **Private files** it offers a button to upload a file to the root directory and a button to create a new folder in the root. Both tabs offer **Open all directories** and **Close all open directories**, a thumbnails switch and the file help dialog that explains every icon.

## Folder and file rows

- A folder row starts with a folder icon. Click the small triangle or the folder to open or close the folder.
- A file row shows the file name and a thumbnail when thumbnails in the list are enabled.
- Click the pencil button on a file to open its metadata with **Edit file info**. On a folder the same button opens **Edit dir** for the folder name and description.
- Click the eye icon to switch a row between active and inactive.
- Click the lock icon to switch a row between public and private.
- The action menu of a file offers **Cut**, **Download file** and **Put into trash**. A file in use cannot be put into the trash.
- The action menu of a folder offers uploading a file into the folder, creating a subfolder and **Delete dir** when the folder is empty.

## Usage dot

Each file row shows a colored dot that tells you whether the file is in use:

| Dot | Meaning |
| --- | --- |
| Red | A content part or a module currently uses the file. You cannot delete it. |
| Yellow | The file was uploaded less than 24 hours ago and is not in use yet. |
| Green | The file is not in use and is older than 24 hours. |
| Black | The file was used before but is no longer referenced. |

## Cut and paste

1. Open the action menu of a file and choose **Cut** to put the file on the clipboard.
2. Find the target folder row. In its action menu, **Paste clipboard file** replaces **Make new directory**.
3. Click **Paste clipboard file** to move the file into the folder.
4. To move the file back to the base level, click the **Paste clipboard file into root directory** toolbar button. It replaces the new-folder button in the toolbar while a file is on the clipboard.

## Trash can

Files in the trash stay on the server until a user with file deletion permission runs the final cleanup. Open **Trash can** to restore a file with **Restore (undo trash)** or to remove it with **Final deletion**. **Delete all files in trash** removes every file in the trash list, and **Show private files** returns to the private tab.

:::note
Only the owner of a file or a user with full admin rights can move the file to the trash.
:::

:::note
A folder cannot be deleted while it contains files or subfolders.
:::

:::note
Files replaced by a new upload with the same name are kept as replaced files and are removed by the same final cleanup.
:::

## Next steps

- Upload a single file: [Upload files](02-upload-files.md).
- Upload many files at once: [Multiple file upload](03-multiple-upload.md).
- Use images in an article: [Images](../content-parts/09-images.md).
