---
title: Profile
description: Change your login data, backend language, theme, editor choice, content part selection and two-factor authentication.
sidebar_position: 1
---

# Profile

Your profile holds your own account settings and applies to your backend session only. Open it from the user icon in the backend header.

![Profile page with login information card and content part selection](/img/manual/profile/01-profile.webp)

## Account settings

1. Open **Profile** from the user icon in the header.
2. Change the fields in the card **Your login information**.
3. Click **Update** to save the changes.

## Fields

| Field | Purpose |
| --- | --- |
| Username | Your login name. The name must be unique. |
| New password | A new password. Leave the field empty to keep the current password. The minimum length is 5 characters. |
| Repeat new pwd | Repeats the new password. Both password fields must match. |
| Email | Your email address. A changed address sends a notification to the old address. |
| Language | Backend language of the user interface. |
| Theme | Backend color scheme: **Automatic** follows the system setting, **Bright** uses the light theme, **Dark** uses the dark theme. |
| WYSIWYG editor | Editor used in content parts with a WYSIWYG editor: **Inactive**, **Default** with the configured default editor, **CKEditor (Legacy)** or **TinyMCE 8**. |
| Select content parts | Content part types you can add to an article. Uncheck a type to hide it from your content part list. |

The password fields have a **Show password** button that reveals the entered text.

:::note
Changing your password sends a confirmation email to the account address.
:::

## Select content parts

The checkbox grid **Select content parts** lists every content part type. A checked type is offered when you add a content part to an article. Types that your account is not allowed to use are shown disabled and cannot be checked.

:::note
The profile does not change group memberships, admin rights or structure level permissions. Ask an administrator for those changes.
:::

## Two-factor authentication

The card **Two-Factor Authentication (2FA)** protects your account with an additional 6-digit code from an authenticator app such as Google Authenticator, 1Password or Bitwarden during login.

### Enable 2FA

1. In the 2FA card, go to Step **1. Scan QR Code with Authenticator App**: scan the QR code with your authenticator app, or enter the secret key manually.
2. In Step **2. Enter Verification Code**, enter the **6-digit code** from your authenticator app.
3. Click **Confirm & Enable 2FA**.
4. The card shows **Backup Recovery Codes** with eight single-use codes. Save the codes in a safe place, or use **Copy Codes** to copy them. The codes are shown only this one time.

:::warning
Every backup recovery code works once. If you lose access to your authenticator device, log in with one backup recovery code.
:::

### Disable 2FA

1. In the 2FA card, enter your **Current password** in the field with the placeholder **Enter current password to disable**.
2. Click **Disable 2FA**.
3. A success message confirms that two-factor authentication has been disabled. The stored backup codes are cleared and the setup form returns.

:::note
When 2FA is enabled, the card shows a green **Enabled** badge and how many backup recovery codes are still available.
:::

## Next steps

- Sign in with your account: [Log in to the backend](../../getting-started/02-login.md).
- Choose the content parts you work with: [Content parts](../content-parts/index.md).
- Add a content part to an article: [Edit and publish an article](../articles/02-edit-and-publish.md).
- Change the editor used for content parts: [WYSIWYG HTML](../content-parts/03-wysiwyg-html.md).
