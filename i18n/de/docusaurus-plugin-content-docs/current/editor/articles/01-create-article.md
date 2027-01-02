---
title: Einen Artikel erstellen
description: Fügen Sie einer Strukturebene einen neuen Artikel hinzu und füllen Sie Titel und Basisdaten aus.
sidebar_position: 1
---

# Einen Artikel erstellen

Artikel enthalten die Inhalte einer Seite. Jeder Artikel gehört zu einer Strukturebene, und Sie erstellen ihn aus dieser Ebene.

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind im Backend angemeldet und haben Zugriff auf **Articles** im Hauptmenü. Siehe [Am Backend anmelden](../../getting-started/02-login.md).
- Sie kennen die Strukturebene, zu der der Artikel gehören soll. Siehe [Strukturbaum](../structure/01-structure-tree.md).

![Tab Content des Formulars Article basis information für einen neuen Artikel](/img/manual/de/create-article/01-article-basis.webp)

1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klicken Sie auf **Actions** in der Ebene, in der der Artikel erscheinen soll, und wählen Sie **Create new article**.
   Sie können auch **New article** im Hauptmenü verwenden; wählen Sie dann die Ebene im Feld **Category** des Formulars.
3. Das Formular **Article basis information** öffnet sich mit vier Tabs: **Content**, **Images**, **Meta data** und **Settings**.
4. Im Tab **Content** zeigt **Category** die Strukturebene des Artikels. Ändern Sie sie, um den Artikel in eine andere Ebene zu verschieben.
5. Füllen Sie mindestens den **Article title** aus. Er ist erforderlich.
6. Optionale Felder im selben Tab:
   - **Subtitle**: eine zweite Zeile unter dem Titel.
   - **Article alias**: der Teil der Webadresse für diesen Artikel. Die Schaltflächen **Article alias**, **Parental alias** und **Site structure** schlagen einen Alias aus dem Titel, der übergeordneten Ebene oder dem vollständigen Strukturpfad vor.
   - **Hide**: blendet den Titel im Frontend aus.
   - **Language**: verfügbar, wenn Ihre Installation mehr als eine Sprache verwendet. Verknüpfen Sie den Artikel über die Auswahl mit seinem Gegenstück in der Standardsprache.
   - **Alias ID**: die ID eines anderen Artikels, dessen Inhalt und Metadaten dieser Artikel anzeigt.
   - **Use this article's header data**: behält die Header-Daten dieses Artikels, wenn **Alias ID** gesetzt ist.
   - Der Editor unterhalb der Felder enthält den Zusammenfassungstext des Artikels.
7. Mit **Create** speichern Sie den Artikel und bleiben im Formular, mit **Save & close** speichern Sie und kehren zum Strukturbaum zurück. **Cancel** verlässt das Formular ohne Speichern.

Nach dem Speichern erscheint der Artikel unter seiner Ebene im Strukturbaum. Der nächste Schritt ist, Inhalte hinzuzufügen: siehe [Artikel bearbeiten und veröffentlichen](02-edit-and-publish.md).

## Nächste Schritte {/* #next-steps */}
- Artikel in eine andere Ebene verschieben: [Verschieben und sortieren](03-move-and-sort.md).
- Die Ebene oder ihre Artikel ändern: [Ebenenaktionen](../structure/02-level-actions.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
