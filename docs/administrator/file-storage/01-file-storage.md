---
title: File storage
description: Configure file storage paths, upload limits, and file handling in the phpwcms Configuration page.
sidebar_position: 1
---

# File storage

All uploaded files are stored in one file storage directory on the server. The database maps each file to its stored name. File storage values are configuration settings. Edit them in **System → Configuration** under the **Paths**, **Content**, **Content defaults**, and **Images & media** groups.

![The Paths settings group in the Configuration page](/img/manual/file-storage/01-paths.webp)

## Storage settings

Open **System → Configuration** and expand **Paths** to view these settings:

| Setting | Default | Effect |
| --- | --- | --- |
| `root` | empty | Document root subdirectory when the site runs in a subfolder. Leave empty for the web root. |
| `file_path` | `filearchive` | Name of the file storage directory below the document root. |
| `templates` | `template` | Name of the template directory below the document root. |
| `storage_path` | `../phpwcms-storage` | Private storage directory outside the document root. It holds backups, temporary files, cache files, and logs. |
| `ftp_path` | `upload` | Directory that the **Select previously uploaded files** section in **Files → Multiple file upload** reads. Do not start or end the value with a slash. |

Open the **Content**, **Content defaults**, and **Images & media** groups for the upload and download settings:

| Setting | Default | Group | Effect |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Maximum upload size per file in bytes (50 MB). |
| `allowed_upload_ext` | long list | Content defaults | Comma-separated list of allowed upload extensions. Uploads with other extensions are rejected. |
| `multimedia_ext` | list of audio and video extensions | Images & media | Extensions that the file browser treats as multimedia entries. |
| `trash_delete_files` | `false` | Content defaults | When enabled, emptying the file trash deletes the stored file. When disabled, the file moves to the deletion folder. |
| `sanitize_dlname` | `0` | Content defaults | Rewrites special characters in download file names when a browser has problems with them. |
| `inline_download` | `1` | Content defaults | Opens supported files in the browser instead of forcing a download. Images, PDF, plain text, CSV, audio, and video qualify. Other types always download. |

Change the value and click **Save values**. Some values live in `conf.inc.php` on the server. Edit them there when the setting is not shown in the Configuration page.

## Server-level values

The server administrator sets these values directly in `conf.inc.php`:

- The database connection values.
- The admin account and password.
- Settings marked as protected in the configuration comparison.

Do not edit protected values from the Configuration page. The page blocks changes to them.

After you change a server-level value, ask your hosting provider or administrator to confirm that the web server user can write to the storage directories.

## Upload checks

Every upload passes these checks in order:

1. The file name is cleaned and the extension is detected.
2. The file size is compared with `file_maxsize`.
3. The target folder below the file storage is created.
4. The extension is compared with `allowed_upload_ext`.
5. For images, the actual image data must match a supported image type.

The PHP limits `upload_max_filesize` and `post_max_size` also cap every upload. The effective limit is the smaller of `file_maxsize` and the PHP limits.

## Select previously uploaded files

1. Upload files by FTP into the `ftp_path` directory.
2. Open **Files → Multiple file upload** in the backend and use the **Select previously uploaded files** section.
3. Select the files to import.
4. Choose a target file folder.
5. Submit the form.

Each imported file receives a stored name and a database entry. Every imported file still passes the upload checks.

## File storage layout

| Entry | Meaning |
| --- | --- |
| Stored files | Uploaded originals under their stored names. |
| `can_be_deleted/` | Deletion folder for files moved by **Remove delete files**. It is never emptied automatically. Delete its contents manually. |
| Placeholder image | Shown when a referenced image is missing. |
| Memory image | Shown when PHP memory is too low to resize an image. |

Downloads run through the phpwcms download script with range support and ETag headers. Direct links to files in the storage directory are not the intended path.

:::note
- There is no storage quota. The only limits are `file_maxsize` per file and the disk space of the host.
- The deletion folder is not removed by updates. Check its contents from time to time and delete old files manually.
:::

:::tip
- After you change `trash_delete_files`, run **System → Remove delete files** to process files already marked as deleted.
- Flush the image cache after you change image settings. See [Image processing](../image-processing/01-image-processing.md).
:::

## See also

- [Image processing](../image-processing/01-image-processing.md)
- [Cache and performance](../cache-performance/01-cache-performance.md)
- [Admin panel](../admin-panel/01-admin-panel.md)
