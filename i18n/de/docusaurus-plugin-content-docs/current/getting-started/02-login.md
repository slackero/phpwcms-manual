---
title: Am Backend anmelden
description: Melden Sie sich am phpwcms-Backend an und wählen Sie Ihre Backend-Sprache.
sidebar_position: 2
---

# Am Backend anmelden

Melden Sie sich über die Anmeldeseite am phpwcms-Backend an. Nach der Anmeldung sehen Sie das Backend-Dashboard.

![phpwcms-Backend-Anmeldeseite](/img/manual/de/login/01-login.webp)

1. Öffnen Sie `http://<your-site>/login.php` in einem Browser.
2. Geben Sie Ihren **Benutzer** und Ihr **Passwort** ein.
3. Wählen Sie Ihre **Backend-Sprache** in der Drop-down-Liste. Sie können sie später in Ihrem Profil ändern. Die Liste **Farbschema** daneben schaltet das Backend zwischen Automatic, Bright und Dark um.
4. Klicken Sie auf **Anmelden**.

Wenn Sie Ihr Passwort vergessen haben, verwenden Sie **Passwort vergessen?** auf der Anmeldeseite und folgen Sie den Anweisungen in der E-Mail.

## Backend-Sprachen {/* #backend-languages */}
phpwcms liefert 47 Backend-Sprachen mit. Die Liste im Drop-down **Backend-Sprache** stammt aus den Ordnern unter `include/inc_lang/backend/`; jede Sprachdatei enthält ihren eigenen einheimischen Namen, daher zeigt das Drop-down den Namen in dieser Sprache.

| Code | Bezeichnung im Drop-down | Deutscher Name | Code | Bezeichnung im Drop-down | Deutscher Name | Code | Bezeichnung im Drop-down | Deutscher Name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabisch | `BG` | Български | Bulgarisch | `BN` | বাংলা | Bengalisch |
| `BS` | Bosanski | Bosnisch | `CA` | Català | Katalanisch | `CS` | Čeština | Tschechisch |
| `DA` | Dansk | Dänisch | `DE` | Deutsch | Deutsch | `DE-AT` | Deutsch (AT) | Deutsch (Österreich) |
| `DE-CH` | Deutsch (CH) | Deutsch (Schweiz) | `EN` | English | Englisch | `ES` | Español | Spanisch |
| `ET` | Eesti | Estnisch | `EU` | Euskara | Baskisch | `FI` | Suomi | Finnisch |
| `FR` | Français | Französisch | `GL` | Galego | Galizisch | `GR` | Ελληνικά | Griechisch |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Kroatisch | `HU` | Magyar | Ungarisch |
| `ID` | Bahasa Indonesia | Indonesisch | `IS` | Íslenska | Isländisch | `IT` | Italiano | Italienisch |
| `JA` | 日本語 | Japanisch | `LT` | Lietuvių | Litauisch | `LV` | Latviešu | Lettisch |
| `MK` | Македонски | Mazedonisch | `MS` | MS | Malaiisch | `NL` | Nederlands | Niederländisch |
| `NO` | Norsk | Norwegisch | `PA` | ਪੰਜਾਬੀ | Punjabi | `PL` | Polski | Polnisch |
| `PT` | Português | Portugiesisch | `RO` | Română | Rumänisch | `RU` | Русский | Russisch |
| `SK` | Slovenčina | Slowakisch | `SL` | Slovenščina | Slowenisch | `SQ` | Shqip | Albanisch |
| `SR` | Srpski | Serbisch | `SV` | Svenska | Schwedisch | `TA` | தமிழ் | Tamil |
| `TR` | Türkçe | Türkisch | `UA` | Українська | Ukrainisch | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Vietnamesisch | `ZH-CN` | 简体中文 | Chinesisch (vereinfacht) |  |  |  |

:::note
Die Anmeldeseite listet nur Backend-Sprachen auf, die eine Datei `lang.inc.php` haben. Eine Sprache, die mit ihrer Datei hinzugefügt wird, erscheint beim nächsten Laden der Seite in der Liste.
:::

## Was Sie nach der Anmeldung sehen {/* #what-you-see-after-login */}
Das Backend öffnet sich auf Ihrem Dashboard. Das Hauptmenü ist links, die obere Leiste enthält **Voransicht**, **Suchen**, **Mein Profil** und **Abmelden**. Fahren Sie mit der [Backend-Tour](03-backend-tour.md) fort.
