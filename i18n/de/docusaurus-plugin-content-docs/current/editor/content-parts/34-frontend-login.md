---
title: "Frontend-Login"
description: "Zeigen Sie Anmelde-, Passworterinnerungs-, Registrierungs- und Profilformulare für Frontend-Benutzer an."
sidebar_position: 34
---

# Frontend-Login

Verwenden Sie den Content Part **Frontend Login**, um Anmeldung, Abmeldung, Passworterinnerung, Registrierung und Profilverwaltung für Besucher hinzuzufügen. Verwenden Sie ihn, um Artikel und Strukturebenen für registrierte Frontend-Benutzer zu schützen.

![Frontend-Login-Einstellungen im Artikelersteller](/img/manual/de/frontend-login/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout von Anmeldeformular, Profilformularen und Nachrichten. |
| Cookie expire | Lebensdauer der „Remember“-Anmeldung in Sekunden. Dieser Wert gilt nur, wenn der Besucher Remember auswählt. |
| Date format | Datumsformat im Profileditor. |
| Locale | Sprache und Region für Daten im Profileditor, etwa `de` oder `de_DE`. |
| Validate login against | **Benutzerprofil-Datenbank**: Frontend-Benutzerprofile akzeptieren. **Backendnutzer-Datenbank**: Backend-Benutzer akzeptieren. **E-Mail als Login akzeptieren**: die E-Mail-Adresse im Anmeldefeld erlauben. |
| Frontend user profile | **Registrierung**: Besuchern erlauben, ein Profil zu erstellen. **Verwaltet vom Benutzer**: Besuchern erlauben, ihr Profil zu bearbeiten. |
| Alias, aid=ID, id=ID | Seite für den Link zur Profilverwaltung. Geben Sie einen Alias, `aid=ID` oder `id=ID` ein oder verwenden Sie die Artikelbrowser-Schaltfläche. |

### Formulare und Zustände {/* #forms-and-states */}
- Ein Besucher, der nicht angemeldet ist, sieht das Anmeldeformular.
- Ein angemeldeter Besucher sieht das Angemeldet-Feld und den Abmeldelink.
- Das Formular zur Passworterinnerung sendet den Anmeldenamen oder ein neues Passwort.
- Links für Registrierung und Profilverwaltung erscheinen, wenn sie aktiviert sind.

## Hinweise {/* #notes */}
:::note
Das Anmeldefeld akzeptiert einen Anmeldenamen. Aktivieren Sie **E-Mail als Login akzeptieren**, um auch E-Mail-Adressen zu akzeptieren.
:::

:::note
Der Link zur Profilverwaltung öffnet die konfigurierte Weiterleitungsseite, wenn **Verwaltet vom Benutzer** aktiviert ist.
:::

:::note
Eine Passworterinnerung mit bekannter E-Mail-Adresse sendet den Anmeldenamen. Bei einem bekannten Anmeldenamen setzt sie das Passwort zurück und sendet das neue Passwort per E-Mail.
:::

:::note
Das Remember-Cookie wird nur gesetzt, wenn der Besucher Remember auswählt und die Cookie-Lebensdauer größer als null ist.
:::

:::note
Registrierung und Profilbearbeitung benötigen ein passendes Profilformular-Setup auf der Website. Der Content Part fügt die Links und Zustände hinzu.
:::

:::tip
Deaktivieren Sie **Registrierung** oder **Verwaltet vom Benutzer**, um den passenden Link aus dem Profilblock auszublenden.
:::

:::warning
Geschützte Artikel und Ebenen leiten Besucher auf die im Website-Template festgelegte Anmeldeseite weiter. Nach der Anmeldung kehren Besucher zur geschützten Seite zurück.
:::

:::warning
Um sich abzumelden, verlinken Sie auf eine Seite mit dem Parameter `feLogout`. Die Abmeldung beendet die Frontend-Sitzung für die gesamte Website und löscht außerdem eine gespeicherte Remember-Anmeldung für diesen Browser.
:::

:::warning
Wenn beide Anmeldedatenbanken deaktiviert sind, kann sich kein Besucher über diesen Content Part anmelden.
:::

## Siehe auch {/* #see-also */}
- [Inhalte mit Frontend-Login schützen](../protect-content/01-protect-content.md)
- [Gästebuch/Kommentar](28-guestbook.md)
- [Formular](25-form.md)
- [Sprachen](../languages/01-languages.md)
