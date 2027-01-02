---
title: Newsletter-Abonnements
description: Erstellen und verwalten Sie Abonnement-Listen, die Newsletter-Empfänger gruppieren.
sidebar_position: 3
---

# Newsletter-Abonnements

Abonnement-Listen gruppieren Newsletter-Empfänger, zum Beispiel eine Liste pro Thema oder pro Sprache. Öffnen Sie **Communication** im Hauptmenü und wählen Sie **Newsletter subscriptions**, um alle Listen, ihre Abonnentenzahlen und ihre Aktionen anzuzeigen.

:::note
Nur Super-Admin-Benutzer können die Seite öffnen. Das Menü **Communication** benötigt außerdem Newsletter-Berechtigungen in Ihrer Benutzergruppe.
:::

![Übersicht der Newsletter-Abonnements mit leerer Liste und Schaltflächen Create new mailing list](/img/manual/de/communication-subscriptions/01-subscriptions.webp)

## Abonnement-Liste {/* #subscription-list */}
Die Karte **Overview Newsletter subscriptions** listet jede Liste. Wenn noch keine Abonnement-Liste existiert, bleibt die Karte leer.

- Die Zeile **All subscriptions** ist vorhanden, wenn mindestens eine Abonnement-Liste existiert, und zeigt die Anzahl aller Abonnenten.
- Jede andere Zeile zeigt den Abonnement-Namen, die Anzahl der **Subscribers** und die Aktionen für die Liste.

Jede Listenzeile bietet diese Aktionen:

- Die Stift-Schaltfläche öffnet das Formular **Edit newsletter subscription**.
- Die Augenschaltfläche schaltet die Liste zwischen aktiv und nicht aktiv um. Ein grünes Auge bedeutet aktiv; ein warnfarbenes Auge bedeutet inaktiv.
- Die Papierkorb-Schaltfläche löscht die Liste.

:::note
Der aktive Zustand einer Liste steuert, ob Besucher sie im Newsletter-Abonnement-Formular auf der Website wählen können.
:::

:::note
Eine Newsletter-Ausgabe sendet nur an die in ihrem Feld **Subscription** ausgewählten Abonnements. **All subscriptions** sendet an jeden verifizierten Abonnenten.
:::

## Abonnement-Liste erstellen {/* #create-a-subscription-list */}
1. Öffnen Sie **Communication** und wählen Sie **Newsletter subscriptions**.
2. Klicken Sie auf **Create new mailing list**.
3. Das Formular **Add newsletter subscription** öffnet sich. Geben Sie **Name** ein.
4. Geben Sie **Info** für die Listenbeschreibung ein, die Abonnenten angezeigt wird.
5. Klicken Sie auf **Add newsletter subscription**, um die Liste zu speichern, oder auf **Cancel**, um ohne Speichern zur Übersicht zurückzukehren.

## Abonnement-Liste bearbeiten {/* #edit-a-subscription-list */}
1. Klicken Sie auf die Stift-Schaltfläche einer Liste oder auf den Listennamen. Das Formular **Edit newsletter subscription** öffnet sich.
2. Ändern Sie **Name** oder **Info**.
3. Klicken Sie auf **Save subscription**.

## Abonnement-Liste löschen {/* #delete-a-subscription-list */}
1. Klicken Sie auf die Papierkorb-Schaltfläche einer Liste ohne Abonnenten.
2. Bestätigen Sie die Rückfrage **Delete mailing list**.

Eine Liste, die noch Abonnenten hat, kann nicht gelöscht werden. Ihre Papierkorb-Schaltfläche ist deaktiviert und zeigt den Hinweis **Mailing list cannot be deleted because subscribers exist**. Entfernen Sie zuerst die Abonnenten aus der Liste oder löschen Sie die Abonnenten.

## Nächste Schritte {/* #next-steps */}
- Eine Ausgabe schreiben und senden: [Newsletter](01-newsletter.md).
- Die Empfänger einer Liste verwalten: [Newsletter-Abonnenten](02-subscribers.md).
- Das Abonnement-Formular zu einer Seite hinzufügen: [Newsletter](../content-parts/27-newsletter-cp.md).
