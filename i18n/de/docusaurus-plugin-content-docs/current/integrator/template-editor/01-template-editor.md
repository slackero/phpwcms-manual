---
title: Template-Editor
description: Layout-Templates im phpwcms-Backend bearbeiten, um Blocktexte, Template-Variablen, CSS, JavaScript, Tracking und Cookie-Einwilligung zu verwalten.
sidebar_position: 1
---

# Template-Editor

Der Template-Editor bearbeitet ein Layout-Template. Ein Layout-Template enthält das HTML-Gerüst und die Blocktexte, die alle Seiten umschließen, die es verwenden.

![Template-Editor im phpwcms-Backend](/img/manual/de/template-editor/01-editor.webp)

## Template-Editor öffnen {/* #open-the-template-editor */}
1. Öffnen Sie im Backend **Design** → **Vorlagen**.
2. Die Liste zeigt alle Layout-Templates.
3. Klicken Sie auf einen Templatenamen, um ihn zu bearbeiten, oder klicken Sie auf **Neu erstellen**, um ein Template hinzuzufügen.
4. Der Editor zeigt die Felder für das ausgewählte Layout-Template in vier Tabs: **Layout** (Grundeinstellungen), **Blöcke** (Blocktexte), **HTML Kopf** (Head-Markup und JavaScript-Bibliothek) und **Tracking & Cookie Consent** (Cookie-Einwilligungs-Templates und die Einwilligungssperre für Tracking-Codes). Die passenden Abschnitte unten folgen dieser Reihenfolge; die **Tracking**-Felder gehören zum Tab **Tracking & Cookie Consent** und sind neben den Einstellungen zur Cookie-Einwilligung dokumentiert.

## Grundeinstellungen {/* #base-settings */}
| Feld | Zweck |
| --- | --- |
| **Name** | Bezeichnung, die in der Template-Liste angezeigt wird |
| **Standard** | Wird für Strukturebenen ohne ausgewähltes Template verwendet |
| **Layout** | Seitenlayout, mit dem die Blöcke zusammengesetzt werden |
| **Vorlagensatz** | Fallback-Templates und Framework-Assets aus `template/sets/<slug>/` |
| **Als OnePage Vorlage behandeln** | Verlinkt alle Strukturebenen als `#<alias>`-Anker auf einer Seite |
| **Einstellungen** | Datei aus `template/inc_settings/template_default/`, die Template-Standardwerte überschreibt |
| **CSS Datei** | Mehrfachauswahl von Dateien aus `template/inc_css/`; jede Datei wird als Stylesheet-Link gerendert |
| **FE LoginURL** | Weiterleitungsziel für Ebenen nur für angemeldete Benutzer; `{SITE}` wird durch die Website-URL ersetzt |

Das Ändern des Seitenlayouts kann die verfügbaren Blöcke ändern. Der Editor zeigt eine Warnung und fragt nach Bestätigung, wenn Unterschiede bestehen, die Blöcke betreffen.

## Blöcke {/* #blocks */}
Der Editor zeigt eine Code-Textarea pro Block: Header, Main, Left, Right, Footer, den Fehlerblock und jeden eigenen Block, der im verknüpften Seitenlayout definiert ist.

Jeder Block bietet eine Dateiauswahl. Die Auswahl listet Dateien in `template/inc_cntpart/template-sections/<dir>/` auf, mit einem Verzeichnis pro Block wie `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` und `error/`. Wenn eine Datei ausgewählt wird, ersetzt ihr Inhalt den Inhalt der Textarea.

Der Fehlerblock versteht zwei Abschnitte:

| Abschnitt | Inhalt |
| --- | --- |
| `[404]…[/404]` | Wird angezeigt, wenn ein 404 erkannt wurde |
| `[404_ELSE]…[/404_ELSE]` | Wird angezeigt, wenn die Seite ohne Inhalt gerendert wird |

## Template-Variablen {/* #template-variables */}
Schreiben Sie Layout-Tags und Ausgabe-Tags für Content Parts in die Blocktexte. Die wichtigsten Block-Tags sind:

| Tag | Ausgabe |
| --- | --- |
| `{HEADER}` | Content Parts des Headers |
| `{LEFT}` | Content Parts des Left-Blocks |
| `{CONTENT}` | Gerenderter Artikel-Stack |
| `{RIGHT}` | Content Parts des Right-Blocks |
| `{FOOTER}` | Content Parts des Footers |
| `{<CUSTOMBLOCK>}` | Content Parts eines eigenen Blocks |

Die Blocktexte akzeptieren außerdem Navigations-Tags wie `{NAV_LIST_UL:…}`, Website-Tags wie `{SITE}` und `{TEMPLATE}`, Datums-Tags, Bedingungen und die Head-Injection-Kommentare. Eine vollständige Liste finden Sie unter [Layout-Tags](../layout-tags/01-layout-tags.md).

## HTML-Head und JavaScript {/* #html-head-and-javascript */}
| Feld | Zweck |
| --- | --- |
| **HTML Kopf** | Markup, das unverändert in den Seiten-Head ausgegeben wird, etwa Meta-Tags, Links und Skripte |
| **JS Bibliothek** | Basis-JavaScript-Bibliothek für das Template |
| **Immer laden** | Lädt die Basis-Bibliothek auf jeder Seite |
| **CDN benutzen** | Lädt die JavaScript-Bibliothek aus einem CDN, wenn verfügbar |
| **JS onload** | JavaScript-Aufrufe, die in den DOM-Ready-Block eingefügt werden |
| **Frontend.js laden (mehr aus historischen Gründen)** | Lädt immer `template/inc_js/frontend.js` |

Ein ungültiger Bibliothekswert fällt auf `jquery-3.8-migrate` zurück.

## Tracking {/* #tracking */}
Der Editor bietet Aktivierungsschalter und ID-Felder für Google Analytics mit gtag.js, Google Tag Manager und Matomo oder Piwik.

| Dienst | Erforderliche Werte |
| --- | --- |
| Google Analytics | Aktivierungsschalter, **Tracking-ID** (alter Platzhalter `UA-XXXXX-Y`), optionale Optionen für IP-Anonymisierung und Cookies |
| Google Tag Manager | Aktivierungsschalter und Container-ID |
| Matomo / Piwik | Aktivierungsschalter, Host-URL ohne Schema und Website-ID |

Tracking-Skripte werden nur gerendert, wenn eine passende ID gesetzt ist.

## Cookie-Einwilligung {/* #cookie-consent */}
Der Editor unterstützt zwei Einwilligungsvarianten. Sind beide aktiviert, hat Version 3 Vorrang.

| Gruppe | Einstellungen |
| --- | --- |
| Version 2 | Texte für Meldung, Schließen, Mehr und Link, Linkziel und Theme |
| Version 3 | Aktivierung, Neuladen bei Änderung, Button- und Modal-Texte, Theme, Modal-Layout und Texte pro Kategorie |

Die Kategorien von Version 3 sind General, Necessary, Functional, Analytics, Marketing, Social und More. Jede Kategorie hat ein Aktiv-Flag, einen Titel und eine Beschreibung. Übersetzungen werden aus `template/lib/cookieconsent3/lang/<lang>.json` geladen, mit englischem Fallback.

| Option | Zweck |
| --- | --- |
| **Tracking-Code ohne Consent nicht aktivieren** | Unterdrückt Tracking-Skripte, bis das Einwilligungs-Cookie mit dem konfigurierten Namen und Wert existiert. Das Rendern anderer Skripte bleibt unberührt. |

## Speichern, Kopieren und Löschen {/* #save-copy-and-delete */}
1. Klicken Sie auf **Vorlage speichern**, um das Layout-Template zu speichern.
2. Der Editor aktualisiert den Backend-Cache, sodass Listenansichten und Strukturformulare die Änderung sofort sehen.
3. Verwenden Sie **Vorlage kopieren**, um ein neues Template mit denselben Einstellungen anzulegen.
4. Löschen Sie ein Layout-Template in der Template-Liste.

Der Template-Editor führt beim Laden gespeicherte Werte mit aktuellen Standardwerten zusammen. Neue Optionen aus einem phpwcms-Update bleiben für alte Templates verfügbar.

## Verwandte Seiten {/* #related-pages */}
- [Template-System](../templates/01-template-system.md)
- [Seitenlayout](../templates/02-layout-templates.md)
- [Layout-Tags](../layout-tags/01-layout-tags.md)
