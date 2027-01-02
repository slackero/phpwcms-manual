---
title: Updates
description: Prüfen Sie auf neue phpwcms-Versionen, führen Sie das integrierte Update aus und stellen Sie eine frühere Version auf der Seite System Update wieder her.
sidebar_position: 1
---

# Updates

Verwenden Sie **System → System-Update**, um auf eine neue phpwcms-Version zu prüfen und sie zu installieren. Die Seite zeigt die installierte Version, die neueste verfügbare Version, Versionshinweise, den Update-Verlauf und Wiederherstellungsaktionen.

![Die Seite System Update mit installierter und verfügbarer Version](/img/manual/de/updates/01-system-update.webp)

## Bevor Sie aktualisieren {/* #before-you-update */}
Sichern Sie vor jedem Update Ihre Datenbank und Dateien. Bewahren Sie beide Sicherungen außerhalb des Webservers auf.

1. Exportieren Sie einen vollständigen Datenbank-Dump.
2. Kopieren Sie diese Dateien an einen sicheren Ort außerhalb des Webservers:
   - die Konfigurationsdatei `conf.inc.php`
   - das Template-Verzeichnis
   - das Dateispeicherverzeichnis
   - das Bild-Cache-Verzeichnis
   - den temporären Ordner des privaten Speichers
3. Speichern Sie eine Verzeichnisauflistung der aktuellen Installation, um nachzuweisen, was Sie hatten.

Der integrierte Updater erstellt seine eigene Sicherung im Sicherungsordner des privaten Speichers auf demselben Server. Diese Sicherung hilft beim Zurückrollen, schützt aber nicht vor einem Serverausfall. Kopieren Sie zusätzlich eine Kopie vom Host herunter.

## Auf ein Update prüfen {/* #check-for-an-update */}
1. Öffnen Sie **System → System-Update**.
2. Lesen Sie **Installierte Version** und **Verfügbare Version**.
3. Klicken Sie auf **Auf Update prüfen**, um die neuesten Versionsdaten erneut abzurufen.

Die Seite ruft beim ersten Besuch Versionsinformationen von GitHub ab und behält das Ergebnis für die Sitzung. Wenn der Abruf fehlschlägt, prüfen Sie die Internetverbindung und die Verfügbarkeit der GitHub-API oder versuchen Sie es später erneut.

## Update ausführen {/* #apply-an-update */}
1. Öffnen Sie **System → System-Update** und bestätigen Sie, dass ein Update verfügbar ist.
2. Lesen Sie die Versionshinweise.
3. Klicken Sie auf **Backup & jetzt aktualisieren**.
4. Bestätigen Sie den Dialog.

Der Updater führt diese Schritte aus:

1. Sichert die Datenbank in den Sicherungsordner.
2. Lädt das Versionspaket von GitHub herunter und prüft seine Dateiliste.
3. Plant hinzugefügte, geänderte und gelöschte Dateien. Ausgelassen werden `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/` und ausgewählte Dateien im Wurzelverzeichnis (`.htaccess`, `robots.txt`). Template-Dateien sind Teil der Version und werden aktualisiert.
4. Wendet die Dateiänderungen im Wartungsmodus an.
5. Aktualisiert das Datenbankschema.
6. Trägt den Lauf in **Update-Verlauf** ein.

Der Updater erfordert:
- eine phpwcms-Version über 2.0.0
- keine ausstehenden oder fehlgeschlagenen Datenbankmigrationen
- die PHP-Erweiterung `zip`
- ein beschreibbares Sicherungsverzeichnis

Wenn Migrationen ausstehen, melden Sie sich einmal im Backend an, um sie vor dem Update auszuführen. Installationen der Version 2.0.0 oder älter verwenden stattdessen das eigenständige Upgrade-Skript oder ein manuelles Archiv-Upgrade.

Das Panel System Update hat kein Feld für den Pfad des privaten Speichers. Ändern Sie `storage_path` in der Konfigurationsgruppe **Pfade**, wenn das konfigurierte Speicher-Wurzelverzeichnis nicht beschreibbar ist.

## So funktioniert das Update-System {/* #how-the-update-system-works */}
Jede phpwcms-Version hängt zwei Archive an ihr GitHub-Release an:

- das **vollständige Versionsarchiv** mit allen Dateien und Composer-Abhängigkeiten und
- ein **inkrementelles Archiv** namens `phpwcms-<version>-changes-from-<previous>.zip`, das nur die geänderten Dateien plus eine Liste `DELETE-THESE.txt` mit zu entfernenden Dateien enthält.

Der integrierte Updater lädt das vollständige Versionspaket für die Zielversion herunter, prüft seine Dateiliste gegen das signierte Manifest und wendet den Dateiplan an. Datenbankänderungen werden als kleine Revisionsskripte (`rNNN`) ausgeliefert. Ausstehende Revisionen laufen automatisch bei der nächsten Backend-Anmeldung; deshalb kann ein frisches Update Sie bitten, sich erneut anzumelden.

## Ältere Installationen aktualisieren {/* #update-older-installations */}
Installationen mit phpwcms 2.0.0 oder älter, einschließlich Upgrades aus der 1.x-Reihe, können den Updater in der Anwendung nicht verwenden. Aktualisieren Sie sie mit dem eigenständigen Upgrader:

1. Sichern Sie Datenbank und Dateien wie oben beschrieben.
2. Laden Sie `setup/upgrade.php` aus dem [phpwcms-Repository](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) herunter und legen Sie es neben die Installation oder führen Sie es über die Kommandozeile aus.
3. Führen Sie das Skript mit PHP 8.5 aus, entweder im Browser oder über die CLI. Es erstellt seinen eigenen Datenbank-Dump und seine eigene Dateisicherung, wendet die Dateiänderungen an und führt die ausstehenden Datenbankrevisionen aus.
4. Upgrades von phpwcms 1.x haben kein Update-Manifest; das Skript benötigt dafür die Option `--allow-unverified`.

:::tip
Für einen Wechsel von 1.x auf 2.x aktualisieren Sie zuerst eine lokale Kopie, prüfen das Ergebnis und tauschen anschließend die Ordner aus. Die ausführliche Anleitung finden Sie in der Repository-Dokumentation zum Aktualisieren.
:::

## Manuelles Update mit den Versionsarchiven {/* #manual-update-with-the-release-archives */}
Wenn der Server GitHub nicht erreichen kann oder der Updater nicht verfügbar ist, aktualisieren Sie manuell:

1. Entpacken Sie das inkrementelle Archiv über die Installation oder ersetzen Sie die Installationsdateien durch das vollständige Versionsarchiv und behalten Sie dabei `include/config/conf.inc.php`, Ihre Inhaltsordner und Ihre eigenen Templates.
2. Löschen Sie jede in `DELETE-THESE.txt` aufgeführte Datei.
3. Melden Sie sich im Backend an, damit ausstehende Datenbankrevisionen ausgeführt werden.

Behalten Sie Ihre eigenen Templates in `template/inc_cntpart/`, `template/inc_css/` und `template/inc_settings/` und bearbeiten Sie mitgelieferte Dateien von Template-Sätzen oder mitgelieferte Beispiele niemals direkt. Der Updater und das inkrementelle Archiv ersetzen diese mitgelieferten Dateien.

## Nach einem Update {/* #after-an-update */}
1. Melden Sie sich erneut an, wenn das Update das Sitzungs-Cookie geändert hat.
2. Öffnen Sie **System → Sicherheitsprüfung** und führen Sie **Sichere Befunde beheben** aus. Updates überspringen `content/`, `upload/`, `filearchive/` und `include/config/`, sodass Schutzdateien in diesen Verzeichnissen nicht automatisch aktualisiert werden.
3. Prüfen Sie die Startseite im Frontend, eine Backend-Anmeldung, das Dateizentrum und einen Bild-Upload.
4. Leeren Sie den Bild-Cache, wenn das Update die Bildverarbeitung geändert hat.
5. Lesen Sie die Versionshinweise auf manuelle Folgeschritte.

## Update-Probleme {/* #update-problems */}
- **Update hängt oder Fehler 500 nach einem Update:** Veraltete Revisionsmarkierungen im Ordner `tmp/` des privaten Speichers können das Datenbank-Upgrade blockieren. Löschen Sie dort die Dateien `r*.checked.tmp`, melden Sie sich ab und erneut an. Siehe [Fehlerbehebung](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **Eine von Ihnen angepasste Datei wurde überschrieben:** Anpassungen gehören in Ihre eigenen Dateien. Stellen Sie die Datei aus Ihrer Sicherung wieder her und speichern Sie sie unter einem neuen Namen; siehe [Integrator-Tipps](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **Ein veraltetes Tag funktioniert nicht mehr:** Veraltete Tags sind entfernte Funktionen und standardmäßig ausgeschaltet. Ersetzen Sie sie durch aktuelle Tags; siehe [Umstieg von phpwcms 1.x](../../tips/migrating-from-1x.md).

## Welche PHP-Version für welche Versionsreihe {/* #which-php-version-for-which-release-line */}
| phpwcms-Reihe | PHP |
| --- | --- |
| 2.0.x (aktuelle Entwicklung) | 8.5 oder neuer |
| 1.12.x (stabil) | 8.2 oder neuer |
| 1.9.x (Legacy) | 7.4 oder neuer |

Auf Hosts mit älterem PHP wechseln Sie zu einer Versionsreihe, die zur verfügbaren PHP-Version passt. Ein PHP-Upgrade braucht eine phpwcms-Version, die es unterstützt; patchen Sie keine mitgelieferten Kerndateien.

## Frühere Version wiederherstellen {/* #restore-a-previous-version */}
1. Öffnen Sie **System → System-Update**.
2. Suchen Sie den Update-Lauf in **Update-Verlauf**.
3. Klicken Sie auf **Vorherige Version wiederherstellen**.
4. Bestätigen Sie den Dialog.

Die Wiederherstellung wird für Zeilen mit gespeicherter Dateisicherung angeboten. Die Wiederherstellung kopiert die gesicherten Dateien zurück und markiert den Lauf als zurückgerollt. Stellen Sie die Datenbank aus Ihrer eigenen Sicherung wieder her, wenn auch das Schema zurückgehen muss.

## Wartungsmodus {/* #maintenance-mode */}
Während der Dateiänderungen läuft die Website im Wartungsmodus. Die Markierung läuft nach 15 Minuten automatisch ab. Nach einem fehlgeschlagenen Update bleibt die Markierung aktiv, damit kein fehlerhafter Zustand offengelegt wird. Klicken Sie auf **Wartungsmodus beenden**, nachdem Sie die Ursache behoben haben.

:::note
- Updates erhalten Ihre Konfiguration und installationseigene Dateien.

- Der Updater erhält `robots.txt`.
- Der Sicherungsordner enthält einen gzippten Datenbank-Dump, einen Dateispiegel und eine Liste geänderter Dateien mit Hashes. Er ist durch eine Sperrdatei geschützt.
- Vor dem Update läuft eine Prüfung auf freien Festplattenspeicher. Ein Lauf bricht ab, wenn weniger als 10 MB frei sind.
:::

:::warning
Wenn ein Update wegen einer ungültigen Manifest-Signatur abgelehnt wird, umgehen Sie die Prüfung nicht. Überprüfen Sie die Versionsquelle.
:::

:::tip
Leeren Sie nach einem Update die temporären und Cache-Ordner des privaten Speichers und den Bild-Cache, wenn sich die Bildverarbeitung geändert hat.
:::

## Siehe auch {/* #see-also */}
- [Admin-Panel](../admin-panel/01-admin-panel.md)
- [Cache und Leistung](../cache-performance/01-cache-performance.md)
- [Dateispeicher](../file-storage/01-file-storage.md)
- [Fehlerbehebung](../../tips/troubleshooting.md)
- [Umstieg von phpwcms 1.x](../../tips/migrating-from-1x.md)
