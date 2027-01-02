---
title: Protect content with frontend login
description: Restrict structure levels, single content parts and file downloads to visitors who are logged in as frontend users.
sidebar_position: 1
---

# Protect content with frontend login

phpwcms can hide parts of the website from anonymous visitors. Protection uses the **frontend user** accounts described in [Users and usergroups](../../administrator/users-usergroups/01-users-and-usergroups.md) and the **Frontend login** content part described in [Frontend login](../content-parts/34-frontend-login.md). This page explains the three switches that decide what is protected and how visitors reach the login form.

## Before you start

- A structure level holds the **Frontend login** content part, so visitors can sign in and register.
- You know which levels, content parts or files need protection. Protection applies only when a frontend user is logged in or out; backend accounts are separate unless the login content part accepts them.

## The three protection switches

| Switch | Where | Protects |
| --- | --- | --- |
| **Visible for users logged on only** | Structure level form, **Frontend menu status** | The level and every level below it |
| **Only visible for logged-in frontend users** | Content part form, **Status** row | This single content part |
| **Secured frontend download only** | File upload and edit file form, **Status** row | Downloads and file lookups of this file |

All three switches are off by default. Anonymous visitors skip protected content; logged-in frontend users see it.

![Content part form with the Only visible for logged-in frontend users switch](/img/manual/protect-content/01-content-part-switch.webp)

## Protect a structure level and its children

1. Open **Articles** in the main menu and choose the structure level.
2. Edit the level in the structure form.
3. Turn on **Visible for users logged on only** in the **Frontend menu status** section.
4. Click **Update** (new level: **Create**) to stay on the form, or **Save & close** to return to the structure tree.

The flag locks the level and every level below it. When an anonymous visitor requests a protected page:

1. phpwcms stores the requested URL in the session.
2. The visitor is redirected with HTTP 401 to the login form URL.
3. After a successful frontend login the visitor returns to the stored URL.

The login form URL comes from the **FE login url** field of the layout template. When that field is empty, the login form URL template default is used.

:::warning
The protection is inherited: a protected level protects all its children. Remove the flag on the protected level to open the whole subtree again.
:::

:::note
Protected levels are skipped in the sitemap. See [Sitemap content part](../content-parts/21-sitemap.md).
:::

## Protect a single content part

1. Open the article in the article editor (see [Edit and publish an article](../articles/02-edit-and-publish.md)).
2. Click the content part to edit it.
3. In the **Status** row turn on **Only visible for logged-in frontend users**.
4. Click **Save & close**.

The content part stays in the backend and in the article, but anonymous visitors do not see it on the page. Logged-in frontend users see it normally. Use this switch for a member-only block inside an otherwise public article, for example a download link or a member notice.

:::note
Content part lists and the show-content content part honour the same flag for content parts. A protected content part is not shown to anonymous visitors there either.
:::

## Protect file downloads

1. Upload the file or open its **Edit file info** form in the file center. See [Upload files](../files-images/02-upload-files.md).
2. In the **Status** row turn on **Secured frontend download only**.
3. Keep **Active** and **Public** on when the file should be offered on the website.
4. Save.

Files marked **Secured frontend download only** are left out of frontend file lookups for anonymous visitors. Logged-in frontend users get the file normally. Content parts that embed the file, for example download lists and galleries, receive no file data for anonymous visitors. What a visitor sees then depends on the content part template.

:::note
The switch only works together with the **Frontend login** content part. When no frontend user can log in, nobody can reach the protected file.
:::

## Login, logout and the way back

- Visitors sign in through the **Frontend login** content part. **Remember** keeps the login alive for the configured cookie lifetime.
- Password reminder and registration links appear in that content part when you enable them in its settings.
- Logout runs through a page URL with the `feLogout` parameter. Logout ends the frontend session for the whole site and clears a saved Remember login for that browser.
- Template sections such as `LOGGED_IN` and `LOGGED_OUT` show different markup to logged-in and anonymous visitors. See [Login functions](../../integrator/replacement-tags/09-login-functions.md).

## Group access (experimental)

The configuration file holds the experimental switch `usergroup_support`. It is off by default. When enabled, the structure level form shows an additional **Access (User groups)** selector where you move member groups into the level's access list.

:::warning
In phpwcms 2.x the selector stores the chosen groups with the level, but the frontend does not evaluate group membership yet. Use **Visible for users logged on only** for protection that is enforced. Treat group access as a preparation for a future feature, not as a security boundary.
:::

## See also

- [Frontend login content part](../content-parts/34-frontend-login.md)
- [Login functions](../../integrator/replacement-tags/09-login-functions.md)
- [Users and usergroups](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Structure tree](../structure/01-structure-tree.md)
