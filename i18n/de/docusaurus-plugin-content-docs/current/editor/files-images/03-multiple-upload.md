---
title: Mehrere Dateien hochladen
description: Laden Sie viele Dateien gleichzeitig mit der Dropzone hoch oder übernehmen Sie Dateien, die per FTP auf den Server hochgeladen wurden.
sidebar_position: 3
---

# Mehrere Dateien hochladen

Die Seite zum Hochladen mehrerer Dateien bringt viele Dateien auf einmal ins Dateizentrum. Ziehen Sie Dateien per Drag and Drop in die Dropzone oder kopieren Sie Dateien per FTP auf den Server. Markieren Sie dann die Dateien in der Liste und übernehmen Sie sie in das Dateizentrum.

![Seite Mehrere Dateien hochladen mit Dropzone und Liste zur FTP-Dateiübernahme](/img/manual/de/multiple-upload/01-multiple-upload.webp)

Öffnen Sie **Dateiverwaltung** im Hauptmenü und wählen Sie **Mehrfach-Dateiupload**. Die Seite enthält zwei Karten: **Mehrfach-Dateiupload** und **Bereits hochgeladene Dateien auswählen**.

:::note
Die Seite ist nur für Backend-Benutzer mit der Berechtigung zum Hochladen mehrerer Dateien verfügbar.
:::

## Dropzone-Upload {/* #dropzone-upload */}
1. Ziehen Sie eine oder mehrere Dateien von Ihrem Computer in die Dropzone, oder klicken Sie auf die Dropzone, um Dateien auszuwählen.
2. Der Upload startet für jede ausgewählte Datei sofort. Verwenden Sie **Abbrechen** bei einer Datei, um ihren Upload zu stoppen.
3. Die hochgeladenen Dateien werden im FTP-Ordner gespeichert. Nach jedem Upload aktualisiert sich die Karte **Bereits hochgeladene Dateien auswählen** und listet die neuen Dateien auf. Die Dateien sind noch keine Dateizeilen im Dateizentrum.
4. Prüfen Sie die Meldungen unterhalb der Dropzone, wenn eine Datei abgelehnt wurde. Eine im FTP-Ordner bereits vorhandene Datei wird mit einer Meldung gemeldet, die die Datei nennt.

## FTP-Übernahme {/* #ftp-takeover */}
1. Kopieren Sie die Dateien auf dem Server in den für Ihre Website konfigurierten FTP-Ordner.
2. Öffnen Sie **Mehrfach-Dateiupload**. Die Karte **Bereits hochgeladene Dateien auswählen** listet alle im FTP-Ordner gefundenen Dateien mit den Spalten **Wahl**, **Verfügbare Dateien** und **Grösse** auf.
3. Markieren Sie die Dateien, die Sie übernehmen möchten. Verwenden Sie das Kontrollkästchen in der Kopfzeile, um **Alle** Dateien zu markieren.
4. Um markierte Dateien aus dem FTP-Ordner zu entfernen, klicken Sie auf **Markierte Dateien löschen** und bestätigen Sie die Rückfrage.
5. Füllen Sie das Formular unterhalb der Liste aus. Die Werte gelten für jede markierte Datei.
6. Klicken Sie auf **Dateien übernehmen**. Die Meldung **Alle ausgewählten Dateien wurden übernommen!** bestätigt den Import.

:::note
Wenn der FTP-Ordner keine Dateien enthält, zeigt die Liste **Keine Dateien verfügbar – Sie müssen diese per FTP oder Mehrfachupload hochladen.**
:::

:::note
Die Schaltfläche **Dateien übernehmen** bleibt deaktiviert, bis mindestens eine Datei markiert ist.
:::

## Übernahmefelder {/* #takeover-fields */}
| Feld | Zweck |
| --- | --- |
| Directory | Zielordner im Dateizentrum. **Wurzelverzeichnis** ist die Basis-Ebene. |
| Create folder | Erstellt einen neuen Ordner mit diesem Namen im Wurzelverzeichnis und importiert hinein. |
| IPTC data | Das Kontrollkästchen **Für Beschreibung, Copyright etc. nutzen, solange nicht gesetzt** füllt leere Metadatenfelder aus den IPTC-Daten von Bildern. |
| Title (attribute), Description, Copyright, Alternative text | Metadaten für die übernommenen Dateien. Ein Satz pro aktivierter Sprache; **Standard** ist der Tab der Standardsprache. |
| Keywords | Vordefinierte Schlüsselwortkategorien. Eine erforderliche Kategorie benötigt einen ausgewählten Wert. |
| Additional | Kurze zusätzliche Infozeile für die Dateien. |
| Tags | Freie Tags. Geben Sie einen Begriff ein und bestätigen Sie mit der Tabulatortaste. |
| Status | Schalter **Aktiv**, **Öffentlich** und **Ersetze gleichnamige Dateien** für alle markierten Dateien. |

:::note
**Ersetze gleichnamige Dateien** ersetzt aktive Dateien mit demselben Namen im Zielordner und behält ihre Datei-ID und ihren Link, wie beim Formular für den Einzeldatei-Upload.
:::

:::note
Die Dropzone lehnt eine im FTP-Ordner bereits vorhandene Datei mit einer Meldung ab, die die Datei nennt.
:::

:::warning
Per FTP oder mit der Dropzone hochgeladene Dateien sind im Dateizentrum erst sichtbar, wenn Sie sie übernehmen. Nach der Übernahme werden sie zu normalen Dateizeilen mit dem im Übernahmeformular festgelegten Status.
:::

## Nächste Schritte {/* #next-steps */}
- Dateien durchsuchen und organisieren: [Dateizentrum](01-file-center.md).
- Eine einzelne Datei hochladen: [Dateien hochladen](02-upload-files.md).
- Bilder in einem Artikel verwenden: [Bilder](../content-parts/09-images.md).
