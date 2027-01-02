---
title: Konfiguration und Umgebung
description: "Erfahren Sie, wo phpwcms seine Konfiguration speichert, welche Dateien der Einrichtungsassistent anlegt und welche Umgebungseinstellungen für eine stabile Website wichtig sind."
sidebar_position: 3
---

# Konfiguration und Umgebung

Die meisten phpwcms-Einstellungen werden im Backend unter **System → Konfiguration** bearbeitet. Einige Dinge liegen stattdessen in Dateien: die generierte Konfigurationsdatei, die installationseigenen Template-Einstellungen, das private Speicherverzeichnis und die Webserver-Regeln. Diese Seite erklärt, wie diese Teile zusammenpassen.

## Was Sie tun werden {/* #what-you-will-do */}
- Verstehen, welche Konfigurationsdateien existieren und welche davon Ihnen gehören.
- Erfahren, was das private Speicherverzeichnis enthält.
- Die Serverumgebung und die Regeln zu ihrer Absicherung prüfen.
- Einstellungen finden, die nur in `conf.inc.php` existieren.

## Wo die Konfiguration liegt {/* #where-configuration-lives */}
| Ort | Was dort hineingehört | Wer es ändert |
| --- | --- | --- |
| **System → Konfiguration** | Alltägliche Einstellungen: Site-Werte, Pfade, Cache, Bilder, E-Mail, SEO und Redakteurs-Standardwerte | Administratoren im Backend |
| `include/config/conf.inc.php` | Die vollständige, vom Einrichtungsassistenten generierte Konfiguration. Sie hält jeden Wert aus dem Backend und zusätzliche Schalter ohne Backend-Feld | Einrichtungsassistent, danach bei Bedarf manuelle Bearbeitung |
| `include/config/dist.conf.inc.php` | Das mitgelieferte Template der Konfiguration; dokumentiert jeden Schlüssel und Standardwert | Nur phpwcms-Releases |
| `include/config/conf.template_default.inc.php` | Klassen, Markup und Datumsformate, die von Templates verwendet werden | Installationskopie; bearbeiten für eine site-weite Markup-Änderung |
| `include/config/conf.indexpage.inc.php` | Lesbare Kopie der Startseiten-Einstellungen | Wird vom Backend neu geschrieben; niemals von Hand bearbeiten |
| `include/config/feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php`, `iptc.inc.php` | Feed-Namen, benutzerdefinierte Sitemap-URLs und IPTC-Standardwerte | Direkt bearbeiten |
| Privater Speicher (`storage_path`) | Temporäre Dateien, Cache, Logs, Backups und hochgeladene Formulardateien | phpwcms zur Laufzeit |

Der Einrichtungsassistent schreibt `conf.inc.php` und legt die Installationsdateien aus ihren `dist.*`-Templates an. Das Update-Werkzeug überschreibt niemals `conf.inc.php` oder die installationseigenen Dateien in `include/config/`. Eine Datei, die Sie dort löschen, wird von Updates nicht neu erstellt.

:::tip
Behandeln Sie `include/config/conf.inc.php` als Site-Daten: Sichern Sie sie bei jedem Update und halten Sie sie aus der Versionsverwaltung heraus, wenn sie Datenbankpasswörter enthält.
:::

## Installationseigene Konfigurationsdateien {/* #installation-owned-configuration-files */}
Diese Dateien werden einmal vom Einrichtungsassistenten aus den daneben mitgelieferten `dist.*`-Templates angelegt. Bestehende Kopien werden niemals überschrieben, und Updates lassen sie unberührt.

- `conf.indexpage.inc.php` — Spiegel der Startseiten-Einstellungen. Sobald die Index-Strukturebene in der Datenbank existiert, ist das Backend die maßgebliche Quelle und schreibt diese Datei bei jedem Speichern neu.
- `conf.template_default.inc.php` — Template-Standardwerte wie Body-Klassen, Bild-Markup und Datumsformate. Sie gehört zur Installation und überlebt Updates.
- `feeds.ini.php` — Feed-Konfiguration.
- `sitemap.custom.ini` und `sitemap.custom.php` — benutzerdefinierte URLs und Einträge für die XML-Sitemap.

`iptc.inc.php` ist optional und wird nicht vom Assistenten erstellt. Kopieren Sie `include/config/dist.iptc.inc.php` selbst nach `include/config/iptc.inc.php`, wenn Sie IPTC-Metadaten-Standardwerte benötigen; die Laufzeit lädt nur genau diesen Namen.

Um Template-Standardwerte für ein einzelnes Layout oder eine einzelne Strukturebene zu ändern, bearbeiten Sie nicht die globale Datei. Verwenden Sie stattdessen eine Überschreibungsdatei. Das Site-Verzeichnis `template/inc_settings/template_default/` wird vor den Einstellungen des Template-Sets durchsucht, und Einstellungen pro Strukturebene werden im Feld **Einstellungen** der Strukturebene ausgewählt. Siehe [Template-Standardwerte](../integrator/templates/04-template-defaults.md) für die Ladereihenfolge, die Schlüssel und das Array `settings`.

## Privater Speicher {/* #private-storage */}
Das private Speicherverzeichnis liegt außerhalb des Dokumenten-Stammverzeichnisses. Sein Standardort ist `../phpwcms-storage` neben Ihrem Web-Verzeichnis; der Assistent erstellt diese Baumstruktur mit restriktiven Berechtigungen, und die mitgelieferten Server-Regeln blockieren den Web-Zugriff.

| Ordner | Verwendet für |
| --- | --- |
| `tmp/` | Temporäre Dateien, mPDF-Temporärdateien und Revisionsmarker wie `r565.checked.tmp` |
| `cache/` | Zwischengespeicherte Daten wie die XML-Sitemap-Datei |
| `log/` | Logdateien, einschließlich `phpwcms_db_error.log`, wenn Datenbank-Logging aktiviert ist |
| `backup/` | Datenbank-Dumps und Datei-Backups, die vom eingebauten Updater erstellt werden |
| `form/` | Dateien, die über Formulare hochgeladen wurden und nur über signierte Links bereitgestellt werden |

Ändern Sie den Ort unter **System → Konfiguration** im Abschnitt **Pfade** oder in `$phpwcms['storage_path']`. Das Verzeichnis muss außerhalb des Dokumenten-Stammverzeichnisses bleiben und für den PHP-Benutzer beschreibbar sein. Richten Sie es niemals auf `content/`.

:::warning
Alte Anleitungen für phpwcms 1.x erwähnen `content/tmp`, `content/log` und `content/cache`. Diese Pfade gehören zum 1.x-Layout. In 2.x liegt all das im privaten Speicherverzeichnis.
:::

## Grundlagen der Serverumgebung {/* #server-environment-basics */}
- **PHP 8.5 oder neuer** wird benötigt. Ältere Versionen werden von der 2.x-Reihe nicht unterstützt.
- **Datenbank:** MySQL 5.5+ oder MariaDB 10.4+ mit einer `utf8mb4`-Datenbank. Der Assistent erstellt eine fehlende Datenbank und setzt die Sortierung auf `utf8mb4_unicode_ci`.
- **Bild-Engine:** Imagick wird empfohlen. ImageMagick, GraphicsMagick, GD2 und NetPBM funktionieren als Alternativen. Wählen Sie die Engine unter **System → Konfiguration** im Abschnitt **Bilder & Medien**; eine Änderung erfordert das Leeren des Bild-Caches.
- **Speicherlimit:** Die GD2-Skalierung benötigt mehrere Bytes pro Pixel. Erhöhen Sie für große Uploads `memory_limit` oder wechseln Sie zu Imagick. Der Schalter `gd_memcheck_off` überspringt die Speicher-Vorprüfung; verwenden Sie ihn nur, wenn Sie wissen, dass der Server genug Speicher hat.
- **Sitzungen:** Die PHP-eigene Sitzungsverwaltung wird verwendet. Frontend-Sitzungen sind aus, es sei denn, Frontend-Login wird verwendet.
- **HTTPS:** Liefern Sie das Backend über HTTPS aus und halten Sie das URL-Schema der Site konsistent. Gemischte Schemata brechen Backend-Aktionen mit einem CSRF-Fehler.

## Webserver-Konfiguration {/* #web-server-configuration */}
Das Paket enthält passende Regelsätze für Apache (`_.htaccess`), Nginx (`nginx.conf`) und IIS (`web.config`). Sie erfüllen drei Aufgaben:

1. Sprechende URLs auf phpwcms umschreiben.
2. Den direkten Zugriff auf `include/`-Interna, Konfigurationsdateien, Dot-Dateien, private Template-Ordner (`tmpl/`, `custom/`, `module/`) und den privaten Speicherordner blockieren.
3. Die PHP-Ausführung in `content/`, `upload/`, `filearchive/`, `picture/` und `template/` verweigern, während die bewusst vorgesehenen Browser-Endpunkte erreichbar bleiben, etwa die Backend-Aktionsskripte und der Dienst für skalierte Bilder.

Behalten Sie die Ausnahmen für echte Verzeichnisse (`include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/`) in Ihren Rewrite-Regeln bei. Ohne sie brechen umgeschriebene URLs Backend-Aktionen und Assets.

Passen Sie für Nginx den Server-Block aus `nginx.conf` an; die entsprechenden Apache-Regeln liegen in `.htaccess`.

## Einstellungen, die nur in `conf.inc.php` liegen {/* #settings-that-live-only-in-confincphp */}
Viele Schalter haben kein Backend-Feld. Bearbeiten Sie sie in `include/config/conf.inc.php`; die Kommentare in `include/config/dist.conf.inc.php` beschreiben jeden Schlüssel und Standardwert. Die nützlichsten:

| Einstellung | Zweck |
| --- | --- |
| `site` | Site-URL. Leer lassen, um sie aus der Anfrage zu erkennen; festlegen für Proxys oder kanonische URLs. |
| `root` | Unterverzeichnisname, wenn phpwcms nicht im Dokumenten-Stammverzeichnis installiert ist. |
| `storage_path` | Ort des privaten Speicherverzeichnisses. |
| `trusted_hosts`, `trusted_proxies` | Kanonische Host-Namen und CIDR-Bereiche von Proxys oder CDNs, deren weitergeleitete Header vertrauenswürdig sind. |
| `login.php` | Name des Backend-Anmeldeskripts. Eine Umbenennung erfordert passende Server-Regeln. |
| `set_article_active`, `set_category_active`, `set_news_active` | `0` legt neue Artikel, Strukturebenen oder News-Einträge zuerst verborgen an, was das Entwerfen sicherer macht. |
| `frontend_edit` | `1` fügt für angemeldete Benutzer direkte Bearbeitungslinks ins Backend ein. |
| `render_device` | `1` aktiviert Geräte-Bedingungen wie `<!--if:mobile-->…<!--/if-->` in Templates. |
| `js_in_body` | `1` verschiebt Script-Tags unmittelbar vor `</body>`. |
| `preserve_image_name` | Behält den ursprünglichen Dateinamen für skalierte Bilddateien bei. |
| `responsive` | `1` hält Bilder in der angeforderten Breite, statt sie auf die Breite der Inhaltsspalte zu begrenzen. |
| `reserved_alias`, `force301_id2alias`, `force301_2struct`, `canonical_off` | Alias-Schutz, kanonische Weiterleitungen und Verhalten des Canonical-Tags. Siehe [SEO-Einstellungen](../administrator/seo-settings/01-seo-settings.md). |
| `log_404error`, `db_errorlog` | Protokolliert 404-Treffer für den Weiterleitungs-Editor und protokolliert Datenbankabfragen und -fehler in den privaten Log-Ordner. Schalten Sie beides nach der Diagnose aus. |
| `parse_html_mode` | Steuert, wann die Text-Markup-Schicht und benutzerdefinierte Replacement-Paare laufen: `before` (Standard), `after` oder `before+after`. |
| `enable_GDPR` | Anonymisiert gespeicherte IP-Adressen und unterstützt die Einwilligungsverwaltung. Standardmäßig aktiviert. |
| `SMTP_*` | Mail-Transport, einschließlich OAuth2 für Microsoft 365 und Google. Bevorzugen Sie die Gruppe **E-Mail** unter **System → Konfiguration**; siehe [Administrator-Tipps und Fehlerbehebung](../tips/administrator-tips.md). |

### Frontend-Bearbeitungsmodus {/* #frontend-edit-mode */}
Mit `frontend_edit = 1` in `conf.inc.php` fügt phpwcms kleine Bearbeitungslinks im Frontend hinzu, während ein Backend-Benutzer im selben Browser angemeldet ist. Der Link trägt ein CSRF-Token und öffnet die passende Backend-Seite in einem neuen Fenster (`target="backend"`).

- Administratoren (Modus 2) erhalten Links zum Artikel, zu seiner Zusammenfassung, zur Strukturebene, zu jedem Content Part, zu News-Einträgen und zu Modul-Content-Parts.
- Redakteure (Modus 1) erhalten dieselben Linktypen, aber Content-Part- und Modul-Links erscheinen nur für Artikel, die ihnen gehören.
- Anonyme Besucher und Browser ohne Backend-Sitzung sehen keine Bearbeitungslinks, auch wenn der Schalter aktiv ist.

Die Links verwenden die Klassen `fe-link fe-<type>` und laden `frontend_edit.css` sowie ein FontAwesome-Stylesheet in die Seite. Schalten Sie den Schalter für Produktions-Sites aus, wenn Redakteure die Links nicht benötigen.

:::caution
Aktivieren Sie `enable_deprecated`, `allow_cntPHP_rt` oder `enable_inline_php` nicht leichtfertig. Veraltete Tags sind entfernte Funktionen, und Inline-PHP gewährt jedem, der Inhalte bearbeiten kann, volle PHP-Ausführung. Siehe [Umzug von phpwcms 1.x](../tips/migrating-from-1x.md).
:::

## `conf.inc.php` sicher bearbeiten {/* #editing-confincphp-safely */}
1. Laden Sie eine Kopie der Datei herunter, bevor Sie sie ändern.
2. Speichern Sie als reines UTF-8 ohne Byte Order Mark (BOM). Die Datei muss mit `<?php` beginnen; keine Leerzeile und kein Leerzeichen davor.
3. Halten Sie die PHP-Syntax gültig; ein Syntaxfehler erzeugt eine leere Seite. Aktivieren Sie die Fehleranzeige nur vorübergehend zur Diagnose: siehe [Fehlerbehebung](../tips/troubleshooting.md).
4. Laden Sie die Datei hoch und laden Sie das Backend oder Frontend neu.
5. Entfernen Sie danach temporäre Debug-Zeilen und bewahren Sie das Backup mit den Site-Daten auf, nicht im Web-Root.

:::note
Die meisten Einstellungen können im Backend geändert werden. Verwenden Sie zuerst **System → Konfiguration** und bearbeiten Sie die Datei nur für Schlüssel ohne Feld. Backend-Änderungen werden ebenfalls in `conf.inc.php` gespeichert, daher halten Sie Ihr Backup aktuell, bevor Sie die Datei von Hand bearbeiten.
:::

## Was Sie gelernt haben {/* #what-you-learned */}
- Welche Konfigurationsdateien existieren, wer sie schreibt und welche Updates überleben.
- Was das private Speicherverzeichnis enthält und wo es liegt.
- Welche Serveranforderungen wichtig sind und welche Regeln die Installation schützen.
- Welche Einstellungen weiterhin das Bearbeiten von `conf.inc.php` erfordern.

## Nächste Schritte {/* #next-steps */}
- [Verzeichnisstruktur](08-directory-structure.md) — das vollständige Dateilayout einer Installation.
- [Admin-Panel](../administrator/admin-panel/01-admin-panel.md) — Konfigurationsgruppen im Backend.
- [Am Backend anmelden](02-login.md) — erste Anmeldung nach der Einrichtung.
