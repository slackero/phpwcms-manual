---
title: Replacement Tags
description: Erklärt, was Replacement Tags sind, wo sie wirken und wie die Tag-Gruppen organisiert sind.
sidebar_position: 1
---

# Replacement Tags

Replacement Tags sind `{NAME}`- oder `{NAME:parameter}`-Marker, die phpwcms in generiertes HTML, Text oder Werte auflöst. Sie sind die Ebene des Template-Entwicklers zwischen Rohinhalt und fertiger Seite. phpwcms löst sie spät in der Anfrage auf, nachdem jeder Content Part gerendert wurde, sodass ein Tag, der irgendwo in einem Template steht — oder in ein Inhaltsfeld eingefügt wird — gleich behandelt wird.

## Wo Replacement Tags wirken {/* #where-replacement-tags-work */}
Alles, was der Renderer erzeugt, landet in einem zusammengesetzten Seitenstring, und der Replacement-Durchlauf arbeitet über diesen String. Tags wirken daher überall dort, wo Sie Template-Text schreiben können:

- **Layout-Templates** — das Seitengerüst, das im Admin-Bereich verwaltet wird.
- **Inhaltsabschnitt-Vorlagen** — Templates im aktiven Template-Set, eigene Templates und die mitgelieferten Standardwerte.
- **Admin-Header- und Footer-Code eines Templates** — die Blockfelder `HEADER` und `FOOTER`, die im Template-Datensatz gespeichert sind.
- **Eigene Blöcke** — zusätzliche Blöcke, die ein Layout-Template definiert.
- **Felder von Strukturebenen und Artikeln** — zum Beispiel Schlüsselwörter der Ebene oder ein eigener kanonischer Wert.

Layout-Block-Tags wie `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` und `{FOOTER}` werden direkt aus dem gerenderten Artikel-Stack gefüllt, bevor der Replacement-Durchlauf läuft. Diese finden Sie unter [Layout-Tags](../layout-tags/index.md).

## Syntax {/* #syntax */}
| Form | Zweck |
| ---- | ------- |
| `{NAME}` | Einfaches Tag ohne Parameter. |
| `{NAME:parameter}` | Tag mit einem Parameter. |
| `{NAME:a,b,c}` | Tag mit kommagetrennten Parametern; lassen Sie nachfolgende Parameter leer (`,,`), wenn Sie sie überspringen. |
| `[NAME]…[/NAME]` | Abschnitt, der seinen Inhalt behält, wenn ein Wert oder eine Bedingung existiert. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Abschnitt, der seinen Inhalt behält, wenn der Wert oder die Bedingung nicht existiert. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Kommentar-Abschnittsmarker; der innere Inhalt wird als Ganzes behalten oder entfernt. |
| `[comment]…[/comment]` | Wird vor dem Replacement-Durchlauf entfernt; verwenden Sie es für Erklärungen oder zum Ausblenden von Markup. |

Parameter werden durch Kommas getrennt, sofern ein Tag kein anderes Trennzeichen dokumentiert. Setzen Sie Klassennamen oder Werte nicht in Klammern. Tagnamen unterscheiden zwischen Groß- und Kleinschreibung: Schreiben Sie `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` und `{SHOW_CONTENT:…}` genau wie dargestellt. Template-Blöcke, die von der Content-Part-Template-Engine gerendert werden, etwa `[IMAGE]…[/IMAGE]`, und das Tag `{URL:…}` passen unabhängig von der Groß-/Kleinschreibung; alle anderen Tags und Blöcke, einschließlich `{SOCIAL_SHARE}` und `[PRINT]`, unterscheiden zwischen Groß- und Kleinschreibung.

## Verarbeitungsreihenfolge {/* #processing-order */}
phpwcms rendert alle Content Parts des aktuellen Artikels (oder die Artikelliste der Ebene), setzt das Layout zusammen und löst die Seite dann in dieser Reihenfolge auf:

1. Blöcke `[404]…[/404]` und `[404_ELSE]…[/404_ELSE]`.
2. Layout-Render oder Drucklayout; `{CONTENT}` wird durch den gerenderten Inhalt ersetzt, `{CURRENT_URL}` im Druckmodus.
3. Eigene Blöcke: `{KEY}` aus dem Blockwert gefüllt, umschlossen von `[KEY]…[/KEY]` und `[KEY_ELSE]…[/KEY_ELSE]`.
4. Blöcke `[comment]…[/comment]` werden entfernt.
5. Tab-Marker von Content Parts.
6. Abschnitte `[IF_LIST_MODE]` und `[ELSE_LIST_MODE]`.
7. Gerätebedingungen `<!--if:…-->…<!--/if-->` (erster Durchlauf).
8. `{CURRENT_ARTICLEID}` und `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` mit `{LEVEL<n>_ID}`.
10. Abschnitte `[IF_CAT:id,id]` und `[IF_NOTCAT:…]` mit `{IF_CAT_ID}` und `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` und `{TEMPLATE}`; dann Inline-PHP-Tags, wenn Inline-PHP aktiviert ist.
13. `{BREADCRUMB…}`, dann `{NAV_LIST_UL:…}`, dann veraltete Navigations-Tags, wenn der veraltete Modus gesetzt ist.
14. Feste Datums- und Uhrzeit-Tags: `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Platzhalter des Suchformulars `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. Die Text-Markup-Ebene — BBCode, Markdown und ähnliche Eingabeformatierung — plus alle registrierten globalen Replacement-Paare. Die Konfigurationsoption `parse_html_mode` entscheidet, ob dies hier läuft (leer oder `before`, der Standard), später (`after`) oder zweimal (`before+after`).
18. Frontend-Render-Skripte und Modul-Frontend-Renderer; Skripte können hier eigene globale Replacement-Paare hinzufügen.
19. Gerätebedingungen (letzter Durchlauf), erneut Inline-PHP, `{LAZY_LOADING}`.
20. Automatische Meta-Werte `description` und `keywords`, Open Graph und Twitter Cards sowie das Meta-Tag `generator`.
21. Links `[PRINT]` und `[PRINT_PDF]`, dann `{AUTHOR}`, die `{DATE:…}`-Familie und `{CATEGORY}`.
22. `{SOCIAL_SHARE…}` und Head-Injection-Kommentare für JS und CSS.
23. Content-Part-Paginierung: `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` und `[CP_PAGINATE_MENU]`.
24. Abschnitte `LOGGED_IN` und `LOGGED_OUT`, Umwandlung von `[HTML]` und `[HTML_SPECIAL]`.
25. Cookie-Einwilligung, Tracking-Codes, Alias-URL-Rewriting, Sprachblöcke `[LANG:xx]` und `@@Text@@`-Tokens.
26. Späte Bereinigung von `[comment]…[/comment]` und Entfernung gewöhnlicher Inline-HTML-Kommentare.
27. Dokumentzusammenstellung: Doctype mit `{DOCTYPE_LANG}`, Base-Href, `title`, CSS-Dateien, eigener Head-Code, Body-Tag und Body-JS.

Die festen Tags `{DATE_*}` und `{TIME_*}` und die parametrische `{DATE:…}`-Familie laufen über die ganze Seite, sodass Datums-Tags überall aufgelöst werden — im Layout, im Header und Footer sowie in der Ausgabe von Content Parts gleichermaßen.

## Eigene Replacement Tags {/* #custom-replacement-tags */}
Ein Frontend-Render-Skript registriert eigene Tags, indem es Schlüssel-Wert-Paare zur globalen Replacement-Liste hinzufügt:

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

Die Paare werden durch einfaches Ersetzen von Zeichenketten während der Text-Markup-Ebene und nach den Skripten angewendet, daher halten Sie den Schlüssel als Literalstring mit geschweiften Klammern. Ein Frontend-Render-Skript liegt im aktiven Skriptordner und läuft bei jeder Frontend-Anfrage.

## Beispiele {/* #examples */}
Tag in einem Layout-Template:

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Abschnittsschutz um einen optionalen Wert:

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Tag-Gruppen {/* #tag-groups */}
| Seite | Gruppe |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | ul/li-Navigation aus dem Strukturbaum |
| [Website- und Server-Tags](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | Artikel und Content Parts einbetten |
| [Artikel-Tags](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, Felder der Artikelzusammenfassung |
| [Content-Part-Paginierung](06-cp-paginate.md) | `{CP_PAGINATE}` und zugehörige Tags |
| [Meta- und Head-Tags](07-meta.md) | Seitentitel, Canonical, Open Graph, `{DOCTYPE_LANG}` |
| [Datum und Uhrzeit](08-date-time.md) | `{DATE_*}`, `{TIME_*}`, `{DATE:…}`-Familie |
| [Login-Funktionen](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, Frontend-Login-Tags |
| [RSS](10-rss.md) | `{RSSIMG}`, Feed-Links |
| [Funktionen und sonstige Tags](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, Suchformular, Sprachblöcke, `@@Text@@` |

## Veraltete Replacement Tags {/* #deprecated-replacement-tags */}
Die folgenden Tags existieren noch, werden aber nur gerendert, wenn der veraltete Modus in der Konfigurationsdatei aktiviert ist:

- Navigation: `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Bilder: `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Zwei weitere alte Verhaltensweisen hängen nicht von diesem Schalter ab: `{GT:…}` wird nur gerendert, wenn die Moduloption für Google Translate gesetzt ist, und alte URLs für skalierte Bilder werden bei der Ausgabe auf den aktuellen Resize-Pfad umgeschrieben. Verwenden Sie veraltete Tags nicht in neuen Templates.

## Siehe auch {/* #see-also */}
- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Funktionen und sonstige Tags](11-functions-misc.md)
- [Layout-Tags](../layout-tags/01-layout-tags.md)
