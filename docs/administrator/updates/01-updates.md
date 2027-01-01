---
title: Updates
description: Check for new phpwcms releases, apply the built-in update, and restore a previous version from the System Update page.
sidebar_position: 1
---

# Updates

Use **System → System Update** to check for a new phpwcms release and to apply it. The page shows the installed version, the latest available version, release notes, the update history, and restore actions.

![The System Update page with installed and available versions](/img/manual/updates/01-system-update.webp)

## Before you update

Back up your database and files before every update. Keep both backups off the web server.

1. Export a complete database dump.
2. Copy these files to a safe location outside the web server:
   - the configuration file `conf.inc.php`
   - the template directory
   - the file storage directory
   - the image cache directory
   - the private storage temporary folder
3. Save a directory listing of the current installation to prove what you had.

The built-in updater creates its own backup under the private storage backup folder on the same server. That backup helps with rollback but does not protect against server failure. Pull a copy off the host as well.

## Check for an update

1. Open **System → System Update**.
2. Read **Installed version** and **Available version**.
3. Click **Check for update** to fetch the latest release data again.

The page fetches release information from GitHub on the first visit and keeps the result for the session. If the fetch fails, check the internet connection and the GitHub API availability, or retry later.

## Apply an update

1. Open **System → System Update** and confirm an update is available.
2. Read the release notes.
3. Click **Backup & update now**.
4. Confirm the dialog.

The updater performs these steps:

1. Dumps the database to the backup folder.
2. Downloads the release package from GitHub and verifies its file list.
3. Plans added, modified, and deleted files. It skips `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/`, and selected root files (`.htaccess`, `robots.txt`). Template files are part of the release and are updated.
4. Applies the file changes in maintenance mode.
5. Updates the database schema.
6. Records the run in **Update history**.

The updater requires:
- a phpwcms version above 2.0.0
- no pending or failed database migrations
- the PHP `zip` extension
- a writable backup directory

When migrations are pending, log in to the backend once to run them before you update. Installs at version 2.0.0 or older use the standalone upgrade script or a manual archive upgrade instead.

The System Update panel has no private storage path field. Change `storage_path` in the **Paths** configuration group when the configured storage root is not writable.

## Restore a previous version

1. Open **System → System Update**.
2. Find the update run in **Update history**.
3. Click **Restore previous version**.
4. Confirm the dialog.

Restore is offered for rows with a stored file backup. Restoring copies the backed-up files back and marks the run as rolled back. Restore the database from your own backup when the schema must go back as well.

## Maintenance mode

During file changes, the site runs in maintenance mode. The flag expires automatically after 15 minutes. After a failed update, the flag stays active so a broken state is not exposed. Click **Clear maintenance mode** after you repair the cause.

:::note
- Updates preserve your configuration and installation-owned files.
- The updater preserves `robots.txt`.
- The backup folder contains a gzipped database dump, a file mirror, and a list of changed files with hashes. It is protected by a deny file.
- A free disk space check runs before the update. A run aborts when less than 10 MB is free.
:::

:::warning
If an update is rejected for an invalid manifest signature, do not bypass the check. Verify the release source.
:::

:::tip
After an update, empty the private storage temporary and cache folders and flush the image cache when image handling changed.
:::

## See also

- [Admin panel](../admin-panel/01-admin-panel.md)
- [Cache and performance](../cache-performance/01-cache-performance.md)
- [File storage](../file-storage/01-file-storage.md)
