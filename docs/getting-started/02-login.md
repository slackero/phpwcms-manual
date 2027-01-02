---
title: Log in to the backend
description: Sign in to the phpwcms backend and choose your backend language.
sidebar_position: 2
---

# Log in to the backend

Use the login page to sign in to the phpwcms backend. After login you see the backend dashboard.

![phpwcms backend login page](/img/manual/login/01-login.webp)

1. Open `http://<your-site>/login.php` in a browser.
2. Enter your **Username** and **Password**.
3. Pick your **Backend language** in the drop-down list. You can change it later in your profile. The **Theme** list next to it switches the backend between Automatic, Bright and Dark.
4. Click **Login**.

If you forget your password, use **Forgot password?** on the login page and follow the email instructions.

## Backend languages

phpwcms ships 47 backend languages. The list in the **Backend language** drop-down comes from the folders under `include/inc_lang/backend/`; each language file carries its own native name, so the drop-down shows the name in that language.

| Code | Drop-down label | English name | Code | Drop-down label | English name | Code | Drop-down label | English name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabic | `BG` | Български | Bulgarian | `BN` | বাংলা | Bengali |
| `BS` | Bosanski | Bosnian | `CA` | Català | Catalan | `CS` | Čeština | Czech |
| `DA` | Dansk | Danish | `DE` | Deutsch | German | `DE-AT` | Deutsch (AT) | German (Austria) |
| `DE-CH` | Deutsch (CH) | German (Switzerland) | `EN` | English | English | `ES` | Español | Spanish |
| `ET` | Eesti | Estonian | `EU` | Euskara | Basque | `FI` | Suomi | Finnish |
| `FR` | Français | French | `GL` | Galego | Galician | `GR` | Ελληνικά | Greek |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Croatian | `HU` | Magyar | Hungarian |
| `ID` | Bahasa Indonesia | Indonesian | `IS` | Íslenska | Icelandic | `IT` | Italiano | Italian |
| `JA` | 日本語 | Japanese | `LT` | Lietuvių | Lithuanian | `LV` | Latviešu | Latvian |
| `MK` | Македонски | Macedonian | `MS` | MS | Malay | `NL` | Nederlands | Dutch |
| `NO` | Norsk | Norwegian | `PA` | ਪੰਜਾਬੀ | Punjabi | `PL` | Polski | Polish |
| `PT` | Português | Portuguese | `RO` | Română | Romanian | `RU` | Русский | Russian |
| `SK` | Slovenčina | Slovak | `SL` | Slovenščina | Slovenian | `SQ` | Shqip | Albanian |
| `SR` | Srpski | Serbian | `SV` | Svenska | Swedish | `TA` | தமிழ் | Tamil |
| `TR` | Türkçe | Turkish | `UA` | Українська | Ukrainian | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Vietnamese | `ZH-CN` | 简体中文 | Chinese (Simplified) |  |  |  |

:::note
The login page lists only backend languages that have a `lang.inc.php` file. A language added with its file appears in the list on the next page load.
:::

## What you see after login

The backend opens on your dashboard. The main menu is on the left, the top bar has **Preview**, **Start search**, **Profile** and **Logout**. Continue with the [Backend tour](03-backend-tour.md).
