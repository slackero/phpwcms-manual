---
title: Layout-Tags
description: Referenz der Layout-Template-Tags, Abschnitte, Parameter und praktischen Beispiele für Header, Main, Left, Right, Footer, Navigation, Datumsangaben und Inhaltsauswahl.
sidebar_position: 1
---

# Layout-Tags

Layout-Tags sind Platzhalter in Blocktexten von Layout-Templates und im Seiten-Markup. Ein Tag fügt entweder einen Wert ein oder umschließt einen bedingten Abschnitt.

Es gibt zwei Notationen: `{TAG}` fügt einen Wert ein, optional mit Parametern als `{TAG:parameter}`. `[TAG]…[/TAG]` behält seinen Inhalt, wenn der Wert existiert, und `[TAG_ELSE]…[/TAG_ELSE]` wird gerendert, wenn der Wert leer ist.

Tags funktionieren in Blöcken von Layout-Templates und in Content-Part-Templates gleichermaßen. Die meisten Tags unterscheiden zwischen Groß- und Kleinschreibung und müssen in Großbuchstaben geschrieben werden; nur wenige Handler akzeptieren gemischte Schreibweise, etwa `{URL:…}`.

## Content-Blöcke {/* #content-blocks */}
| Tag | Beschreibung |
| --- | --- |
| `{CONTENT}` | Gerenderter Artikel-Stack, im Listenmodus oder im Artikeldetailmodus |
| `{HEADER}` | Content Parts, die dem Header-Block zugewiesen sind |
| `{LEFT}` | Content Parts, die dem Left-Block zugewiesen sind |
| `{RIGHT}` | Content Parts, die dem Right-Block zugewiesen sind |
| `{FOOTER}` | Content Parts, die dem Footer-Block zugewiesen sind |
| `{<CUSTOMBLOCK>}` | Content Parts, die einem eigenen Block zugewiesen sind, mit dem Blocknamen in Großbuchstaben |

Jeder Block versteht außerdem `[BLOCK]…[/BLOCK]` und `[BLOCK_ELSE]…[/BLOCK_ELSE]` für leere oder gefüllte Blöcke. Wenn ein Blocktext leer ist, werden die unformatierten Content Parts in die Zelle des Seitenlayouts eingefügt. Tags wie `{CONTENT_LEFT}` oder `{CONTENT_TOP}` existieren nicht.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Seitenkontext {/* #page-context */}
| Tag | Beschreibung |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | Aktuelle Artikel-ID (`0` im Listenmodus) und ID der aktuellen Strukturebene |
| `{LEVEL<n>_ID}` | Strukturebenen-ID in Breadcrumb-Tiefe `<n>`; Tiefe `0` ist die Wurzel; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` behält den Inhalt, wenn die Ebene existiert |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Behält den Inhalt, wenn die aktuelle Ebene mit einer der IDs übereinstimmt; das Tag enthält die passende ID |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Behält den Inhalt, wenn die aktuelle Ebene mit keiner der IDs übereinstimmt; das Tag enthält die passende ID |

## Website-Pfade {/* #site-paths */}
| Tag | Beschreibung |
| --- | --- |
| `{SITE}` | Absolute Website-URL einschließlich Installationsordner. `{PHPWCMS_URL}` ist ein Alias nur in `replaceGlobalRT()`-Kontexten wie Newsletter- und Bestätigungsmails. |
| `{TEMPLATE}` | Relativer Pfad des Template-Verzeichnisses. `{PHPWCMS_TEMPLATE}` ist ein Alias nur in `replaceGlobalRT()`-Kontexten wie Newsletter- und Bestätigungsmails. |
| `{SITE_URL}` | Hostname in Mail- und Systemkontexten |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` oder `loading="auto"` mit `decoding="async"`; leer nur, wenn die Einstellung ungültig oder leer ist |
| `{PHPWCMS_RESIZE_IMAGE}` | Pfad des Bild-Resizers oder `im`, wenn URL-Rewriting aktiviert ist |

## Navigation und Struktur {/* #navigation-and-structure */}
| Tag | Beschreibung |
| --- | --- |
| `{NAV_LIST_UL:…}` | Primäre Listen-Navigation; akzeptiert die `NAV_LIST_UL`-Parameter |
| `{BREADCRUMB}` | Breadcrumb-Pfad aus dem Ebenenbaum |
| `{BREADCRUMB:<depth>}` | Breadcrumb, begrenzt auf die angegebene Tiefe |
| `{BREADCRUMB:<depth>,<flag>}` | Breadcrumb mit `<flag>` `1`, das die aktuelle Seite als Klartext anzeigt |
| `[PRINT]…[/PRINT]` | Link zur Druckansicht der aktuellen Seite |
| `[PRINT_PDF]…[/PRINT_PDF]` | Link zur PDF-Ansicht, wenn die PDF-Ausgabe aktiviert ist |
| `{SOCIAL_SHARE}` | Social-Sharing-Links |
| `{SOCIAL_SHARE:options}` | Social-Sharing-Links mit Optionen |
| `{RSSIMG}` | Standard-RSS-Icon |

## Datumsangaben und Artikelinformationen {/* #dates-and-article-information */}
| Tag | Beschreibung |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Aktuelles Datum in den konfigurierten Formaten |
| `{DATE_ARTICLE}` | Artikeldatum im Kurzformat |
| `{TIME_LONG}`, `{TIME_SHORT}` | Aktuelle Uhrzeit |
| `{TIME_ARTICLE}` | Artikelzeit |
| `{DATE:<format>}` | Aktuelles Datum in einem beliebigen PHP-Datumsformat |
| `{NOW:<format>}` | Aktuelles Datum; akzeptiert kleingeschriebenes `set=<timestamp>` |
| `{LIVEDATE:<format>}` | Startdatum des Artikels |
| `{KILLDATE:<format>}` | Enddatum des Artikels |
| `{AUTHOR}` | Name des Artikelautors oder Fallback der Ebene |
| `{CATEGORY}` | Name der aktuellen Ebene |

In Seiten-Templates akzeptieren Datums-Tags ein kleingeschriebenes Suffix `set=<timestamp>`, zum Beispiel `{DATE:d.m.Y set=1700000000}`. Die Großbuchstabenform `SET:<timestamp>` wird nur von `replaceGlobalRT()` für `{DATE:…}` und `{GMDATE:…}` in Mail-Kontexten verarbeitet.

## Inhaltsauswahl {/* #content-selection */}
| Tag | Beschreibung |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Holt Artikel oder Content Parts in einen beliebigen Block |
| `{RELATED:<count>}` | Artikel, die Schlüsselwörter mit dem aktuellen Artikel teilen |
| `{RELATED:<count>:<opts>}` | Verwandte Artikel mit Optionen |
| `{NEW:<count>[:<category-id>]}` | Neueste Artikel; die optionale Kategorie-ID der Strukturebene begrenzt die Liste |
| `{KEYWORD:<keywords>}` | Verwandelt eine Schlüsselwortliste in Links zu passenden Artikeln |
| `{URL:<url>}` | Bindet den Body einer externen HTML-Seite ein. Deaktiviert, sofern `enable_url_rptag = true` nicht gesetzt ist. Cache mit einem Leerzeichen: `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Link zur übergeordneten Ebene; `{BROWSE:NEXT:<text>:<catdown>}` und `{BROWSE:PREV:<text>:<catup>}` verlinken auf den nächsten und vorherigen Artikel; das Flag `0` oder `1` steuert das Absteigen in Unterebenen |

Die `SHOW_CONTENT`-Modi umfassen `AS`, Sortiervarianten wie `ASL`, `AST`, `ASC` und `ASR` (zufällig), optional `D` bei den Sortiervarianten für absteigende Reihenfolge, `CP` für Content-Part-IDs, `CPS`, `CPC`, `CPAD`, `CPAS` und `CPASD`. Hängen Sie Pipe-Optionen an den Modus `AS` an: `{SHOW_CONTENT:AS|5,new}` begrenzt die Anzahl, und `{SHOW_CONTENT:AS|5|template.tmpl,…}` wählt zusätzlich ein Listen-Template aus.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Marker im Suchformular {/* #search-form-markers */}
Handgebaute Suchformulare verwenden `###search_input_field###`, `###search_input_value###` und `###search_input_action:<article-id>###`. Der letzte Marker verweist das Formular auf den Suchartikel.

## Druckbereiche {/* #print-sections */}
| Abschnitt oder Tag | Beschreibung |
| --- | --- |
| `{CURRENT_URL}` | URL der aktuellen Seite in Druck- und PDF-Ausgabe |
| `[NO_PRINT]…[/NO_PRINT]` | Wird in Druck- und PDF-Ausgabe entfernt |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | INI-Optionen für die PDF-Ausgabe: `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Druck- und PDF-Ansichten verwenden `print.tmpl` oder `pdf.tmpl` des aktiven Sets.

## Login-Status {/* #login-state */}
`[LOGGED_IN]…[/LOGGED_IN]` wird für angemeldete Frontend-Benutzer gerendert, `[LOGGED_OUT]…[/LOGGED_OUT]` für anonyme Besucher. Es gibt keine `{LOGIN_*}`-Layout-Tags; das Login-Formular ist ein Content Part.

## Listenmodus, Paginierung und Fehler {/* #list-mode-pagination-and-errors */}
| Abschnitt oder Tag | Beschreibung |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Inhalt, während die Ebene eine Artikelliste rendert; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` wird im Artikeldetailmodus gerendert |
| `[404]…[/404]` | Inhalt des Fehlerblocks, wenn ein 404 erkannt wurde; `[404_ELSE]…[/404_ELSE]` wird gerendert, wenn kein Inhalt gerendert wird |
| `{CP_PAGINATE}` | Seitenzahlen der Content-Part-Paginierung |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | URLs der vorherigen und nächsten Seite |
| `[CP_PAGINATE_MENU]` | Titelmenü paginierter Content Parts |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Umschließt die Paginierungsliste |

## Kommentare, Head-Injection und Sprachblöcke {/* #comments-head-injection-and-language-blocks */}
`[comment]…[/comment]` entfernt seinen Inhalt beim Laden des Templates. Verwenden Sie es für Notizen im Template.

Head-Injection-Kommentare platzieren Skripte und Stylesheets im Seiten-Head:

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

Ein `.js`- oder `.css`-Pfad wird unverändert ausgegeben. Verwenden Sie `{TEMPLATE}` oder einen wurzelrelativen Pfad für Skript- und Stylesheet-Dateien; ein reiner `.css`-Name wird unter `template/inc_css/` aufgelöst. Ein JS-Wert, der `;`, `//` oder `/*` enthält, wird als Inline-Code behandelt und einmal pro eindeutigem Code ausgegeben; stellen Sie ihm `ready`, `domready` oder `onload` voran (gefolgt von Leerzeichen oder `:`), um ihn in den DOM-Ready-Block einzufügen. Jeder andere JS-Wert wird als Plugin-Name aus `template/lib/jquery/plugin/` behandelt. CSS ohne die Endung `.css` wird zu einem Inline-Style-Block.

Wenn die Frontend-Sprachverarbeitung aktiviert ist, behalten `[LANG:de]…[/LANG:de]` und das alte `[de]…[/de]` den Inhalt für die aktive Frontend-Sprache. Das Token `@@Text@@` wird gegen die Übersetzungstabellen aufgelöst, wenn die Verarbeitung von Übersetzungs-Tokens aktiviert ist.

## Veraltete Tags {/* #deprecated-tags */}
Tags wie `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` und `{GT:…}` werden nur gerendert, wenn die Unterstützung veralteter Tags aktiviert ist.

## Siehe auch {/* #see-also */}
- [Replacement Tags](../replacement-tags/01-overview.md)
- [Template-System](../templates/01-template-system.md)
- [Template-Editor](../template-editor/01-template-editor.md)
- [Seitenlayout](../templates/02-layout-templates.md)
