---
title: "Bilder spezial"
description: "Zeigen Sie eine Galerie, in der jedes Bild ein eigenes Vorschaubild, Zoom-Bild, Bildunterschrift, Infotext und URL hat."
sidebar_position: 11
---

# Bilder spezial

Verwenden Sie den Content Part **Bilder spezial**, um eine Galerie anzuzeigen, in der jedes Bild ein Eintrag mit eigenen Einstellungen ist. Jeder Eintrag kann ein separates Vorschaubild und Zoom-Bild, eine Bildunterschrift, einen Infotext, eine URL und benutzerdefinierte Felder haben, sodass Sie eine Datei als kleine Vorschau und eine andere Datei als vergrößerte Ansicht zeigen können.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Images special mit globalen Optionen und Bildeinträgen](/img/manual/de/images-special/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Galerie-Template. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Image alignment | Zentrieren Sie die Bilder horizontal, vertikal oder beides. Die Option ist nur verfügbar, wenn die Vorschaubildgröße gesetzt ist. |
| Column | Legen Sie fest, wie viele Bilder pro Zeile erscheinen. |
| Image space | Legen Sie den Abstandswert fest, den das Template zwischen Bildern verwendet. |
| Thumbnail Width | Legen Sie die Breite der kleinen Ansicht in Pixeln fest. |
| Thumbnail Height | Legen Sie die Höhe der kleinen Ansicht in Pixeln fest. |
| Thumbnail Crop | Schneiden Sie das Vorschaubild auf die angegebene Größe zu, statt es proportional zu skalieren. |
| Zoom Width | Legen Sie die Breite der vergrößerten Ansicht in Pixeln fest. |
| Zoom Height | Legen Sie die Höhe der vergrößerten Ansicht in Pixeln fest. |
| Zoom Crop image | Schneiden Sie die vergrößerte Ansicht auf die angegebene Größe zu, statt sie proportional zu skalieren. |
| Click enlarge | Verlinken Sie jedes Vorschaubild mit seiner vergrößerten Ansicht. |
| Gallery image | Gruppieren Sie die Bilder für die Lightbox. Diese Option aktiviert auch **Klick vergrößern**. |
| Hide caption for thumbnails | Zeigen Sie keine Bildunterschriften für die Vorschaubilder an. |
| Effect 1 | Aktivieren Sie den ersten optionalen Template-Effektblock. |
| Effect 2 | Aktivieren Sie den zweiten optionalen Template-Effektblock. |
| Effect 3 | Aktivieren Sie den dritten optionalen Template-Effektblock. |
| Thumbnail | Wählen Sie das Bild, das als kleine Ansicht angezeigt wird. Ein Eintrag ohne Vorschaubild wird nicht angezeigt. |
| Zoomed view | Wählen Sie das Bild, das als vergrößerte Ansicht angezeigt wird. Wenn Sie das Feld leer lassen, wird die Vorschaubilddatei verwendet. |
| Caption | Geben Sie die Bildunterschriftenzeile mit durch senkrechte Striche getrennten Teilen ein: `caption \| alt \| link target \| title \| copyright`. Leere Teile verwenden die Dateizentrum-Werte des Vorschaubilds. |
| Info text | Fügen Sie einen Text für dieses Bild hinzu. Er erscheint dort unter oder neben dem Bild, wo das Template ihn platziert. |
| URL | Geben Sie eine Website-Adresse für dieses Bild ein. Fügen Sie ein Ziel als zweites Wort hinzu, um festzulegen, wo der Link geöffnet wird. |
| Custom fields | Füllen Sie die Felder aus, die das Artikellayout-Template für das ausgewählte Template definiert. |
| Active | Deaktivieren Sie einen Eintrag, um ihn auszublenden, ohne ihn zu löschen. |
| HTML editor | Fügen Sie einen Text hinzu, der den Haupttextbereich des Templates füllt. |

## Hinweise {/* #notes */}
:::note
Das Vorschaubild und die vergrößerte Ansicht sind unabhängige Dateien. Sie können eine kleine Vorschau und beim Klick eine andere, größere Datei anzeigen.
:::

:::note
Die drei Effektschalter funktionieren nur, wenn das ausgewählte Template einen passenden Effektblock enthält.
:::

:::tip
Um das Bild klickbar zu machen, setzen Sie das Linkziel in der Zeile **Bildunterzeile**. Das Feld **URL** steht dem Template als Link zur Verfügung und umschließt das Bild selbst nicht.
:::

:::warning
Ein Eintrag mit deaktiviertem **Aktiv** bleibt im Backend, wird aber auf der Website nicht angezeigt.
:::

:::warning
Die Galerie wird nicht gerendert, wenn kein Template gefunden wird.
:::

## Siehe auch {/* #see-also */}
- [Bilder `<div>`](10-images-div.md) für eine Standardgalerie
- [Bilder](09-images.md) für die klassische Tabellengalerie
- [Dateizentrum](../files-images/01-file-center.md)
