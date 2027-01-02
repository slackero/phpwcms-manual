---
title: "Dateiliste"
description: "Veröffentlichen Sie ausgewählte Dateien aus dem Dateizentrum als Download-Liste mit optionalem Text."
sidebar_position: 16
---

# Dateiliste

Verwenden Sie den Content Part **Dateiliste**, um Dateien aus dem Dateizentrum als geordnete Download-Liste zu veröffentlichen. Sie wählen die Dateien aus, legen Anzeigename, Titel, Ziel, Vorschaubildgröße und Copyright-Zeile fest und fügen einen Einleitungstext über der Liste hinzu.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts File list mit Template, Dateiauswahl und Beschreibungsfeld](/img/manual/de/filelist/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie das Template für die Download-Liste. Die Option **Standard** verwendet das Template des aktiven Template-Sets. |
| Download | Aktivieren Sie **Direkt (nicht empfohlen!)**, um direkt auf die Datei zu verlinken, statt den Download-Handler zu verwenden. Diese Option ist deaktiviert, wenn das Dateiarchiv direkten Zugriff blockiert. |
| Files | Wählen Sie die Dateien aus dem Dateizentrum. Verwenden Sie die Pfeilschaltflächen, um die Reihenfolge zu ändern, und die Entfernen-Schaltfläche, um eine Datei zu entfernen. |
| Description | Geben Sie eine Zeile pro Datei ein. Trennen Sie die Teile mit einem senkrechten Strich: `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Fügen Sie einen Text hinzu, der über der Dateiliste erscheint. |

## Hinweise {/* #notes */}
:::note
Die Zeile **Beschreibung** gehört zur Datei an derselben Position in der Liste **Dateiverwaltung**. Der Hinweis unter dem Feld listet die Spalten in der Reihenfolge auf.
:::

:::note
Geben Sie im Teil **Ziel** `_blank`, `_parent` oder `_self` ein. Wenn er leer ist, öffnet sich der Link in einem neuen Fenster. Jeder andere Wert wird als benutzerdefinierte Link-URL behandelt, und das nächste Wort ist ihr Ziel.
:::

:::note
Setzen Sie den Teil **imagesize** für Bilddateien, um ein Vorschaubild dieser Größe anzuzeigen. Lassen Sie ihn leer, um stattdessen das Dateisymbol anzuzeigen.
:::

:::note
Das Template-Set bietet Varianten wie Kartenraster und kompakte einzeilige Listen. Wählen Sie die Variante im Feld **Vorlage**.
:::

:::note
Der Teil **display name** ersetzt den echten Dateinamen in der Liste. Lassen Sie ihn leer, um den echten Dateinamen anzuzeigen.
:::

:::note
Der Teil **Titel** erscheint als Linktitel. Lassen Sie ihn leer, um keinen Titel anzuzeigen.
:::

:::note
Der Teil **Copyright** erscheint neben dem Dateieintrag, wo das Template ihn platziert.
:::

:::note
Der Teil **custom URL** verlinkt den Dateinamen auf diese Adresse statt auf den Download. Fügen Sie bei Bedarf ein Ziel nach der URL hinzu.
:::

:::note
Jeder Dateieintrag zeigt Endung, Größe, Datum und Download-Zähler, wo das Template sie platziert. Der Download-Zähler jeder Datei zählt die Klicks auf den Download-Link.
:::

:::note
Die Reihenfolge der Liste **Dateiverwaltung** ist die Reihenfolge auf der Website. Verwenden Sie die Pfeilschaltflächen, um eine Datei nach oben oder unten zu verschieben.
:::

:::tip
Die Zeile **Beschreibung** bleibt bei der Datei an derselben Position. Ändern Sie die Reihenfolge der Dateien und prüfen Sie, ob die Zeilen noch passen.
:::

:::tip
Das Feld **Text** wird über der Download-Liste angezeigt. Verwenden Sie es, um die Dateien zu erläutern.
:::

:::tip
Setzen Sie die Datei im Dateizentrum auf öffentlich und aktiv, bevor Sie sie hier auswählen.
:::

:::warning
Nur Dateien, die öffentlich, aktiv und in einer öffentlichen Kategorie sind, erscheinen im Dateiauswahldialog. Dateien, die einen Frontend-Login benötigen, werden im Auswahldialog nicht aufgeführt. Prüfen Sie zuerst den Zugriff der Datei im Dateizentrum.
:::

:::warning
Bei aktiviertem **Direkt (nicht empfohlen!)** zeigt der Link auf die Datei im Dateiarchiv. Dies funktioniert nur, wenn das Dateiarchiv direkten Zugriff erlaubt.
:::

:::warning
Wenn die Dateiliste leer ist, zeigt der Content Part nichts an.
:::

## Siehe auch {/* #see-also */}
- [Linkliste](08-linklist.md), um Links statt Dateien aufzuführen
- [Dateizentrum](../files-images/01-file-center.md)
- [Dateien hochladen](../files-images/02-upload-files.md)
