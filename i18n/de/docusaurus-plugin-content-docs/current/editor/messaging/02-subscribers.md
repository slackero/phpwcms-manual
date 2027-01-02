---
title: Newsletter-Abonnenten
description: Abonnenten und ihren Verifizierungsstatus anzeigen, filtern, importieren und exportieren.
sidebar_position: 2
---

# Newsletter-Abonnenten

Die Abonnentenliste enthält jede E-Mail-Adresse, die Ihre Newsletter abonniert. Öffnen Sie **Communication** im Hauptmenü und wählen Sie **Newsletter subscribers**, um die Liste anzuzeigen, den Verifizierungsstatus zu prüfen, Adressen aus einer CSV-Datei zu importieren oder die Liste zu exportieren.

:::note
Nur Super-Admin-Benutzer können die Seite öffnen. Das Menü **Communication** benötigt außerdem Newsletter-Berechtigungen in Ihrer Benutzergruppe.
:::

![Übersicht der Newsletter-Abonnenten mit Aktionsschaltflächen, Filtern und Abonnententabelle](/img/manual/de/communication-subscribers/01-subscribers.webp)

## Abonnentenliste {/* #subscriber-list */}
Die Karte **Overview Subscribers** listet alle Abonnenten mit den Spalten **Email** und **Name**. Seitenwechsel-Steuerelemente befinden sich in der Filter-Symbolleiste über der Tabelle und erscheinen, wenn die Liste mehr als eine Seite hat.

Verwenden Sie die Symbolleiste über der Tabelle:

- **Add recipient** öffnet das Formular für einen neuen Abonnenten.
- **Delete duplicates** entfernt doppelte E-Mail-Adressen aus der Liste.
- **Import** öffnet die CSV-Importseite.
- **Export selection** lädt die Abonnentenliste als HTML-Tabellendatei namens `*_newsletterRecipients.html` herunter.

Verwenden Sie die Filterzeile, um die Liste einzugrenzen:

- Die Augenschaltfläche zeigt aktive Abonnenten.
- Die Augenschaltfläche mit Schrägstrich zeigt inaktive Abonnenten.
- Die Briefumschlag-Schaltfläche zeigt Abonnenten der Newsletter-Listen.
- Geben Sie einen Begriff in das Filterfeld ein, um nach E-Mail-Adresse oder Name zu filtern, und klicken Sie auf **Filter**.

Jede Zeile bietet drei Aktionen:

- Die Stift-Schaltfläche öffnet den Abonnenten zur Bearbeitung.
- Die Augenschaltfläche markiert den Abonnenten als verifiziert. Ein grünes Auge bedeutet verifiziert; klicken Sie darauf, um die Adresse auf nicht verifiziert umzuschalten.
- Die Papierkorb-Schaltfläche löscht nur diese Abonnentenzeile. Doppelte Einträge derselben Adresse bleiben in der Liste; verwenden Sie **Delete duplicates**, um sie zu entfernen.

## Abonnenten hinzufügen oder bearbeiten {/* #add-or-edit-a-subscriber */}
1. Klicken Sie auf **Add recipient** oder auf die Stift-Schaltfläche eines Abonnenten.
2. Füllen Sie **Email** und **Name** aus.
3. Wählen Sie die **Subscription**-Listen aus, zu denen der Abonnent gehört.
4. Schalten Sie **Status** **Activated** ein, wenn die Adresse verifiziert ist.
5. Klicken Sie auf **Create** oder **Update**, um zu speichern und im Formular zu bleiben, auf **Save & close**, um zu speichern und zur Liste zurückzukehren, oder auf **Close**, um ohne Speichern zurückzukehren.

:::note
Eine Abonnentenzeile kann zu mehr als einer Abonnement-Liste gehören.
:::

:::note
Abonnenten registrieren sich über den Newsletter-Abonnement-Content-Part und bestätigen ihre Adresse über den Verifizierungslink in der Registrierungs-E-Mail.
:::

## CSV-Import {/* #csv-import */}
1. Klicken Sie auf **Import**, um die Karte **Import of newsletter recipients** zu öffnen.
2. Bereiten Sie eine CSV- oder TXT-Datei mit einem Abonnenten pro Zeile und der E-Mail-Adresse in der ersten Spalte vor. Die Seite zeigt das Format als `emailA;nameA` und `"emailB";"nameB"`.
3. Klicken Sie auf **Select CSV file** und wählen Sie die Datei.
4. Geben Sie den **Delimeter** ein. Der Standardwert ist `;`.
5. Wählen Sie die **Subscription**-Listen für die importierten Adressen.
6. Schalten Sie **Status** **Activated** ein, wenn die importierten Adressen verifiziert sind.
7. Senden Sie das Formular ab, um die Adressen zu importieren. Die Ergebnisseite meldet die importierten Einträge.

:::note
Der Import liest die E-Mail-Adresse aus der ersten Spalte und den Namen aus der zweiten Spalte.
:::

## Export {/* #export */}
Klicken Sie auf **Export selection**, um die Abonnentenliste als HTML-Tabellendatei namens `*_newsletterRecipients.html` herunterzuladen. Der Export berücksichtigt den aktiven Filter und die Auswahl aktiver oder inaktiver Abonnenten. Er enthält die Spalten **verified**, **email**, **name**, **last change**, **all** und eine Spalte pro Abonnement-Liste. Der Download öffnet sich in einem neuen Browser-Tab oder -Fenster.

## Nächste Schritte {/* #next-steps */}
- Eine Ausgabe schreiben und senden: [Newsletter](01-newsletter.md).
- Abonnement-Listen erstellen: [Newsletter-Abonnements](03-subscriptions.md).
- Das Abonnement-Formular zu einer Seite hinzufügen: [Newsletter](../content-parts/27-newsletter-cp.md).
