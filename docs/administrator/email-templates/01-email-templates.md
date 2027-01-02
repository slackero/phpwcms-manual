---
title: Email Templates
description: Edit the subjects, HTML and plain-text contents of transactional phpwcms emails, use placeholders, reset to defaults and send test messages.
sidebar_position: 1
---

# Email Templates

phpwcms sends transactional emails such as password resets, account notifications and security alerts. **Admin → Email Templates** lists every system email per language and lets you override the subject, the HTML content and the plain-text fallback.

![The Email Templates list with template rows, subject and status](/img/manual/email-templates/01-list.webp)

## Before you start

- You are signed in with an account that has the **Email Templates** permission. See [Users and usergroups](../users-usergroups/01-users-and-usergroups.md).
- Mail transport works. The **Send Test Email** card sends through the saved mail settings from **System → Configuration**, group **Email**.

## List page

Use the **Backend language** drop-down above the list to pick the language whose templates you edit. Every template appears with its name, key, subject and a status badge:

| Status | Meaning |
| --- | --- |
| **Default** | No customized version is stored. The shipped content is used |
| **Customized** | A customized version is stored and enabled |
| **Inactive** | A customized version is stored but disabled. The shipped content is used |

## Templates

| Template | Sent when |
| --- | --- |
| Password Reset Request | A user requests a password reset link on the login page |
| New User Account Welcome | An administrator creates a user account and sends the account data |
| User Account Updated | An administrator updates a user account and sends the changed data |
| Account Deactivation Notification | An administrator deactivates a user account |
| Password Changed Confirmation | A user changes or resets the password |
| Email Address Changed Notification | Sent to the previous address when the account email address changes |
| Security Alert (Failed Login Attempts) | Repeated failed login attempts are detected for an account |
| Master Email Layout (HTML Shell) | Wraps every transactional email; holds the responsive document, header, content container and footer |
| Email Header Component | Rendered into the master layout at `{HEADER}` |
| Email Footer Component | Rendered into the master layout at `{FOOTER}` |

## Edit a template

![Editing the Password Reset Request template with placeholders and HTML tab](/img/manual/email-templates/02-edit.webp)

1. Click the pencil button on a template row.
2. Change the **Subject**.
3. Edit the **HTML Content** tab. The HTML markup is wrapped into the master layout automatically, so the template holds the message body only.
4. Optional: edit the **Plain Text Content** tab. It holds the plain-text fallback for clients that do not show HTML.
5. Keep **Active** on (label: **Use this customized version when sending emails**) to use the customized version. Turn it off to keep the customization stored but send the shipped version.
6. Click **Save** to stay on the form, or **Save & close** to return to the list. **Back to Overview** returns to the list without saving.

Start from the shipped version: click **Reset to Default** on the edit form to delete the customized copy for this language and template. The list shows that template as **Default** again.

:::note
The **Master Email Layout** template contains the whole HTML document. Keep `{CONTENT}` for the inner message, `{HEADER}` and `{FOOTER}` for the branding blocks and `{TITLE}` for the headline. The header and footer templates render into those two blocks.
:::

:::warning
A customized template is stored per template and language. Changing the language in the drop-down switches to that language's templates; other languages keep their own customizations.
:::

## Placeholders

The **Available Placeholders** card lists the variables this template supports. Click a badge to insert it at the cursor position of the active editor. phpwcms replaces placeholders when the email is rendered.

| Placeholder | Value |
| --- | --- |
| `{NAME}` | Recipient display name or username |
| `{LOGIN}` | Username |
| `{SITE}` | Website host name, for example `example.com` |
| `{SITE_URL}` | Full website URL |
| `{LOGIN_PAGE}` | Direct URL to the login page |
| `{ADMIN_EMAIL}` | Administrator contact email |
| `{RESET_LINK}` | Password reset URL with secure token |
| `{EXPIRES}` | Expiration time of the reset link |
| `{PASSWORD}` | Initial or updated password |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | New and previous email address |
| `{IP}` | Client IP address of the attempt |
| `{DATE}` | Date and time of the attempt |
| `{LOGO}` | Logo image tag or styled site name |
| `{PREHEADER}` | Hidden preview text snippet |
| `{HEADER}`, `{FOOTER}` | Rendered email header and footer components |
| `{TITLE}` | Email subject or headline |
| `{CONTENT}` | Body content of the specific email |
| `{BUTTON}` | Call-to-action button markup |
| `{SIGNATURE}` | Closing signature block |
| `{CREDENTIALS_TABLE}` | Two-row table with username and password, built when `{LOGIN}` and `{PASSWORD}` are set |

The list covers the placeholders shown in the template editor. `{CREDENTIALS_TABLE}`, `{BUTTON}` and `{SIGNATURE}` are generated from the email data and are not always listed as clickable badges.

phpwcms replaces only placeholders it has a value for in that template. A placeholder without a value stays as plain text.

:::tip
Keep a `{RESET_LINK}` or `{LOGIN_PAGE}` link in account emails that tell users to sign in. Both use the site URL and login script name from the configuration.
:::

## Send a test email

1. Open the template edit form.
2. In the card **Send Test Email**, enter a **Recipient Email**. The field is prefilled with the logged-in account address.
3. Click **Send Test Email**.

phpwcms renders the template with sample values and sends it as `[TEST] <subject>` through the configured mail transport. For the master layout and the header and footer components the test uses sample body content. Check Mailpit or your inbox to verify design and formatting before editors receive the real message.

:::note
The test email always uses the saved settings of the template. Save your changes first, then send the test.
:::

## See also

- [Admin panel](../admin-panel/01-admin-panel.md)
- [Users and usergroups](../users-usergroups/01-users-and-usergroups.md)
- [Administrator tips and troubleshooting](../../tips/administrator-tips.md)
