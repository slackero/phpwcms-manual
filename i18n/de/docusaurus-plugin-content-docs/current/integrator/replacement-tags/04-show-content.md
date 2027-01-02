---
title: SHOW_CONTENT
description: Bettet Artikelzusammenfassungen oder gerenderte Content Parts aus anderen Artikeln in die aktuelle Seite ein.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` holt gerenderten Inhalt in die aktuelle Seite: ganze Zusammenfassungs-Teaser von Artikeln (`AS*`-Modi) oder die Ausgabe einzelner Content Parts (`CP*`-Modi). Es wird einmal pro zusammengesetzter Seite ausgewertet, daher kann der eingebettete Inhalt kein weiteres `{SHOW_CONTENT}` enthalten.

## Syntax {/* #syntax */}
```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` wählt aus, was abgerufen und wie sortiert wird; die übrigen kommagetrennten Werte sind Artikel-IDs (für `AS*`) oder Content-Part-IDs (für `CP*`).

## Parameter {/* #parameters */}
| # | Parameter | Standard | Beschreibung |
| - | --------- | ------- | ----------- |
| 1 | Modus, optional `\|count` oder `\|template` | — | Modus aus den Tabellen unten; der Teil vor dem ersten Komma kann in `AS`-Modi `\|count` und/oder `\|template` tragen. |
| 2…n | ID-Liste | — | Artikel-IDs (`AS*`) oder Content-Part-IDs (`CP*`). Nicht-numerische Einträge werden verworfen; nur numerische IDs größer als 0 werden geladen. |

Die Suffixe `|count` und `|template` gelten für `AS`-Modi: `AS|10` begrenzt die Ausgabe auf 10 Artikel, `AS|10|custom.tmpl` nennt zusätzlich ein Listen-Template, `AS|custom.tmpl` nennt nur das Template. Ein Templatename wird akzeptiert, wenn ein Listen-Template mit diesem Namen im aktiven Template-Set oder in eigenen Templates existiert, oder wenn er wörtlich `default` ist.

## AS-Modi — Artikelzusammenfassungen {/* #as-modes--article-summaries */}
`AS` gibt Artikelzusammenfassungen zurück, die über ein Listen-Template gerendert werden. Sortiersuffixe (`L` = Live-Datum, `K` = Kill-Datum, `C` = Änderungsdatum, `R` = zufällig, `T` = Schlüsselwort):

| Modus | Sortierung | Hinweis |
| ---- | ---- | ---- |
| `AS` | keine ausdrückliche Sortierung, Reihenfolge der angegebenen IDs | |
| `AS*P` (`P` an einen Basismodus anhängen) | wie der Basismodus | stellt die Artikelpriorität vor die Sortierspalte |
| `ASL` / `ASLD` | Live-Datum aufsteigend / absteigend | Live-Datum |
| `ASK` / `ASKD` | Kill-Datum aufsteigend / absteigend | Kill-Datum |
| `ASC` / `ASCD` | Änderungsdatum aufsteigend / absteigend | Änderungsdatum |
| `AST` / `ASTD` | Schlüsselwort aufsteigend / absteigend | Schlüsselwort |
| `ASR` | zufällig | zufällig |

### AS-Auswahloptionen {/* #as-selection-options */}
Statt einer ID-Liste kann der zweite Parameter ein Schlüsselwort sein:

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Schlüsselwort | Verhalten |
| ------- | -------- |
| `new` (Standard) | Neueste Artikel, Erstellungsdatum absteigend; begrenzen Sie die Anzahl mit dem Suffix `\|count` im Modusblock. |
| `random` | Zufällige Auswahl aus der passenden Menge; dieselbe Behandlung der Anzahl. |
| `related` | Gleicht das Schlüsselwortfeld des Artikels mit jedem folgenden Schlüsselwort ab; `\|AND` verlangt jedes Schlüsselwort, `\|OR` (Standard) eines. Der aktuelle Artikel wird automatisch ausgeschlossen. |

Alle `AS`-Anfragen schließen gelöschte Artikel automatisch aus, beachten den Sichtbarkeitsmodus und das Live-/Kill-Zeitfenster und lassen die aktuelle Artikel-ID weg.

## CP-Modi — Content Parts {/* #cp-modes--content-parts */}
| Modus | Verhalten |
| ---- | -------- |
| `CP` | Rendert einen Content Part nach seiner CP-ID. Überspringt Content Parts, die den Blöcken `CPSET` oder `SYSTEM` zugewiesen sind. |
| `CPA` | Rendert die eigenen Content Parts des Artikels (IDs = Artikel-IDs), ohne `CPSET` und `SYSTEM`, in manueller Sortierreihenfolge. |
| `CPAD` | Wie `CPA`, absteigend. |
| `CPS` | Rendert einen Content Part nach CP-ID, nur Block `SYSTEM`. |
| `CPAS` / `CPASD` | Wie `CPA`, aber nur Content Parts im Block `SYSTEM`, aufsteigend oder absteigend. |

Die Ausgabe von Content Parts führt den vollständigen Content-Part-Renderer erneut aus, mit den Abständen, dem Top-Link und dem Frontend-Bearbeitungslink, die jeder Content Part konfiguriert. Alias-Content-Parts lösen ihr Ziel auf, und Modul-Content-Parts rendern nur, während das Modul aktiv ist. In Content-Part-Templates können Sie die Content-Part-ID mit `{CPID}` oder `[%CPID%]` ausgeben.

Zugriffskontrolle gilt: Content Parts, deren Grant-Einstellung den aktuellen Frontend-Login-Status verneint, werden übersprungen.

## Ausgabe {/* #output */}
Die `AS`-Ausgabe stammt vom Renderer der Artikellisten-Zusammenfassung. Das Standardtemplate liest den Fallback des aktiven Template-Sets, dann den Fallback des Legacy-Sets; der Modusblock kann ein anderes Template nennen. Die Template-Felder:

| Feld | Inhalt |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | Artikeltitel und Untertitel, geschützt durch `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | Zusammenfassungstext, begrenzt auf `n` Wörter (negativer Wert: Zeichen) |
| `{CATEGORYID}` | Ebenen-ID des Artikels |
| `{CLASS}` | Artikelklasse aus `*CSS-class*`-Schlüsselwörtern und Artikel-Meta |
| `{IMAGE}` | `img`-Element des Listenbilds |
| `{ZOOMIMAGE}` | Zoom- oder Link-Popup-Markup, wenn konfiguriert |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | Werte des generierten Vorschaubilds |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | Werte des Zoom-Bilds |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | Werte der Originaldatei |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | Teile der Bildunterschrift aus den Dateiinformationen |
| `{ARTICLELINK}` / `{TARGET}` | Linkziel des Artikels, Ziel-Attribut |
| `{EDITOR}` / `{ARTICLEID}` | Name des Autors, Artikel-ID |
| `{MORE}` | Markup für „Weiterlesen“ aus dem Template-Standardwert für den Weiterlesen-Link |
| `{SPACE}` | Für jeden Eintrag nach dem ersten gesetzt |
| `[SYSTEM]…[/SYSTEM]` | Rendert Content Parts des Blocks `SYSTEM` des Artikels (Detail- oder Listenkontext) |
| Datumsfelder | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, siehe [Datums-Tags](08-date-time.md) |

Paginierung: Der Artikellisten-Renderer rendert auch die Navigation der Artikelliste, wenn die Ebene paginiert. Platzierung oben/unten der Liste und ein globaler Tag-Name werden über den Template-Standardwert für die Artikelpaginierung konfiguriert; mit einem Wert `rt{RT}` wird die Navigation der Seite als globales Tag `{RT}` bereitgestellt.

## Beispiele {/* #examples */}
```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
Verschachteln Sie `{SHOW_CONTENT}` nicht in Inhalten, die es einbettet; das Tag wird einmal pro Seite aufgelöst.
:::

:::tip
Für die Detailansicht eines einzelnen Artikels verwenden Sie stattdessen die [Artikel-Tags](05-article.md) und die Felder des Zusammenfassungs-Templates.
:::

## Siehe auch {/* #see-also */}
- [Artikel-Tags](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Datum und Uhrzeit](08-date-time.md)
- [Übersicht der Replacement Tags](01-overview.md)
