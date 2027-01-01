---
title: Multiple file upload
description: Upload many files at once with the dropzone or take over files that were uploaded to the server via FTP.
sidebar_position: 3
---

# Multiple file upload

The multiple file upload page brings many files into the file center at once. Drag and drop files into the dropzone, or copy files to the server by FTP. Then mark the files in the list and take them over into the file center.

![Multiple file upload page with dropzone and FTP file takeover list](/img/manual/multiple-upload/01-multiple-upload.webp)

Open **Files** in the main menu and choose **Multiple file upload**. The page contains two cards: **Multiple file upload** and **Select previously uploaded files**.

:::note
The page is available only to backend users with the multiple file upload permission.
:::

## Dropzone upload

1. Drag one or more files from your computer into the dropzone, or click the dropzone to select files.
2. The upload starts immediately for every selected file. Use **Cancel** on a file to stop its upload.
3. The uploaded files are stored in the FTP folder. After each upload, the card **Select previously uploaded files** refreshes and lists the new files. The files are not yet file rows in the file center.
4. Check the messages below the dropzone when a file was rejected. A file that already exists in the FTP folder is reported with a message that names the file.

## FTP takeover

1. Copy the files to the FTP folder configured for your site on the server.
2. Open **Multiple file upload**. The card **Select previously uploaded files** lists all files found in the FTP folder with columns **Mark**, **Available files** and **Size**.
3. Mark the files you want to take over. Use the checkbox in the header row to mark **All** files.
4. To remove marked files from the FTP folder, click **Delete selected files** and confirm the question.
5. Fill in the form below the list. The values apply to every marked file.
6. Click **Take over selected files**. The message **Every selected file was taken over!** confirms the import.

:::note
When the FTP folder contains no files, the list shows **There are no files available – you have to upload one by ftp or the the multiple file upload.**
:::

:::note
The button **Take over selected files** stays disabled until at least one file is marked.
:::

## Takeover fields

| Field | Purpose |
| --- | --- |
| Directory | Target folder in the file center. **Root directory** is the base level. |
| Create folder | Creates a new folder with this name in the root directory and imports into it. |
| IPTC data | Checkbox **Use for caption, copyright etc. as long yet unset** fills empty metadata fields from IPTC data of images. |
| Title (attribute), Description, Copyright, Alternative text | Metadata for the taken over files. One set per enabled language; **Default** is the default language tab. |
| Keywords | Predefined keyword categories. A required category needs a selected value. |
| Additional | Short additional info line for the files. |
| Tags | Free tags. Enter a term and confirm with the tab key. |
| Status | Switches **Active**, **Public** and **Replace eponymous files** for all marked files. |

:::note
**Replace eponymous files** replaces active files with the same name in the target folder and keeps their file ID and link, like the single-file upload form.
:::

:::note
The dropzone rejects a file that already exists in the FTP folder with a message that names the file.
:::

:::warning
Files uploaded by FTP or with the dropzone are not visible in the file center until you take them over. After the takeover they become normal file rows with the status set in the takeover form.
:::

## Next steps

- Browse and organize files: [File center](01-file-center.md).
- Upload a single file: [Upload files](02-upload-files.md).
- Use images in an article: [Images](../content-parts/09-images.md).
