---
title: "Bilder <div>"
description: "Zeigen Sie eine Bildergalerie in einem Raster- oder Slider-Layout mit optionalem Einleitungstext und benutzerdefinierten Feldern an."
sidebar_position: 10
---

# Bilder &lt;div&gt;

Verwenden Sie den Content Part **Images `<div>`**, um eine Bildergalerie anzuzeigen, die aus strukturierten Template-Abschnitten aufgebaut ist. Sie können ein Raster- oder Slider-Template wählen, einen Einleitungstext über der Galerie hinzufügen und benutzerdefinierte Felder ausfüllen, die das Template definiert; der Content Part hat keine Positionsauswahl, daher steuert das Template die Platzierung.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Images div mit Galerieoptionen und Bildliste](/img/manual/de/images-div/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Galerie-Template, zum Beispiel ein Raster-, Kartenraster- oder Slider-Template. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Image alignment | Zentrieren Sie die Bilder horizontal, vertikal oder beides. Die Option ist nur verfügbar, wenn **Max. Breite** und **Max. Höhe** beide gesetzt sind. |
| Max width | Legen Sie die maximale Breite des Vorschaubilds in Pixeln fest. |
| Max height | Legen Sie die maximale Höhe des Vorschaubilds in Pixeln fest. |
| Crop thumbnail | Schneiden Sie Vorschaubilder auf die angegebene Größe zu, statt sie proportional zu skalieren. Die Option ist nur verfügbar, wenn beide Größen gesetzt sind. |
| Images max. | Begrenzen Sie, wie viele Bilder angezeigt werden. Lassen Sie das Feld leer, um alle Bilder anzuzeigen. |
| Select images randomly | Mischen Sie die Bilder vor der Anzeige. |
| Column | Legen Sie fest, wie viele Bilder pro Zeile erscheinen. |
| Image space | Legen Sie den Abstandswert fest, den das Template zwischen Bildern verwendet. |
| Click enlarge | Verlinken Sie jedes Bild mit einer größeren Version. |
| Gallery image | Gruppieren Sie die Bilder für die Lightbox. Diese Option aktiviert auch **Klick vergrößern**. |
| Hide caption for thumbnails | Zeigen Sie keine Bildunterschriften für die Bilder an. |
| Images | Wählen Sie die Bilder aus dem Dateizentrum. Verwenden Sie die Pfeilschaltflächen, um die Reihenfolge zu ändern, und die Entfernen-Schaltfläche, um ein Bild zu entfernen. |
| Caption | Geben Sie eine Zeile pro Bild ein. Die Zeilennummer entspricht der Bildnummer. Trennen Sie die Teile mit einem senkrechten Strich: `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Füllen Sie die Felder aus, die das Artikellayout-Template für das ausgewählte Template definiert. |
| Text | Fügen Sie einen Einleitungstext hinzu. Er erscheint dort, wo das Template ihn platziert, normalerweise über der Galerie. |

## Hinweise {/* #notes */}
:::note
Eine Bildunterschriftenzeile kann Alt-Text, Linkziel, Titel und Copyright festlegen. Leere Teile verwenden die im Dateizentrum für das Bild gespeicherten Werte.
:::

:::note
Wenn ein Bild keinen Bildunterschriftentext hat, kann das Template stattdessen einen Fallback-Block anzeigen.
:::

:::note
Slider-Templates verwenden die Werte **Spalten** und **Bildabstand**, um ihre Folien und Indikatoren aufzubauen.
:::

:::note
Benutzerdefinierte Felder gehören zum ausgewählten Template. Wechseln Sie das Template, um die Felder zu sehen, die es bereitstellt.
:::

:::note
Das Feld **Text** erscheint dort, wo das ausgewählte Template es platziert. Raster-Templates zeigen es über der Galerie.
:::

:::warning
Die Galerie wird nicht gerendert, wenn kein Template gefunden wird. Stellen Sie sicher, dass ein Template für das ausgewählte Template-Set verfügbar ist.
:::

:::tip
**Bildausrichtung** und **Vorschau auf Grösse schneiden** benötigen beide Größenfelder. Füllen Sie zuerst **Max. Breite** und **Max. Höhe** aus.
:::

## Siehe auch {/* #see-also */}
- [Bilder](09-images.md) für eine einfache tabellenbasierte Galerie
- [Bilder spezial](11-images-special.md) für Informationsregister pro Bild
- [Dateizentrum](../files-images/01-file-center.md)
