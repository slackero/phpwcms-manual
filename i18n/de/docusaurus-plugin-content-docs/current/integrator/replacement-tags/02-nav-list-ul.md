---
title: NAV_LIST_UL
description: Rendert den Baum der Strukturebenen als ul/li-Navigation mit Falt-, Bootstrap- und Artikelmenü-Varianten.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` ist das primäre Replacement Tag für die Navigation. Es rendert den Baum der Strukturebenen als `ul/li`-Markup. Es funktioniert in Layout-Templates, Content-Part-Templates und Admin-Header-/Footer-Code gleichermaßen; Sie können es beliebig oft platzieren.

## Syntax {/* #syntax */}
```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

Alle Parameter werden durch Kommas getrennt. Nicht gesetzte nachfolgende Parameter können leer gelassen werden (`,,`). Setzen Sie Klassennamen oder Werte nicht in Klammern.

## Parameter {/* #parameters */}
| # | Name | Standard | Beschreibung |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(leer)* | Ausgabevariante, siehe die Tabelle der Menütypen unten. |
| 2 | `start_id` | `0` | ID der Strukturebene, bei der begonnen wird; `0` = Wurzel. |
| 3 | `max_depth` | `0` | Maximale Ebenentiefe; `0` = alle Ebenen. |
| 4 | `class_path` | *(leer)* | Klassen für aktiven Pfad und Listen, `\|`-getrennt: Der erste Wert ist die Klasse für aktiven Pfad und aktives `<li>`, die folgenden Werte sind die `<ul>`-Klassen pro Tiefe (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(leer)* | Aktive Klassen, `\|`-getrennt: Der erste Wert für das aktive `<li>`, der zweite für das aktive `<a>` (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(leer)* | Präfix für Element-IDs: jede Liste erhält `id="<name>_<level_id>"`, jedes Element `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` aus, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (Standardklassenpräfix `nav-level-` plus Tiefe). Werte über 3 fallen auf `2` zurück, Werte unter 0 auf `0`. |
| 8 | `wrap_link_text` | *(leer)* | Wrapper für den Linktext: `prefix\|suffix` um den Text innerhalb des `<a>`-Elements. |
| 9 | `articlemenu` | *(leer)* | Optionen für die Artikelliste, nur für Artikelmenü-Typen relevant — siehe unten. |

## Menütypen {/* #menu-types */}
| Typ | Verhalten |
| ---- | -------- |
| *(leer)* | Einfaches vollständiges Menü, alle Ebenen ausgeklappt. |
| `A` | Schließt Artikeltitel jeder Ebene als Menüpunkte ein. |
| `AH` | `A`, überspringt aber den ersten Artikel (vermeidet eine doppelte Elternverlinkung). |
| `B` | Mit Bootstrap-Dropdown kompatibles `<li class="dropdown">`-Markup. |
| `BA` / `BAH` | Bootstrap plus Artikel, optional mit ausgeblendetem erstem Artikel. |
| `P` | Rendert zusätzlich einen Link zur übergeordneten Ebene. |
| `PB` | Link zur übergeordneten Ebene plus Bootstrap-Dropdown-Markup. |
| `PA` / `PBA` / `PBAH` | Elternvarianten der Artikeltypen. |
| `F` | Gefaltet: Nur der aktive Pfad wird ausgeklappt. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Gefaltete Kombinationsvarianten (Falten plus Artikel oder Elternlink). |
| `HCSS` / `HCSSP` | Horizontales Beispiel-CSS-Menü, optional mit Elternlink. |
| `VCSS` / `VCSSP` | Vertikales Beispiel-CSS-Menü, optional mit Elternlink. |

`HCSS`, `HCSSP`, `VCSS` und `VCSSP` geben ein umschließendes Gerüst `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` oder `<div class="vcssp_menu">` aus (Typ in Kleinbuchstaben plus `_menu`), gedacht als Ausgangspunkt für eigenes CSS.

## Optionen für Artikelmenüs {/* #article-menu-options */}
Der 9. Parameter wird nur von Typen verwendet, die `A` enthalten. Er ist pipe-getrennt, mit doppelpunktgetrennten Unterwerten. Die illustrative Zusammensetzung unten zeigt alle Plätze in einem Tag:

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Platz | Werte | Zweck |
| ---- | ------ | ------- |
| 1 | Ganzzahl als Starttiefe | Das Artikelmenü rendert ab dieser Rekursionstiefe; leer oder `0` rendert in jeder Tiefe. |
| 2 | `W×H[×1]` | Bildgröße für die Artikelzusammenfassung; das abschließende `×1` aktiviert Zuschneiden. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Textquelle: Beschreibung der Zusammenfassung, Menütitel des Artikels oder Teasertext; der Linktext fällt auf den Artikeltitel zurück, wenn kein Menütitel gesetzt ist. Positives `N` = Wortlimit, negatives `N` = Zeichenlimit. |
| 4 | `inside` | Rendert den Span der Zusammenfassung innerhalb des Links statt danach. |
| 5 | HTML | Eigenes Wrapper-Template für die Zusammenfassung mit den Platzhaltern `[%IMAGE%]`, `[%IMAGE_NAME%]` und `[%TEXT%]`; Standard ist `<span class="amenu-extended">…</span>`. |

## Ausgabe {/* #output */}
Der Renderer erzeugt verschachtelte `<ul>`-Elemente, eine Klasse pro Tiefe (Namensschema `nav-level-<depth>`, wenn `wrap_ul_div` `3` ist), wobei der aktive Pfad durch die Klassen aus Parameter 4 und 5 markiert wird. Artikeleinträge verwenden das Zusammenfassungs-Bild und den Teasertext, die in den Optionen für das Artikelmenü konfiguriert sind.

Typische Verwendung in einem Layout-Template:

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Beispiele {/* #examples */}
Vollständiges ausgeklapptes Menü ab der Wurzel, zwei Ebenen tief:

```
{NAV_LIST_UL:,0,2}
```

Gefaltetes Menü mit einer Klasse für den aktiven Pfad und einer Klasse für den aktiven Link:

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Bootstrap-Dropdown mit Artikeltiteln und Zusammenfassungs-Bildern:

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
Veraltete Navigations-Tags — `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` und `{NAV_TABLE_COLUMN}` — existieren noch, werden aber nur gerendert, wenn der veraltete Modus in der Konfigurationsdatei aktiviert ist. Verwenden Sie sie nicht in neuen Templates.
:::

:::note
Der felogin-Abmeldelink erscheint in der Navigation als virtuelle letzte Ebene, wenn der Abmeldelink in der Login-INI-Datei konfiguriert ist; der Navigations-Renderer übernimmt ihn als normalen Eintrag.
:::

## Siehe auch {/* #see-also */}
- [Übersicht der Replacement Tags](01-overview.md)
- [Website- und Server-Tags](03-site.md)
- [Funktionen und sonstige Tags](11-functions-misc.md)
- [Layout-Tags](../layout-tags/01-layout-tags.md)
