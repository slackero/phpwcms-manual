---
title: Artikel-Tags
description: Löst Werte auf Artikelebene wie Autor, Kategorie und Datumsangaben auf und listet die Template-Felder der Artikelzusammenfassung auf.
sidebar_position: 5
---

# Artikel-Tags

Wenn die Anfrage einen Artikel anzeigt, speichert phpwcms die Artikeldaten im Seitenkontext und fügt der Replacement-Kaskade einen artikelspezifischen Durchlauf hinzu. Die Tags unten werden auf der ganzen Seite aufgelöst — im Layout-Template, im Header- und Footer-Code und in der Ausgabe von Content Parts.

## Syntax {/* #syntax */}
```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Tags {/* #tags */}
| Tag | Standard | Beschreibung |
| --- | ------- | ----------- |
| `{AUTHOR}` | Autor des Artikels | Name des Autors des angezeigten Artikels, schützen Sie ihn mit `[AUTHOR]…[/AUTHOR]`; im Listenmodus leer. |
| `{CATEGORY}` | Name der aktuellen Ebene | Name der Strukturebene des Artikels in der Artikelansicht, Name der aktuellen Ebene im Listenmodus. |
| `{DATE_ARTICLE}` | — | Artikeldatum formatiert mit dem Template-Standardwert für das Artikeldatum; siehe [Datums-Tags](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Artikelzeit formatiert mit dem Template-Standardwert für die kurze Zeit. |
| `{CURRENT_ARTICLEID}` | `0` | Numerische ID des gerenderten Artikels, `0` auf Ebenenseiten. |
| `{CURRENT_CATEGORYID}` | `0` | Numerische ID der aktuellen Strukturebene. |

Im Listenmodus ohne Artikeldetailansicht wird `{AUTHOR}` leer gerendert, und die Datums-Tags fallen auf die aktuelle Zeit zurück.

Abschnitte folgen dem Standard-Schutzmuster: `[AUTHOR]…[/AUTHOR]` behält den Inhalt nur, wenn der Wert existiert, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` behält ihn andernfalls.

## Datumsfelder des Artikels {/* #date-fields-of-the-article */}
Der parametrische Datums-Durchlauf erhält das Artikeldatum sowie Live- und Kill-Datum des angezeigten Artikels und rendert die [Datums-Tags](08-date-time.md) seitenweit:

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` und `[KILLDATE]…[/KILLDATE]` behalten ihren inneren Inhalt nur, solange das Live- oder Kill-Datum gesetzt ist, sodass ein Template eine Datumszeile für zeitlose Artikel ausblenden kann.

## Template-Felder der Artikelzusammenfassung {/* #article-summary-template-fields */}
Das Artikeldetail rendert über den Fallback des aktiven Template-Sets, dann den Fallback des Legacy-Sets, oder über ein eigenes Zusammenfassungs-Template. Der Detail-Renderer füllt:

| Feld | Inhalt |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | Artikeltitel und Untertitel |
| `{SUMMARY}` | Zusammenfassungstext, unterdrückt, wenn der Artikel die Zusammenfassung ausblendet |
| `{IMAGE}` | `img`-Element des Zusammenfassungs-Bilds |
| `{ZOOMIMAGE}` | Zoom-Link-Markup, wenn konfiguriert |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | Ziel-URL des Bilds und Ziel aus den Bildunterschrift-Informationen |
| `{THUMB_*}` / `{IMAGE_*}` | Werte des Vorschaubilds und Zoom-Bilds (Name, relativ, absolut, Breite, Höhe, Endung) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | Identität der Originaldatei |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | Werte der Bildunterschrift aus den Dateiinformationen |
| `{EDITOR}` | Name des Autors |
| `{MORE}` | ein einzelnes Leerzeichen, solange der Artikel einen Weiterlesen-Link hat |
| `{CLASS}` | CSS-Klasse aus `*CSS-class*`-Schlüsselwörtern und Artikel-Meta |
| `[SYSTEM]…[/SYSTEM]` | Content Parts des Blocks `SYSTEM` des Artikels |

Das Listen-Rendering, das [SHOW_CONTENT](04-show-content.md) verwendet, fügt zusätzliche Felder hinzu: `{SUMMARY:n}` als auf Wörter begrenzte Zusammenfassung, `{CATEGORYID}`, `{ARTICLELINK}` und `{TARGET}`, `{ARTICLEID}`, `{MORE}` als vollständiges Weiterlesen-Markup und `{SPACE}` zwischen Einträgen.

Die Navigation der Artikelliste ist ein eigener Template-String, der oben oder unten in der Liste platziert wird; darin bauen `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` oder `{NAVI:1-3}` die Seitenlinks, und `{POS}` gibt an, ob er oben oder unten steht. Details zur analogen Content-Part-Paginierung finden Sie unter [Content-Part-Paginierung](06-cp-paginate.md).

## Seitentitel {/* #page-title */}
Für die Artikelansicht baut phpwcms den Seitentitel aus drei Teilen: Layout-Titel, Name der Artikel-Ebene und Artikeltitel. Sie werden in der durch `layout_title_order` konfigurierten Reihenfolge zusammengeführt (`0` bis `14`, Standard `0` = Layout-Titel, Ebene, Artikel), verbunden durch `layout_title_spacer` (Standard ` | `). Ein für Artikel oder Ebene gesetzter eigener Titel überschreibt den zusammengesetzten Titel. Siehe [Meta- und Head-Tags](07-meta.md).

## Beispiele {/* #examples */}
Zeigt die Autorenzeile nur an, wenn ein Autor existiert:

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Zeigt den Namen der Ebene und ein formatiertes Artikeldatum:

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- `{ARTICLE:FIELD}`-Varianten aus älterer Dokumentation existieren in phpwcms 2.x nicht. Artikelfelder erreichen Templates über die obigen Template-Felder der Zusammenfassung oder über Artikel-Meta-Werte — Beschreibung und Schlüsselwörter —, beschrieben unter [Meta- und Head-Tags](07-meta.md).
- Die Datums-Tags werden seitenweit aufgelöst, sodass Sie `{DATE_ARTICLE}` und `{TIME_ARTICLE}` auch im Layout-Template platzieren können.
:::

## Siehe auch {/* #see-also */}
- [SHOW_CONTENT](04-show-content.md)
- [Meta- und Head-Tags](07-meta.md)
- [Datum und Uhrzeit](08-date-time.md)
- [Übersicht der Replacement Tags](01-overview.md)
