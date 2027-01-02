---
title: Bildverarbeitung
description: Konfigurieren Sie Grafik-Engine, Bildqualität, WebP-Ausgabe und Medien-Erweiterungen in phpwcms.
sidebar_position: 1
---

# Bildverarbeitung

phpwcms erzeugt verkleinerte und zugeschnittene Bilder bei Bedarf aus den hochgeladenen Originalen. Grafik-Engine und Ausgabequalität sind Konfigurationseinstellungen. Bearbeiten Sie sie in **System → Konfiguration** in der Gruppe **Bilder & Medien**.

![Die Einstellungsgruppe Images & media auf der Seite Configuration](/img/manual/de/image-processing/01-images-media.webp)

## Grundeinstellungen {/* #core-settings */}
Öffnen Sie **System → Konfiguration** und klappen Sie **Bilder & Medien** auf:

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `image_library` | `GD2` | Grafik-Engine. Aus der Optionsliste auswählen. |
| `library_path` | leer | Binärverzeichnis für Kommandozeilen-Engines wie ImageMagick, GraphicsMagick oder NetPBM. Für GD2 oder Imagick nicht erforderlich. |
| `jpg_quality` | `85` | JPEG-Ausgabequalität von 25 bis 100. |
| `webp_enable` | `1` | Liefert verkleinerte Bilder als WebP aus, wenn der Browser dies unterstützt. Die Originaldatei bleibt unverändert. |
| `webp_quality` | `85` | WebP-Ausgabequalität. |
| `resize_animated_gif` | `true` | Skaliert Frames animierter GIFs. Dies kann Dateien größer machen. |
| `sharpen_level` | `1` | Schärfung von 0 (aus) bis 5 (extra scharf). Gilt nur für ImageMagick, GraphicsMagick und Imagick. GD2 ignoriert sie. |
| `imgext_disabled` | leer | Kommagetrennte Bildtypen, die von der Verarbeitung ausgeschlossen werden, zum Beispiel `pdf,ps`. |
| `multimedia_ext` | Liste | Kommagetrennte Datei-Erweiterungen, die der Dateibrowser als Multimedia-Einträge behandelt. |

Ändern Sie die Werte und klicken Sie auf **Werte speichern**.

## Grafik-Engines {/* #graphics-engines */}
| Engine | Voraussetzung | Hinweise |
| --- | --- | --- |
| `GD2` | PHP-Erweiterung GD | Standard. Verarbeitet JPG, GIF, PNG, WebP und AVIF, wenn GD AVIF unterstützt. Keine Schärfung. Kann TIFF-, PSD-, PDF-, EPS- oder AI-Quellen nicht lesen. |
| `Imagick` | PHP-Erweiterung Imagick | Empfohlen, wenn installiert. Verarbeitet alle gängigen Formate. |
| `ImageMagick` | Kommandozeilenwerkzeug ImageMagick | Setzen Sie `library_path` auf das Binärverzeichnis. |
| `GraphicsMagick` oder `GM` | Kommandozeilenwerkzeug GraphicsMagick | Setzen Sie `library_path` auf das Binärverzeichnis. |
| `NetPBM` | Kommandozeilenwerkzeuge NetPBM | Setzen Sie `library_path` auf das Binärverzeichnis. |

Imagick wird am meisten empfohlen, danach folgen ImageMagick, GraphicsMagick und GD2.

## Unterstützung von Quellformaten {/* #source-format-support */}
| Quelle | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Unterstützt | Unterstützt |
| TIFF, PSD, BMP, TGA, ICO und ähnliche | Nicht unterstützt | In JPG umgewandelt |
| EPS, PS, AI, PDF | Nicht unterstützt | Als PNG gerendert. Erfordert Ghostscript und eine Richtlinie, die Lesezugriff erlaubt. |

Fügen Sie eine Erweiterung zu `imgext_disabled` hinzu, wenn diese Quelltypen nicht als Bilder verarbeitet werden sollen.

## Neue Bildeinstellungen übernehmen {/* #apply-new-image-settings */}
1. Öffnen Sie **System → Konfiguration** und ändern Sie die Werte unter **Bilder & Medien**.
2. Klicken Sie auf **Werte speichern**.
3. Öffnen Sie **System → Bildcache leeren**.
4. Bestätigen Sie den Dialog.

Das Leeren löscht nur erzeugte verkleinerte und zugeschnittene Dateien. Hochgeladene Originale bleiben im Dateispeicher. Neue Größen werden bei der nächsten Anfrage erzeugt.

## Bildaliasse {/* #image-aliases */}
**Einstellungen → Bilder Alias** listet Bilddateien ohne Alias auf. Verwenden Sie es, um Aliasse in Stapeln aus den Dateinamen zu erzeugen, optional mit einem Präfix. Aliasse bleiben pro Datei im Dateizentrum bearbeitbar.

:::note
- Das PHP-Speicherlimit beeinflusst die Skalierung mit GD2. Erhöhen Sie es, wenn große Bilder nicht verarbeitet werden können.
- `imgext_disabled` ist eine Liste von Datei-Erweiterungen. Trennen Sie Werte mit Kommas und fügen Sie keine Leerzeichen hinzu.
- Kommandozeilen-Engines benötigen eine konfigurierte `library_path`, die auf das Verzeichnis mit den Binärdateien zeigt.
:::

:::tip
- Wenn Farben mit Engines auf ImageMagick-Basis falsch aussehen, versuchen Sie, den Farbraum des Bildes auf SRGB umzustellen.
- Der Bild-Cache speichert eine Datei pro Kombination aus Größe, Zuschnitt, Qualität, Schärfung und Farbraum. Das Ändern eines Werts aktualisiert bestehende Cache-Dateien erst, wenn Sie den Cache leeren.
:::

## Siehe auch {/* #see-also */}
- [Dateispeicher](../file-storage/01-file-storage.md)
- [Cache und Leistung](../cache-performance/01-cache-performance.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
