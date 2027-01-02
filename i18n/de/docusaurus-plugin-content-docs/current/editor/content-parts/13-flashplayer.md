---
title: "HTML5/Flash-Mediaplayer"
description: "Spielen Sie Video oder Audio mit einem Mediaplayer ab, der mehrere Formatquellen und optionales Flash-Fallback unterstützt."
sidebar_position: 13
---

# HTML5/Flash-Mediaplayer

Verwenden Sie den Content Part **HTML5/Flash Media-Player**, um einen Mediaplayer für Video oder Audio hinzuzufügen. Sie können eine Quelldatei pro Format hinzufügen, damit der Player in mehr Browsern funktioniert, und ein Posterbild, Bildunterschriften, Marker und das Player-Verhalten festlegen.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts HTML5/Flash media player mit Formatquellen und Player-Einstellungen](/img/manual/de/flashplayer/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Template für die Player-Ausgabe. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Player size | Wählen Sie eine voreingestellte Größe oder geben Sie **Breite** und **Höhe** in Pixeln ein. Die Voreinstellungen decken 240p bis 4k und 21:9-Formate ab. |
| HTML5 H.264 | Fügen Sie eine Quelldatei oder URL für H.264-Video- und Audioformate hinzu, etwa MP4, MOV, M4A oder MP3. |
| HTML5 WebM | Fügen Sie eine Quelldatei oder URL im WebM-Format hinzu. |
| HTML5 Ogg | Fügen Sie eine Quelldatei oder URL im Ogg-Format hinzu, etwa OGV oder OGA. |
| Flash | Fügen Sie eine Fallback-Quelldatei oder URL hinzu. Akzeptiert Medien- und Bildformate wie MP4, MP3, FLV, SWF, JPG oder PNG. |
| Caption | Fügen Sie einen Text hinzu, der beim Player erscheint, wo das Template ihn platziert. |
| Link | Fügen Sie eine URL und als zweites Wort ein Ziel für den Link der Bildunterschrift hinzu. |
| Thumbnail | Wählen Sie ein Posterbild, das vor der Wiedergabe erscheint. |
| Markers | Fügen Sie eine Zeile pro Marker hinzu. Die Teile sind durch senkrechte Striche getrennt: `time \| text \| overlay text \| css class`. Die Zeit ist in Sekunden, zum Beispiel `10.5`. |
| HTML5 only | Zeigen Sie einen einfachen HTML5-Player ohne das Video.js-Skript und ohne Flash-Fallback. |
| Audio only | Zeigen Sie einen Audioplayer und behandeln Sie die Quellen als Audiodateien. |
| Autostart | Starten Sie die Wiedergabe, sobald die Seite geladen ist. |
| Loop | Wiederholen Sie die Medien nach ihrem Ende. |
| Hide HTML5 download button | Blenden Sie die Download-Schaltfläche in den Player-Steuerelementen aus. |
| Preload | Legen Sie fest, wie der Browser die Medien lädt: **Automatisch**, **Metadata** oder **Aus**. |
| Skin HTML5 | Wählen Sie den Stil der HTML5-Player-Steuerelemente. |
| Controlbar | Wählen Sie **Standard**, **Versteckt** oder **Darüber** für die Steuerleiste. **Versteckt** blendet die Leiste aus. |
| Volume | Legen Sie die Startlautstärke von 0 bis 100 fest. Der Wert 0 startet den Player stummgeschaltet. |
| Background color (HEX) | Legen Sie die Hintergrundfarbe der Flash-Steuerleiste fest. |
| Foreground color (HEX) | Legen Sie die Text- und Symbolfarbe der Flash-Steuerleiste fest. |
| Watermark (URL) | Fügen Sie ein Logobild als Overlay für den Flash-Player hinzu. |

## Hinweise {/* #notes */}
:::note
Fügen Sie so viele Formatquellen hinzu, wie Ihre Browser benötigen. Der Player wählt eine Quelle, die der Browser des Besuchers abspielen kann.
:::

:::note
Verwenden Sie **Vorschau**, um ein Vorschaubild vor der Wiedergabe anzuzeigen. Eine Quelle mit einer Bildendung hebt das Posterbild auf.
:::

:::note
Die Optionen **Flash**, **Hintergrundfarbe**, **Vordergrundfarbe** und **Wasserzeichen** wirken nur auf das Flash-Fallback. Bei aktiviertem **Ausschliesslich HTML5** werden sie ignoriert.
:::

:::note
Marker springen zu einer Zeit in Sekunden. Ein Link kann mit dem URL-Parameter `?fmp=<content part ID>-<seconds>` zu einer Player-Position springen.
:::

:::note
Setzen Sie **Nur Audio** für MP3- und andere Audiodateien, damit der Browser die Quelle als Audio behandelt.
:::

:::tip
Für eine einzelne einfache Mediendatei verwenden Sie **Multimedia**.
:::

:::warning
Dateien aus dem Dateizentrum werden über den Download-Link der Datei abgespielt. Stellen Sie sicher, dass die Datei öffentlich und aktiv ist.
:::

## Siehe auch {/* #see-also */}
- [Multimedia](12-multimedia.md)
- [Dateizentrum](../files-images/01-file-center.md)
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
