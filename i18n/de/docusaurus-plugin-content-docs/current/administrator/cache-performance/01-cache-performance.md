---
title: Cache und Leistung
description: Verstehen Sie, wie phpwcms Seiten ausliefert, was die Cache-Einstellungen steuern und welche Wartungsaktionen zwischengespeicherte Daten leeren.
sidebar_position: 1
---

# Cache und Leistung

phpwcms 2.x rendert jede Seite bei der Anfrage. In der Datenbank gibt es keine Tabelle für Full-Page-Cache und keine Tabelle `phpwcms_cache`. Die Cache-Einstellungen in **System → Konfiguration** steuern HTTP-Header und Timeouts, nicht gespeicherte Seitenkopien.

![Die Einstellungsgruppe Cache auf der Seite Configuration](/img/manual/de/cache-performance/01-cache.webp)

## Cache-Einstellungen {/* #cache-settings */}
Öffnen Sie **System → Konfiguration** und klappen Sie **Cache** auf:

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `cache_enabled` | `0` | Legacy-Schalter, der aus Kompatibilitätsgründen mit der Konfiguration beibehalten wird. Er aktiviert in 2.x kein Seiten-Caching. |
| `cache_timeout` | `0` | Bei einem Wert in Sekunden senden Seiten HTTP-Cache-Header mit diesem Höchstalter. `0` deaktiviert diese Header. |

Wenn `cache_timeout` gesetzt ist, sendet das Frontend bei jeder Seite die Header `Expires`, `Last-Modified`, `Cache-Control` und `Pragma`. Ein Wert von `0` sendet keinen davon.

Die Ausgabekomprimierung wird nicht von phpwcms behandelt. Der Webserver übernimmt die gzip- oder Brotli-Komprimierung.

## Daten-Caches {/* #data-caches */}
| Cache | Ort | Geleert oder neu erstellt |
| --- | --- | --- |
| Bild-Cache | Erzeugte Dateien im Bild-Cache-Verzeichnis | **System → Bildcache leeren**. Neue Größen werden bei der nächsten Anfrage neu erzeugt. |
| Struktur-Meta-Cache | Systemwerte in der Datenbank | Wird beim Seiten-Rendering automatisch neu erstellt. Keine manuelle Aktion nötig. |
| Sitemap-Cache | Sitemap-Datei im Cache-Ordner des privaten Speichers | Wird nach 12 Stunden neu erstellt oder sofort, wenn Sie die Datei löschen. |
| Bildkonvertierungs-Cache | Dateien im Bild-Cache-Verzeichnis | Wird mit dem Bild-Cache geleert. |

## Wartungsaktionen {/* #maintenance-actions */}
**System → Bildcache leeren** fragt nach einer Bestätigung und löscht jede erzeugte JPG-, PNG-, GIF-, SVG- und WebP-Datei im Bild-Cache-Verzeichnis. Die Aktion meldet die Anzahl der gelöschten Dateien. Quelldateien im Dateispeicher bleiben unberührt.

**System → Dateien final löschen** fragt nach einer Bestätigung und verarbeitet als gelöscht markierte Dateien. Je nach Einstellung `trash_delete_files` wird jede Datei entweder gelöscht oder in den Löschordner im Dateispeicher verschoben. Leeren Sie den Löschordner manuell.

## Lazy Loading {/* #lazy-loading */}
Die Einstellung `lazy_loading` in der Gruppe **Bilder & Medien** steuert, wie Bilder und Iframes geladen werden:

| Wert | Wirkung |
| --- | --- |
| `lazy` | Lädt Bilder, wenn sie in den sichtbaren Bereich gelangen. Dies ist der Standard- und empfohlene Wert. |
| `eager` | Lädt Bilder sofort. |
| `auto` | Überlässt die Entscheidung dem Browser. |

Templates platzieren den Lazy-Loading-Wert mit einem Replacement Tag im Bild-Markup.

## Leistungsschalter {/* #performance-switches */}
| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `version_check` | `1` | Prüft online auf neue phpwcms-Versionen. Auf Servern ohne Internetzugang auf `0` setzen. |
| `gd_memcheck_off` | `0` | Auf `1` setzen, um die PHP-Speichervorprüfung vor der GD-Bildskalierung zu überspringen. |
| `render_clean_html` | `0` | Kompatibilitätsschalter für die Behandlung von HTML-Kommentaren. |

## Debug-Schalter {/* #debug-switches */}
| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `db_errorlog` | `false` | Protokolliert Datenbankabfragen und -fehler. Nur während der Fehlerdiagnose aktivieren. |
| `log_404error` | `false` | Protokolliert 404-Treffer für den Weiterleitungseditor. |
| `disable_generator` | `false` | Entfernt das Generator-Meta-Tag und den Antwort-Header mit der Version. |
| `disable_processed_in` | `false` | Entfernt den Antwort-Header mit der Seitenverarbeitungszeit. |

Schalten Sie Debug-Schalter nach der Diagnose wieder aus. Der Whitelabel-Modus entfernt die Generator- und Verarbeitungszeit-Header unabhängig von diesen Einstellungen.

:::tip
- Nachdem Sie Bildeinstellungen geändert haben, leeren Sie den Bild-Cache. Andernfalls liefern alte Größen weiterhin die bisherigen Abmessungen und die bisherige Qualität.
- Das Bild-Cache-Verzeichnis wächst mit jeder neuen Kombination aus Größe, Zuschnitt, Qualität und Schärfung. Leeren Sie es nach größeren Inhaltsänderungen.
:::

:::note
- Frontend-Login-Bereiche starten Sitzungen pro Anfrage. Lassen Sie die Initialisierung von Frontend-Sitzungen ausgeschaltet, wenn kein Frontend-Login verwendet wird. Bot-User-Agents starten niemals Sitzungen.
- Das Löschen der Sitemap-Cache-Datei erzwingt eine neue Sitemap, nachdem Sie Inhalte veröffentlicht haben.
:::

## Siehe auch {/* #see-also */}
- [Bildverarbeitung](../image-processing/01-image-processing.md)
- [Dateispeicher](../file-storage/01-file-storage.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
