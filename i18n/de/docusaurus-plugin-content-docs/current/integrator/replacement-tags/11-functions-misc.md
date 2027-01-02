---
title: Funktionen und sonstige Tags
description: Sammelt Artikellisten-, verwandte Artikel- und Schlüsselwort-Links, externe URL-Includes, Breadcrumb, Browse, Suche, Sprachblöcke und weitere seitenweite Tags.
sidebar_position: 11
---

# Funktionen und sonstige Tags

Diese Seite sammelt die Replacement Tags außerhalb der Gruppen mit eigenen Seiten. Alle laufen in der späten Kaskade, nach [SHOW_CONTENT](04-show-content.md) und der Navigation.

## NEW und RELATED {/* #new-and-related */}
### `{NEW:max[:category]}` {/* #newmaxcategory */}
Listet die neuesten Artikel der Installation oder einer Kategorie auf.

| # | Parameter | Standard | Beschreibung |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maximale Anzahl Links; `0` listet ohne Begrenzung. |
| 2 | `category` | *(leer)* | ID der Strukturebene, auf die die Liste beschränkt wird. |

Die Ausgabe stammt aus den Template-Standardwerten `news`: Wrapper `before` (`<div class="news">`) und `after`, pro Link `link_before` (`<p>`) und `link_after` (`</p>`), optional `link_symbol`, `link_target`, Titel gekürzt bei `link_length` mit `cut_title_add`, und — wenn `date_format` gesetzt ist — ein Datumspräfix, umschlossen von `date_before` und `date_after` (`<span class="datelink">…</span>`, Trennzeichen ` - `). Die Sortierung folgt der Einstellung `sort_by` von `news`: `cdate` (Erstellung), `ldate` (Live-Datum), `kdate` (Kill-Datum), andernfalls Änderungsdatum. Artikel ohne Weiterlesen-Link werden übersprungen; weitergeleitete Artikel verlinken auf ihr Weiterleitungsziel.

### `{RELATED:max}` und `{RELATED:max:keywords}` {/* #relatedmax-and-relatedmaxkeywords */}
Listet Artikel auf, deren Schlüsselwortfeld übereinstimmt.

| # | Parameter | Standard | Beschreibung |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maximale Anzahl Links; `0` ohne Begrenzung. |
| 2 | `keywords` | Schlüsselwörter des aktuellen Artikels | Kommagetrennte Liste; `ALLKEYWORDS` erweitert sich zur Schlüsselwortsammlung der Seite; ein führendes `-` schließt ein Schlüsselwort aus; Schlüsselwörter mit weniger als 3 Zeichen entfallen. |

Der Abgleich ist `LIKE %KEY%` gegen jedes Schlüsselwort; Sichtbarkeitsmodus, Löschung und Live-/Kill-Zeitfenster gelten, der aktuelle Artikel wird ausgeschlossen. Die Ausgabe verwendet die Template-Standardwerte `related`: Wrapper, Linkpräfix und -suffix, Symbol, Ziel, Titelkürzung — analog zu `{NEW}`. Die Sortierung folgt der Einstellung `sort_by` von `related`: `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, standardmäßig Änderungsdatum absteigend.

## `{KEYWORD:keyword[,keyword]}` {/* #keywordkeywordkeyword */}
Gleicht Artikel ab, deren Schlüsselwortfeld die Marker `*keyword*` enthält, und gibt einen Link zurück. Ein passender Artikel wird als einzelner Link gerendert, mit der Schlüsselwortliste als Linktext. Bei mehreren Treffern wird das Schlüsselwort als Klartext gerendert, gefolgt von einem Klammerpaar mit pipe-getrennten nummerierten Links: `Keyword [1|2]`. Ohne Treffer werden die Schlüsselwörter als Text gerendert. Die Ausgabe wird von den Template-Standardwerten `article` `keyword_before` und `keyword_after` umschlossen.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` und `{BROWSE:PREV:text:flag}` {/* #browseuptext-browsenexttextflag-and-browseprevtextflag */}
| Tag | Verhalten | Flag |
| --- | -------- | ---- |
| `{BROWSE:UP:text}` | Link zur übergeordneten Strukturebene. | — |
| `{BROWSE:NEXT:text:flag}` | Link zum nächsten Artikel der aktuellen Ebene. | `1` setzt in Unterebenen fort und dann zur nächsten Ebene gleicher Elterntiefe. |
| `{BROWSE:PREV:text:flag}` | Link zum vorherigen Artikel der aktuellen Ebene. | Gleiches Fortsetzungsverhalten. |

Der Parameter `text` ist der Linktext (`UP`, `NEXT`, `PREV`, wenn leer). Existiert kein Ziel, wird der Text als Klartext gerendert; mit einem Ziel wird er zu einem `a`-Element. Ausgeblendete Ebenen ohne Alias verwenden Ebenen-ID-URLs.

## `{URL:address [CACHE=seconds]}` {/* #urladdress-cacheseconds */}
Die Teile `address` und `CACHE=seconds` werden durch ein Leerzeichen getrennt. Bindet eine externe HTML-Seite ein — aber nur den Teil zwischen den Tags `body` und `body`. Relative Attribute `href`, `src` und `action` werden absolut. Das Markup wird gegen eine Allowlist gefiltert, die Skripte, Styles, Event-Handler, unbekannte Elemente und unsichere URLs entfernt, alle `id`-Werte mit `ext-` präfixt, damit sie die eigenen IDs des Layouts nicht überschreiben können, und `target` zulässt (`_blank`, `_self`, `_parent`, `_top`). Andere Attribute wie `data-*` werden verworfen, der Zeichensatz wird in den Zeichensatz der Installation umgewandelt, und PHP-Marker werden vor dem Einfügen HTML-escaped.

```
{URL:https://example.com/news.html CACHE=3600}
```

Mit `CACHE=seconds` wird der Inhalt im Ordner für temporären Speicher abgelegt und wiederverwendet, bis das Timeout abläuft. Das Laden aus der Ferne schreibt keinen Inhalt, wenn die Anfrage fehlschlägt. Verwechseln Sie dies nicht mit dem einfachen URL-Feld in Download-Content-Part-Templates.

## `{BREADCRUMB}` {/* #breadcrumb */}
Rendert den Pfad der Strukturebenen von der aktuellen Ebene bis zur Wurzel.

| # | Parameter | Standard | Beschreibung |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | Ebenen-ID, an der der Pfad endet (einschließlich). Ein negativer Wert stoppt nie früh und läuft bis zur Wurzel. |
| 2 | `category only` | `0` | `1` lässt den Artikeltitel weg — ohne ihn nennen Artikelseiten den Artikel nach dem Pfad. |

Ausgabe: Ebenennamen in Pfadreihenfolge. Die aktuelle Position wird ebenfalls verlinkt, mit der Klasse `breadcrumb-active`, sofern die Breadcrumb-Einstellung der Ebene Links deaktiviert; Regeln für ausgeblendete Ebenen und die Breadcrumb-Einstellung jeder Ebene entscheiden, ob eine Ebene erscheint und ob sie verlinkt. Der aktive Teil trägt das aktive Präfix und Suffix für Breadcrumbs (Standard `<strong aria-current="page">`), nicht verlinkende Einträge werden mit dem Präfix und Suffix für Breadcrumbs ohne Link umschlossen, und Teile werden durch den Template-Standardwert für den Breadcrumb-Abstand getrennt (Standard ` <span class="breadcrumb-spacer">&gt;</span> `).

## Platzhalter im Suchformular {/* #search-form-placeholders */}
Das Formular des Such-Content-Parts verwendet verschleierte Platzhalter, die die Kaskade spät umschreibt:

| Platzhalter | Ersetzt durch |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — der echte Name des Eingabefelds. |
| `###search_input_value###` | Aktuelle Suchwörter aus der Anfrage, das value-Attribut des Eingabefelds. |
| `###search_input_action:<article id>###` | URL des Artikels, der den Such-Content-Part trägt; wird nur aufgelöst, solange dieser Artikel existiert und aktiv ist. |

Die Hervorhebung von Suchergebnissen arbeitet mit den Markern `<!--SEARCH_HIGHLIGHT_START//-->` und `<!--SEARCH_HIGHLIGHT_END//-->` — mit einem GET-Parameter `highlight` wird der Text dazwischen mit dem konfigurierten Hervorhebungs-Markup umschlossen, andernfalls werden die Marker entfernt.

## Sprachblöcke und @@Text@@ {/* #language-blocks-and-text */}
| Tag | Beschreibung |
| --- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Sprachaufteilungs-Markup, mit aktiviertem `lang_parse` für die aktive Frontend-Sprache behalten; die alte Form `[xx]…[/xx]` funktioniert ebenfalls. |
| `@@Text@@` | i18n-Ersetzung, angewendet, wenn `i18n_parse` aktiviert ist; Tokens werden pro Frontend-Sprache im Sprachordner des Templates gespeichert. |

:::note
Seit 2.0 wird ein `@@Text@@`-Token, das länger als `i18n_token_max_length` Zeichen ist oder Steuerzeichen enthält, als Klartext gerendert und nicht in die Sprachdatei geschrieben. Eine Sprachdatei, die größer als `i18n_lang_file_max_size` ist, nimmt keine neuen Einträge mehr auf.
:::

Beispiel für einen Sprachblock:

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` und Inline-HTML-Kommentare {/* #comment-and-inline-html-comments */}
`[comment]…[/comment]` entfernt alles zwischen den Tags beim Laden des Templates und als ersten Schritt des Template-Parsings, bevor globale Replacement Tags laufen, sodass es Erklärungen enthalten oder Markup und Tags ausblenden kann, ohne sie zu rendern oder etwas darin zu parsen. Tags unterscheiden nicht zwischen Groß- und Kleinschreibung, und verschachtelte Blöcke werden unterstützt; ein nicht geschlossenes `[comment]` bleibt unverändert.

```
[comment]Draft section kept out of the rendered page[/comment]
```

Mitgelieferte Template-Sets und Content-Part-Templates verwenden `[comment]<!-- … -->[/comment]` für erklärende Kommentare, während Kommentare für Struktur und Einstellungen HTML-Kommentare bleiben; die inneren Kommentartrennzeichen halten die rohe Template-Ausgabe kommentiert, wenn sie außerhalb von phpwcms gerendert wird. Gewöhnliche Inline-HTML-Kommentare (`<!-- … -->`) werden am Ende der Replacement-Kaskade aus dem gerenderten Inhalt aufgelöst (entfernt). Kommentare für Template-Struktur oder Einstellungen bleiben erhalten: Abschnittsmarker (`<!--NAME_START//-->` / `<!--NAME_END//-->`), Head-Injection-Kommentare (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, Gerätebedingungen (`<!--if:…-->`, `<!--!if:…-->`), IE-bedingte Kommentare und SSI-Direktiven (`<!--#…-->`).

## Weitere seitenweite Tags {/* #other-page-wide-tags */}
| Tag | Beschreibung |
| --- | ----------- |
| `{CURRENT_URL}` | Absolute Seiten-URL; nur das Layout-Template für Druck/PDF wendet es an. |
| `[PRINT]…[/PRINT]` | Drucklink, `print=1`, Klasse `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | PDF-Link, `print=2`, Klasse `link-print-pdf`; erfordert aktivierte PDF-Ausgabe und das optionale mPDF-Addon oder die alte Einstellung für einen externen Konverter. |
| `[BACK]…[/BACK]` | Link zum Zurückgehen in der Browser-Historie, Klasse `link-back`; Inhalt ist der Linktext. |
| `[HTML]…[/HTML]` | Innerer Text mit HTML-Entity-Encoding. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Innerer Text mit HTML-Escaping. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Behält den inneren Inhalt, wenn die aktuelle Ebenen-ID übereinstimmt; `{IF_CAT_ID}` gibt die passende ID aus. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Verneinte Variante; `{IF_NOTCAT_ID}` gibt die aktuelle Ebenen-ID aus. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Schutz-Tag für Ebenen; `{LEVEL<n>_ID}` löst zur Ebenen-ID in Tiefe `n` auf (Wurzel = 0). |
| `{LAZY_LOADING}` | Attribut für Lazy Loading, siehe [Website-Tags](03-site.md). |
| `{RSSIMG}` | RSS-Icon, siehe [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Bild-Resize-Pfad, siehe [Website-Tags](03-site.md). |
| `{GT:style}text{/GT}` | Veraltet: umschließt Text in einem Element mit der Klasse `gt-style`; wird nur mit aktivierter Moduloption für Google Translate gerendert. |

## Beispiele {/* #examples */}
```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- Ältere Dokumentation nennt weitere Tags in dieser Gruppe, die in phpwcms 2.x keinen Handler haben: `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` und `{EMAIL_*}`. Die Bild-Tags `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` und `{RANDOM_PNG}` existieren nur, wenn der veraltete Modus aktiviert ist.
- Die Paginierungsfelder der Artikelliste `{PREV}`, `{NEXT}` und `{NAVI}` sind unter [Artikel-Tags](05-article.md) beschrieben.
:::

## Siehe auch {/* #see-also */}
- [Übersicht der Replacement Tags](01-overview.md)
- [Website- und Server-Tags](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Datum und Uhrzeit](08-date-time.md)
