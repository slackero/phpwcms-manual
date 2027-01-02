---
title: "Text mit Bild"
description: "Fügen Sie formatierten Text mit einem Bild ein und wählen Sie Position, Größe, Bildunterschrift und Zoomverhalten."
sidebar_position: 1
---

# Text mit Bild

Verwenden Sie den Content Part **Text mit Bild**, um einen formatierten Textblock mit einem Bild aus dem Dateizentrum zu kombinieren. Sie wählen, wo das Bild relativ zum Text sitzt, wie groß es ist und wie sich die Bildunterschrift verhält; ohne Bild zeigt der Content Part nur den Text.

![Das Formular des Content Parts Text w/image mit Texteditor, Bildauswahl und Positionsoptionen](/img/manual/de/text-with-image/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| HTML text | Geben Sie den Haupttext ein. Das Feld verwendet den für Ihr Konto konfigurierten Rich-Text-Editor oder dessen Quellmodus. |
| Image | Wählen Sie ein Bild aus dem Dateizentrum mit dem Bildbrowser oder entfernen Sie das aktuelle Bild. |
| Position | Wählen Sie eine von zehn Platzierungen: top left, top center, top right, bottom left, bottom center, bottom right, float left, float right, column left oder column right. |
| Max width | Geben Sie die maximale Bildbreite in Pixeln ein. Lassen Sie das Feld leer, um die Standard-Inhaltsbreite zu verwenden. |
| Max height | Geben Sie die maximale Bildhöhe in Pixeln ein. Lassen Sie beide Größenfelder auf 0, um proportional zu skalieren. |
| Crop thumbnail | Aktivieren Sie diese Option, um das Bild auf die angegebene Größe zuzuschneiden, statt es proportional zu skalieren. |
| Click enlarge | Aktivieren Sie diese Option, um das Bild mit der Originaldatei zu verlinken. Erfordert eine Lightbox auf der Seite. |
| Gallery image | Aktivieren Sie diese Option, um das Lightbox-Skript für dieses Bild zu erzwingen. Diese Option aktiviert auch **Klick vergrößern**. |
| Hide caption for thumbnails | Aktivieren Sie diese Option, um die Bildunterschrift für dieses Bild auszublenden. |
| Title | Geben Sie die erste Zeile der Bildunterschrift im Abschnitt **Bildunterzeile** ein. |
| Description | Geben Sie den Alternativtext für das Bild ein. Er wird auch als zweite Zeile der Bildunterschrift angezeigt. |
| Link | Geben Sie eine URL ein, die um die Bildunterschrift gelegt wird. |
| Target | Wählen Sie, wo der Link der Bildunterschrift geöffnet wird: in einem neuen Fenster, im übergeordneten Frame, im selben Fenster ohne Frames oder im selben Frame oder Fenster. Lassen Sie das Feld leer für die Standardeinstellung. |

## Bildpositionen {/* #image-positions */}
- **Oben**-Platzierungen setzen das Bild über den Text.
- **Unten**-Platzierungen setzen das Bild unter den Text.
- **Float**-Platzierungen lassen den Text um das Bild links oder rechts laufen.
- **Spalten**-Platzierungen setzen Bild und Text nebeneinander in zwei Spalten.

## Hinweise {/* #notes */}
:::note
Die zehn Positionen entsprechen CSS-Klassen, die in Ihrem Template definiert sind. Nur der Block der gewählten Position wird ausgegeben.
:::

:::note
Wenn kein Bild ausgewählt ist, rendert der Content Part den formatierten Text allein.
:::

:::note
Float-Platzierungen verwenden eine schmalere maximale Breite, damit der umflossene Text lesbar bleibt.
:::

:::note
Der Wert von **Beschreibung** dient auch als Alternativtext des Bildes für die Barrierefreiheit.
:::

:::note
**Ziel** gilt für den Wert von **Link** um die Bildunterschrift, nicht für das Bild selbst.
:::

:::tip
**Galeriebild** schließt **Klick vergrößern** ein, Sie müssen also nicht beides aktivieren.
:::

:::tip
Wenn Sie maximale Breite und Höhe beide auf 0 setzen, wird das Bild proportional passend skaliert.
:::

:::warning
Ein vergrößertes Bild öffnet sich nur dann in einer Lightbox, wenn die Seite ein aktiviertes Lightbox-Skript hat.
:::

:::warning
**Vorschaubilder ohne Bildunterzeile** unterdrückt die gesamte Ausgabe der Bildunterschrift, einschließlich des Textes von **Beschreibung**.
:::

## Siehe auch {/* #see-also */}
- [Bilder](09-images.md), [Bilder `<div>`](10-images-div.md) und [Bilder spezial](11-images-special.md) für reine Bild-Content-Parts
- [Link & E-Mail](07-link-email.md) für einfachen Text mit einem einzelnen Link
- [Dateizentrum](../files-images/01-file-center.md)
