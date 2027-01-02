---
title: RSS
description: Documenta il tag di sostituzione dell'icona RSS e il markup del link al feed per i template del frontend.
sidebar_position: 10
---

# RSS

phpwcms serve i feed dal proprio endpoint di feed e il livello dei template offre il tag dell'icona RSS più il markup del link al feed.

## Sintassi {/* #syntax */}

```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Tag {/* #tags */}

| Tag | Predefinito | Descrizione |
| --- | ------- | ----------- |
| `{RSSIMG}` | icona feed SVG inline | Sostituito dal valore predefinito del template dell'immagine RSS. Il valore predefinito è un'icona feed SVG inline (`width="14" height="14"`, riempimento `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Markup testuale che diventa un link a `feeds.php?feed=<id>`; il testo interno è l'etichetta del link. |

## `{RSSIMG}` {/* #rssimg */}

```
{RSSIMG}
```

Sovrascrivi il valore predefinito del template dell'immagine RSS in un file di sovrascrittura dei valori predefiniti del template per inserire il tuo markup dell'icona. `{RSSIMG}` viene risolto nel blocco finale della cascata con gli altri tag globali (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` e `{BROWSE}`), dopo i segnaposto del modulo di ricerca.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Markup del link al feed {/* #feed-link-markup */}

Il livello di markup del testo converte il seguente schema in un link a `feeds.php?feed=<id>`:

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

La classe del link proviene dal valore predefinito del template della classe `link-rss` (`link-rss` per impostazione predefinita). ID dei feed e loro definizioni provengono dal file di configurazione dei feed.

## Esempi {/* #examples */}

Collega un feed con l'icona fornita:

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Usa la forma di markup testuale all'interno di un content part:

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Template di elenco del feed (content part 22) {/* #feed-listing-template-content-part-22 */}

Il content part di importazione del feed RSS fornisce i propri campi template, risolti all'interno di quel content part — `{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` e i campi della voce all'interno di `{ITEMS}`. Appartengono al riferimento del content part, non alla cascata globale dei tag.

Il content part News racchiude il proprio output in `[NEWS_ENTRIES]…[/NEWS_ENTRIES]` per lo stesso motivo.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` e altri tag di sostituzione per feed della documentazione precedente non hanno un handler in phpwcms 2.x. Genera le pagine dei feed tramite l'endpoint dei feed o uno script render del frontend.
- `{RSSIMG}` è elencato anche tra i [tag di sito e server](03-site.md) globali.
- I tag di ricerca e navigazione condividono lo stesso slot della cascata; vedi [tag di funzioni e varie](11-functions-misc.md).
:::

## Vedi anche {/* #see-also */}

- [Tag di sito e server](03-site.md)
- [Tag di funzioni e varie](11-functions-misc.md)
- [Panoramica dei tag di sostituzione](01-overview.md)
- [Content part RSS feed](../../editor/content-parts/22-rss-feed.md)
