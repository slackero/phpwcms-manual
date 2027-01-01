---
title: Login functions
description: Documents the template sections and tags for frontend login state and access control.
sidebar_position: 9
---

# Login functions

phpwcms distinguishes the backend session (editors, administrators) from a frontend session. The template layer reacts to both with section markup and, with the optional felogin script enabled, with login replacement tags.

## Syntax

```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## LOGGED_IN and LOGGED_OUT sections

Write the two comment sections anywhere in layout template, content part template or admin header/footer code. While the page renders, phpwcms checks the frontend user status:

- User is logged in: the `LOGGED_IN` section content is kept (comment markers stripped), the whole `LOGGED_OUT` section is removed.
- User is not logged in: the `LOGGED_OUT` content is kept, the `LOGGED_IN` section is removed.

The check answers true only when a session exists and the session holds the login name of an activated user, with guards against GET/POST injection on the session key. With no session it answers false.

Both comment sections resolve inside the core replacement pass. The bracket form `[LOGGED_IN]…[/LOGGED_IN]` — keep content while logged in, standard guard semantics otherwise — ships as an optional frontend render script in the disabled scripts folder and needs that script enabled.

A successful frontend logout runs through the `feLogout` GET or POST value; logout links therefore point at the current page extended with `feLogout`.

## PERMIT_ACCESS and protected levels

A structure level with the "registered only" flag locks every level below it. The flag walks the level path of the current request; one match sets `PERMIT_ACCESS` to false. When it is false and no frontend user is logged in:

1. The current URL is stored in the session for the way back.
2. The request redirects with HTTP 401 to the login form URL — the template's fe-login URL field when set (a leading `{SITE}` expands), otherwise the login form URL template default.

Content parts carry their own grant flag; with a frontend user logged in, parts with permission level 2 become visible, without a login they are skipped. Article selection respects the same flag.

The remember-me cookie is read before page assembly, so a remembered login applies without a new POST.

## Frontend login content part

The built-in "Frontend login" content part renders the standard login form from its template. It uses the template sections `LOGIN_FORM` (form while logged out) and `LOGIN_IS` (state while logged in) plus profile and reminder sections, and fills:

| Field | Value |
| ----- | ----- |
| `{LOGIN_URL}` and `{FORM_TARGET}` | the form action URL; after login the reader returns to the stored redirect URL or the current page |
| `{LOGIN}` | current login name inside the logged-in section |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | links when the content part enables registration, profile management or password reminder |

The related sample script in the disabled scripts folder adds `{FE_USER_REGISTER}` and `{FE_USER_MANAGE}` markup for a customized registration form.

## felogin script tags

The shipped sample login works with two scripts that are disabled by default — copy the init and render scripts from the disabled script folders into the active folders. The users and passwords live in the login INI file; login levels map to structure level IDs.

| Tag | Value |
| --- | ----- |
| `{FELOGIN}` | Complete login or logout form from the login or logout template. |
| `{FELOGIN_USER}` | Login name of the currently logged-in user, HTML escaped. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML around the user name in the logout link, from the logout link prefix and suffix settings. |
| `{FELOGIN_ERROR}` | Error list wrapped by the error prefix and suffix settings, empty when no error. |
| `{FELOGIN_ACTION}` | Inside the login template: form action pointing at the login level. |
| `{FELOGIN_LOGOUT_URL}` | Inside the logout template: logout URL with the configured `logout` GET value. |

The page level tags (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) render only while the felogin init script is active. The `@@Text@@` markers inside the shipped templates resolve through the language pass.

The felogin logout link appears as a virtual last level in navigation when the logout link setting is set in the INI file; the navigation renderers pick it up as a normal entry.

## Backend login

The backend login form handles editors and administrators. The stored redirect URL applies to the frontend login content part instead: after a successful login it sends the reader to the stored URL (set by the `PERMIT_ACCESS` redirect) or back to the current page.

## Examples

Show a logout link only while logged in:

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Place the felogin form in a layout template:

```
{FELOGIN}
```

:::note
- `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` and `{PERMIT_ACCESS…}` tags from older documentation have no handler in phpwcms 2.x. Use the section markup above and the `PERMIT_ACCESS` behavior, or a frontend render script.
- The login redirect uses HTTP 401; the redirect goes to the template's fe-login URL or the login form URL default.
:::

## See also

- [Site and server tags](03-site.md)
- [Meta and head tags](07-meta.md)
- [Functions and misc tags](11-functions-misc.md)
