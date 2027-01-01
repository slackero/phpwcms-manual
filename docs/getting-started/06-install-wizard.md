---
title: Setup wizard walkthrough
description: "Follow the phpwcms setup wizard page by page, from the license and system check to the finished configuration."
sidebar_position: 2
---

# Setup wizard walkthrough

The setup wizard installs phpwcms in the browser. It checks the server environment, creates the database tables, sets up your administrator account and writes the configuration file. This page walks through all eight pages with screenshots.

## What you will do

1. Accept the license and review the environment check.
2. Choose the edition and enter the database connection.
3. Create the administrator account and configure site URL and email.
4. Confirm paths, content defaults and template sets.
5. Finish with the permissions check and remove the `setup` directory.

## Before you start

- The phpwcms files are uploaded and the web server configuration is in place. See [Install phpwcms](01-install.md).
- You have the database host, database name, user and password.
- The database user may create tables, and the database itself may be created by the wizard when it is missing.
- The pages are reached over HTTPS. The progress bar at the top shows the eight steps and highlights the current one.

## 1. License

Open `https://<your-site>/setup/index.php`. The first page shows the GNU General Public License. Scroll the license box to the end; only then the checkbox becomes active.

1. Scroll the license text to the bottom.
2. Tick **I have read and accept the GNU General Public License**.
3. Click **I Agree & Continue**.

![The license page with the accepted GPL checkbox and the continue button](/img/manual/install/01-license.webp)

:::note
phpwcms refuses to run the wizard while `include/config/conf.inc.php` exists. An installation is then reported as blocked on this page. Remove the file to re-run setup, or go to the login page.
:::

## 2. System check

The wizard inspects the server and shows green badges for every requirement it finds. It checks the web server, the PHP version (8.5 or newer), the MySQLi extension and client driver, and the sodium library.

![The core environment checks with green status badges](/img/manual/install/02-system-check.webp)

Below the core checks the wizard lists image processing tools and their supported formats. At least one engine is required for thumbnails. Imagick, the ImageMagick command line, GraphicsMagick, GD and NetPBM are detected separately.

![The detected image tools and their supported formats](/img/manual/install/02b-system-check-tools.webp)

Review the remaining recommendations: PHP extensions such as curl, mbstring, intl, openssl, zip and fileinfo, plus memory limit and upload sizes. Warnings do not block the installation. The wizard only stops when `setup/setup.conf.inc.php` is not writable; follow the hint on the page to fix the permissions.

Click **Continue**.

## 3. Edition

Choose the edition:

- **Standard Edition** — the free GPL edition. Leave the license key empty. This is the normal choice.
- **Whitelabel Edition** — enter the signed whitelabel license key you received. The wizard validates the key and shows licensee, domain and expiry.

Click **Start Setup**.

![The edition selection with Standard Edition and the optional whitelabel key field](/img/manual/install/03-edition.webp)

## 4. Database

Enter the database connection details. The wizard keeps the page open and reveals the next section after each **Save & Continue**.

| Field | What to enter |
| --- | --- |
| **Host & Port** | Database server host and port; local servers usually use `localhost` and `3306`. |
| **DB Username** | Database user. |
| **DB Password** | Password for that user. |
| **Database Name** | Name of the database. It is created automatically when it does not exist. |
| **Table Prefix** | Prefix for all phpwcms tables; the default `phpwcms` is fine. |
| **Persistent Connection** | Leave off unless your host recommends persistent MySQL connections. |

![The database connection form filled in](/img/manual/install/04-database.webp)

1. Fill in the connection details and click **Save & Continue**. The wizard connects and shows the detected MySQL or MariaDB version.
2. In **Language & Charset Settings**, pick the default frontend language and tick all languages your site will support. The collation is set to `utf8mb4_unicode_ci`; new installations always use UTF-8 with `utf8mb4`. Click **Save & Continue**.

![Language and charset settings with English selected as default language](/img/manual/install/05-database-language.webp)

3. In **Database Schema Initialization**, keep **Create initial phpwcms database tables** checked and click **Save & Continue**. The wizard reports successful table creation.

Now the **Superuser Administrator Settings** section appears. Create your backend administrator account:

| Field | What to enter |
| --- | --- |
| **Admin Full Name** | Display name, for example `Webmaster`. |
| **Admin Username** | Login name. |
| **Password**, **Repeat Password** | A strong password; both must match. |
| **Admin Email** | Address that receives system mail and password recovery links. |

![The created tables and the administrator account form](/img/manual/install/06-admin-account.webp)

4. Fill in the account and click **Save & Continue**. The wizard confirms the saved administrator and changes the button to **Continue to Step 3**.
5. Click **Continue to Step 3**.

:::tip
Keep the database name and table prefix. You only need both when restoring a backup or editing tables later.
:::

## 5. Site URL and email

The wizard detects your site URL and timezone. Accept the detected values unless the site is behind a proxy or uses a canonical public URL; in that case enter the public URL.

| Field | What to enter |
| --- | --- |
| **Site Basis URL** | Public address of the site. Leave empty to use the detected URL. |
| **PHP Timezone** | Server timezone for dates and times. |
| **From / Reply-To Email** | Sender address for system mail; use an address of your domain. |
| **From / Reply-To Name** | Sender name. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** or `UNIX sendmail`. SMTP is the reliable choice for most hosts. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Shown when SMTP is chosen. Enable **Use SMTP Authentication** when the server requires a login. |

Click **Save & Continue**.

![The site URL, timezone and mail transport settings](/img/manual/install/07-site-email.webp)

:::note
Most mail problems come from the mail transport. If unsure, leave `PHP mail()` selected and switch to SMTP later in **System → Configuration** under **Email**. The configuration page has a **Send Test Email** action.
:::

## 6. Internal paths and storage

The path names are pre-filled and only need a change for unusual servers or a subdirectory installation. Path values must not start or end with a slash.

| Field | Default | Purpose |
| --- | --- | --- |
| **Document Root** | Detected server path | Server path of the document root. |
| **phpwcms Subdirectory** | empty | Name of the installation folder when phpwcms is not in the document root. |
| **File Archive Directory** | `filearchive` | Private file storage. |
| **Template Directory** | `template` | Site templates. |
| **FTP Upload Directory** | `upload` | FTP upload area. |
| **Private Storage Directory** | `../phpwcms-storage` | Folder outside the document root for temporary files, cache, logs, backups and form uploads. |
| **CDN Image URL** | empty | Optional CDN domain for rendered images. |

![The internal paths and private storage settings](/img/manual/install/08-paths.webp)

Click **Save & Continue**. The wizard creates the private storage tree when it is missing and stops when the directory cannot be created or is not writable.

## 7. Content and media defaults

Set the basic limits and choose the template sets:

| Field | Meaning |
| --- | --- |
| **Max File Upload Size** | Maximum upload size in bytes. |
| **Content Column Width** | Base width of the content column in pixels. |
| **Thumbnail Dimensions** | Size of list thumbnails. |
| **Preview Dimensions** | Size of preview and popup images. |
| **Session Timeout** | Backend session lifetime in seconds. |
| **Template Sets & Page Layouts** | Ticked page layouts that are installed as layout templates; every modern set offers **Full width**, **Left sidebar** and **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Optional; downloads the mPDF addon from the matching GitHub release and enables PDF output. A failed download does not stop setup. |
| **Graphics Engine** | Image engine used for thumbnails. The list marks installed and recommended engines. |
| **CLI Library Path** | Directory of the ImageMagick or GraphicsMagick binaries when a command line engine is chosen. |
| **JPEG Quality**, **WebP Quality** | Output quality between 25 and 100. |
| **Sharpen Level** | Sharpening strength for ImageMagick and GraphicsMagick engines. |

![The content limits and the template set selection](/img/manual/install/09-media-defaults.webp)

All three **Bootstrap 5** layouts are ticked by default. The first selected layout becomes the default template. You can install layouts from other template sets later by selecting the set in the layout template; the setup selection only seeds the layout templates.

![The remaining template sets, the PDF export option and the graphics engine settings](/img/manual/install/09b-media-template-sets.webp)

Click **Save & Continue**.

## 8. Finalization and permissions check

The last page checks the public directories and the private storage tree and shows a green **Writable (OK)** badge for each. Click through to finalize. The wizard writes `include/config/conf.inc.php`, seeds the installation configuration files from their `dist.*` templates and installs the selected layout templates.

![The finalization page with all directories writable and the configuration status](/img/manual/install/10b-finalize-status.webp)

The **Configuration Status** confirms that `conf.inc.php` was written to `include/config/`. The **ATTENTION** banner reminds you to delete or secure the `setup` directory. Use **Go to Login** to sign in.

## What the wizard writes

| Target | Content |
| --- | --- |
| `include/config/conf.inc.php` | The complete configuration based on your inputs. It is only written when it does not exist. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Installation copies seeded from their `dist.*` templates. Existing files are never overwritten. |
| `.htaccess` | Created from `_.htaccess` when the document root has no `.htaccess`. |
| `setup/setup.conf.inc.php` | The wizard's working state; removed after finalization. |
| `include/vendor-mpdf/` | Optional mPDF addon when selected. |
| Database | The initial tables, the administrator account and the selected layout templates. |

## Re-running the wizard

- The wizard state lives in `setup/setup.conf.inc.php`, so you can leave and resume the wizard.
- To start over on a live server, delete `include/config/conf.inc.php`. Existing database tables are then detected and reused; the wizard does not drop them.
- When the browser cannot write the configuration file, the finalize page offers to download it. Place it at `include/config/conf.inc.php` yourself. Downloading the file locks the wizard; remove the `$NO_ACCESS = true;` line from `setup/setup.conf.inc.php` to re-enable it.

## What you learned

- What each wizard page checks and records.
- Which wizard fields matter for a public site: URL, timezone, mail transport, private storage path and template sets.
- Which files the wizard writes and what it leaves alone.
- How to restart the wizard safely.

## Next steps

- [Configuration and environment](07-configuration.md) — configuration files, private storage and environment basics.
- [Log in to the backend](02-login.md) — sign in with the new administrator account.
- [Directory structure](08-directory-structure.md) — where every installed file lives.
