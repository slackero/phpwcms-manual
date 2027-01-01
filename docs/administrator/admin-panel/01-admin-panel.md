---
title: Admin panel
description: Use the Admin and System menus to manage users, configuration, and maintenance tasks in the phpwcms backend.
sidebar_position: 1
---

# Admin panel

The admin panel is the administration area of the phpwcms backend. It is divided into menus. The **Admin** menu holds user and content administration pages. The **Design** menu holds page layout and template pages. The **System** menu holds maintenance actions and the configuration editor.

Each menu entry appears only when your account has the matching permission. The **System** menu is visible to super admins only.

![The Configuration page under System showing setting groups and missing parameters](/img/manual/admin-panel/01-configuration.webp)

## Admin menu

| Entry | Purpose |
| --- | --- |
| Email Templates | Edit transactional email subjects, texts, and placeholders. |
| User administration | Create, edit, activate, and remove backend and frontend user accounts. |
| User groups | Manage groups and their members or permissions. |
| Pictures Alias | Generate file aliases for images. |
| File categories | Manage file categories and category keys. |
| Alias | Rebuild structure and article aliases. |
| Link & Redirect | Manage link and redirect entries and 404 redirects. |

The **Design** menu offers Page layout, Templates, Template Translations, and Custom Content Parts.

## System menu

The **System** menu contains these entries:

| Entry | Action |
| --- | --- |
| Flush image cache | Deletes every generated image size in the image cache. Source images are untouched. |
| Remove delete files | Moves files marked as deleted to the deletion folder, or deletes them, depending on your storage setting. |
| System Update | Checks for a new release and runs the update. See [Updates](../updates/01-updates.md). |
| Security Check | Scans storage directories, deny files, and server rules, and lists findings as OK, Warning, or Problem. |
| Configuration | Compares the configuration with the shipped default and edits values. |
| phpinfo() | Shows PHP version, loaded extensions, and environment values in read-only form. |

Use **Repair safe findings** on the Security Check page to create missing private directories and deny files. It never deletes or moves user data.

## Configuration

**System → Configuration** shows the current configuration next to the shipped default. The page reports changes before writing, checks the syntax, and keeps a backup of each write.

### Edit a value

1. Open **System → Configuration**.
2. Expand the setting group that contains the value.
3. Change the field or toggle the switch.
4. Click **Save values**.

The page rejects a save when the configuration was changed by someone else since you opened it. Reload the page, check the comparison again, and submit once more.

### Settings comparison

| Section | Action |
| --- | --- |
| Missing parameters | Lists settings present in the default configuration but not in yours. Click **Add to conf.inc.php** to insert them. |
| No longer in the default file | Lists settings present only in your configuration. Select entries and click **Remove selected**. |
| Values | Shows all editable settings in collapsible groups. Click **Save values** to write changes. |

### Setting groups

| Group | Typical settings |
| --- | --- |
| Database | Database connection values. Protected from editing. |
| Site | Site name, domain, and site-level switches. |
| Paths | Document root, file storage, template directory, and storage path. |
| Content | Content defaults and content handling switches. |
| URLs & aliases | URL rewriting, alias rules, and redirects. See [SEO settings](../seo-settings/01-seo-settings.md). |
| Language & charset | Frontend language and character set. |
| Images & media | Graphics engine, quality, WebP, lazy loading, and multimedia extensions. See [Image processing](../image-processing/01-image-processing.md). |
| Editor | WYSIWYG editor and editor options. |
| Cache | Cache timeout and legacy cache switches. See [Cache and performance](../cache-performance/01-cache-performance.md). |
| Security & sessions | Session and security options. |
| Content defaults | Default templates and content settings. |
| Output & rendering | Output mode and rendering switches. |
| Backend | Backend display and language options. |
| Email | Mail transport and mail addresses. |
| Backend dashboard support/contact | Support and contact data for the backend dashboard. |
| Other settings | Remaining top-level settings. |
| White Label Branding | License key and brand settings. See [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Database settings, admin login, and protected keys cannot be edited, toggled, or removed on this page.
- A missing or unwritable backup directory stops the save. Check the message above the page.
:::

:::note
- Secret fields are empty when the page loads. Leave a secret field blank to keep the stored value.
- Select **Remove license** and save to delete the stored whitelabel license key.
- The **Send Test Email** section sends a test message through the saved mail settings. A short wait applies between test sends.
- **Flush image cache** and **Remove delete files** ask for confirmation before they run.
:::

:::tip
After you change image settings, flush the image cache so generated images are recreated with the new values.
:::

## See also

- [Users and usergroups](../users-usergroups/01-users-and-usergroups.md)
- [Updates](../updates/01-updates.md)
- [Cache and performance](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
