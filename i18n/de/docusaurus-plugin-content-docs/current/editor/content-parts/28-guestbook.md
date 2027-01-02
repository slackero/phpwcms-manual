---
title: "Gästebuch/Kommentar"
description: "Sammeln Sie Besuchereinträge in einem Gästebuch oder einer Kommentarliste mit optionalem Captcha, Login und Bildupload."
sidebar_position: 28
---

# Gästebuch/Kommentar

Verwenden Sie den Content Part **Gästebuch/Kommentar**, um ein Eintragsformular und eine Liste von Besuchereinträgen für eine Gästebuchseite oder für Kommentare zu einem Artikel hinzuzufügen. Einträge werden getrennt vom Artikeltext gespeichert, sodass das Bearbeiten des Artikels sie nicht löscht.

![Gästebuch- und Kommentareinstellungen im Artikelersteller](/img/manual/de/guestbook/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout von Formular, Eintragsliste und Nachrichten. |
| Alias ID | ID eines anderen Content Parts Guestbook/comment, dessen Einträge dieser Part anzeigt und sammelt. Leer lassen für einen eigenen Thread. |
| Listing | **Alle Einträge** zeigt alle Einträge auf einer Seite. **Aufzählung** paginiert und verwendet **Einträge je Seite** für die Anzahl der Einträge pro Seite. |
| Show for users logged in only | Besucher, die nicht angemeldet sind, sehen einen Anmeldehinweis statt des Formulars und der Liste. |
| Post for users logged in only | Die Liste bleibt öffentlich. Besucher, die nicht angemeldet sind, sehen einen Anmeldehinweis statt des Formulars. |
| Image upload | Erlaubt ein Bild pro Eintrag. Legen Sie das Limit **Dateigrösse** für Uploads fest. |
| Sorting | **Date/time Descending** zeigt die neuesten Einträge zuerst. **Date/time Ascending** zeigt die ältesten Einträge zuerst. |
| Verification | Aktiviert das Captcha. **Länge des Captcha Codes** legt die Anzahl der Zeichen im Code fest. |
| URL | **Remote URL Prüfung aktivieren** prüft eine übermittelte Website-Adresse, bevor der Eintrag akzeptiert wird. |
| Banned words | Wörter, die aus Einträgen gefiltert werden, getrennt durch Leerzeichen. |
| Flooding | Mindestzeit in Sekunden zwischen zwei Beiträgen. **Cookie setzen** setzt zusätzlich ein Cookie für die Prüfung. |
| Notify by email | Sendet eine Benachrichtigung für jeden neuen Eintrag an die von Ihnen eingegebene E-Mail-Adresse. |
| Edit | Öffnet die Liste der vorhandenen Einträge, damit Sie sie bearbeiten oder in den Papierkorb verschieben können. |

## Hinweise {/* #notes */}
:::note
Einträge werden getrennt vom Artikel gespeichert. Änderungen am Artikel entfernen sie nicht.
:::

:::note
Nur-Login-Optionen verwenden den Frontend-Anmeldestatus des Besuchers. Die Website benötigt einen Frontend-Login-Content-Part, damit Besucher sich anmelden können.
:::

:::note
E-Mail-Benachrichtigungen verwenden eine Standardnachricht, sofern keine benutzerdefinierte Benachrichtigungsnachricht installiert ist.
:::

:::note
Das Eintragsformular lässt Besucher ihre E-Mail-Adresse zeigen, verbergen oder verschleiert anzeigen.
:::

:::note
Der Wert **Einträge je Seite** gilt nur, wenn **Anzeige** auf **Aufzählung** eingestellt ist.
:::

:::note
Einträge werden nach ihrem Erstellungsdatum und ihrer Erstellungszeit sortiert.
:::

:::note
Die Liste **Wortsperre** filtert neue und vorhandene Einträge.
:::

:::note
Bei aktiviertem **Bildupload** können Besucher ein Bild im Format JPG, GIF oder PNG anhängen.
:::

:::tip
Verwenden Sie dieselbe **Alias ID** in mehreren Content Parts, um einen Eintrags-Thread zu teilen.
:::

:::warning
Markieren Sie einen Eintrag im Bereich **Bearbeiten** als Papierkorb, um ihn aus der Liste auszublenden.
:::

:::warning
Nachrichten, die Link-Markup enthalten, werden als Spam behandelt und aus der Liste ausgeblendet.
:::

## Siehe auch {/* #see-also */}
- [Frontend-Login](34-frontend-login.md)
- [Formular](25-form.md)
- [Newsletter](27-newsletter-cp.md)
