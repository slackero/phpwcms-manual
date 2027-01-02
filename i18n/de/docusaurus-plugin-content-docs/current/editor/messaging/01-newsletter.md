---
title: Newsletter
description: Erstellen Sie Newsletter-Ausgaben, verwalten Sie ihre Versandwarteschlange und senden Sie sie an Ihre Abonnenten.
sidebar_position: 1
---

# Newsletter

Das Menü **Communication** enthält drei Einträge: **Newsletter**, **Newsletter subscribers** und **Newsletter subscriptions**. Verwenden Sie **Newsletter**, um eine Ausgabe zu schreiben, ihre Empfänger vorzubereiten und sie zu senden. phpwcms 2.x bietet in diesem Menü keine interne Nachrichtenübermittlung zwischen Backend-Benutzern; die alten Seiten Message center und New message sind nicht erreichbar. Kontaktformulare und andere Frontend-Formulare senden ihre Daten per E-Mail.

:::note
Nur Super-Admin-Benutzer können die Newsletter-Seiten öffnen. Das Menü **Communication** benötigt außerdem Newsletter-Berechtigungen in Ihrer Benutzergruppe und zeigt nur die Einträge, die diese Berechtigungen zulassen.
:::

![Newsletter-Übersichtsseite mit Menü Communication, leerer Ausgabenliste und Schaltflächen Create new](/img/manual/de/communication-newsletter/01-newsletter.webp)

## Newsletter-Übersicht {/* #newsletter-overview */}
Öffnen Sie **Communication** im Hauptmenü und wählen Sie **Newsletter**. Die Karte **Overview Newsletter** listet alle Ausgaben mit diesen Spalten:

| Spalte | Bedeutung |
| --- | --- |
| Subject | Betreffzeile des Newsletters. |
| Language | Sprache des Newsletters. |
| Start date | Veröffentlichungsdatum des Newsletters. |
| Last sending | Datum und Uhrzeit des letzten Versandstapels. |
| Total/Queuing/Sent/Open | Anzahl der Empfänger insgesamt, in der Versandwarteschlange, gesendet und geöffnet. |

Klicken Sie auf **Create new**, um ein leeres Newsletter-Formular zu öffnen. In einer Zeile öffnet die Stift-Schaltfläche **Edit newsletter**, die Kopier-Schaltfläche erstellt ein **Duplicate**, und die Papierkorb-Schaltfläche löscht die Ausgabe. Die Papierflugzeug-Schaltfläche startet die Versandansicht für eine aktive Ausgabe mit einer Warteschlange.

## Newsletter erstellen {/* #create-a-newsletter */}
1. Öffnen Sie **Communication** und wählen Sie **Newsletter**.
2. Klicken Sie auf **Create new**.
3. Füllen Sie die Felder und den Inhalt der Ausgabe aus.
4. Schalten Sie **Newsletter active** ein, um die Versandwarteschlange aufzubauen. Alle verifizierten Empfänger der ausgewählten Abonnements werden beim Speichern in Blöcken zur Warteschlange hinzugefügt.
5. Klicken Sie auf **Save & close**, um den Newsletter zu speichern und zur Übersicht zurückzukehren.
6. Öffnen Sie die Versandansicht mit der Papierflugzeug-Schaltfläche, um die Ausgabe zu senden.

:::warning
Deaktivieren von **Newsletter active** löscht ungesendete Zeilen aus der Warteschlange. Erneutes Aktivieren des Newsletters setzt alte ungesendete Zeilen zurück und baut die Warteschlange neu auf.
:::

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Start date | Veröffentlichungsdatum, das in der Übersicht angezeigt wird. |
| Subject | Betreffzeile. Erforderlich. |
| From name | Absendername, der in der E-Mail angezeigt wird. |
| From email | E-Mail-Adresse des Absenders. Muss eine gültige Adresse sein. |
| Reply email | Antwortadresse des Newsletters. Muss eine gültige Adresse sein. |
| Language | Sprache des Newsletters. |
| Subscription | Abonnement-Listen, die die Ausgabe erhalten. **All subscriptions** sendet an jeden verifizierten Abonnenten. |
| Template | Optionales Newsletter-Template, das den Inhalt umschließt. |
| HTML newletter content | HTML-Text der E-Mail, bearbeitet im WYSIWYG-Editor. |
| TEXT newletter content | Klartext-Text der E-Mail. |
| Placeholder | Klicken Sie auf ein Platzhalter-Abzeichen, um es an der Cursorposition im zuletzt fokussierten HTML- oder Textinhaltfeld einzufügen. |
| Status | Schalter **Newsletter active**. Der Hinweis **All recipients will be taken over to sending queue** erklärt die Wirkung. |

Die verfügbaren Platzhalter sind `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` und `###OPENER###`. Der Versand ersetzt sie pro Empfänger. `###OPENER###` fügt das Tracking-Bild ein, das einen geöffneten Newsletter zählt.

:::note
Der Zähler **Open** zählt das Tracking-Bild `###OPENER###`. Empfänger ohne HTML-Mail erhalten eine Textversion des HTML-Inhalts.
:::

## Newsletter senden {/* #send-a-newsletter */}
1. Öffnen Sie die Versandansicht mit der Papierflugzeug-Schaltfläche in der Newsletter-Übersicht.
2. **Send newsletter** ist aktiviert, wenn Sie eine gültige **Test email**-Adresse eingeben oder **Yes, send newsletter to all recipients!** im Bereich **Confirm sending** anhaken. Es gibt keine separate Aktion zum Senden eines Tests.
3. Geben Sie eine **Test email**-Adresse ein und klicken Sie auf **Send newsletter**, um eine Testnachricht an diese Adresse zu senden. Wenn eine Testadresse eingetragen ist, sendet die Schaltfläche nur an die Testadresse. Eine Testnachricht berührt die Versandwarteschlange nicht.
4. Um an alle Empfänger in der Warteschlange zu senden, lassen Sie **Test email** leer und haken Sie **Yes, send newsletter to all recipients!** an.
5. Wählen Sie optional die Anzahl der **Recipient** pro Schleife und die **Pause** in Sekunden zwischen den Stapeln.
6. Klicken Sie auf **Send newsletter**.
7. Lassen Sie das Browserfenster während des Sendevorgangs geöffnet. Die Karte **Send process** zeigt den Fortschritt der Stapel.

:::warning
Speichern Sie den Newsletter, bevor Sie ihn senden. Nicht gespeicherte Änderungen werden für den Versand nicht verwendet.
:::

:::warning
Der Versand wird vom geöffneten Browserfenster gesteuert. Unterbrechen Sie den Sendevorgang nicht, sonst erhält ein Empfänger den Newsletter möglicherweise mehrfach.
:::

## Nächste Schritte {/* #next-steps */}
- Abonnenten verwalten: [Newsletter-Abonnenten](02-subscribers.md).
- Empfänger in Listen gruppieren: [Newsletter-Abonnements](03-subscriptions.md).
- Das Abonnement-Formular zu einer Seite hinzufügen: [Newsletter](../content-parts/27-newsletter-cp.md).
- Die Modulübersicht lesen: [Newsletter](../modules/06-newsletter.md).
