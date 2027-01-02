---
title: RSS
description: Dokumentiert das Replacement Tag für das RSS-Icon und das Markup für Feed-Links in Frontend-Templates.
sidebar_position: 10
---

# RSS

phpwcms liefert Feeds über seinen Feed-Endpunkt aus, und die Template-Ebene bietet das RSS-Icon-Tag sowie Markup für Feed-Links.

## Syntax {/* #syntax */}
```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Tags {/* #tags */}
| Tag | Standard | Beschreibung |
| --- | ------- | ----------- |
| `{RSSIMG}` | Inline-SVG-Feed-Icon | Ersetzt durch den Template-Standardwert für das RSS-Bild. Der Standardwert ist ein Inline-SVG-Feed-Icon (`width="14" height="14"`, Füllung `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Text-Markup, das ein Link zu `feeds.php?feed=<id>` wird; der innere Text ist die Link-Bezeichnung. |

## `{RSSIMG}` {/* #rssimg */}
```
{RSSIMG}
```

Überschreiben Sie den Template-Standardwert für das RSS-Bild in einer Overwrite-Datei für Template-Standardwerte, um eigenes Icon-Markup zu platzieren. `{RSSIMG}` wird im späten Kaskadenblock mit den anderen globalen Tags (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` und `{BROWSE}`) aufgelöst, nach den Platzhaltern des Suchformulars.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Feed-Link-Markup {/* #feed-link-markup */}
Die Text-Markup-Ebene wandelt das Muster unten in einen Link zu `feeds.php?feed=<id>` um:

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

Die Link-Klasse stammt aus dem Template-Standardwert für die Klasse `link-rss` (standardmäßig `link-rss`). Feed-IDs und ihre Definitionen stammen aus der Feed-Konfigurationsdatei.

## Beispiele {/* #examples */}
Verlinkt einen Feed mit dem mitgelieferten Icon:

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Verwendet die Text-Markup-Form in einem Content Part:

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Feed-Listen-Template (Content Part 22) {/* #feed-listing-template-content-part-22 */}
Der RSS-Feed-Import-Content-Part liefert eigene Template-Felder, die innerhalb dieses Content Parts aufgelöst werden — `{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` und die Eintragsfelder innerhalb von `{ITEMS}`. Sie gehören zur Content-Part-Referenz, nicht zur globalen Tag-Kaskade.

Der News-Content-Part umschließt seine Ausgabe aus demselben Grund mit `[NEWS_ENTRIES]…[/NEWS_ENTRIES]`.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` und andere feed-spezifische Replacement Tags aus älterer Dokumentation haben in phpwcms 2.x keinen Handler. Erzeugen Sie Feed-Seiten über den Feed-Endpunkt oder ein Frontend-Render-Skript.
- `{RSSIMG}` ist auch bei den globalen [Website- und Server-Tags](03-site.md) aufgeführt.
- Die Such- und Browse-Tags teilen sich denselben Kaskadenplatz; siehe [Funktionen und sonstige Tags](11-functions-misc.md).
:::

## Siehe auch {/* #see-also */}
- [Website- und Server-Tags](03-site.md)
- [Funktionen und sonstige Tags](11-functions-misc.md)
- [Übersicht der Replacement Tags](01-overview.md)
- [RSS-Feed-Content-Part](../../editor/content-parts/22-rss-feed.md)
