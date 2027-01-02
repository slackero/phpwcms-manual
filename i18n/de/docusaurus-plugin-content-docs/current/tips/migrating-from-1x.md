---
title: "Umstieg von phpwcms 1.x"
description: "Ordnen Sie alte phpwcms-1.x-Pfade, -Tags und -Funktionen phpwcms 2.x zu: Dateispeicherorte, veraltete Replacement Tags, Inline-PHP, Editor-Änderungen und Module."
sidebar_position: 6
---

# Umstieg von phpwcms 1.x

Die meisten alten Community-Tipps, Wiki-Seiten und Forenantworten beschreiben phpwcms 1.x. Bevor Sie einem davon folgen, prüfen Sie diese Seite: Pfade haben sich verschoben, einige Replacement Tags sind veraltet und Inline-PHP ist standardmäßig aus. Diese Seite ordnet die alte Welt phpwcms 2.x zu.

## Alter Pfad, neuer Pfad {/* #old-path-new-path */}
| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` für bestehende Layouts; neue Layouts verwenden ein Template-Set |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` und `content/images/` für Vorschaubilder | `content/images/` für generierte Bilder; `filearchive/` für hochgeladene Dateien |
| `content/tmp/`, `content/log/`, `content/cache/` | Privates Speicherverzeichnis: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Privates Speicherverzeichnis: `storage_path/form/` |
| `image_resized.php`-URLs | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (alte URLs werden bei der Ausgabe umgeschrieben) |
| Eigene Skripte in `config/phpwcms/` | Skripte in `template/inc_script/` aufbewahren; in `include/config/` gehören außer Konfigurationsdateien keine Dateien |

Die Migrationsanleitung im Repository behandelt das Upgrade von Datenbank und Dateien: [Updates](../administrator/updates/01-updates.md).

## Replacement Tags und Inline-PHP {/* #replacement-tags-and-inline-php */}
- **Veraltete Navigations- und Bild-Tags** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — werden nur gerendert, wenn `enable_deprecated` eingeschaltet ist. Schalten Sie es in der Produktion nicht ein. Ersetzen Sie sie durch `{NAV_LIST_UL}`, Content-Part-Templates und Bild-Content-Parts. Siehe [Replacement Tags](../integrator/replacement-tags/01-overview.md).
- **Alte Helferskripte** wie `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` und `[downloadx…]` sind Benutzerskripte aus dem Wiki. Ihre Funktionen sind integriert: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` und `[download=ID]`.
- **Inline-PHP in Inhalten** — `[PHP]…[/PHP]`, `{PHP:file}` und `{PHPVAR:…}` sind standardmäßig deaktiviert. Sie laufen nur, wenn sowohl `allow_cntPHP_rt = 1` als auch `enable_inline_php = true` in `conf.inc.php` gesetzt sind. `enable_inline_php` gewährt jedem, der Inhalte bearbeiten kann, volle PHP-Ausführung; aktivieren Sie es nie auf einer Website mit mehreren Redakteuren. Verwenden Sie stattdessen ein Content-Part-Template oder ein Frontend-Skript.
- **Externe Includes** — `{URL:…}` erfordert `enable_url_rptag = true`. Remote-Includes über `{PHP:…}` erfordern `allow_remote_URL = 1`. Beide sind standardmäßig aus.
- **Datums-Tags** — `{DATEX_…}` war ein Benutzerskript. Verwenden Sie die integrierten `{DATE:<format>}` und `{NOW:<format>}`.
- **Template-CSS-Bearbeitung im Backend** — Der Backend-CSS-Editor ist weg. Bearbeiten Sie CSS-Dateien in `template/inc_css/` oder im aktiven Template-Set und wählen Sie sie im Layout-Template aus.

## Editor-Änderungen {/* #editor-changes */}
- Der standardmäßige WYSIWYG-Editor ist **TinyMCE 8**. CKEditor 4 bleibt als veralteter Editor im Benutzerprofil wählbar. FCKeditor ist weg; alte FCK-Konfigurationstipps gelten nicht mehr.
- Der Datei- und Bildbrowser des Editors öffnet das phpwcms-Dateizentrum über `filebrowser.php` und `articlebrowser.php`. Der alte Einstellungsname `FCK_FileBrowser` steuert dies weiterhin.
- Nachfolgende leere Absätze und Zeilenumbrüche des Editors werden beim Speichern mit `wysiwyg_strip_trailing` entfernt.
- Der alte E-Mail-Formulargenerator ist veraltet. Verwenden Sie den aktuellen [Content Part Form](../editor/content-parts/25-form.md).

## Geänderte Konfigurationsschlüssel {/* #configuration-keys-that-changed */}
| Alter Schlüssel | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) und `library_path` |
| `compress_page` | Weg; Komprimierung durch den Webserver übernimmt gzip und Brotli |
| `gt_mod` und Graphical Text module | Weg; `{GT:…}` existiert nicht mehr |
| `phpmyadmin` | Weg; verwenden Sie das Datenbankwerkzeug Ihres Hosts |
| `cache_enabled`, `cache_timeout`, `phpwcms_cache`-Tabelle | Keine Seiten-Cache-Tabelle. `cache_timeout` sendet nur HTTP-Cache-Header. Siehe [Cache und Leistung](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` allein für Inline-PHP | Benötigt zusätzlich `enable_inline_php = true`; nicht empfohlen |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Lassen Sie `site` leer für automatische Erkennung; setzen Sie `trusted_hosts` für mehrere Domains |
| `conf.indexpage.inc.php` von Hand bearbeiten | Bearbeiten Sie die Ebene Home im Backend; die Datei ist ein Spiegel |
| `enable_deprecated = true` zum Wiederherstellen von Funktionen | Nicht aktivieren; auf die aktuellen Tags migrieren |

## Module und Add-ons {/* #modules-and-add-ons */}
Community-Module und Wiki-Add-ons aus der 1.x-Ära sind nicht mit 2.x kompatibel. Die mitgelieferten Module — Shop, Kalender, Newsletter, Werbung, Adressbuch, Glossar, SEO-Log, Statistik und Feed-Import — werden im Backend unter **Modules** konfiguriert; siehe [Administratormodule](../administrator/modules/index.md).

## Beispiele für Frontend-Skripte {/* #frontend-script-examples */}
Alte Wiki- und Forenausschnitte, die eine Datei in `include/inc_script/frontend_init/` oder `frontend_render/` legten, beschreiben noch immer die richtige Idee. In 2.x:

- Die Ordner sind `template/inc_script/frontend_init/` und `template/inc_script/frontend_render/`.
- Viele einst beliebte Ausschnitte werden jetzt als fertige Beispiele in den Unterordnern `disabled/` mitgeliefert. Prüfen Sie [Rezepte für Frontend-Skripte](frontend-scripts.md), bevor Sie Code portieren.
- MooTools und `initMootools()` existieren nicht mehr; Template-Sets bringen ihr eigenes Framework-JavaScript oder native `<details>`-Elemente mit.

## PHP-Anforderungen {/* #php-requirements */}
Jede phpwcms-Linie zielt auf eine PHP-Generation ab:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (aktuelle Entwicklung) | 8.5 oder neuer |
| 1.12.x (stabil) | 8.2 oder neuer |
| 1.9.x (legacy) | 7.4 oder neuer |

Ein Server mit älterem PHP kann 2.x nicht ausführen. Aktualisieren Sie zuerst PHP oder bleiben Sie auf der passenden Linie. Historische 1.x-Hinweise zu Upgrade-Fehlern mit PHP 5.5 oder 5.6 gelten nicht mehr.

## Was Sie gelernt haben {/* #what-you-learned */}
- Wohin 1.x-Dateien, Konfiguration und Template-Standardwerte umgezogen sind.
- Welche alten Replacement Tags und Helferskripte durch integrierte Funktionen ersetzt werden.
- Warum Inline-PHP und der veraltete Modus ausgeschaltet bleiben sollten.
- Welche Editor- und Moduländerungen beim Migrieren von Inhalten zählen.

## Nächste Schritte {/* #next-steps */}
- [Fehlerbehebung](troubleshooting.md)
- [Updates](../administrator/updates/01-updates.md)
- [Konfiguration und Umgebung](../getting-started/07-configuration.md)
