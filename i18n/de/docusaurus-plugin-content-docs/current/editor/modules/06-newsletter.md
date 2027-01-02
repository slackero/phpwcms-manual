---
title: Newsletter
description: Erstellen Sie Newsletter-Ausgaben, verwalten Sie Abonnement-Listen und Abonnenten und senden Sie Newsletter aus dem Browser.
sidebar_position: 6
---

# Newsletter

Die Newsletter-Werkzeuge sind Teil des phpwcms-Kerns und befinden sich unter **Communication** im Hauptmenü, nicht unter **Modules**. Newsletter-Seiten erfordern Super-Admin-Rechte. Das Menü **Communication** benötigt außerdem Newsletter-Berechtigungen in Ihrer Benutzergruppe.

- [Newsletter](../messaging/01-newsletter.md): Ausgaben erstellen, Inhalt einfüllen und sie senden.
- [Newsletter-Abonnenten](../messaging/02-subscribers.md): Adressen anzeigen, filtern, importieren, exportieren und verifizieren.
- [Newsletter-Abonnements](../messaging/03-subscriptions.md): Abonnement-Listen erstellen und verwalten.

## Wichtige Fakten {/* #key-facts */}
- Geben Sie Platzhalter wie `###RECIPIENT_NAME###` in das Feld **HTML newletter content** oder **TEXT newletter content** des Ausgabenformulars ein. Klicken Sie auf ein Platzhalter-Abzeichen, um es in das zuletzt fokussierte Feld einzufügen.
- Schalten Sie **Newsletter active** ein und speichern Sie die Ausgabe, um die Warteschlange aufzubauen. Die Versandansicht öffnet sich über das Papierflugzeug-Symbol in der Übersichtszeile. Das Symbol erscheint bei einer aktiven Ausgabe mit einer Warteschlange.
- Wenn die Ausgabe einen **TEXT newletter content**-Text enthält, verwendet der Mailer ihn als Klartext-Alternative. Ohne Textinhalt wandelt der Mailer den HTML-Inhalt in Klartext um.

:::note
Das Ausgabenformular hat keine Sende-Schaltfläche und kein Kontrollkästchen zum Speichern als Duplikat. Die Zeilenaktionen in der Übersicht sind Bearbeiten (Stift), Duplizieren (Kopieren) und Löschen (Papierkorb).
:::

:::note
Ein Warteschlangeneintrag hat einen von vier Zuständen: ungesendet, gesendet, Fehler oder zurückgesetzt (nie gesendet). Ein Versand wählt nur ungesendete Einträge aus. Fehlgeschlagene Empfänger im Fehlerzustand werden beim nächsten Versand nicht erneut versucht.
:::

:::warning
Erneutes Aktivieren der Ausgabe setzt alte ungesendete Einträge zurück und baut die Warteschlange neu auf.
:::

## Siehe auch {/* #see-also */}
- Eine Ausgabe erstellen und senden: [Newsletter](../messaging/01-newsletter.md).
- Empfänger verwalten: [Newsletter-Abonnenten](../messaging/02-subscribers.md).
- Listen verwalten: [Newsletter-Abonnements](../messaging/03-subscriptions.md).
- Das Abonnement-Formular zu einer Seite hinzufügen: [Newsletter](../content-parts/27-newsletter-cp.md).
