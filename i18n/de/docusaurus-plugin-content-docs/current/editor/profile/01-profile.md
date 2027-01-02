---
title: Profil
description: Ändern Sie Ihre Anmeldedaten, Backend-Sprache, Design, Editor-Auswahl, Content-Part-Auswahl und Zwei-Faktor-Authentifizierung.
sidebar_position: 1
---

# Profil

Ihr Profil enthält Ihre eigenen Kontoeinstellungen und gilt nur für Ihre Backend-Sitzung. Öffnen Sie es über das Benutzersymbol in der Backend-Kopfzeile.

![Profilseite mit Karte für Anmeldedaten und Content-Part-Auswahl](/img/manual/de/profile/01-profile.webp)

## Kontoeinstellungen {/* #account-settings */}
1. Öffnen Sie **Mein Profil** über das Benutzersymbol in der Kopfzeile.
2. Ändern Sie die Felder in der Karte **Ihre Anmelde-Daten**.
3. Klicken Sie auf **Aktualisieren**, um die Änderungen zu speichern.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Username | Ihr Anmeldename. Der Name muss eindeutig sein. |
| New password | Ein neues Passwort. Lassen Sie das Feld leer, um das aktuelle Passwort zu behalten. Die Mindestlänge beträgt 5 Zeichen. |
| Repeat new pwd | Wiederholt das neue Passwort. Beide Passwortfelder müssen übereinstimmen. |
| Email | Ihre E-Mail-Adresse. Eine geänderte Adresse sendet eine Benachrichtigung an die alte Adresse. |
| Language | Backend-Sprache der Benutzeroberfläche. |
| Theme | Farbschema des Backends: **Automatisch** folgt der Systemeinstellung, **Hell** verwendet das helle Design, **Dunkel** verwendet das dunkle Design. |
| WYSIWYG editor | Editor für Content Parts mit WYSIWYG-Editor: **Inaktiv**, **Standard** mit dem konfigurierten Standardeditor, **CKEditor (veraltet)** oder **TinyMCE 8**. |
| Select content parts | Content-Part-Typen, die Sie einem Artikel hinzufügen können. Entfernen Sie das Häkchen bei einem Typ, um ihn aus Ihrer Content-Part-Liste auszublenden. |

Die Passwortfelder haben eine Schaltfläche **Passwort anzeigen**, die den eingegebenen Text anzeigt.

:::note
Das Ändern Ihres Passworts sendet eine Bestätigungs-E-Mail an die Kontoadresse.
:::

## Backend-Sprachen {/* #backend-languages */}
Die Drop-down-Liste **Sprache** bietet dieselben Backend-Sprachen wie die Anmeldeseite: 47 Sprachen aus den Ordnern unter `include/inc_lang/backend/`, jede mit ihrem nativen Namen angezeigt. Siehe [Am Backend anmelden](../../getting-started/02-login.md#backend-languages) für die vollständige Liste mit Codes und deutschen Namen.

| Code | Dropdown-Beschriftung | Deutscher Name | Code | Dropdown-Beschriftung | Deutscher Name | Code | Dropdown-Beschriftung | Deutscher Name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabisch | `BG` | Български | Bulgarisch | `BN` | বাংলা | Bengalisch |
| `BS` | Bosanski | Bosnisch | `CA` | Català | Katalanisch | `CS` | Čeština | Tschechisch |
| `DA` | Dansk | Dänisch | `DE` | Deutsch | Deutsch | `DE-AT` | Deutsch (AT) | Deutsch (Österreich) |
| `DE-CH` | Deutsch (CH) | Deutsch (Schweiz) | `EN` | English | Englisch | `ES` | Español | Spanisch |
| `ET` | Eesti | Estnisch | `EU` | Euskara | Baskisch | `FI` | Suomi | Finnisch |
| `FR` | Français | Französisch | `GL` | Galego | Galicisch | `GR` | Ελληνικά | Griechisch |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Kroatisch | `HU` | Magyar | Ungarisch |
| `ID` | Bahasa Indonesia | Indonesisch | `IS` | Íslenska | Isländisch | `IT` | Italiano | Italienisch |
| `JA` | 日本語 | Japanisch | `LT` | Lietuvių | Litauisch | `LV` | Latviešu | Lettisch |
| `MK` | Македонски | Mazedonisch | `MS` | MS | Malaiisch | `NL` | Nederlands | Niederländisch |
| `NO` | Norsk | Norwegisch | `PA` | ਪੰਜਾਬੀ | Pandschabi | `PL` | Polski | Polnisch |
| `PT` | Português | Portugiesisch | `RO` | Română | Rumänisch | `RU` | Русский | Russisch |
| `SK` | Slovenčina | Slowakisch | `SL` | Slovenščina | Slowenisch | `SQ` | Shqip | Albanisch |
| `SR` | Srpski | Serbisch | `SV` | Svenska | Schwedisch | `TA` | தமிழ் | Tamil |
| `TR` | Türkçe | Türkisch | `UA` | Українська | Ukrainisch | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Vietnamesisch | `ZH-CN` | 简体中文 | Chinesisch (vereinfacht) |  |  |  |

## Content Parts auswählen {/* #select-content-parts */}
Das Kontrollkästchen-Raster **Inhaltsabschnitte wählen** listet jeden Content-Part-Typ auf. Ein angekreuzter Typ wird beim Hinzufügen eines Content Parts zu einem Artikel angeboten. Typen, die Ihr Konto nicht verwenden darf, werden deaktiviert angezeigt und können nicht angekreuzt werden.

:::note
Das Profil ändert keine Gruppenmitgliedschaften, Admin-Rechte oder Strukturebenen-Berechtigungen. Fragen Sie für diese Änderungen einen Administrator.
:::

## Zwei-Faktor-Authentifizierung {/* #two-factor-authentication */}
Die Karte **Zwei-Faktor-Authentifizierung (2FA)** schützt Ihr Konto beim Anmelden mit einem zusätzlichen 6-stelligen Code aus einer Authentifizierungs-App wie Google Authenticator, 1Password oder Bitwarden.

### 2FA aktivieren {/* #enable-2fa */}
1. Gehen Sie in der 2FA-Karte zu Schritt **1. Scan QR Code with Authenticator App**: Scannen Sie den QR-Code mit Ihrer Authentifizierungs-App oder geben Sie den Geheimschlüssel manuell ein.
2. Geben Sie in Schritt **2. Enter Verification Code** den **6-stelliger Code** aus Ihrer Authentifizierungs-App ein.
3. Klicken Sie auf **2FA bestätigen & aktivieren**.
4. Die Karte zeigt **Wiederherstellungscodes (Backup)** mit acht Einmal-Codes. Speichern Sie die Codes an einem sicheren Ort oder verwenden Sie **Copy Codes**, um sie zu kopieren. Die Codes werden nur dieses eine Mal angezeigt.

:::warning
Jeder Backup-Wiederherstellungscode funktioniert einmal. Wenn Sie den Zugriff auf Ihr Authentifizierungsgerät verlieren, melden Sie sich mit einem Backup-Wiederherstellungscode an.
:::

### 2FA deaktivieren {/* #disable-2fa */}
1. Geben Sie in der 2FA-Karte Ihr **Aktuelles Kennwort** in das Feld mit dem Platzhalter **Aktuelles Kennwort eingeben zum Deaktivieren** ein.
2. Klicken Sie auf **2FA deaktivieren**.
3. Eine Erfolgsmeldung bestätigt, dass die Zwei-Faktor-Authentifizierung deaktiviert wurde. Die gespeicherten Backup-Codes werden gelöscht und das Einrichtungsformular erscheint wieder.

:::note
Wenn 2FA aktiviert ist, zeigt die Karte ein grünes Abzeichen **Aktiviert** und wie viele Backup-Wiederherstellungscodes noch verfügbar sind.
:::

## Nächste Schritte {/* #next-steps */}
- Mit Ihrem Konto anmelden: [Am Backend anmelden](../../getting-started/02-login.md).
- Die Content Parts wählen, mit denen Sie arbeiten: [Content Parts](../content-parts/index.md).
- Einen Content Part zu einem Artikel hinzufügen: [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
- Den für Content Parts verwendeten Editor ändern: [WYSIWYG HTML](../content-parts/03-wysiwyg-html.md).
