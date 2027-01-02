---
title: Users and usergroups
description: Manage backend and frontend user accounts, usergroups, and admin permissions in phpwcms.
sidebar_position: 1
---

# Users and usergroups

A user account holds login credentials and belongs to either the frontend, the backend, or both. Usergroups bundle users for membership lists and for admin permissions.

Open **Admin → User administration** to manage accounts and **Admin → User groups** to manage groups.

![User overview listing backend and frontend accounts](/img/manual/users-and-usergroups/01-users.webp)

![User groups page with the group overview list](/img/manual/users-and-usergroups/02-usergroups.webp)

## Backend and frontend users

Use **Login section** on the user form to choose where the account can log in:

| Option | Effect |
| --- | --- |
| Frontend | The account logs in to protected frontend pages only. |
| Backend | The account logs in to the phpwcms backend only. |
| Frontend and backend | The account can log in to both areas. |

The **Login section** decides where an account can log in: only accounts with **Backend** or **Frontend and backend** can access the backend. The **User is admin** switch grants admin panel rights; it does not control backend access. An account with **Frontend and backend** and the admin switch sees the backend and can also enter frontend-protected levels.

## Create a user

1. Open **Admin → User administration**.
2. Click **Create new user**.
3. Enter **Username**, **Password**, **Email**, and **Real name**.
4. Select the **Login section**. Choose **Backend** or **Frontend and backend** for backend access.
5. Set **Set user active** so the account can log in.
6. Enable **User is admin** when the account needs admin panel rights.
7. Optionally enable **Send an email to new user with the account information**.
8. Click **Send user data**.

## Edit a user

1. Open **Admin → User administration**.
2. Use the filter field to find the account.
3. Click **Edit user** on the user row.
4. Change the fields. Leave the password field empty to keep the current password.
5. Optionally open the **Select content parts** tab to restrict the content part types this user may insert. All types are allowed when every box is checked.
6. Click **Update user data**.

On the edit form you can also reset or disable two-factor authentication for the account.

### Edit form tabs

The edit form of an existing user has four tabs. The create form has only the **Send user data** and **Select content parts** tabs.

| Tab | Content |
| --- | --- |
| Send user data | Login data, contact data, login section, active state, admin switch and 2FA reset |
| Select content parts | Checkbox grid that limits the content part types this user may insert |
| User groups | One badge per active group. Green means the user is a member, red means not. Click a green badge to open the group editor (when you are a member of that group) |
| Users online | Last 30 login times of this account, newest first |

![User edit form with the User groups tab showing green membership badges](/img/manual/users-and-usergroups/03-edit-user-groups-tab.webp)

![User edit form with the Users online tab listing recent logins](/img/manual/users-and-usergroups/04-edit-user-log-tab.webp)

The **User groups** tab is a quick overview; you add or remove members in **Admin → User groups** as described below.

## User fields

| Field | Purpose |
| --- | --- |
| Username | Unique login name. |
| Password | Login password. On the edit form, an empty field keeps the current password. |
| Email | Address for account emails and password reset messages. |
| Real name | Display name of the user. |
| Login section | Frontend, Backend, or Frontend and backend. |
| Set user active | Inactive accounts cannot log in but stay in the list. |
| User is admin | Grants admin panel rights. Backend access is controlled by the Login section. |
| Verification | Sends the account data to the new user by email. |
| Select content parts | Limits the content part types the user may insert. |

Deleting a user removes the account from circulation. The account no longer appears in login lists.

## Manage groups

1. Open **Admin → User groups**.
2. Click **Add group**.
3. Enter **Name** and **Description**.
4. Use the **Selection** lists to move users into the group.
5. Set the account **Active**.
6. Click **Update** or **Create**.

The overview lists every group with its member count. Use **Edit permissions** to change a group, the eye icon to toggle active state, or the trash icon to delete the group. Deactivating or deleting a group does not touch its user accounts.

## Permissions

Groups control access in two ways:

- **Member groups** hold a user list. Protected frontend structure levels reference these groups to decide who may view the level.
- **Permission groups** grant access to backend admin pages. The group names are fixed and cannot be edited in the group editor. Only super admins can modify system or module groups.

Super admins additionally get access to System Update, Security Check, Configuration, and phpinfo().

Editors permissions are granted through the same group editor. The permission keys are internal names; the group editor shows the matching badges such as **Articles - News** or **Files - File center**:

| Feature | Permission key |
| --- | --- |
| Structure levels | `artstruc` |
| Article center | `artcent` |
| Create articles | `artnew` |
| **News** page in the Articles menu | `artnews` |
| File center | `filecent` |
| File upload | `fileupload` |
| File actions | `fileaction` |
| File delete and final cleanup | `filedelete` |
| Modules menu | Membership in the module's group |

## Admin panel reference

The admin page visibility follows these permissions:

| Page | Permission |
| --- | --- |
| Email Templates | Email templates permission |
| User administration | User administration permission |
| User groups | Usergroup permission |
| Pictures Alias | Image alias permission |
| File categories | File category permission |
| Alias | Alias permission |
| Link & Redirect | Link and redirect permission |
| Page layout | Page layout permission |
| Templates | Template permission |
| Template Translations | Template permission |
| Custom Content Parts | Custom content part permission |
| phpinfo() | Super admin only |
| System Update | Super admin only |
| Security Check | Super admin only |
| Configuration | Super admin only |

The **System** menu is rendered only for super admins. Other admins can still execute the two maintenance actions directly when they have the matching permission: **Flush image cache** requires the admin (`adm`) permission, and **Remove delete files** requires the admin (`adm`) or file delete (`filedelete`) permission.

:::warning
Administrators bypass article ownership. Accounts without admin rights can edit only the articles they own, unless they belong to the article-all permission.
:::

:::note
- Every installed module adds its own group on the first visit to the groups page. Module menu visibility follows membership in that group.
- Two-factor authentication is configured by each user in their own profile. Administrators can reset it from the user edit form.
- Passwords must contain at least five characters.
:::

## See also

- [Admin panel](../admin-panel/01-admin-panel.md)
- [Login](../../getting-started/02-login.md)
- [Profile](../../editor/profile/01-profile.md)
