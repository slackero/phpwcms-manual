---
title: Content-Part-Paginierung
description: Teilt einen Artikel mit den Paginierungs-Tags und Menüoptionen der Content Parts in mehrere Seiten auf.
sidebar_position: 6
---

# Content-Part-Paginierung

Die Content-Part-Paginierung macht aus einem Artikel mehrere Seiten: Jeder Content Part gehört zu einer Paginierungsseite, und der Leser wechselt mit nummerierten Links oder Links für vorherige/nächste Seite. Die Tags unten werden nur gerendert, wenn der Artikel Paginierung verwendet; hat der Artikel keine zweite Seite, wird der gesamte Abschnitt `CP_PAGINATE` des Templates entfernt.

## Syntax {/* #syntax */}
```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Platzieren Sie sie im Artikel-Zusammenfassungstemplate — dem Fallback des aktiven Template-Sets, einem eigenen Zusammenfassungstemplate oder einer Paginierungsvariante. Schützen Sie sie mit den passenden Klammerabschnitten, zum Beispiel `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, damit Markup verschwindet, wenn eine Richtung nicht existiert.

## Wie Seiten gesammelt werden {/* #how-pages-are-collected */}
Für jeden Content Part speichert das Backend eine Paginierungsseitennummer und einen optionalen Seitentitel. Seite `0` und Seite `1` sind dieselbe Seite; Content Parts ohne Paginierungsnummer gehören dazu. Der Renderer sammelt einzelne Seiten nur aus Content Parts im Block `CONTENT`, die sichtbar und innerhalb ihres Live-/Kill-Zeitfensters sind. Die angeforderte Seite kommt als Teil nach dem ersten Bindestrich der Artikel-ID an, sodass `index.php?aid=12-2` Seite 2 von Artikel 12 anzeigt.

Solange eine Seite größer als 1 angezeigt wird, fällt das Artikel-Zusammenfassungstemplate auf die Paginierungsvariante zurück, wenn eine existiert: ein Paginierungstemplate im ausgewählten Template-Ordner, den Paginierungs-Fallback des aktiven Template-Sets, den Legacy-Set-Fallback oder andernfalls einen eingebauten Fallback mit Links für vorherige, nächste und nummerierte Seiten.

## Tags {/* #tags */}
| Tag | Standard | Beschreibung |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | Ein Link pro Seite, Bezeichnung = Seitennummer. Link-Klassen aus `cp-paginate-link` und `cp-paginate-link-active`. Mit `[CP_PAGINATE]…[/CP_PAGINATE]` schützen. |
| `{CP_PAGINATE_PREV}` | — | Absolute URL der vorherigen Seite, leer auf Seite 1. |
| `{CP_PAGINATE_NEXT}` | — | Absolute URL der nächsten Seite, leer auf der letzten Seite. |
| `{CP_PAGINATE_CLASS}` | — | Wert der Klasse `cp-paginate-link`, eine Erleichterung für Templates außerhalb des Standard-Listen-Renderings. |

Nummerierte Links werden aus den Attributen des Templates `cp-paginate` gebaut: Jeder Link wird von `link-prefix` und `link-suffix` umschlossen, seine Bezeichnung von `value-prefix` und `value-suffix`. Die Behandlung der aktiven Seite verwendet die Klasse `cp-paginate-link-active`.

Wenn Links für nächste/vorherige Seite in der Konfiguration nicht deaktiviert sind, schreibt der Renderer außerdem `link`-Elemente mit `rel="prev"` und `rel="next"` in den Dokument-Head für die aktuelle Seite.

## CP_PAGINATE_MENU {/* #cp_paginate_menu */}
`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` rendert einen Link pro Seite und verwendet den gespeicherten Seitentitel jeder Seite als Bezeichnung (Fallback: Seitennummer `#n`). Eigene Parameter überschreiben die Standardwerte:

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Parameter | Standard | Beschreibung |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML vor jedem Element-Link. |
| 2 | `item_suffix` | `link-suffix` | HTML nach jedem Element-Link. |
| 3 | `active_class` | `cp-paginate-link-active` | Klasse für den Link der aktiven Seite; wenn leer, wird die Standardklasse `cp-paginate-link-active` (`page-link active`) verwendet. |
| 4 | `hide_active` | `0` | `1` entfernt die aktive Seite aus dem Menü, statt sie zu markieren. |

Mit eigenen Parametern entfällt der äußere Wrapper (`wrap-prefix` und `wrap-suffix`); ohne sie gelten die Standardwerte, sodass das Menü standardmäßig als `<ul class="pagination">`-Liste gerendert wird.

## Beispiele {/* #examples */}
Template mit Standard-Markup:

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Ausgabe für einen zweiseitigen Artikel, bei dem die angeforderte Seite als `aid=12-2` ankommt:

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Links für vorherige und nächste Seite, durch Abschnitte geschützt:

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menü mit Seitentiteln und ausgeblendeter aktiver Seite:

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- Seite 1 verlinkt auf den Seiten-Alias — den Artikel-Alias, wenn der Artikel einen hat, sonst den Ebenen-Alias, sonst die Artikel-ID; alle anderen Seiten verwenden Artikel-ID und Seitennummer, auch wenn der Artikel einen Alias hat.
- Die Standardnamen von Klassen und Attributen stammen aus der Standardkonfiguration: Klassen `page-link`, `page-link active` und `page-link disabled` sowie die Attribute von `cp-paginate` `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), mit leerem `value-prefix`, `value-suffix` und `href-disabled`. Ein Template kann sie in seinem Template-Standardwert-Include überschreiben.
- Die Kommentar-Marker `CP_PAGINATE_START` und `CP_PAGINATE_END` um den Paginierungsblock werden während der Paginierung entfernt, und der vollständige Abschnitt verschwindet, wenn der Artikel keine Seiten hat.
- Der kanonische Link des Artikels verwendet die paginierte URL (`aid=<id>-<page>`); siehe [Meta- und Head-Tags](07-meta.md).
:::

## Siehe auch {/* #see-also */}
- [Artikel-Tags](05-article.md)
- [Meta- und Head-Tags](07-meta.md)
- [Übersicht der Replacement Tags](01-overview.md)
