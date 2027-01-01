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

## How the update system works

Every phpwcms release attaches two archives to its GitHub release:

- the **full release archive** with all files and Composer dependencies, and
- an **incremental archive** named `phpwcms-<version>-changes-from-<previous>.zip` that contains only the changed files plus a `DELETE-THESE.txt` listing files to remove.

The built-in updater downloads the full release package for the target version, verifies its file list against the signed manifest and applies the file plan. Database changes ship as small revision scripts (`rNNN`). Pending revisions run automatically on the next backend login; that is why a fresh update can ask you to sign in again.

## Update older installations

Installations at phpwcms 2.0.0 or older, including upgrades from the 1.x lines, cannot use the in-app updater. Update them with the standalone upgrader:

1. Back up database and files as described above.
2. Download `setup/upgrade.php` from the [phpwcms repository](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) and place it next to the installation or run it from the command line.
3. Run the script with PHP 8.5, either in the browser or via CLI. It creates its own database dump and file backup, applies the file changes and runs the pending database revisions.
4. Upgrades from phpwcms 1.x have no update manifest; the script needs the `--allow-unverified` option for those.

:::tip
For a 1.x to 2.x move, upgrade a local copy first, check the result, and swap folders afterwards. The detailed walkthrough is in the repository documentation on updating.
:::

## Manual update with the release archives

When the server cannot reach GitHub or the updater is unavailable, update manually:

1. Extract the incremental archive over the installation, or replace the installation files with the full release archive while keeping `include/config/conf.inc.php`, your content folders and your own templates.
2. Delete every file listed in `DELETE-THESE.txt`.
3. Sign in to the backend so pending database revisions run.

Keep your own templates in `template/inc_cntpart/`, `template/inc_css/` and `template/inc_settings/` and never edit shipped template set files or shipped samples in place. The updater and the incremental archive replace those shipped files.

## After an update

1. Sign in again if the update changed the session cookie.
2. Open **System → Security Check** and run **Repair safe findings**. Updates skip `content/`, `upload/`, `filearchive/` and `include/config/`, so protector files in those directories are not refreshed automatically.
3. Check the frontend start page, a backend login, the file center and an image upload.
4. Flush the image cache if the update changed image handling.
5. Read the release notes for manual follow-up steps.

## Update problems

- **Update stuck or error 500 after an update:** stale revision markers in the private storage `tmp/` folder can block the database upgrade. Delete the `r*.checked.tmp` files there, sign out and sign in again. See [Troubleshooting](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **A file you customized was overwritten:** customizations belong in your own files. Restore the file from your backup and save it under a new name; see [Integrator tips](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **A deprecated tag stopped working:** deprecated tags are removed features and stay off by default. Replace them with current tags; see [Moving from phpwcms 1.x](../../tips/migrating-from-1x.md).

## Which PHP version for which release line

| phpwcms line | PHP |
| --- | --- |
| 2.0.x (current development) | 8.5 or newer |
| 1.12.x (stable) | 8.2 or newer |
| 1.9.x (legacy) | 7.4 or newer |

On hosts with older PHP, move to a release line matching the available PHP version. A PHP upgrade needs a phpwcms release that supports it; do not patch shipped core files.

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
- [Troubleshooting](../../tips/troubleshooting.md)
- [Moving from phpwcms 1.x](../../tips/migrating-from-1x.md)
