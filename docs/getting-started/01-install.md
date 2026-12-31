---
title: Install phpwcms
description: Prepare the server and run the setup wizard to install phpwcms 2.x.
sidebar_position: 1
---

# Install phpwcms

phpwcms 2.x runs on a web server with PHP 8.5 or newer and a MySQL or MariaDB database. You install it once, then editors and administrators work in the browser backend.

## Before you start

1. A web server with PHP 8.5 or newer and the MySQLi database driver.
2. A MySQL 5.5+ or MariaDB 10.4+ database with a user that can create tables.
3. Image processing available on the server: GD, Imagick, ImageMagick, GraphicsMagick, or NetPBM. At least one is needed for thumbnails.
4. The phpwcms files uploaded to a web directory you can write to during setup.

Docker users can start the bundled stack instead of installing PHP and the database by hand; the stack exposes phpwcms at `http://localhost:8080` and the setup wizard at `http://localhost:8080/setup/`.

## Run the setup wizard

1. Open `http://<your-site>/setup/` in a browser.
2. Read the license, confirm the checkbox, and click **I Agree & Continue**.
3. **2. System Requirements & Environment Check**: review the environment checks and click **Continue**.
4. **Edition & Whitelabel License**: choose the Standard Edition, or enter your whitelabel license key. Click **Start Setup**.
5. **Database Server Connection**: enter the database host, user, password and database name. Leave the table prefix `phpwcms` unless you need a different one. Set the default language, then click **Save & Continue**.
6. **Superuser Administrator Settings**: enter the admin name, username, password and email address. Click **Save & Continue**.
7. **Site URL & Email Transport**: confirm the site URL, timezone and from address. Click **Save & Continue**.
8. Keep the remaining defaults and continue until **Finalization & Permissions Check**. Review the directory permissions, then finish the wizard.
9. Delete or secure the `setup` directory on the server before going live.

## After installation

1. Open `http://<your-site>/login.php` and sign in with the admin account you created.
2. Change the admin password later in your profile if needed.
3. Continue with [Log in to the backend](02-login.md) and [Backend tour](03-backend-tour.md).
