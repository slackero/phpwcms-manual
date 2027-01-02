---
title: E-Mail-Templates
description: Bearbeiten Sie Betreffzeilen sowie HTML- und Klartextinhalte transaktionaler phpwcms-E-Mails, verwenden Sie Platzhalter, setzen Sie auf die Standardwerte zurück und senden Sie Testnachrichten.
sidebar_position: 1
---

# E-Mail-Templates

phpwcms sendet transaktionale E-Mails wie Passwortzurücksetzungen, Kontobenachrichtigungen und Sicherheitswarnungen. **Einstellungen → E-Mail-Vorlagen** listet jede System-E-Mail pro Sprache auf und ermöglicht Ihnen, Betreff, HTML-Inhalt und Klartext-Rückfall zu überschreiben.

![Die Liste Email Templates mit Template-Zeilen, Betreff und Status](/img/manual/de/email-templates/01-list.webp)

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind mit einem Konto angemeldet, das die Berechtigung **E-Mail-Vorlagen** besitzt. Siehe [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md).
- Der Mail-Transport funktioniert. Die Karte **Test-E-Mail senden** sendet über die gespeicherten Mail-Einstellungen aus **System → Konfiguration**, Gruppe **E-Mail**.

## Listenseite {/* #list-page */}
Wählen Sie mit dem Drop-down **Backend-Sprache** oberhalb der Liste die Sprache, deren Templates Sie bearbeiten. Jedes Template erscheint mit Name, Schlüssel, Betreff und einer Statuskennzeichnung:

| Status | Bedeutung |
| --- | --- |
| **Standard** | Es ist keine angepasste Version gespeichert. Der mitgelieferte Inhalt wird verwendet |
| **Angepasst** | Eine angepasste Version ist gespeichert und aktiviert |
| **Inaktiv** | Eine angepasste Version ist gespeichert, aber deaktiviert. Der mitgelieferte Inhalt wird verwendet |

## Templates {/* #templates */}
| Template | Wird gesendet, wenn |
| --- | --- |
| Password Reset Request | Ein Benutzer auf der Anmeldeseite einen Link zum Zurücksetzen des Passworts anfordert |
| New User Account Welcome | Ein Administrator ein Benutzerkonto erstellt und die Kontodaten sendet |
| User Account Updated | Ein Administrator ein Benutzerkonto aktualisiert und die geänderten Daten sendet |
| Account Deactivation Notification | Ein Administrator ein Benutzerkonto deaktiviert |
| Password Changed Confirmation | Ein Benutzer das Passwort ändert oder zurücksetzt |
| Email Address Changed Notification | Wird an die bisherige Adresse gesendet, wenn sich die E-Mail-Adresse des Kontos ändert |
| Security Alert (Failed Login Attempts) | Wiederholte fehlgeschlagene Anmeldeversuche für ein Konto werden erkannt |
| Master Email Layout (HTML Shell) | Umschließt jede transaktionale E-Mail; enthält das responsive Dokument, den Header, den Inhaltscontainer und den Footer |
| Email Header Component | Wird an `{HEADER}` in das Master-Layout gerendert |
| Email Footer Component | Wird an `{FOOTER}` in das Master-Layout gerendert |

## Template bearbeiten {/* #edit-a-template */}
![Bearbeiten des Templates Password Reset Request mit Platzhaltern und HTML-Tab](/img/manual/de/email-templates/02-edit.webp)

1. Klicken Sie auf die Stift-Schaltfläche in einer Template-Zeile.
2. Ändern Sie den **Betreff**.
3. Bearbeiten Sie den Tab **HTML Content**. Das HTML-Markup wird automatisch in das Master-Layout eingebettet, sodass das Template nur den Nachrichtentext enthält.
4. Optional: Bearbeiten Sie den Tab **Plain Text Content**. Er enthält den Klartext-Rückfall für Clients, die kein HTML anzeigen.
5. Lassen Sie **Aktiv** eingeschaltet (Bezeichnung: **Angepasste Version beim E-Mail-Versand verwenden**), um die angepasste Version zu verwenden. Schalten Sie es aus, um die Anpassung gespeichert zu lassen und die mitgelieferte Version zu senden.
6. Klicken Sie auf **Speichern**, um im Formular zu bleiben, oder auf **Sichern**, um zur Liste zurückzukehren. **Zurück zur Übersicht** kehrt ohne Speichern zur Liste zurück.

Beginnen Sie mit der mitgelieferten Version: Klicken Sie im Bearbeitungsformular auf **Auf Standard zurücksetzen**, um die angepasste Kopie für diese Sprache und dieses Template zu löschen. Die Liste zeigt das Template danach wieder als **Standard** an.

:::note
Das Template **Master Email Layout** enthält das gesamte HTML-Dokument. Behalten Sie `{CONTENT}` für die innere Nachricht, `{HEADER}` und `{FOOTER}` für die Branding-Blöcke und `{TITLE}` für die Überschrift bei. Die Header- und Footer-Templates werden in diese beiden Blöcke gerendert.
:::

:::warning
Ein angepasstes Template wird pro Template und Sprache gespeichert. Das Ändern der Sprache im Drop-down wechselt zu den Templates dieser Sprache; andere Sprachen behalten ihre eigenen Anpassungen.
:::

## Platzhalter {/* #placeholders */}
Die Karte **Verfügbare Platzhalter** listet die Variablen auf, die dieses Template unterstützt. Klicken Sie auf eine Kennzeichnung, um sie an der Cursorposition des aktiven Editors einzufügen. phpwcms ersetzt Platzhalter beim Rendern der E-Mail.

| Platzhalter | Wert |
| --- | --- |
| `{NAME}` | Anzeigename oder Benutzername des Empfängers |
| `{LOGIN}` | Benutzername |
| `{SITE}` | Hostname der Website, zum Beispiel `example.com` |
| `{SITE_URL}` | Vollständige URL der Website |
| `{LOGIN_PAGE}` | Direkte URL zur Anmeldeseite |
| `{ADMIN_EMAIL}` | Kontakt-E-Mail-Adresse des Administrators |
| `{RESET_LINK}` | URL zum Zurücksetzen des Passworts mit sicherem Token |
| `{EXPIRES}` | Ablaufzeit des Zurücksetzungslinks |
| `{PASSWORD}` | Erstes oder aktualisiertes Passwort |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | Neue und bisherige E-Mail-Adresse |
| `{IP}` | Client-IP-Adresse des Versuchs |
| `{DATE}` | Datum und Uhrzeit des Versuchs |
| `{LOGO}` | Logo-Bild-Tag oder gestalteter Website-Name |
| `{PREHEADER}` | Versteckter Vorschautext-Schnipsel |
| `{HEADER}`, `{FOOTER}` | Gerenderte Header- und Footer-Komponenten der E-Mail |
| `{TITLE}` | Betreff oder Überschrift der E-Mail |
| `{CONTENT}` | Inhalt der jeweiligen E-Mail |
| `{BUTTON}` | Markup der Handlungsaufforderung-Schaltfläche |
| `{SIGNATURE}` | Abschluss-Signaturblock |
| `{CREDENTIALS_TABLE}` | Zwei-Zeilen-Tabelle mit Benutzername und Passwort, erstellt, wenn `{LOGIN}` und `{PASSWORD}` gesetzt sind |

Die Liste deckt die Platzhalter ab, die im Template-Editor angezeigt werden. `{CREDENTIALS_TABLE}`, `{BUTTON}` und `{SIGNATURE}` werden aus den E-Mail-Daten erzeugt und nicht immer als anklickbare Kennzeichnungen aufgeführt.

phpwcms ersetzt nur Platzhalter, für die es in diesem Template einen Wert gibt. Ein Platzhalter ohne Wert bleibt als einfacher Text stehen.

:::tip
Behalten Sie einen `{RESET_LINK}`- oder `{LOGIN_PAGE}`-Link in Konto-E-Mails, die Benutzer zum Anmelden auffordern. Beide verwenden die Website-URL und den Namen des Anmeldeskripts aus der Konfiguration.
:::

## Test-E-Mail senden {/* #send-a-test-email */}
1. Öffnen Sie das Bearbeitungsformular des Templates.
2. Geben Sie in der Karte **Test-E-Mail senden** eine **Recipient Email** ein. Das Feld ist mit der Adresse des angemeldeten Kontos vorbelegt.
3. Klicken Sie auf **Test-E-Mail senden**.

phpwcms rendert das Template mit Beispielwerten und sendet es als `[TEST] <subject>` über den konfigurierten Mail-Transport. Für das Master-Layout sowie die Header- und Footer-Komponenten verwendet der Test Beispielinhalte. Prüfen Sie Mailpit oder Ihr Postfach, um Design und Formatierung zu überprüfen, bevor Redakteure die echte Nachricht erhalten.

:::note
Die Test-E-Mail verwendet immer die gespeicherten Einstellungen des Templates. Speichern Sie Ihre Änderungen zuerst und senden Sie dann den Test.
:::

## Siehe auch {/* #see-also */}
- [Admin-Panel](../admin-panel/01-admin-panel.md)
- [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md)
- [Administrator-Tipps und Fehlerbehebung](../../tips/administrator-tips.md)
