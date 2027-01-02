---
title: Frontend-Skripte
description: Eigenes PHP bei jedem Seiten-Render mit Frontend-Init-Skripten, Frontend-Render-Skripten und Content-Part-Triggern ausführen.
sidebar_position: 1
---

# Frontend-Skripte

Mit Frontend-Skripten führen Sie eigenes PHP bei jedem Render einer Frontend-Seite aus, ohne Kern-Dateien zu bearbeiten. Zwei Hook-Verzeichnisse decken den Lebenszyklus der Seite ab: Init-Skripte laufen früh, Render-Skripte laufen gegen Ende.

## Skriptverzeichnisse {/* #script-directories */}
| Verzeichnis | Läuft | Konfigurationsschalter |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | Nach dem Laden von Template und Seitenlayout, vor dem Rendern des Artikels | `allow_ext_init`, standardmäßig aktiviert |
| `template/inc_script/frontend_render/` | Nach der Replacement-Kaskade, vor dem abschließenden Geräte-Render-Durchlauf | `allow_ext_render`, standardmäßig aktiviert |

Legen Sie Ihre Skriptdateien direkt in einem der beiden Verzeichnisse ab. Beide Verzeichnisse enthalten eine `.htaccess`-Datei, die direkten HTTP-Zugriff sperrt.

Mitgelieferte Beispiele liegen im Unterverzeichnis `disabled/`. Verschieben Sie eine Beispieldatei eine Ebene nach oben, um sie zu aktivieren.

## Ausführungsreihenfolge {/* #execution-order */}
1. phpwcms lädt Konfiguration, Template und Seitenlayout.
2. Skripte in `template/inc_script/frontend_init/` werden geladen.
3. Aktive Module fügen ihre Modul-Init-Skripte hinzu.
4. Der Artikel und seine Content Parts werden gerendert.
5. Die Replacement-Tag-Kaskade verarbeitet die Seite.
6. Skripte in `template/inc_script/frontend_render/` werden geladen.
7. Aktive Module fügen ihre Modul-Render-Skripte hinzu.
8. Der abschließende Geräte-Render-Durchlauf läuft.

Dateien werden einmal pro Anfrage in alphabetischer Reihenfolge nach Dateinamen geladen. Unterverzeichnisse werden ignoriert. Nur Dateien mit der Endung `.php` werden geladen. Andere Dateien im Verzeichnis bleiben als Daten verfügbar.

## Init-Skripte {/* #init-scripts */}
Init-Skripte laufen, bevor Seiten-Markup vorhanden ist. Der Seitenkontext ist bereit: Konfiguration, Strukturdaten, Breadcrumb-Ebenen, Template-Einstellungen, Seitenlayout und Template-Standardwerte.

Typische Verwendungen:

- Besucher anhand der Strukturebene oder Domain umleiten.
- Frontend-Sprachauswahl und Weiterleitungen behandeln.
- Die Body-ID aus der ersten Strukturebene setzen.
- Den Frontend-Benutzerkontext für den Login-Content-Part vorbereiten.
- Content-Part-Trigger-Callbacks registrieren.

Mitgelieferte Beispiele umfassen ein Skript für Sprachweiterleitungen, ein Domain-Prüfskript, ein Skript zum Einfügen der Body-ID und das Init-Skript für den Frontend-Login.

## Render-Skripte {/* #render-scripts */}
Render-Skripte erhalten das fast fertige Seiten-Markup im Content-Eintrag `all` und ändern es direkt. Sie erhalten außerdem den gerenderten Inhalt, Konfiguration, Template-Einstellungen, Seitenlayout und Template-Standardwerte.

Typische Verwendungen:

- Eigene Platzhalter `{MYTAG}` im Seiten-Markup ersetzen.
- Links oder Shortcodes nach dem Rendern aller Content Parts umschreiben.
- Generiertes Markup zur Seite hinzufügen.
- Eigene Replacement Tags für einen späteren Parsing-Durchlauf registrieren (erfordert `parse_html_mode` auf `after` oder `before+after`).
- Skripte oder Styles in den Seiten-Head einfügen.

Render-Skripte laufen vor dem abschließenden Geräte-Durchlauf und vor dem Einfügen von Meta- und OpenGraph-Daten. Markup, das sie schreiben, durchläuft noch die verbleibenden Parsing-Schritte.

## Eigene Replacement Tags in Render-Skripten {/* #custom-replacement-tags-in-render-scripts */}
Ein Render-Skript kann eigene globale Replacement Tags im Content-Eintrag `globalRT` registrieren. phpwcms ersetzt diese Tags im Durchlauf von `html_parser()`, der auch `globalRT` verarbeitet. Mit dem Standardwert `before` für `parse_html_mode` läuft dieser Durchlauf vor den Render-Skripten, sodass von einem Render-Skript registrierte Tags nicht ersetzt werden. Setzen Sie `parse_html_mode` auf `after` oder `before+after`, damit der Durchlauf nach den Render-Skripten läuft, oder ersetzen Sie die Platzhalter direkt in `$content['all']`.

## Content-Part-Trigger {/* #content-part-triggers */}
Init- und Render-Skripte können mit der Trigger-Registrierungsfunktion einen Content-Part-Trigger-Callback registrieren. phpwcms ruft jeden registrierten Callback für jeden gerenderten Content Part auf und übergibt das Content-Part-Markup sowie dessen Datenbankdatensatz.

Verwenden Sie einen Content-Part-Trigger, wenn ein Platzhalter Werte aus dem Content-Part-Datensatz benötigt, etwa ein Erstellungsdatum oder einen Wert eines eigenen Felds. Das Glossar-Modul verwendet ein Render-Skript, um Glossar-Shortcodes durch Abkürzungs-Markup zu ersetzen.

## Modulskripte {/* #module-scripts */}
Module registrieren Hook-Skripte in ihrer Modul-Standarddatei. phpwcms sammelt die Skripte aller aktiven Module und bindet sie direkt nach den Skripten des Template-Verzeichnisses ein.

| Flag | Modulskript |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Modul-Render-Skripte folgen denselben Regeln und verwenden dieselben Globals wie Skripte in `template/inc_script/frontend_render/`.

## Verfügbare Daten {/* #available-data */}
| Variable | Verfügbar in | Typische Verwendung |
| --- | --- | --- |
| `$phpwcms` | Beide | Konfigurationswerte und User-Agent-Daten |
| `$content` | Beide | Strukturdaten, Hauptinhalt, Artikel, Content-Blöcke |
| `$content['all']` | Nur Render | Vollständiges Seiten-Markup |
| `$content['globalRT']` | Nur Render | Eigene Replacement Tags, nur ersetzt, wenn `parse_html_mode` `after` enthält |
| `$template_default` | Beide | Klassen, Attribute und Einstellungs-Arrays |
| `$block` | Beide | Einstellungen des Layout-Templates und eigene Head-Einträge |
| `$pagelayout` | Beide | Werte des Seitenlayouts |

Die Helfer zum Aufbau des Heads funktionieren in beiden Ebenen: Meta-Tags, Inline-JavaScript, DOM-Ready-Skripte, Bibliotheksinitialisierung und direkte Einträge im Array für eigene Head-Einträge. Eigene Head-Einträge mit Schlüsseln, die mit `head_` beginnen, bleiben im Seiten-Head, auch wenn Skripte in den Body verschoben werden.

## Sicherheit {/* #security */}
1. Jedes Skript muss am Anfang prüfen, dass `PHPWCMS_ROOT` definiert ist, und andernfalls abbrechen.
2. Behandeln Sie beide Verzeichnisse als ausgelieferten Code, nicht als Medienspeicher. Skripte laufen mit vollen Anfragerechten und können Sitzungen lesen oder Antworten umleiten.
3. Deaktivieren Sie eine Ebene, indem Sie ihren Konfigurationsschalter auf `0` setzen.

Beide Ebenen sind aus, wenn ihr Schalter deaktiviert ist. Eine gehärtete öffentliche Installation kann ohne sie laufen.

## Wann Frontend-Skripte verwenden {/* #when-to-use-frontend-scripts */}
| Bedarf | Verwendung |
| --- | --- |
| Vor dem Rendern umleiten oder Kontext setzen | `frontend_init` |
| Endgültiges Seiten-Markup ändern | `frontend_render` |
| Ein globales Replacement Tag hinzufügen | `frontend_render` mit `globalRT` (erfordert `parse_html_mode` `after` oder `before+after`) |
| Content-Part-Werte aus dem Datenbankdatensatz hinzufügen | Content-Part-Trigger |
| Das Verhalten eines Moduls erweitern | Modul-Init- oder Render-Skript |

Verwenden Sie zuerst ein Content-Part-Template oder ein Layout-Tag. Fügen Sie ein Frontend-Skript nur hinzu, wenn das Template-System die Änderung nicht ausdrücken kann.

## Verwandte Seiten {/* #related-pages */}
- [Layout-Tags](../layout-tags/01-layout-tags.md)
- [Template-System](../templates/01-template-system.md)
