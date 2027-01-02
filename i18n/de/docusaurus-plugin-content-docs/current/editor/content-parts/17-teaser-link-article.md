---
title: "Teaser/Link-Artikel"
description: "Listen Sie ausgewählte oder automatisch gesammelte Artikel als Teaser mit Zusammenfassung, Bild und Sortieroptionen auf."
sidebar_position: 17
---

# Teaser/Link-Artikel

Verwenden Sie den Content Part **Teaser/Artikellink**, um Artikel als Teaser aufzulisten. Sie können die Artikel einzeln auswählen oder sie automatisch nach Strukturebene, Sortierregel und Schlüsselwörter-Tags sammeln; jeder Teaser zeigt Artikeltitel, Zusammenfassung und Bild in einem Format, das das ausgewählte Template steuert.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Teaser/link article mit Auswahllisten und Sortieroptionen](/img/manual/de/teaser-link-article/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Template für die Teaser-Liste. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Show teaser/link article only once per page | Überspringen Sie Artikel, die ein anderer Teaser-Content-Part auf derselben Seite bereits angezeigt hat. |
| Column | Legen Sie fest, wie viele Teaser pro Zeile erscheinen. |
| Link single article inside structure level with structure level | Wenn ein Artikel der einzige Artikel in seiner Strukturebene ist, verlinken Sie auf die Strukturebene statt auf den Artikel. Die Option steht neben der Zeilenbezeichnung **[More…] link**. |
| Summary | Geben Sie das Wortlimit ein, das inline als **Max. Anzahl Worte (Zusammenfassung)** angezeigt wird. Kürzen Sie die Zusammenfassung nach dieser Anzahl Wörter. Ein negativer Wert zählt Zeichen statt Wörter. |
| Hide summary text | Zeigen Sie die Zusammenfassung für keinen Teaser an. |
| Allowed tags | Legen Sie die HTML-Tags fest, die in der Zusammenfassung bleiben. Lassen Sie das Feld leer, um alle Tags zu entfernen. |
| Max width | Legen Sie die Breite des Listenbilds in Pixeln fest. |
| Max height | Legen Sie die Höhe des Listenbilds in Pixeln fest. |
| Crop thumbnail | Schneiden Sie das Listenbild auf die angegebene Größe zu, statt es proportional zu skalieren. |
| Selector | Wählen Sie, wie die Artikel sortiert werden. **Manuell (Pfeil auf/ab)** verwendet die Reihenfolge der Auswahlliste. Andere Werte sortieren nach Datum, Titel, Schlüsselwörtern, Artikel-Sortierreihenfolge oder zufällig. |
| Use prio | Sortieren Sie Artikel mit höherer Priorität zuerst. |
| Selection | Verschieben Sie Artikel zwischen der verfügbaren Liste und der ausgewählten Liste. Verwenden Sie die Pfeilschaltflächen, um die Reihenfolge der ausgewählten Artikel zu ändern. |
| Filter | Beschränken Sie die verfügbare Liste auf eine Strukturebene und optional auf Artikel mit passenden Tags. |
| Max articles | Legen Sie fest, wie viele Artikel die automatische Sammlung zurückgibt. |
| Site level | Wählen Sie die Strukturebenen aus, die die automatische Sammlung liest. |
| Tags | Wählen Sie Schlüsselwörter-Tags für die automatische Sammlung aus. |
| And/or | Wählen Sie, wie die Tags kombiniert werden: **Oder** behält Artikel mit mindestens einem Tag, **UND** behält Artikel mit allen Tags, **Nicht** schließt Artikel mit allen Tags aus, **Keines** behält Artikel ohne Tag. |

## Hinweise {/* #notes */}
:::note
**Auswahl** und **Filter** erscheinen, wenn **Auswahlart** auf **Manuell (Pfeil auf/ab)** eingestellt ist. **Max articles** und **Seitenebene** erscheinen im automatischen Modus.
:::

:::note
Wählen Sie **Manuell (Pfeil auf/ab)** in **Auswahlart**, um die Artikel in der Liste **Auswahl** in ihrer aufgeführten Reihenfolge zu verwenden. Jeder andere Wert sammelt Artikel automatisch und ignoriert die manuelle Liste.
:::

:::note
Das Listenbild stammt aus den Bildoptionen der Artikelzusammenfassung. Legen Sie in den Artikeleinstellungen ein Bild fest, um eines anzuzeigen.
:::

:::note
Das Wortlimit **Schlagtext** und **Max. Breite** / **Max. Höhe** überschreiben die Artikeleinstellungen für die Teaser in diesem Content Part.
:::

:::warning
Die automatische Sammlung zeigt nur veröffentlichte Artikel, die nicht als „kein Teaser“ gesetzt sind. Geplante Start- und Enddaten gelten außerhalb des Vorschaumodus.
:::

:::warning
Ein Teaser zeigt den Link zum Artikel nur, wenn die Mehr-Link-Option des Artikels aktiviert ist.
:::

:::warning
Wenn kein Artikel zur Auswahl oder zum Filter passt, zeigt der Content Part nichts an.
:::

## Siehe auch {/* #see-also */}
- [Artikelmenü](18-article-menu.md)
- [News](19-news.md)
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
