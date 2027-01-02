---
title: Dateispeicher
description: Konfigurieren Sie Dateispeicherpfade, Upload-Grenzen und die Dateiverarbeitung auf der Seite Configuration in phpwcms.
sidebar_position: 1
---

# Dateispeicher

Alle hochgeladenen Dateien werden in einem Dateispeicherverzeichnis auf dem Server gespeichert. Die Datenbank ordnet jede Datei ihrem gespeicherten Namen zu. Die Werte des Dateispeichers sind Konfigurationseinstellungen. Bearbeiten Sie sie in **System → Konfiguration** in den Gruppen **Pfade**, **Inhalt**, **Inhaltsvorgaben** und **Bilder & Medien**.

![Die Einstellungsgruppe Paths auf der Seite Configuration](/img/manual/de/file-storage/01-paths.webp)

## Speichereinstellungen {/* #storage-settings */}
Öffnen Sie **System → Konfiguration** und klappen Sie **Pfade** auf, um diese Einstellungen anzuzeigen:

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `root` | leer | Unterverzeichnis des Document Root, wenn die Website in einem Unterordner läuft. Für das Web-Root leer lassen. |
| `file_path` | `filearchive` | Name des Dateispeicherverzeichnisses unterhalb des Document Root. |
| `templates` | `template` | Name des Template-Verzeichnisses unterhalb des Document Root. |
| `storage_path` | `../phpwcms-storage` | Privates Speicherverzeichnis außerhalb des Document Root. Es enthält Sicherungen, temporäre Dateien, Cache-Dateien und Logs. |
| `ftp_path` | `upload` | Verzeichnis, das der Abschnitt **Bereits hochgeladene Dateien auswählen** in **Dateiverwaltung → Mehrfach-Dateiupload** liest. Beginnen oder beenden Sie den Wert nicht mit einem Schrägstrich. |

Öffnen Sie die Gruppen **Inhalt**, **Inhaltsvorgaben** und **Bilder & Medien** für die Upload- und Download-Einstellungen:

| Einstellung | Standard | Gruppe | Wirkung |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Maximale Upload-Größe pro Datei in Bytes (50 MB). |
| `allowed_upload_ext` | lange Liste | Content defaults | Kommagetrennte Liste erlaubter Upload-Erweiterungen. Uploads mit anderen Erweiterungen werden abgelehnt. |
| `multimedia_ext` | Liste aus Audio- und Video-Erweiterungen | Images & media | Erweiterungen, die der Dateibrowser als Multimedia-Einträge behandelt. |
| `trash_delete_files` | `false` | Content defaults | Wenn aktiviert, löscht das Leeren des Dateipapierkorbs die gespeicherte Datei. Wenn deaktiviert, wird die Datei in den Löschordner verschoben. |
| `sanitize_dlname` | `0` | Content defaults | Schreibt Sonderzeichen in Download-Dateinamen um, wenn ein Browser damit Probleme hat. |
| `inline_download` | `1` | Content defaults | Öffnet unterstützte Dateien im Browser, statt einen Download zu erzwingen. Bilder, PDF, einfacher Text, CSV, Audio und Video sind geeignet. Andere Typen werden immer heruntergeladen. |

Ändern Sie den Wert und klicken Sie auf **Werte speichern**. Einige Werte liegen auf dem Server in `conf.inc.php`. Bearbeiten Sie sie dort, wenn die Einstellung nicht auf der Seite Configuration angezeigt wird.

## Werte auf Server-Ebene {/* #server-level-values */}
Der Serveradministrator legt diese Werte direkt in `conf.inc.php` fest:

- Die Datenbankverbindungswerte.
- Das Admin-Konto und das Passwort.
- Einstellungen, die im Konfigurationsvergleich als geschützt markiert sind.

Bearbeiten Sie geschützte Werte nicht auf der Seite Configuration. Die Seite blockiert Änderungen daran.

Nachdem Sie einen Wert auf Server-Ebene geändert haben, bitten Sie Ihren Hosting-Anbieter oder Administrator zu bestätigen, dass der Benutzer des Webservers in die Speicherverzeichnisse schreiben kann.

## Upload-Prüfungen {/* #upload-checks */}
Jeder Upload durchläuft diese Prüfungen in dieser Reihenfolge:

1. Der Dateiname wird bereinigt und die Erweiterung wird erkannt.
2. Die Dateigröße wird mit `file_maxsize` verglichen.
3. Der Zielordner unterhalb des Dateispeichers wird erstellt.
4. Die Erweiterung wird mit `allowed_upload_ext` verglichen.
5. Bei Bildern müssen die tatsächlichen Bilddaten einem unterstützten Bildtyp entsprechen.

Die PHP-Grenzen `upload_max_filesize` und `post_max_size` begrenzen ebenfalls jeden Upload. Die wirksame Grenze ist der kleinere Wert aus `file_maxsize` und den PHP-Grenzen.

## Zuvor hochgeladene Dateien auswählen {/* #select-previously-uploaded-files */}
1. Laden Sie Dateien per FTP in das Verzeichnis `ftp_path` hoch.
2. Öffnen Sie im Backend **Dateiverwaltung → Mehrfach-Dateiupload** und verwenden Sie den Abschnitt **Bereits hochgeladene Dateien auswählen**.
3. Wählen Sie die zu importierenden Dateien aus.
4. Wählen Sie einen Zielordner für Dateien.
5. Senden Sie das Formular ab.

Jede importierte Datei erhält einen gespeicherten Namen und einen Datenbankeintrag. Jede importierte Datei durchläuft weiterhin die Upload-Prüfungen.

## Aufbau des Dateispeichers {/* #file-storage-layout */}
| Eintrag | Bedeutung |
| --- | --- |
| Gespeicherte Dateien | Hochgeladene Originale unter ihren gespeicherten Namen. |
| `can_be_deleted/` | Löschordner für Dateien, die durch **Dateien final löschen** verschoben wurden. Er wird niemals automatisch geleert. Löschen Sie seinen Inhalt manuell. |
| Platzhalterbild | Wird angezeigt, wenn ein referenziertes Bild fehlt. |
| Speicherbild | Wird angezeigt, wenn der PHP-Speicher zu gering ist, um ein Bild zu skalieren. |

Downloads laufen über das Download-Skript von phpwcms mit Range-Unterstützung und ETag-Headern. Direkte Links auf Dateien im Speicherverzeichnis sind nicht der vorgesehene Weg.

:::note
- Es gibt kein Speicherkontingent. Die einzigen Grenzen sind `file_maxsize` pro Datei und der Festplattenspeicher des Hosts.
- Der Löschordner wird durch Updates nicht entfernt. Prüfen Sie seinen Inhalt von Zeit zu Zeit und löschen Sie alte Dateien manuell.
:::

:::tip
- Nachdem Sie `trash_delete_files` geändert haben, führen Sie **System → Dateien final löschen** aus, um bereits als gelöscht markierte Dateien zu verarbeiten.
- Leeren Sie den Bild-Cache, nachdem Sie Bildeinstellungen geändert haben. Siehe [Bildverarbeitung](../image-processing/01-image-processing.md).
:::

## Siehe auch {/* #see-also */}
- [Bildverarbeitung](../image-processing/01-image-processing.md)
- [Cache und Leistung](../cache-performance/01-cache-performance.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
