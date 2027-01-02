---
title: Benutzer und Benutzergruppen
description: Verwalten Sie Backend- und Frontend-Benutzerkonten, Benutzergruppen und Admin-Berechtigungen in phpwcms.
sidebar_position: 1
---

# Benutzer und Benutzergruppen

Ein Benutzerkonto enthält Zugangsdaten zur Anmeldung und gehört entweder zum Frontend, zum Backend oder zu beiden. Benutzergruppen bündeln Benutzer für Mitgliederlisten und für Admin-Berechtigungen.

Öffnen Sie **Einstellungen → Benutzerverwaltung**, um Konten zu verwalten, und **Einstellungen → Benutzergruppen**, um Gruppen zu verwalten.

![Benutzerübersicht mit Backend- und Frontend-Konten](/img/manual/de/users-and-usergroups/01-users.webp)

![Die Seite User groups mit der Gruppenübersichtsliste](/img/manual/de/users-and-usergroups/02-usergroups.webp)

## Backend- und Frontend-Benutzer {/* #backend-and-frontend-users */}
Wählen Sie mit **Login-Bereich** im Benutzerformular, wo sich das Konto anmelden kann:

| Option | Wirkung |
| --- | --- |
| Frontend | Das Konto meldet sich nur auf geschützten Frontend-Seiten an. |
| Backend | Das Konto meldet sich nur am phpwcms-Backend an. |
| Frontend and backend | Das Konto kann sich in beiden Bereichen anmelden. |

Die **Login-Bereich** legt fest, wo sich ein Konto anmelden kann: Nur Konten mit **Backend** oder **Frontend und Backend** können auf das Backend zugreifen. Der Schalter **Administrator** gewährt Administratorrechte; er steuert nicht den Backend-Zugriff. Ein Konto mit **Frontend und Backend** und Admin-Schalter sieht das Backend und kann zusätzlich geschützte Frontend-Ebenen betreten.

## Benutzer erstellen {/* #create-a-user */}
1. Öffnen Sie **Einstellungen → Benutzerverwaltung**.
2. Klicken Sie auf **Benutzer erstellen**.
3. Geben Sie **Benutzer**, **Passwort**, **E-Mail** und **Wahrer Name** ein.
4. Wählen Sie die **Login-Bereich**. Wählen Sie **Backend** oder **Frontend und Backend** für den Backend-Zugriff.
5. Setzen Sie **Aktivieren**, damit sich das Konto anmelden kann.
6. Aktivieren Sie **Administrator**, wenn das Konto Administratorrechte benötigt.
7. Aktivieren Sie optional **E-Mail mit den Anmeldedaten an den neuen Benutzer senden**.
8. Klicken Sie auf **Benutzerdaten speichern**.

## Benutzer bearbeiten {/* #edit-a-user */}
1. Öffnen Sie **Einstellungen → Benutzerverwaltung**.
2. Verwenden Sie das Filterfeld, um das Konto zu finden.
3. Klicken Sie in der Benutzerzeile auf **Benutzerdaten bearbeiten**.
4. Ändern Sie die Felder. Lassen Sie das Passwortfeld leer, um das aktuelle Passwort zu behalten.
5. Öffnen Sie optional den Tab **Inhaltsabschnitte wählen**, um die Content-Part-Typen einzuschränken, die dieser Benutzer einfügen darf. Alle Typen sind erlaubt, wenn jedes Kontrollkästchen aktiviert ist.
6. Klicken Sie auf **Benutzerdaten aktualisieren**.

Im Bearbeitungsformular können Sie für das Konto außerdem die Zwei-Faktor-Authentifizierung zurücksetzen oder deaktivieren.

### Tabs im Bearbeitungsformular {/* #edit-form-tabs */}
Das Bearbeitungsformular eines bestehenden Benutzers hat vier Tabs. Das Erstellungsformular hat nur die Tabs **Benutzerdaten speichern** und **Inhaltsabschnitte wählen**.

| Tab | Inhalt |
| --- | --- |
| Send user data | Anmeldedaten, Kontaktdaten, Login section, Aktivzustand, Admin-Schalter und 2FA-Zurücksetzung |
| Select content parts | Raster mit Kontrollkästchen, das die Content-Part-Typen einschränkt, die dieser Benutzer einfügen darf |
| User groups | Eine Kennzeichnung pro aktiver Gruppe. Grün bedeutet, der Benutzer ist Mitglied, Rot bedeutet nein. Klicken Sie auf eine grüne Kennzeichnung, um den Gruppen-Editor zu öffnen (wenn Sie Mitglied dieser Gruppe sind) |
| Users online | Die letzten 30 Anmeldezeiten dieses Kontos, die neueste zuerst |

![Benutzer-Bearbeitungsformular mit dem Tab User groups und grünen Mitgliedschaftskennzeichnungen](/img/manual/de/users-and-usergroups/03-edit-user-groups-tab.webp)

![Benutzer-Bearbeitungsformular mit dem Tab Users online und den letzten Anmeldungen](/img/manual/de/users-and-usergroups/04-edit-user-log-tab.webp)

Der Tab **Benutzergruppen** ist eine schnelle Übersicht; Mitglieder fügen Sie wie unten beschrieben in **Einstellungen → Benutzergruppen** hinzu oder entfernen sie.

## Benutzerfelder {/* #user-fields */}
| Feld | Zweck |
| --- | --- |
| Username | Eindeutiger Anmeldename. |
| Password | Anmeldepasswort. Im Bearbeitungsformular behält ein leeres Feld das aktuelle Passwort. |
| Email | Adresse für Konto-E-Mails und Nachrichten zum Zurücksetzen des Passworts. |
| Real name | Anzeigename des Benutzers. |
| Login section | Frontend, Backend oder Frontend and backend. |
| Set user active | Inaktive Konten können sich nicht anmelden, bleiben aber in der Liste. |
| User is admin | Gewährt Administratorrechte. Der Backend-Zugriff wird über die Login section gesteuert. |
| Verification | Sendet die Kontodaten per E-Mail an den neuen Benutzer. |
| Select content parts | Schränkt die Content-Part-Typen ein, die der Benutzer einfügen darf. |

Das Löschen eines Benutzers entfernt das Konto aus dem Umlauf. Das Konto erscheint nicht mehr in Anmeldelisten.

## Gruppen verwalten {/* #manage-groups */}
1. Öffnen Sie **Einstellungen → Benutzergruppen**.
2. Klicken Sie auf **Neue Benutzergruppe**.
3. Geben Sie **Name** und **Beschreibung** ein.
4. Verwenden Sie die Listen **Auswahl**, um Benutzer in die Gruppe zu verschieben.
5. Setzen Sie das Konto auf **Aktiv**.
6. Klicken Sie auf **Aktualisieren** oder **Erstellen**.

Die Übersicht listet jede Gruppe mit ihrer Mitgliederzahl auf. Verwenden Sie **Berechtigungen bearbeiten**, um eine Gruppe zu ändern, das Augensymbol, um den aktiven Zustand umzuschalten, oder das Papierkorb-Symbol, um die Gruppe zu löschen. Das Deaktivieren oder Löschen einer Gruppe berührt ihre Benutzerkonten nicht.

## Berechtigungen {/* #permissions */}
Gruppen steuern den Zugriff auf zwei Arten:

- **Member groups** enthalten eine Benutzerliste. Geschützte Frontend-Strukturebenen verweisen auf diese Gruppen, um zu entscheiden, wer die Ebene sehen darf.
- **Permission groups** gewähren Zugriff auf Backend-Adminseiten. Die Gruppennamen sind fest und können im Gruppen-Editor nicht bearbeitet werden. Nur Super-Admins können System- oder Modulgruppen ändern.

Super-Admins erhalten zusätzlich Zugriff auf System Update, Security Check, Configuration und phpinfo().

Redakteursberechtigungen werden über denselben Gruppen-Editor vergeben. Die Berechtigungsschlüssel sind interne Namen; der Gruppen-Editor zeigt die passenden Kennzeichnungen wie **Articles - News** oder **Files - File center**:

| Funktion | Berechtigungsschlüssel |
| --- | --- |
| Strukturebenen | `artstruc` |
| Artikelzentrum | `artcent` |
| Artikel erstellen | `artnew` |
| Seite **Newsverwaltung** im Menü Articles | `artnews` |
| Dateizentrum | `filecent` |
| Datei-Upload | `fileupload` |
| Dateiaktionen | `fileaction` |
| Datei löschen und endgültige Bereinigung | `filedelete` |
| Menü Modules | Mitgliedschaft in der Gruppe des Moduls |

## Referenz zum Admin-Panel {/* #admin-panel-reference */}
Die Sichtbarkeit der Adminseiten folgt diesen Berechtigungen:

| Seite | Berechtigung |
| --- | --- |
| Email Templates | Berechtigung Email templates |
| User administration | Berechtigung User administration |
| User groups | Berechtigung Usergroup |
| Pictures Alias | Berechtigung Image alias |
| File categories | Berechtigung File category |
| Alias | Berechtigung Alias |
| Link & Redirect | Berechtigung Link and redirect |
| Page layout | Berechtigung Page layout |
| Templates | Berechtigung Template |
| Template Translations | Berechtigung Template |
| Custom Content Parts | Berechtigung Custom content part |
| phpinfo() | Nur Super-Admin |
| System Update | Nur Super-Admin |
| Security Check | Nur Super-Admin |
| Configuration | Nur Super-Admin |

Das Menü **System** wird nur für Super-Admins gerendert. Andere Administratoren können die beiden Wartungsaktionen dennoch direkt ausführen, wenn sie die passende Berechtigung besitzen: **Bildcache leeren** erfordert die Berechtigung Admin (`adm`), und **Dateien final löschen** erfordert die Berechtigung Admin (`adm`) oder Datei löschen (`filedelete`).

:::warning
Administratoren umgehen die Artikel-Eigentümerschaft. Konten ohne Administratorrechte können nur die Artikel bearbeiten, die ihnen gehören, es sei denn, sie gehören zur Berechtigung für alle Artikel.
:::

:::note
- Jedes installierte Modul fügt beim ersten Besuch der Gruppenseite seine eigene Gruppe hinzu. Die Sichtbarkeit im Menü Modules folgt der Mitgliedschaft in dieser Gruppe.
- Die Zwei-Faktor-Authentifizierung konfiguriert jeder Benutzer in seinem eigenen Profil. Administratoren können sie im Benutzer-Bearbeitungsformular zurücksetzen.
- Passwörter müssen mindestens fünf Zeichen enthalten.
:::

## Siehe auch {/* #see-also */}
- [Admin-Panel](../admin-panel/01-admin-panel.md)
- [Anmeldung](../../getting-started/02-login.md)
- [Profil](../../editor/profile/01-profile.md)
