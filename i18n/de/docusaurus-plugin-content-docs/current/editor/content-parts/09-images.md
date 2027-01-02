---
title: Bilder
description: Platzieren Sie eine Galerie mit Bildern aus dem Dateizentrum in Spalten mit Bildunterschriften, Zoom und Lightbox.
sidebar_position: 9
---

# Bilder

Verwenden Sie den Content Part **Bilder**, um eine Galerie mit Bildern aus dem Dateizentrum anzuzeigen. Sie wählen die Bilder aus, ordnen sie in Spalten an, fügen eine Bildunterschriftenzeile pro Bild hinzu und können Bilder beim Klick in einem Popup oder einer Lightbox vergrößern und Vorschaubilder auf eine feste Größe zuschneiden.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Images mit Bildliste und Galerieoptionen](/img/manual/de/images/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Galerie-Template. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Images | Wählen Sie die Bilder aus dem Dateizentrum. Verwenden Sie die Pfeilschaltflächen, um die Reihenfolge zu ändern, und die Entfernen-Schaltfläche, um ein Bild zu entfernen. Die Listenreihenfolge ist die Anzeigereihenfolge. |
| Position | Platzieren Sie die Galerie oben links, oben mittig, oben rechts, unten links, unten mittig, unten rechts, float left oder float right im Artikelfluss. |
| Table | Geben Sie die Bilder in einer HTML-Tabelle statt in `div`-Wrappern aus. Aktivieren Sie diese Option, wenn Sie ein Tabellenlayout benötigen. |
| Max width | Legen Sie die maximale Breite des Vorschaubilds in Pixeln fest. |
| Max height | Legen Sie die maximale Höhe des Vorschaubilds in Pixeln fest. |
| Crop thumbnail | Schneiden Sie Vorschaubilder auf die angegebene Größe zu, statt sie proportional zu skalieren. |
| Images max. | Zeigen Sie nur die ersten Bilder der Liste an. Wählen Sie **Alle**, um alle Bilder anzuzeigen. |
| Select images randomly | Mischen Sie die Bilder vor der Anzeige. Kombinieren Sie die Option mit **Bilder max.** für einen zufälligen Teaser. |
| Column | Legen Sie fest, wie viele Bilder pro Zeile erscheinen. |
| Image space | Legen Sie den Abstand in Pixeln zwischen den Bildspalten im Tabellenmodus fest. |
| Click enlarge | Verlinken Sie jedes Vorschaubild mit einer größeren Version des Bildes. |
| Gallery image | Gruppieren Sie die Bilder für die Lightbox. Diese Option aktiviert auch **Klick vergrößern**. |
| Hide caption for thumbnails | Zeigen Sie keine Bildunterschriften unter den Vorschaubildern an. |
| Caption | Geben Sie eine Zeile pro Bild ein. Die Zeilennummer entspricht der Bildnummer. Trennen Sie die Teile mit einem senkrechten Strich: `caption \| alt \| link target \| title \| copyright`. |

## Hinweise {/* #notes */}
:::note
Die Bilder erscheinen in derselben Reihenfolge wie in der Liste **Bilder**.
:::

:::note
Wenn **Galeriebild** aktiviert ist, öffnen sich alle Bilder des Content Parts in einer Lightbox-Gruppe.
:::

:::note
**Max. Breite** und **Max. Höhe** legen die Größe des Vorschaubilds fest. Das Originalbild bleibt im Dateizentrum unverändert.
:::

:::note
**Klick vergrößern** ohne **Galeriebild** öffnet das vergrößerte Bild in einem Popup-Fenster.
:::

:::note
**Galeriebild** öffnet das vergrößerte Bild in einer Lightbox und lässt Besucher zwischen allen Bildern der Galerie wechseln.
:::

:::tip
**Bilder max.** und **Bilder zufällig wählen** wirken zusammen. Wählen Sie zum Beispiel 20 Bilder aus, aktivieren Sie **Bilder zufällig wählen** und setzen Sie **Bilder max.** auf 3, um 3 zufällige Bilder anzuzeigen.
:::

:::tip
**Bildabstand** wirkt nur auf den Abstand, wenn **Tabelle** aktiviert ist. Ohne **Tabelle** steuert das Template den Abstand.
:::

:::warning
Enthält eine Bildunterschriftenzeile ein Linkziel, öffnet ein Klick auf das Bild diesen Link statt des vergrößerten Bildes.
:::

:::warning
**Bilder zufällig wählen** läuft bei jedem Laden der Seite. Die Reihenfolge kann sich zwischen Besuchen ändern.
:::

## Siehe auch {/* #see-also */}
- [Bilder `<div>`](10-images-div.md) und [Bilder spezial](11-images-special.md) für Galerien mit mehr Layoutoptionen
- [Rollover-Bilder](14-rollover-images.md)
- [Dateizentrum](../files-images/01-file-center.md)
