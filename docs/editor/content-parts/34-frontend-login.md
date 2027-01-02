---
title: Frontend login
description: Show login, password reminder, registration, and profile forms for frontend users.
sidebar_position: 34
---

# Frontend login

Use the **Frontend login** content part to add login, logout, password reminder, registration, and profile management for visitors. Use it to protect articles and structure levels for registered frontend users.

![Frontend login settings in the article editor](/img/manual/frontend-login/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Template | Layout of the login form, profile forms, and messages. |
| Cookie expire | Lifetime of the Remember login in seconds. This value applies only when the visitor selects Remember. |
| Date format | Date format used in the profile editor. |
| Locale | Language and region for dates in the profile editor, such as `de` or `de_DE`. |
| Validate login against | **User profile database**: accept frontend user profiles. **Backend user database**: accept backend users. **Accept email as login**: allow the email address in the login field. |
| Frontend user profile | **Registration**: allow visitors to create a profile. **Managed by user**: allow visitors to edit their profile. |
| Alias, aid=ID, id=ID | Page for the profile management link. Enter an alias, `aid=ID`, or `id=ID`, or use the article browser button. |

### Forms and states

- A visitor who is not logged in sees the login form.
- A logged-in visitor sees the logged-in box and logout link.
- The password reminder form sends the login name or a new password.
- Registration and profile management links appear when enabled.

## Notes

:::note
The login field accepts a login name. Enable **Accept email as login** to accept email addresses too.
:::

:::note
The profile management link opens the configured redirect page when **Managed by user** is enabled.
:::

:::note
A password reminder with a known email address sends the login name. With a known login name, it resets the password and sends the new password by email.
:::

:::note
The Remember cookie is set only when the visitor selects Remember and the cookie lifetime is greater than zero.
:::

:::note
Registration and profile editing need a matching profile form setup on the site. The content part adds the links and states.
:::

:::tip
Disable **Registration** or **Managed by user** to hide the matching link from the profile block.
:::

:::warning
Protected articles and levels redirect visitors to the login page set in the site template. After login, visitors return to the protected page.
:::

:::warning
To log out, link to a page with the `feLogout` parameter. Logout ends the frontend session for the whole site and also clears a saved Remember login for that browser.
:::

:::warning
If both login databases are disabled, no visitor can log in through this content part.
:::

## See also

- [Protect content with frontend login](../protect-content/01-protect-content.md)
- [Guestbook/comment](28-guestbook.md)
- [Form](25-form.md)
- [Languages](../languages/01-languages.md)
