---
title: Multimedia
description: "Betten Sie eine Video-, Audio- oder Flash-Mediendatei aus dem Dateizentrum oder von einer externen URL ein."
sidebar_position: 12
---

# Multimedia

Verwenden Sie den Content Part **Multimedia**, um eine Video- oder Audiodatei aus dem Dateizentrum oder von einer externen URL in einen Artikel einzufügen. Sie können Playertyp, Größe und Position festlegen sowie ein Fallback-Bild und einen Text hinzufügen.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Multimedia mit Medientyp-, Player- und Quelloptionen](/img/manual/de/multimedia/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Template für die Player-Ausgabe. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Media type | Wählen Sie **Video**, **Audio** oder **Flash**. Bei **Flash** wechselt der Player zu **Flash Plugin**. Bei **Video** oder **Audio** wechselt der Player zurück zu einem HTML5-Player. |
| Player | Wählen Sie **Quicktime**, **RealPlayer**, **MediaPlayer** oder **Flash Plugin**. Die ersten drei zeigen die Medien in einem HTML5-Player. **Flash Plugin** verwendet ein Flash-Objekt. |
| Show control bar | Zeigen Sie die Player-Steuerelemente an. |
| Autoplay | Starten Sie die Wiedergabe, sobald die Seite geladen ist. |
| Flash transparent | Zeigen Sie den Flash-Hintergrund transparent statt deckend an. Diese Option gilt nur für Flash. |
| Source | Wählen Sie **Intern** und ein Datei aus dem Dateizentrum oder wählen Sie **Extern** und geben Sie eine vollständige URL ein. |
| Position | Platzieren Sie den Player oben links, oben mittig, oben rechts, float left oder float right im Artikelfluss. |
| Width | Legen Sie die Breite des Players in Pixeln fest. |
| Height | Legen Sie die Höhe des Players in Pixeln fest. |
| Alt. image | Wählen Sie ein Bild, das als Fallback-Inhalt im Player erscheint. |
| Alt. text | Fügen Sie einen Text hinzu, der unter dem Fallback-Bild erscheint. |

## Hinweise {/* #notes */}
:::note
Eine Mediendatei aus dem Dateizentrum wird aus dem Dateiarchiv abgespielt. Prüfen Sie, ob die Datei dort verfügbar ist.
:::

:::note
Bei **Flash** wechselt der Player zu **Flash Plugin**. Um wieder einen HTML5-Player zu verwenden, wählen Sie **Video** oder **Audio**.
:::

:::note
**Steuerung zeigen** fügt Abspiel- und Pausen-Schaltflächen zum HTML5-Player hinzu. Deaktivieren Sie die Option für einen Player ohne Steuerelemente.
:::

:::note
Verwenden Sie die Größen-Voreinstellungsschaltflächen für gängige Größen oder geben Sie **Breite** und **Höhe** selbst ein. Die Schaltfläche zum Leeren entfernt beide Felder.
:::

:::note
**Alt. Bild** und **Alt. Text** werden während des Ladens der Medien und in Browsern angezeigt, die die Datei nicht abspielen können.
:::

:::note
**Flash transparent** lässt den Seitenhintergrund durch den Flash-Player scheinen, zum Beispiel hinter transparentem Video.
:::

:::note
In diesen Content Part passt nur eine Mediendatei. Für einen Player mit mehreren Formatquellen verwenden Sie **HTML5/Flash Media-Player**.
:::

:::tip
Für eine einzelne MP3- oder Videodatei ohne zusätzliche Optionen reicht dieser Content Part aus.
:::

:::warning
Eine externe URL wird vor einer internen Datei verwendet, wenn beide gesetzt sind.
:::

:::warning
Interne Dateien müssen im Dateizentrum öffentlich und aktiv sein. Dateien, die einen Frontend-Login benötigen, werden nur für angemeldete Besucher abgespielt.
:::

:::warning
**AutoPlay** startet die Medien beim Laden der Seite. Viele Browser blockieren Autoplay mit Ton, bis der Besucher mit der Seite interagiert.
:::

:::warning
Wenn keine Medienquelle gesetzt ist, werden nur Titel und Untertitel des Content Parts angezeigt.
:::

## Siehe auch {/* #see-also */}
- [HTML5/Flash-Mediaplayer](13-flashplayer.md)
- [Dateizentrum](../files-images/01-file-center.md)
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
