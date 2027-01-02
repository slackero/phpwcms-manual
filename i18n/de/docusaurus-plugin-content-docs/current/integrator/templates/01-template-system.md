---
title: Template-System
description: Erfahren Sie, wie phpwcms Frontend-Seiten aus Layout-Templates, Seitenlayouts, Template-Sets und Content-Part-Templates zusammensetzt.
sidebar_position: 1
---

# Template-System

phpwcms trennt Seitenlayout und Inhalt. Jede Frontend-Seite wird aus einem Layout-Template, einem Seitenlayout und den Templates der Content Parts auf der Seite zusammengesetzt.

![Template-Übersicht im phpwcms-Backend](/img/manual/de/template-system/01-templates.webp)

## Bausteine {/* #building-blocks */}
| Baustein | Zweck | Verwaltet in |
| --- | --- | --- |
| Layout-Template | Enthält das HTML-Gerüst, Blocktexte, CSS, JavaScript und Tracking-Einstellungen | **Design** → **Vorlagen** |
| Seitenlayout | Legt fest, wie Blöcke zusammengesetzt werden und wie breit oder gestaltet jeder Block ist | **Design** → **Seitenlayout** |
| Template-Set | Stellt Fallback-Templates und Framework-CSS/JS für ein gesamtes Layout-Template bereit | **Vorlagensatz**-Auswahl im Layout-Template |
| Content-Part-Template | Steuert das Markup eines Content Parts | Template-Auswahl im Content-Part-Dialog |

Sowohl ein Layout-Template als auch ein Seitenlayout sind erforderlich. Existiert kein Seitenlayout, kann das Frontend die Seite nicht zusammensetzen.

## So wird eine Seite zusammengesetzt {/* #how-a-page-is-assembled */}
1. Die Strukturebene öffnet einen Artikel.
2. Das Layout-Template liefert die Blocktexte für Header, Main, Left, Right, Footer, eigene Blöcke und den Fehlerblock.
3. Die Blocktexte enthalten Layout-Tags wie `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` und `{FOOTER}`.
4. Content Parts, die einem Block zugewiesen sind, landen am passenden Tag.
5. Jeder Content Part wird über sein ausgewähltes Content-Part-Template gerendert.
6. Das Seitenlayout bestimmt den Render-Modus und die Blockabmessungen um die Blocktexte herum.

Die Blockzuweisung von Content Parts verwendet die Blockauswahl im Content-Part-Dialog. Die reservierten Namen `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` und `SYSTEM` können nicht als Namen eigener Blöcke verwendet werden.

## Layout-Template und Seitenlayout {/* #layout-template-and-page-layout */}
Das Layout-Template enthält bearbeitbare Blocktexte. Sie schreiben die HTML-Head-Erweiterungen und den Inhalt der Blöcke Header, Main, Left, Right, Footer und Fehler im Template-Editor.

Das Seitenlayout enthält die Regeln für das Zusammensetzen. Es wählt die Darstellung Custom, Table oder Div und speichert Breiten, Farben, Hintergründe und Klassen pro Block. Im Render-Modus Custom werden Blocktexte unverändert ausgegeben. In den Modi Table und Div umschließt das Seitenlayout die Blöcke mit einer festen Spaltenstruktur.

## Wo Templates liegen {/* #where-templates-live */}
Alle Templates liegen im Verzeichnis `template/` der Installation:

| Ort | Inhalt |
| --- | --- |
| `template/sets/<slug>/` | Eigenständige Template-Sets mit `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` und optional `module/` |
| `template/inc_cntpart/<type>/` | Content-Part-Templates der Installation; Dateien hier haben Vorrang vor Set-Dateien |
| `template/inc_settings/template_default/` | Overwrite-Dateien für Template-Standardwerte |
| `template/inc_cntpart/template-sections/` | Textdateien, die Blocktexte im Layout-Template ersetzen können |
| `template/inc_css/` | Stylesheets, die im Layout-Template auswählbar sind |
| `template/inc_js/` | installationsspezifische Frontend-Skripte |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Frontend-Hook-Skripte |
| `template/lib/` | Gebündelte Bibliotheken für Template-Markup |

Installationsverzeichnisse wie `template/inc_cntpart/` und `template/inc_settings/template_default/` bleiben außerhalb der Template-Sets. Ihre Anpassungen überstehen Set-Updates.

## Template-Sets und Fallbacks {/* #template-sets-and-fallbacks */}
Jedes Layout-Template wählt ein Template-Set. Das Set liefert Framework-Assets und Fallback-Templates für Content Parts, die kein ausdrückliches Template haben.

Die Fallback-Reihenfolge für ein Content-Part-Template ist:

1. Das ausgewählte Template: Ein Set-qualifizierter Name `<set>:<name>` wird zu `custom/cntpart/<type>/<name>` dieses Sets aufgelöst. Ein nicht qualifizierter Name wird zu `template/inc_cntpart/<type>/<name>` aufgelöst, dann zu `custom/cntpart/<type>/<name>` des aktiven Sets.
2. Der Fallback des aktiven Sets `custom/tmpl/<name>.tmpl`, dann `tmpl/<name>.tmpl`.
3. Der Fallback des Legacy-Sets `sets/legacy/custom/tmpl/<name>.tmpl`, dann `sets/legacy/tmpl/<name>.tmpl`.
4. Das eingebaute minimale Markup des Renderers, wenn eines existiert.

Hat eine Strukturebene kein Layout-Template zugewiesen, wird das als Standard markierte Template verwendet. Verweist das Layout-Template auf kein Seitenlayout, wird das als Standard markierte Seitenlayout verwendet.

## Standard-Template-Set {/* #default-template-set */}
Das Standard-Set ist `bootstrap-5`. Es bündelt Bootstrap 5 und Bootstrap Icons und liefert Fallback-Templates für alle Content Parts.

Das Set `legacy` enthält die ursprünglichen Fallback-Templates ohne Framework-Assets. Bestehende Layout-Templates ohne ausgewähltes Set werden zu `legacy` aufgelöst.

Neuinstallationen erstellen Layout-Templates während des Setups aus den Seitenlayout-Presets der ausgewählten Sets. Die Presets `Full width`, `Left sidebar` und `Right sidebar` decken die üblichen Layouts ab.

## Zuordnung einer Seite prüfen {/* #check-the-assignment-of-a-page */}
1. Öffnen Sie **Design** → **Seitenlayout** und prüfen Sie, ob ein Standard-Seitenlayout existiert.
2. Öffnen Sie **Design** → **Vorlagen** und wählen Sie das Layout-Template aus.
3. Prüfen Sie die Felder **Layout** und **Vorlagensatz**.
4. Öffnen Sie die Strukturebene und prüfen Sie das ausgewählte Template.
5. Öffnen Sie einen Artikel und prüfen Sie Block und Template jedes Content Parts.

## Verwandte Seiten {/* #related-pages */}
- [Seitenlayout](02-layout-templates.md)
- [Template-Sets](03-template-sets.md)
- [Template-Standardwerte](04-template-defaults.md) — `$template_default`, Overwrite-Dateien und das Array settings
- [Template-Editor](../template-editor/01-template-editor.md)
- [Layout-Tags](../layout-tags/01-layout-tags.md)
