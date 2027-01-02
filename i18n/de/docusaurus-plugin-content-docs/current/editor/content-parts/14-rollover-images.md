---
title: "Rollover-Bilder"
description: "Zeigen Sie ein großes Bild, das sich ändert, wenn ein Besucher die Maus über eine Reihe von Vorschaubildern bewegt."
sidebar_position: 14
---

# Rollover-Bilder

Verwenden Sie den Content Part **Bilderwechsel**, um ein großes Bild mit einer Reihe kleiner Vorschaubilder anzuzeigen. Das erste Bild in der Liste ist die große Ansicht; wenn ein Besucher die Maus über ein Vorschaubild bewegt, wechselt das große Bild zu diesem Bild und die Bildunterschriftenebene wird aktualisiert.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Rollover images mit Bildliste und Referenzbildgrößen](/img/manual/de/rollover-images/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Template für die Ausgabe. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Plain text | Fügen Sie einen Text hinzu, der rechts neben den Bildern erscheint. Zeilenumbrüche bleiben erhalten. |
| Image | Wählen Sie die Bilder aus dem Dateizentrum. Verwenden Sie die Pfeilschaltflächen, um die Reihenfolge zu ändern. Das erste Bild ist die große Ansicht. |
| Caption | Geben Sie eine Zeile pro Bild ein. Die Zeilennummer entspricht der Bildnummer. Die Zeile wird als Alt-Text, Titel und Text der Bildunterschriftenebene verwendet. |
| Zoom | Öffnen Sie das vergrößerte Bild beim Klick auf ein Vorschaubild in einem Popup-Fenster. |
| **Grosses Referenzbild** |  |
| Max width | Legen Sie die maximale Breite des großen Bildes in Pixeln fest. |
| Max height | Legen Sie die maximale Höhe des großen Bildes in Pixeln fest. |
| Border | Legen Sie die Rahmenbreite des großen Bildes in Pixeln fest. |
| **Kleine Referenzbilder** |  |
| Alignment | Wählen Sie **Horizontal**, um alle Vorschaubilder in einer Reihe zu platzieren, oder **Vertikal**, um ein Vorschaubild pro Zeile zu platzieren. |
| Cell position | Legen Sie die Ausrichtung jeder Vorschaubildzelle fest. Wählen Sie eine Kombination aus left, center oder right und top, middle oder bottom. |
| Block w | Legen Sie die verfügbare Breite für die Vorschaubildreihe in Pixeln fest. |
| Block h | Legen Sie die verfügbare Höhe für die Vorschaubildreihe in Pixeln fest. |
| Image space | Legen Sie den Abstand in Pixeln zwischen den Vorschaubildern fest. |
| Border | Legen Sie die Rahmenbreite der Vorschaubilder in Pixeln fest. |

## Hinweise {/* #notes */}
:::note
Jedes Bild, auch das erste, erscheint als Vorschaubild. Das Bewegen der Maus über ein Vorschaubild ersetzt das große Bild.
:::

:::note
Die Größe der Vorschaubilder wird aus den Werten **Block w** und **Block h**, dem **Bildabstand** und der Anzahl der Vorschaubilder berechnet. Das Ergebnis beträgt mindestens 10 Pixel.
:::

:::note
Die Breite des großen Bildes ist auf die Breite des Inhaltsbereichs begrenzt.
:::

:::note
**Vergrössern** öffnet ein Popup-Fenster. Dieser Content Part verwendet keine Lightbox.
:::

:::note
Die Bildunterschriftenebene zeigt nur die erste Zeile der Bildunterschrift.
:::

:::tip
Das große Bild wird mit dem in großer Größe angezeigten Vorschaubild getauscht. Für beste Qualität verwenden Sie Bilder ähnlicher Größe.
:::

:::tip
Das Feld **Einfacher Text** erscheint rechts neben dem Bildblock. Halten Sie es kurz, damit die Bilder Platz haben.
:::

:::tip
Ändern Sie die Ausrichtung (**Ausrichtung**) auf **Vertikal**, wenn Sie viele Vorschaubilder haben und sie nicht in eine Reihe passen.
:::

:::warning
Sie benötigen mindestens zwei Bilder. Mit nur einem Bild erscheint die Vorschaubildreihe nicht.
:::

## Siehe auch {/* #see-also */}
- [Bilder](09-images.md) und [Bilder `<div>`](10-images-div.md) für Galerien mit Lightbox und mehr Layoutoptionen
- [Bilder spezial](11-images-special.md)
