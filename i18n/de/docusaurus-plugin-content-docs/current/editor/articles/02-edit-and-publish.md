---
title: Artikel bearbeiten und veröffentlichen
description: Fügen Sie einem Artikel Content Parts hinzu, bearbeiten Sie seine Daten und veröffentlichen Sie ihn auf der Website.
sidebar_position: 2
---

# Artikel bearbeiten und veröffentlichen

Ein Artikel besteht aus zwei Teilen: seinen Basisdaten und einem Stapel von Content Parts. Die Content Parts enthalten, was Besucher auf der Seite sehen.

## Bevor Sie beginnen {/* #before-you-start */}
- Der Artikel ist im Strukturbaum vorhanden. Siehe [Einen Artikel erstellen](01-create-article.md).

## Artikel öffnen {/* #open-the-article */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf, die den Artikel enthält.
3. Klicken Sie auf die Stift-Schaltfläche in der Artikelzeile, um **Artikel bearbeiten** zu öffnen. Der Link mit dem Artikeltitel öffnet stattdessen die Frontend-Vorschau.
   Klicken Sie in der Kopfzeile von **Artikel bearbeiten** auf den Artikeltitel oder die Stift-Schaltfläche, um die Basisdaten zu öffnen.

![Artikel mit einem Content Part des Typs Plain text](/img/manual/de/edit-and-publish/01-article-stack.webp)

Die Seite **Artikel bearbeiten** zeigt oben die Artikeldaten: Alias, Kategorie, Status-Abzeichen, Autor, Datum, Sortierwert und Priorisierung.

## Content Part hinzufügen {/* #add-a-content-part */}
1. Wählen Sie unterhalb der Artikeldaten in der Drop-down-Liste einen Inhaltstyp, zum Beispiel **Einfacher Text**.
2. Klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
3. Füllen Sie das Formular des Content Parts aus und klicken Sie auf **Sichern**.

Der Content Part erscheint in der Blockliste, zum Beispiel unter **Hauptspalte** `{CONTENT}`. Jede Zeile hat einen Griff zum Ziehen an eine neue Position, Pfeilschaltflächen zum Verschieben nach oben oder unten sowie Schaltflächen zum Bearbeiten, Anzeigen oder Ausblenden und Löschen. Die Schaltfläche **Voransicht** öffnet den Artikel im Frontend.

## Basisdaten bearbeiten {/* #edit-the-basic-details */}
Klicken Sie auf den Artikeltitel oder die Stift-Schaltfläche daneben, um die Basisdaten erneut zu öffnen. Verwenden Sie die vier Tabs:

- **Inhalt**: Kategorie, Titel, Untertitel, Alias und Zusammenfassung.
- **Bilder**: ein Bild für die Artikelseite und ein Bild für Artikellisten.
- **Meta-Daten**: Seitentitel, Menütitel, Schlüsselwörter, Beschreibung, Autor und Suchmaschinen-Schalter.
- **Einstellungen**: Sichtbarkeit und Zeitplanung.

Das Feld **Schlüsselwörter** im Tab **Meta-Daten** ist eine kommagetrennte Liste mit Vorschlägen. Vorhandene Tags aus dem Kategorienpool (Artikel, Dateien, News, Kalender) werden bei der Eingabe angeboten; bestätigen Sie jeden Begriff mit der Tabulatortaste. Artikel-Schlüsselwörter speisen den Tag-Filter des Content Parts **Teaser/Artikellink**. Siehe [Teaser/Link-Artikel](../content-parts/17-teaser-link-article.md) und [Dateien hochladen](../files-images/02-upload-files.md#keywords-versus-tags).

![Tab Settings eines Artikels](/img/manual/de/edit-and-publish/02-settings-tab.webp)

Im Tab **Einstellungen**:

1. Schalten Sie **Aktiv** ein oder aus. Ein aktiver Artikel wird auf der Website veröffentlicht; ein inaktiver Artikel ist für Besucher ausgeblendet.
2. Optional: Legen Sie ein Datum **Von** fest, um den Artikel später zu veröffentlichen, oder ein Datum **Bis**, um ihn nach diesem Datum auszublenden.
3. Optional: Ändern Sie **Sort.Wert** oder **Priorisierung**, um die Position des Artikels zu beeinflussen.
4. Prüfen Sie die **Status**-Schalter: **Sitemap**, **Keine Suche**, **RSS**, **Social Sharing erlaubt** und **Verfügbar nach Enddatum (archivieren)**.
5. Klicken Sie auf **Sichern**, um die Änderungen zu übernehmen.

## Nächste Schritte {/* #next-steps */}
- Artikel neu anordnen oder verschieben: [Verschieben und sortieren](03-move-and-sort.md).
- Neuen Artikel hinzufügen: [Einen Artikel erstellen](01-create-article.md).
- Alle Content-Part-Typen entdecken: [Content Parts](../content-parts/index.md).
- Bild für den Artikel hochladen: [Dateien hochladen](../files-images/02-upload-files.md).
