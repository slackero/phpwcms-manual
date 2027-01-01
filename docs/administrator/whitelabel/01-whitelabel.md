---
title: Whitelabel
description: Activate a signed whitelabel license and rebrand the phpwcms backend with your own brand.
sidebar_position: 1
---

# Whitelabel

Whitelabel mode replaces the phpwcms name and identity in the backend with your own brand. It requires a valid, signed license key. Without a valid key, the installation keeps the standard phpwcms branding.

![The White Label Branding settings group in the Configuration page](/img/manual/whitelabel/01-whitelabel.webp)

## Requirements

- A whitelabel license key issued for your installation.
- A valid signature on the key. phpwcms verifies the signature before it activates whitelabel mode.
- The PHP `sodium` extension. It is optional for phpwcms itself, but whitelabel never activates without it.
- A host name that matches the domain pattern in the license key.

The license key contains the licensee name, the domain pattern, the brand name, and an optional expiry date. An expired key deactivates whitelabel mode. The domain pattern accepts any host, an exact domain, or a wildcard domain.

## Activate a license

1. Open **System → Configuration**.
2. Expand **White Label Branding**.
3. Enter the license key in `whitelabel_key`.
4. Click **Save values**.

The page saves the key, checks it, and shows a warning when the key is not valid for this installation. The key is stored as a secret. Leave the field blank to keep the current key.

To remove a stored key, select **Remove license**, confirm the dialog, and click **Save values**.

The setup wizard validates a pasted key before installation and shows the licensee, domain, and expiry date.

## Brand settings

Brand fields appear in the **White Label Branding** group once a valid license is active. Configuration values win over license payload values when both are set.

| Setting | Default | Effect |
| --- | --- | --- |
| `whitelabel_key` | empty | Signed license key. Empty or invalid means standard phpwcms branding. |
| `brand_name` | empty | Product name that replaces phpwcms in the backend UI, page titles, labels, and messages. |
| `brand_logo_light` | empty | Logo URL or path for the light theme in the backend header and login page. |
| `brand_logo_dark` | empty | Logo for the dark theme. Falls back to `brand_logo_light`. |
| `brand_logo_email` | empty | Email logo as URL or embedded raster image. PNG, JPG, WebP, and GIF are accepted. |
| `brand_custom_css` | empty | Stylesheet URL or path applied as a link in the backend. |
| `brand_support_url` | empty | Support or documentation URL. |
| `brand_url` | empty | Product website URL used in the footer. |
| `brand_copyright` | empty | Footer copyright text. |

## What whitelabel mode changes

- Backend language strings and UI text that contain the phpwcms name use your brand name.
- The backend footer, login page footer, and About dialog show your brand name, logo, URL, and copyright.
- Release notes in the System Update panel use the brand name.
- The generator meta tag and the phpwcms response headers are removed.

:::note
- The database table prefix is independent of the whitelabel license. A license key never changes the table prefix.
- A legacy brand table prefix setting inside an old license key is ignored. The table prefix comes from the configuration only.
:::

:::warning
Keep the license key in a safe place. The page shows the key as a blank password field after saving.
:::

:::tip
If whitelabel mode does not activate, check the `sodium` extension and confirm that the site host name matches the license domain pattern.
:::

## See also

- [Admin panel](../admin-panel/01-admin-panel.md)
- [Updates](../updates/01-updates.md)
- [Users and usergroups](../users-usergroups/01-users-and-usergroups.md)
