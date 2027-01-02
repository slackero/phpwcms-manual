---
title: News
description: "Listen Sie News-Datensätze als Teaser auf und öffnen Sie einen einzelnen Datensatz als Detailseite."
sidebar_position: 19
---

# News

Verwenden Sie den Content Part **News**, um News-Datensätze im Frontend aufzulisten. Er fungiert gleichzeitig als Listen- und Detailansicht: Besucher sehen standardmäßig die Liste und öffnen einen Datensatz, wenn sie seinem Detaillink folgen.

Die Datensätze selbst werden auf der Backend-Seite **Articles → News** erstellt und bearbeitet. Siehe [News-Einträge verwalten](../news/01-manage-news.md) für Eintragsfelder, Tags, Daten und Statusschalter.

![Das Formular des Content Parts News](/img/manual/de/news/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Add new content part**.
4. Füllen Sie das Formular aus und klicken Sie auf **Save & close**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout für Listen- und Detailansicht. **Default** verwendet das Template des aktiven Template-Sets. |
| Sorting | Feld und Richtung für die Eintragsreihenfolge, zum Beispiel **Sort date**, **Creation date**, **Change date**, **Start date**, **End date**, **Content title**, **Author**, **Title** oder **Place**, aufsteigend oder absteigend. |
| Apply priorization | Listen Sie Datensätze mit höherer Priorität zuerst auf, vor der gewählten Sortierung. |
| Tags | Beschränken Sie die Liste auf Datensätze mit diesen News-Tags. |
| Or / AND / Not | Wählen Sie, wie mehrere Tags kombiniert werden: Datensätze mit beliebigem Tag, allen Tags oder keinem der Tags. |
| Language | Beschränken Sie die Liste auf Datensätze in den ausgewählten Sprachen. Wird nur angezeigt, wenn die Installation mehr als eine Sprache verwendet. |
| Archived items | Wählen Sie **Include**, **Exclude** oder **Solely** für archivierte Datensätze oder listen Sie alle Datensätze auf, deren Startdatum überschritten ist. |
| Items | Maximale Anzahl Einträge in der Liste. Lassen Sie das Feld leer, um alle Einträge anzuzeigen. |
| Skip top items | Anzahl führender Einträge, die übersprungen werden. |
| Pagination | Fügen Sie Seitenlinks unter der Liste hinzu. |
| Pagination basis | Wählen Sie, wie Seiten aufgeteilt werden: nach **Count**, **Day**, **Week**, **Month** oder **Year**. |
| Items (neben Pagination basis) | Anzahl Einträge pro Seite. Wird verwendet, wenn die Pagination basis **Count** ist. |
| Archive | Zielartikel für den Archivlink. Das Formular speichert diesen Wert, aber der News-Renderer wertet ihn nicht aus, daher hat die Einstellung keine Wirkung. |
| News article | Zielartikel, der die Detailansicht öffnet. Lassen Sie das Feld leer, um Details im Artikel zu öffnen, der diesen Content Part enthält. |

## Liste konfigurieren {/* #configure-the-list */}
1. Wählen Sie das **Template** für Listen- und Detailansicht. Lassen Sie **Default** stehen, um das Template des aktiven Template-Sets zu verwenden.
2. Wählen Sie das Feld **Sorting** und die Richtung. Aktivieren Sie **Apply priorization**, um Datensätze mit höherer Priorität zuerst aufzulisten.
3. Optional: Geben Sie **Tags** ein und wählen Sie **Or**, **AND** oder **Not**, um Datensätze nach Tag zu filtern.
4. Optional: Wählen Sie die **Language**, wenn Datensätze in mehr als einer Sprache existieren.
5. Wählen Sie das Verhalten für **Archived items**: **Include**, **Exclude**, **Solely** oder alle Datensätze auflisten, deren Startdatum überschritten ist.
6. Optional: Begrenzen Sie die Liste mit **Items** und **Skip top items**.
7. Optional: Aktivieren Sie **Pagination** und wählen Sie die **Pagination basis** sowie die Anzahl **Items** pro Seite.
8. Optional: Geben Sie den Zielartikel **News article** mit dem Artikelbrowser ein. Das Ziel **Archive** wird gespeichert, aber nicht vom News-Renderer ausgewertet, daher hat es keine Wirkung auf Links.
9. Klicken Sie auf **Save & close**.

## Hinweise {/* #notes */}
:::note
In der Detailansicht ersetzt der Datensatztitel den Seitentitel, und der Teasertext wird als Seitenbeschreibung für Suchmaschinen verwendet.
:::

:::note
Verwenden Sie **News article** mit einem Artikel-Alias oder einer Artikel-ID. Sie können den Artikel mit dem Artikelbrowser neben dem Feld auswählen. Das Ziel **Archive** hat keine Wirkung.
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
