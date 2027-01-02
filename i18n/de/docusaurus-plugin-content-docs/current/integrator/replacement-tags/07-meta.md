---
title: Meta- und Head-Tags
description: Erklärt, wie phpwcms Seitentitel, Beschreibung, Schlüsselwörter, kanonische Links, Open Graph und weitere Head-Werte füllt.
sidebar_position: 7
---

# Meta- und Head-Tags

phpwcms baut den Head des Dokuments automatisch auf: Doctype und Dokumentsprache, Content-Type, Base-Href, Seitentitel, Beschreibung, Schlüsselwörter, kanonischen Link und Social-Sharing-Meta. Sie ergänzen ihn durch Head-Einträge, die ein Frontend-Render-Skript registriert, oder durch eigenen Code in den Head-Feldern eines Templates.

## Syntax {/* #syntax */}
```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` ist das einzige Replacement Tag in dieser Gruppe. Die anderen Head-Werte werden aus den unten beschriebenen Einstellungen von Artikel, Ebene und Konfiguration erzeugt.

## Dokumentsprache {/* #document-language */}
Das Attribut `lang` des Elements `html` stammt aus der Doctype-Spracheinstellung. Der Platzhalter `{DOCTYPE_LANG}` steht im Doctype-Template-String und erhält den zweibuchstabigen Code der Frontend-Sprache (zum Beispiel `en`, `de`). Mit aktiviertem `use_content_lang` überschreibt die Sprache einer Strukturebene den Standard, sodass ein übersetzter Teilbaum ein passendes Attribut `lang` erhält. Derselbe Wert speist `og:locale` und die lokalisierten [Datums-Tags](08-date-time.md).

Die XHTML-Doctypes (Modi 1 und 2) geben zusätzlich `xml:lang` aus; die HTML-4.01- und HTML5-Formen geben nur `lang` aus.

## Seitentitel {/* #page-title */}
phpwcms schreibt den Seitentitel in das Element `title`. Der Wert wird aus drei Teilen gebaut — Layout-Titel, Name der Strukturebene und Artikeltitel —, zusammengeführt in der durch `layout_title_order` konfigurierten Reihenfolge (Standard `0`: Layout-Titel, Ebene, Artikel), verbunden durch `layout_title_spacer` (Standard ` | `). Die Reihenfolgen `1` bis `14` erzeugen andere Kombinationen bis hin zu einem einzelnen Teil; leere Teile entfallen, und Duplikate werden zusammengeführt.

Ein eigener Titel hat Vorrang vor dem zusammengesetzten: der Seitentitel des Artikels für den Artikel, der Seitentitel der Ebene für die Ebene. Replacement-Tag-Paare im Seitentitel werden vor der Ausgabe bereinigt — `{TAG}…{/TAG}`-Paare werden durch ihren inneren Inhalt ersetzt —, sodass lose Tags nie in den Titel gelangen.

| Quelle | Priorität |
| ------ | -------- |
| Feld für den Seitentitel des Artikels | 1 — Artikeldetailansicht |
| Feld für den Seitentitel der Ebene | 2 — Ebenenansicht und Listenmodus |
| Zusammengesetzter Titel aus Layout, Ebene und Artikel | 3 — Fallback |

## Beschreibung und Schlüsselwörter {/* #description-and-keywords */}
| Wert | Quelle | Verhalten |
| ----- | ------ | -------- |
| `description` | Beschreibungsfeld des angezeigten Artikels | Wird hinzugefügt, wenn der Artikel eine definiert; speist `og:description`. |
| `description` | Infotext der aktuellen Ebene | Fallback, wenn die Seite noch keine Beschreibung hat und die Ebene einen Infotext trägt. |
| `keywords` | Artikel-Schlüsselwörter plus Ebenen-Schlüsselwörter | Zusammengeführt, `*CSS-…*`-Klassen-Schlüsselwörter herausgefiltert, als ein `keywords`-Meta hinzugefügt, wenn keines definiert wurde. |

Automatische Beschreibung und Schlüsselwörter werden dem Block für eigene Head-Einträge nur hinzugefügt, wenn kein `description`- oder `keywords`-Meta schon früher gesetzt wurde — ein Template oder ein Frontend-Render-Skript kann denselben Eintrag früher setzen, um seinen eigenen Wert zu behalten.

Robots: Wenn das Artikel-Meta `noindex` oder `nofollow` definiert, gibt phpwcms ein `robots`-Meta-Element und den passenden HTTP-Header `X-Robots-Tag` aus.

## Kanonischer Link {/* #canonical-link */}
Der kanonische Link wird in dieser Reihenfolge aufgelöst:

| Quelle | Feld oder Einstellung | Verhalten |
| ------ | ---------------- | -------- |
| Eigener kanonischer Link des Artikels | Kanonisches Feld des Artikels | Ersetzt jeden anderen kanonischen Link. |
| Eigener kanonischer Link der Ebene | Kanonisches Feld der Ebene | Relative Werte werden gegen die Installations-URL aufgelöst; ein Wert, der mit `{SITE}` beginnt, wird zuerst zur Installations-URL erweitert. |
| Automatischer kanonischer Link | Standard, sofern nicht `canonical_off` | Verweist auf den Artikel-Alias oder auf den Ebenen-Alias, wenn die Ebene genau einen Artikel anzeigt. |
| Aus | Einstellung `canonical_off` | Kein kanonischer Link. |

Mit aktiviertem `force301_2struct` wird der automatische kanonische Link zu einer echten 301-Weiterleitung auf den Ebenen-Alias, wo die Weiterleitung erlaubt ist. Eine Ebene kann sich selbst von der Weiterleitung ausschließen, und POST-Anfragen sowie Ansichten mit Content-Part-Paginierung behalten ihre URL. Die Ebenen-Weiterleitung auf ihren Alias läuft früher für einfache Ebenen-URLs (`force301_2struct`) und für Artikel-URLs mit Alias (`force301_id2alias`).

## Open Graph und Social Sharing {/* #open-graph-and-social-sharing */}
Wenn die Ausgabe von Social-Links aktiviert ist und die Seite das Teilen erlaubt (pro Ebene oder Artikel), fügt der Renderer hinzu:

| Meta | Wert |
| ---- | ----- |
| `og:type` | `website` auf Ebenenseiten, `article` auf Artikelseiten. |
| `og:title` | Bereinigter Open-Graph-Titel — Artikeltitel, Ebenenname oder Layout-Titel, mit bereinigten `{TAG}…{/TAG}`-Paaren. |
| `og:url` | Seiten-URL ohne die GET-Werte `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` und `subscribe`. |
| `og:site_name` | Layout-Titel, wenn gesetzt. |
| `og:locale` | Locale, das ein Frontend-Skript setzt, andernfalls das kanonische Locale von `{DOCTYPE_LANG}` mit der Standardsprache und `en` als Fallbacks. |
| `og:description` | Artikelbeschreibung, wenn gesetzt. |
| `og:image` | Shop-, News- oder Artikelbild in der konfigurierten Open-Graph-Bildgröße (Standard `1200x630x0`; `1200x630x1` wird nur verwendet, wenn die Einstellung leer ist), sonst das Standard-Open-Graph-Bild, wenn vorhanden. |

Twitter- und X-Cards: `twitter:card` ist standardmäßig `summary_large_image`, wenn die Seite ein Bild hat, sonst `summary`. Ein Template-Kommentar `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` oder `<!--TWITTER:app-->` überschreibt dies, ebenso der von einem Frontend-Skript gesetzte Wert `twitter:card`. `twitter:site` stammt aus dem konfigurierten Twitter-Site-Wert; `twitter:creator` stammt aus dem Namen des Artikelautors, wenn er mit `@` beginnt.

## Generator-Meta {/* #generator-meta */}
Das Meta-Element `generator` und der Header `X-phpwcms-Release` werden gerendert, sofern der Generator in der Konfiguration nicht deaktiviert ist oder die Installation whitelabeled läuft.

## Base-Href und Viewport {/* #base-href-and-viewport */}
phpwcms fügt ein Base-Element hinzu, wenn `base_href` gesetzt ist (`true` verwendet die Installations-URL; ein Pfad verwendet diesen Pfad), und ein `viewport`-Meta aus der Einstellung `viewport`. Der Doctype-Durchlauf schreibt außerdem das Content-Type-Meta aus dem Zeichensatz der Installation oder die HTML5-Kurzform `<meta charset="…">` im Doctype-Modus 3 (`<!DOCTYPE html>`).

## Meta aus Skripten hinzufügen {/* #adding-meta-from-scripts */}
Frontend-Render-Skripte registrieren zusätzliche Head-Einträge mit `set_meta($name, $content, $type, $return, $allow_multiple)`:

| Wert | Standard | Beschreibung |
| ----- | ------- | ----------- |
| Name oder Property | — | Meta-Name (`description`) oder Property (`og:image`). |
| Inhalt | — | Wert, bei der Ausgabe HTML-escaped. |
| Attributtyp | `name` | `name`, `property`, `itemprop`, `http-equiv` oder beliebiger Attributname. |
| Markup zurückgeben | aus | Ein, gibt den gebauten Meta-String zurück, statt ihn im Head-Code zu registrieren. |
| Mehrfach zulassen | aus | Ein, hängt an, statt zu überschreiben — verwendet für mehrere `og:image`-Werte. |

## Beispiele {/* #examples */}
```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Eigene Head-Einträge werden unverändert eingefügt und nicht durch den Replacement-Durchlauf geleitet. Schreiben Sie für einen `og:image`-Eintrag eine vollständige URL, zum Beispiel `https://example.com/images/share.png`; ein `{SITE}`-Tag in Head-Code bleibt wörtlich.

:::note
- `{DOCTYPE_LANG}` wählt auch lokalisierte Monats- und Tagesnamen in den [Datums-Tags](08-date-time.md) aus.
- `{SITE}` in einem kanonischen Wert wird zur Installations-URL erweitert; siehe [Website- und Server-Tags](03-site.md).
- Ein Wert, der in einer Login-Formular-URL mit `{SITE}` beginnt, wird auf dieselbe Weise erweitert; siehe [Login-Funktionen](09-login-functions.md).
:::

## Siehe auch {/* #see-also */}
- [Website- und Server-Tags](03-site.md)
- [Artikel-Tags](05-article.md)
- [Datum und Uhrzeit](08-date-time.md)
- [Login-Funktionen](09-login-functions.md)
