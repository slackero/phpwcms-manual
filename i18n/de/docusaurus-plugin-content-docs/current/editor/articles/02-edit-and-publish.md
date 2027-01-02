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
1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klappen Sie die Ebene auf, die den Artikel enthält.
3. Klicken Sie auf die Stift-Schaltfläche in der Artikelzeile, um **Edit article** zu öffnen. Der Link mit dem Artikeltitel öffnet stattdessen die Frontend-Vorschau.
   Klicken Sie in der Kopfzeile von **Edit article** auf den Artikeltitel oder die Stift-Schaltfläche, um die Basisdaten zu öffnen.

![Artikel mit einem Content Part des Typs Plain text](/img/manual/de/edit-and-publish/01-article-stack.webp)

Die Seite **Edit article** zeigt oben die Artikeldaten: Alias, Kategorie, Status-Abzeichen, Autor, Datum, Sortierwert und Priorisierung.

## Content Part hinzufügen {/* #add-a-content-part */}
1. Wählen Sie unterhalb der Artikeldaten in der Drop-down-Liste einen Inhaltstyp, zum Beispiel **Plain text**.
2. Klicken Sie auf **Add new content part**.
3. Füllen Sie das Formular des Content Parts aus und klicken Sie auf **Save & close**.

Der Content Part erscheint in der Blockliste, zum Beispiel unter **Main column** `{CONTENT}`. Jede Zeile hat einen Griff zum Ziehen an eine neue Position, Pfeilschaltflächen zum Verschieben nach oben oder unten sowie Schaltflächen zum Bearbeiten, Anzeigen oder Ausblenden und Löschen. Die Schaltfläche **Preview** öffnet den Artikel im Frontend.

## Basisdaten bearbeiten {/* #edit-the-basic-details */}
Klicken Sie auf den Artikeltitel oder die Stift-Schaltfläche daneben, um die Basisdaten erneut zu öffnen. Verwenden Sie die vier Tabs:

- **Content**: Kategorie, Titel, Untertitel, Alias und Zusammenfassung.
- **Images**: ein Bild für die Artikelseite und ein Bild für Artikellisten.
- **Meta data**: Seitentitel, Menütitel, Schlüsselwörter, Beschreibung, Autor und Suchmaschinen-Schalter.
- **Settings**: Sichtbarkeit und Zeitplanung.

Das Feld **Keywords** im Tab **Meta data** ist eine kommagetrennte Liste mit Vorschlägen. Vorhandene Tags aus dem Kategorienpool (Artikel, Dateien, News, Kalender) werden bei der Eingabe angeboten; bestätigen Sie jeden Begriff mit der Tabulatortaste. Artikel-Schlüsselwörter speisen den Tag-Filter des Content Parts **Teaser/link article**. Siehe [Teaser/Link-Artikel](../content-parts/17-teaser-link-article.md) und [Dateien hochladen](../files-images/02-upload-files.md#keywords-versus-tags).

![Tab Settings eines Artikels](/img/manual/de/edit-and-publish/02-settings-tab.webp)

Im Tab **Settings**:

1. Schalten Sie **Active** ein oder aus. Ein aktiver Artikel wird auf der Website veröffentlicht; ein inaktiver Artikel ist für Besucher ausgeblendet.
2. Optional: Legen Sie ein Datum **From** fest, um den Artikel später zu veröffentlichen, oder ein Datum **Ends**, um ihn nach diesem Datum auszublenden.
3. Optional: Ändern Sie **Sort value** oder **Prioritization**, um die Position des Artikels zu beeinflussen.
4. Prüfen Sie die **Status**-Schalter: **Sitemap**, **No search**, **RSS**, **Allow Social Sharing** und **Available after end date (archive)**.
5. Klicken Sie auf **Save & close**, um die Änderungen zu übernehmen.

## Nächste Schritte {/* #next-steps */}
- Artikel neu anordnen oder verschieben: [Verschieben und sortieren](03-move-and-sort.md).
- Neuen Artikel hinzufügen: [Einen Artikel erstellen](01-create-article.md).
- Alle Content-Part-Typen entdecken: [Content Parts](../content-parts/index.md).
- Bild für den Artikel hochladen: [Dateien hochladen](../files-images/02-upload-files.md).
