---
title: Einen Artikel erstellen
description: Fügen Sie einer Strukturebene einen neuen Artikel hinzu und füllen Sie Titel und Basisdaten aus.
sidebar_position: 1
---

# Einen Artikel erstellen

Artikel enthalten die Inhalte einer Seite. Jeder Artikel gehört zu einer Strukturebene, und Sie erstellen ihn aus dieser Ebene.

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind im Backend angemeldet und haben Zugriff auf **Artikelverwaltung** im Hauptmenü. Siehe [Am Backend anmelden](../../getting-started/02-login.md).
- Sie kennen die Strukturebene, zu der der Artikel gehören soll. Siehe [Strukturbaum](../structure/01-structure-tree.md).

![Tab Content des Formulars Article basis information für einen neuen Artikel](/img/manual/de/create-article/01-article-basis.webp)

1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klicken Sie auf **Aktionen** in der Ebene, in der der Artikel erscheinen soll, und wählen Sie **Neuen Artikel erstellen**.
   Sie können auch **Neuer Artikel** im Hauptmenü verwenden; wählen Sie dann die Ebene im Feld **Kategorie** des Formulars.
3. Das Formular **Artikel Basisinformation** öffnet sich mit vier Tabs: **Inhalt**, **Bilder**, **Meta-Daten** und **Einstellungen**.
4. Im Tab **Inhalt** zeigt **Kategorie** die Strukturebene des Artikels. Ändern Sie sie, um den Artikel in eine andere Ebene zu verschieben.
5. Füllen Sie mindestens den **Artikeltitel** aus. Er ist erforderlich.
6. Optionale Felder im selben Tab:
   - **Untertitel**: eine zweite Zeile unter dem Titel.
   - **Artikelalias**: der Teil der Webadresse für diesen Artikel. Die Schaltflächen **Artikelalias**, **Eltern-Alias** und **Seitenstruktur** schlagen einen Alias aus dem Titel, der übergeordneten Ebene oder dem vollständigen Strukturpfad vor.
   - **Versteckt**: blendet den Titel im Frontend aus.
   - **Sprache**: verfügbar, wenn Ihre Installation mehr als eine Sprache verwendet. Verknüpfen Sie den Artikel über die Auswahl mit seinem Gegenstück in der Standardsprache.
   - **Alias ID**: die ID eines anderen Artikels, dessen Inhalt und Metadaten dieser Artikel anzeigt.
   - **Aktuelle Artikelkopfdaten benutzen**: behält die Header-Daten dieses Artikels, wenn **Alias ID** gesetzt ist.
   - Der Editor unterhalb der Felder enthält den Zusammenfassungstext des Artikels.
7. Mit **Erstellen** speichern Sie den Artikel und bleiben im Formular, mit **Sichern** speichern Sie und kehren zum Strukturbaum zurück. **Abbrechen** verlässt das Formular ohne Speichern.

Nach dem Speichern erscheint der Artikel unter seiner Ebene im Strukturbaum. Der nächste Schritt ist, Inhalte hinzuzufügen: siehe [Artikel bearbeiten und veröffentlichen](02-edit-and-publish.md).

## Nächste Schritte {/* #next-steps */}
- Artikel in eine andere Ebene verschieben: [Verschieben und sortieren](03-move-and-sort.md).
- Die Ebene oder ihre Artikel ändern: [Ebenenaktionen](../structure/02-level-actions.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
