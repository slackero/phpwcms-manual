---
title: "Externe Inhalte"
description: "Binden Sie den Inhalt einer lokalen Seitendatei oder einer entfernten Webadresse in einen Artikel ein."
sidebar_position: 23
---

# Externe Inhalte

Verwenden Sie den Content Part **Ext. Content**, um den Inhalt einer Datei oder einer Webadresse in den Artikel zu holen. Sie können eine Datei aus den Seitendateien auswählen oder einen eigenen Pfad oder eine URL eingeben.

![Das Formular des Content Parts Ext. content](/img/manual/de/ext-content/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| File from structure | Verwenden Sie die Datei, die Sie in der Dateiliste unten ausgewählt haben. |
| Custom path/file or URL | Verwenden Sie den Pfad oder die Webadresse, die Sie in das Textfeld neben den Optionsfeldern eingegeben haben. |
| File/URL | Textfeld für den eigenen Pfad oder die Webadresse. Geben Sie einen Dateipfad oder eine vollständige URL ein, zum Beispiel `https://example.com/page.html`. |
| Select file | Dateiliste der verfügbaren Seitendateien. Klicken Sie auf ein Optionsfeld, um eine Datei auszuwählen. Akzeptiert werden HTML-, Text-, Template- und PHP-Dateien. |

## Quelle konfigurieren {/* #configure-the-source */}
1. Wählen Sie **Datei aus der Struktur**, um eine Datei aus der Seitendateiliste zu verwenden.
2. Klicken Sie unter **Datei wählen** auf das Optionsfeld neben einer Datei. Die ausgewählte Datei wird direkt gespeichert; das Feld **Datei/URL** wird in diesem Modus nicht verwendet.
3. Oder wählen Sie **Eigene Pfad/Datei oder URL** und geben Sie einen Pfad oder eine Webadresse in das Feld **Datei/URL** ein.
4. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
Text von einer entfernten Webadresse wird vor der Ausgabe bereinigt. Skripte, Styles, Event-Handler und unbekannte Elemente werden entfernt. Links und Bilder funktionieren weiter, weil relative Adressen absolut werden.
:::

:::note
HTML von einer entfernten Seite zeigt nur den Inhalt zwischen den body-Tags, nicht die umgebende Seite.
:::

:::note
Der Content Part hat kein Template. Der eingebundene Text wird nach der Bereinigung unverändert angezeigt.
:::

:::note
Einfache Textdateien werden HTML-kodiert, wenn sie als Text angezeigt werden. Zeilenumbrüche werden nicht umgewandelt, sodass sie zu einer einzelnen Zeile zusammenfallen.
:::

:::note
HTML-Dateien zeigen den Inhalt zwischen den body-Tags. Markup ohne body-Tag wird unverändert angezeigt.
:::

:::note
Titel und Untertitel des Content Parts werden wie bei anderen Content Parts über dem eingebundenen Inhalt angezeigt.
:::

:::note
Bearbeiten oder ersetzen Sie eine Seitendatei an der Quelle. Der Content Part kopiert die Datei nicht in den Artikel.
:::

:::tip
Fügen Sie `CACHE=seconds` als zweites, durch Leerzeichen getrenntes Wort nach einer Webadresse hinzu, um den abgerufenen Inhalt für so viele Sekunden zu speichern, zum Beispiel `https://example.com/page.html CACHE=3600`.
:::

:::tip
Der Content Part zeigt dieselbe Datei bei jeder Seitenanfrage. Verwenden Sie die Cache-Option im manuellen URL-Modus, um Remote-Anfragen zu reduzieren.
:::

:::warning
Im Modus **Eigene Pfad/Datei oder URL** wird die Adresse beim Speichern geprüft. Eine fehlerhafte Adresse oder eine Adresse, die nicht HTTP oder HTTPS verwendet, wird abgelehnt und das Feld geleert. Eine gültige Adresse, die nicht erreichbar ist, bleibt erhalten.
:::

:::warning
Nur Dateien innerhalb des Seitendatei-Ordners werden akzeptiert. Ein Pfad, der diesen Ordner verlässt, wird beim Speichern geleert.
:::

:::warning
Wenn die Installation kein Inline-PHP erlaubt, werden lokale PHP-Dateien als einfacher Text statt ausgeführt angezeigt. Eine Warnung unter der Dateiliste weist darauf hin.
:::

:::warning
Wenden Sie sich an den Administrator, wenn eine entfernte Webadresse abgelehnt wird. Die Installation kann Remote-Inhalte blockieren.
:::

## Siehe auch {/* #see-also */}
- [HTML](02-html.md)
- [Code](04-code.md)
- [Plaintext](00-plaintext.md)
