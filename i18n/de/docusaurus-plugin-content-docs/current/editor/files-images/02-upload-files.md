---
title: Dateien hochladen
description: Laden Sie eine einzelne Datei mit Titel, Beschreibung, Urheberrecht, Alternativtext, Tags und Statuseinstellungen hoch.
sidebar_position: 2
---

# Dateien hochladen

Verwenden Sie das Upload-Formular, um eine einzelne Datei zu einem Ordner im Dateizentrum hinzuzufügen und sie direkt zu beschreiben. Die gespeicherte Datei erhält einen Eintrag in der Dateiliste mit allen Metadaten, die Sie hier eingeben.

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind im Backend angemeldet und haben Zugriff auf **Dateiverwaltung** im Hauptmenü. Siehe [Am Backend anmelden](../../getting-started/02-login.md).

![Upload-Formular mit Verzeichnis, Dateiauswahl, Metadatenfeldern und Status-Schaltern](/img/manual/de/upload-files/01-upload-form.webp)

1. Öffnen Sie **Dateiverwaltung** im Hauptmenü und wählen Sie **Dateiübersicht**.
2. Klicken Sie auf die Upload-Schaltfläche in der Symbolleiste von **Eigene**, um in das Wurzelverzeichnis hochzuladen, oder öffnen Sie das Aktionsmenü eines Ordners und wählen Sie **Datei hochladen**.
3. Wählen Sie das Ziel in **Ordner** und wählen Sie die Datei in **Hochladen** aus.
4. Füllen Sie die Metadaten aus, prüfen Sie die Status-Schalter und klicken Sie auf **Datei hochladen**.
5. Klicken Sie auf **Schliessen**, um ohne Upload zur Dateiliste zurückzukehren.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Directory | Zielordner für den Upload. **Wurzelverzeichnis** ist die Basis-Ebene Ihrer privaten Dateien. |
| Upload | Die hochzuladende Datei. Sie laden pro Absenden eine Datei hoch. |
| IPTC data | Das Kontrollkästchen **Für Beschreibung, Copyright etc. nutzen, solange nicht gesetzt** füllt Titel, Beschreibung, Urheberrecht und Alternativtext aus den IPTC-Daten eines Bildes, aber nur für Felder, die noch leer sind. |
| Title (attribute) | Titel der Datei und Titelattribut für Dateien, die in Content Parts angezeigt werden. |
| Description | Längere Beschreibung der Datei. |
| Copyright | Urheberrechtshinweis für die Datei. |
| Alternative text | Alternativtext für Bilder. |
| Keywords | Vordefinierte Schlüsselwortkategorien. Eine mit **Erforderlich (mindestens eine Datei auswählen)** markierte Kategorie benötigt einen ausgewählten Wert. |
| Additional | Kurze zusätzliche Infozeile für die Datei. |
| Tags | Freie Tags für die Datei. Geben Sie einen Begriff ein und bestätigen Sie mit der Tabulatortaste; vorhandene Tags werden vorgeschlagen. |
| Sorting | Sortierwert innerhalb des Ordners. Dateien mit demselben Wert werden nach Namen sortiert. |
| Status | Schalter **Aktiv**, **Geschützter Download im Frontend**, **Öffentlich** und **Galeriedownload gestatten**. |
| Replace eponymous files | Wenn eine aktive Datei mit demselben Namen im Zielordner existiert, ersetzt der Upload deren Inhalt und behält Datei-ID und Link. |

Die Schalter funktionieren wie folgt:

- **Aktiv** macht die Datei in Listen sichtbar. Inaktive Dateien bleiben im Dateizentrum, werden aber nicht angeboten.
- **Öffentlich** zeigt die Datei in der öffentlichen Dateiliste und macht sie für andere Backend-Benutzer verfügbar.
- **Geschützter Download im Frontend** beschränkt Frontend-Downloads auf angemeldete Besucher.
- **Galeriedownload gestatten** markiert die Datei für die Download-Behandlung in Galerien.
- **Ersetze gleichnamige Dateien** ersetzt den Inhalt einer Datei mit demselben Namen, statt eine zweite Datei hinzuzufügen. Der alte Upload wird als ersetzte Datei markiert und erscheint nicht im Papierkorb. Ein Super-Admin entfernt ersetzte Dateien mit **System** → **Dateien final löschen**. Zwischengespeicherte Miniaturansichten der ersetzten Datei werden gelöscht.

## Keywords versus Tags {/* #keywords-versus-tags */}
Das Formular hat zwei Felder, die ähnlich aussehen, aber anders funktionieren:

| Feld | Art | Quelle |
| --- | --- | --- |
| **Schlüsselwörter** | Vordefinierte Kategorien, eine Auswahl pro Kategorie mit festen Schlüsseln | Definiert von einem Administrator unter **Einstellungen → Dateikategorien** |
| **Tag/Schlagwort** | Freie, kommagetrennte Begriffe | Pro Datei eingetippt, mit Vorschlägen aus vorhandenen Tags |

**Tag/Schlagwort** bieten Vorschläge aus dem gemeinsamen Kategorienpool: alle gespeicherten Tag-Namen außer `module_shop`-Einträgen, sodass Artikel-Schlüsselwörter, Datei-Tags, News-Tags und Kalender-Tags als Vorschläge erscheinen können. Jeder Eintrag speichert weiterhin seine eigene Liste: Datei-Tags werden als Kategorien vom Typ `file` gespeichert, Artikel-Schlüsselwörter als Typ `article`. Die **Suche** im Dateizentrum vergleicht Dateinamen, **Zusätzlich**, **Beschreibung** und **Schlüsselwörter**. Freie **Tag/Schlagwort** werden nicht durchsucht.

**Schlüsselwörter** sind strukturierte Metadaten: Eine mit **Zwingend** markierte Kategorie lehnt das Speichern ab, bis ein Schlüssel gewählt ist. Sie werden unter **Einstellungen → Dateikategorien** definiert. Siehe [Dateikategorien](../../administrator/file-categories/01-file-categories.md).

Der Schalter **Geschützter Download im Frontend** blendet Dateien für anonyme Besucher aus; siehe [Inhalt mit Frontend-Login schützen](../protect-content/01-protect-content.md).

Wenn die Website mehr als eine Sprache zulässt, zeigen die Metadatenfelder einen Tab pro Sprache. Der Tab **Standard** enthält die Standardsprache, und die anderen Tabs enthalten Übersetzungen von Titel, Beschreibung, Urheberrecht und Alternativtext.

## Upload-Beschränkungen {/* #upload-restrictions */}
:::note
Dateien namens `.htaccess`, `web.config`, `lighttpd.conf` oder `nginx.conf` sowie Namen, die mit einem Punkt beginnen, werden aus Sicherheitsgründen abgelehnt.
:::

:::note
Dateien ohne Erweiterung und Dateien mit einer Erweiterung außerhalb der erlaubten Upload-Liste werden mit einer Meldung abgelehnt, die die erlaubten Erweiterungen nennt.
:::

:::note
Die Upload-Größe ist durch das Server-Upload-Limit und durch die konfigurierte maximale Dateigröße begrenzt. Eine größere Datei wird mit einer Meldung abgelehnt, die die maximal erlaubte Größe nennt.
:::

:::warning
Wenn eine Datei mit demselben Namen im Zielordner existiert und **Ersetze gleichnamige Dateien** ausgeschaltet ist, wird der Upload mit einer Meldung abgelehnt, die die vorhandene Datei nennt.
:::

## Nächste Schritte {/* #next-steps */}
- Dateien und Ordner organisieren: [Dateizentrum](01-file-center.md).
- Viele Dateien gleichzeitig hochladen: [Mehrere Dateien hochladen](03-multiple-upload.md).
- Bilder in einem Artikel verwenden: [Bilder](../content-parts/09-images.md).
- Schlüsselwortkategorien definieren: [Dateikategorien](../../administrator/file-categories/01-file-categories.md).
- Dateien vor anonymen Besuchern verbergen: [Inhalt mit Frontend-Login schützen](../protect-content/01-protect-content.md).
