---
title: News
description: "Listen Sie News-Datensätze als Teaser auf und öffnen Sie einen einzelnen Datensatz als Detailseite."
sidebar_position: 19
---

# News

Verwenden Sie den Content Part **Newsverwaltung**, um News-Datensätze im Frontend aufzulisten. Er fungiert gleichzeitig als Listen- und Detailansicht: Besucher sehen standardmäßig die Liste und öffnen einen Datensatz, wenn sie seinem Detaillink folgen.

Die Datensätze selbst werden auf der Backend-Seite **Artikelverwaltung → Newsverwaltung** erstellt und bearbeitet. Siehe [News-Einträge verwalten](../news/01-manage-news.md) für Eintragsfelder, Tags, Daten und Statusschalter.

![Das Formular des Content Parts News](/img/manual/de/news/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout für Listen- und Detailansicht. **Standard** verwendet das Template des aktiven Template-Sets. |
| Sorting | Feld und Richtung für die Eintragsreihenfolge, zum Beispiel **Sortierdatum**, **Erstellungsdatum**, **Änderungsdatum**, **Startdatum**, **Enddatum**, **Inhaltstitel**, **Autor**, **Titel** oder **Ort**, aufsteigend oder absteigend. |
| Apply priorization | Listen Sie Datensätze mit höherer Priorität zuerst auf, vor der gewählten Sortierung. |
| Tags | Beschränken Sie die Liste auf Datensätze mit diesen News-Tags. |
| Or / AND / Not | Wählen Sie, wie mehrere Tags kombiniert werden: Datensätze mit beliebigem Tag, allen Tags oder keinem der Tags. |
| Language | Beschränken Sie die Liste auf Datensätze in den ausgewählten Sprachen. Wird nur angezeigt, wenn die Installation mehr als eine Sprache verwendet. |
| Archived items | Wählen Sie **Einbeziehen**, **Ausschliessen** oder **Ausschliesslich** für archivierte Datensätze oder listen Sie alle Datensätze auf, deren Startdatum überschritten ist. |
| Items | Maximale Anzahl Einträge in der Liste. Lassen Sie das Feld leer, um alle Einträge anzuzeigen. |
| Skip top items | Anzahl führender Einträge, die übersprungen werden. |
| Pagination | Fügen Sie Seitenlinks unter der Liste hinzu. |
| Pagination basis | Wählen Sie, wie Seiten aufgeteilt werden: nach **Anzahl**, **Tag**, **Woche**, **Monat** oder **Jahr**. |
| Items (neben Pagination basis) | Anzahl Einträge pro Seite. Wird verwendet, wenn die Pagination basis **Anzahl** ist. |
| Archive | Zielartikel für den Archivlink. Das Formular speichert diesen Wert, aber der News-Renderer wertet ihn nicht aus, daher hat die Einstellung keine Wirkung. |
| News article | Zielartikel, der die Detailansicht öffnet. Lassen Sie das Feld leer, um Details im Artikel zu öffnen, der diesen Content Part enthält. |

## Liste konfigurieren {/* #configure-the-list */}
1. Wählen Sie das **Vorlage** für Listen- und Detailansicht. Lassen Sie **Standard** stehen, um das Template des aktiven Template-Sets zu verwenden.
2. Wählen Sie das Feld **Sortierung** und die Richtung. Aktivieren Sie **Priorisierung anwenden**, um Datensätze mit höherer Priorität zuerst aufzulisten.
3. Optional: Geben Sie **Tag/Schlagwort** ein und wählen Sie **Oder**, **UND** oder **Nicht**, um Datensätze nach Tag zu filtern.
4. Optional: Wählen Sie die **Sprache**, wenn Datensätze in mehr als einer Sprache existieren.
5. Wählen Sie das Verhalten für **Archiveinträge**: **Einbeziehen**, **Ausschliessen**, **Ausschliesslich** oder alle Datensätze auflisten, deren Startdatum überschritten ist.
6. Optional: Begrenzen Sie die Liste mit **Einträge** und **Einträge am Anfang überspringen**.
7. Optional: Aktivieren Sie **Paginierung** und wählen Sie die **Paginierungsbasis** sowie die Anzahl **Einträge** pro Seite.
8. Optional: Geben Sie den Zielartikel **Newsartikel** mit dem Artikelbrowser ein. Das Ziel **Archiv** wird gespeichert, aber nicht vom News-Renderer ausgewertet, daher hat es keine Wirkung auf Links.
9. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
In der Detailansicht ersetzt der Datensatztitel den Seitentitel, und der Teasertext wird als Seitenbeschreibung für Suchmaschinen verwendet.
:::

:::note
Verwenden Sie **Newsartikel** mit einem Artikel-Alias oder einer Artikel-ID. Sie können den Artikel mit dem Artikelbrowser neben dem Feld auswählen. Das Ziel **Archiv** hat keine Wirkung.
:::

:::warning
Ein Datensatz erscheint nur, wenn sein Startdatum überschritten ist und die Archiveinstellung es erlaubt.
:::

:::warning
Detaillinks funktionieren nur für Datensätze, die die Weiterlesen-Option erlauben.
:::

## Siehe auch {/* #see-also */}
- [News-Einträge verwalten](../news/01-manage-news.md)
- [Teaser/Link-Artikel](17-teaser-link-article.md)
- [Artikelmenü](18-article-menu.md)
- [RSS-Feed](22-rss-feed.md)
