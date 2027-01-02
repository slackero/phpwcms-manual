---
title: Install phpwcms
description: "Prepare the server, upload the files and start the setup wizard for a fresh phpwcms 2.x installation."
sidebar_position: 1
---

# Install phpwcms

This page prepares a fresh phpwcms 2.x installation: server requirements, files, permissions and web server settings. When the files are in place, continue with the [pictured setup wizard walkthrough](06-install-wizard.md).

## What you will do

1. Check the server environment.
2. Download and upload the phpwcms files.
3. Configure the web server and directory permissions.
4. Open the setup wizard and finish the installation.
5. Remove the `setup` directory.

## Before you start

phpwcms 2.x runs on current infrastructure only. Check with your host before uploading files.

| Area | Requirement |
| --- | --- |
| Web server | Apache 2.4, Nginx or IIS with PHP support |
| PHP | 8.5 or newer |
| Database | MySQL 5.5+ or MariaDB 10.4+, created database and user |
| Image processing | At least one of Imagick, ImageMagick CLI, GraphicsMagick, GD2 or NetPBM |
| Disk | Enough space for uploads plus a private storage directory outside the web root |
| HTTPS | Recommended; run the setup wizard over direct HTTPS |

Required PHP extensions are `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` and `ctype`; `curl` and `bcmath` are needed for external APIs and the optional PDF export. The setup wizard checks all of them for you on its second page.

:::tip
Docker users can skip PHP and database setup and start the bundled stack instead. See [Run the bundled Docker stack](#run-the-bundled-docker-stack).
:::

## Run the bundled Docker stack

The phpwcms source repository ships a complete local development stack in `docker-compose.yml`. It is a development environment: do not expose it to production as-is.

1. Clone the repository and enter the directory.
2. Start the stack:

   ```bash
   docker compose up -d
   ```

3. Open the setup wizard at `http://localhost:8080/setup/index.php`.
4. In the database step enter host `db`, port `3306`, database `phpwcms`, user `phpwcms`, password `phpwcmspassword`.
5. Complete the wizard and sign in at `http://localhost:8080/`.

| Service | Port on the host | Purpose |
| --- | --- | --- |
| `web` | `8080` | phpwcms on Apache with the repository bind-mounted at `/var/www/html` |
| `nginx` | `8082` | The same codebase through nginx and PHP-FPM, to verify the shipped nginx rules |
| `db` | `3307` | MariaDB 10.11 with `utf8mb4` default character set |
| `phpmyadmin` | `8081` | Database UI; host `db`, port `3306` |
| `mailpit` | `8026` web, `1026` SMTP | Catches every outgoing email; the stack routes PHP `mail()` to it |

The named volumes `db_data` and `phpwcms_storage` keep the database and the private storage directory. The web directory is your working copy, so source edits show up immediately. `docker compose down` stops the stack and keeps the volumes; add `-v` to remove them and start from a clean install.

:::note
The Docker images ship PHP 8.5 with the needed extensions, Imagick with read-only PDF/EPS/PS/XPS support, the image command-line tools, and mail routed to Mailpit. Outgoing mail therefore lands in the Mailpit web UI at `http://localhost:8026` instead of the internet.
:::

:::warning
These values (`rootpassword`, `phpwcmspassword`, Mailpit without authentication) are development defaults. Never reuse them on a server reachable from the internet.
:::

## Download and upload the files

1. Download a phpwcms 2.x release archive from the [phpwcms releases](https://github.com/slackero/phpwcms/releases). Release archives ship the Composer vendor directory, so no build step is needed.
2. Extract the archive and upload the complete directory tree to your web space, either into the document root or into a subdirectory such as `www.example.com/phpwcms/`.
3. Keep the directory names as they are. File names are case-sensitive on Linux servers.

Installing from a Git checkout instead of a release archive needs one extra step. Run `composer install --no-dev --optimize-autoloader` with PHP 8.5 in the checkout directory before running the wizard.

The package layout is described on [Directory structure](08-directory-structure.md).

## Configure the web server

phpwcms ships ready-made server configuration files in the package root:

| Server | File in package | Use |
| --- | --- | --- |
| Apache | `_.htaccess` | Rename or copy to `.htaccess`. The setup wizard creates `.htaccess` from it when none exists. |
| Nginx | `nginx.conf` | Adapt the rules for your server block. |
| IIS | `web.config` | Use as site configuration. |

Rewrite rules for friendly URLs are part of these files. If you operate your own `.htaccess`, keep the directory exclusions for `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` and `picture/`. Without them, rewritten URLs break backend actions and assets.

The shipped rules also block direct access to configuration files, `include/` internals, private template directories and PHP execution in upload folders. Do not remove them. Keep the rules in place and adapt only what your server needs.

## Set directory permissions

The PHP user must be able to write to these locations. Ownership by the web server user is better than wide open permissions; `chmod 777` is not needed.

| Path | Purpose |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Public frontend assets and generated thumbnails |
| `filearchive/` | Private file storage served through downloads |
| `upload/` | FTP upload area |
| `template/` and `template/template_lang/` | Site templates and translations |
| `include/config/` | The wizard writes `conf.inc.php` and the installation config files |
| `include/` | Only when the optional PDF addon is installed during setup |
| `setup/setup.conf.inc.php` | The wizard's working state file |
| Private storage directory | Default `../phpwcms-storage` next to the document root; the wizard creates it with restrictive permissions |

Private storage lives outside the document root so that temporary files, caches, logs, backups and uploaded form files are never served directly. If the parent directory of your document root is not writable, enter an absolute path for the private storage in the wizard's paths step.

## Run the setup wizard

1. Open `https://<your-site>/setup/index.php` in a browser.
2. If `/setup/` redirects to the site root, the shipped `setup/index.html` is taking precedence over `setup/index.php` in the server's directory index order; open the full `setup/index.php` path instead.
3. Follow the eight wizard pages. Each step is documented with screenshots in the [setup wizard walkthrough](06-install-wizard.md).
4. Keep the database credentials and the administrator password ready. The wizard creates the database when it does not exist and creates the initial tables.

![The phpwcms setup wizard starts with the license step](/img/manual/install/01-license.webp)

## After installation

1. Delete the whole `setup` directory from the server, or block access to it at web server level. The final wizard page reminds you of this.
2. Confirm that `include/config/conf.inc.php` is not readable from the browser. The shipped server rules block it; open the URL once to check.
3. Open `https://<your-site>/login.php` and sign in with the administrator account you created.
4. Run **System → Security Check** and repair any safe findings offered there.
5. Continue with [Log in to the backend](02-login.md) and the [Backend tour](03-backend-tour.md).

:::warning
Never leave a reachable `setup` directory on a public server. A visitor could re-run the installer against a working installation.
:::

## What you learned

- Which environment a phpwcms 2.x installation needs.
- Which files and directories must be writable and which parts of the package stay untouched.
- Where the private storage directory sits and why it is outside the web root.
- How to start the setup wizard and what to clean up afterwards.

## Next steps

- [Setup wizard walkthrough](06-install-wizard.md) — every wizard page with screenshots and field explanations.
- [Configuration and environment](07-configuration.md) — what the wizard writes and where settings live.
- [Updates](../administrator/updates/01-updates.md) — keep the installation current.
