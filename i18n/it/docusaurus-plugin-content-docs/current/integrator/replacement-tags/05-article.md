---
title: Tag di articolo
description: Risolve valori a livello di articolo come autore, categoria e date, ed elenca i campi del template di riepilogo dell'articolo.
sidebar_position: 5
---

# Tag di articolo

Quando la richiesta mostra un articolo, phpwcms memorizza i dati dell'articolo nel contesto della pagina e aggiunge un passaggio specifico dell'articolo alla cascata di sostituzione. I tag sotto si risolvono sull'intera pagina — template di layout, codice di header e footer e output dei content part.

## Sintassi {/* #syntax */}

```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Tag {/* #tags */}

| Tag | Predefinito | Descrizione |
| --- | ------- | ----------- |
| `{AUTHOR}` | autore dell'articolo | Nome dell'autore dell'articolo mostrato, protegge con `[AUTHOR]…[/AUTHOR]`; vuoto in modalità elenco. |
| `{CATEGORY}` | nome del livello corrente | Nome del livello della struttura dell'articolo in vista articolo, nome del livello corrente in modalità elenco. |
| `{DATE_ARTICLE}` | — | Data dell'articolo formattata con il valore predefinito del template della data dell'articolo; vedi [tag di data](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Ora dell'articolo formattata con il valore predefinito del template dell'ora breve. |
| `{CURRENT_ARTICLEID}` | `0` | ID numerico dell'articolo in rendering, `0` nelle pagine di livello. |
| `{CURRENT_CATEGORYID}` | `0` | ID numerico del livello della struttura corrente. |

In modalità elenco senza vista di dettaglio articolo, `{AUTHOR}` viene renderizzato vuoto e i tag di data ripiegano sull'ora corrente.

Le sezioni seguono il modello di guardia standard: `[AUTHOR]…[/AUTHOR]` mantiene il contenuto solo quando il valore esiste, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` lo mantiene altrimenti.

## Campi di data dell'articolo {/* #date-fields-of-the-article */}

Il passaggio parametrico delle date riceve la data dell'articolo più le date live e kill dell'articolo mostrato e renderizza i [tag di data](08-date-time.md) su tutta la pagina:

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` e `[KILLDATE]…[/KILLDATE]` mantengono il contenuto interno solo finché è impostata la data live o kill, così un template può nascondere una riga di data per articoli senza scadenza.

## Campi del template di riepilogo dell'articolo {/* #article-summary-template-fields */}

Il dettaglio dell'articolo viene renderizzato tramite il ripiego del set di template attivo, poi il ripiego del set legacy, oppure tramite un template di riepilogo personalizzato. Il renderer del dettaglio compila:

| Campo | Contenuto |
| ----- | -------- |
| `{TITLE}` / `{SUB}` | titolo e sottotitolo dell'articolo |
| `{SUMMARY}` | testo del riepilogo, soppresso quando l'articolo nasconde il riepilogo |
| `{IMAGE}` | elemento `img` dell'immagine di riepilogo |
| `{ZOOMIMAGE}` | markup del link zoom quando configurato |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | URL della destinazione dell'immagine e target dai dati della didascalia |
| `{THUMB_*}` / `{IMAGE_*}` | valori dell'anteprima e dell'immagine zoom (nome, relativo, assoluto, larghezza, altezza, estensione) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | identità del file originale |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | valori della didascalia dai dati del file |
| `{EDITOR}` | nome dell'autore |
| `{MORE}` | un singolo spazio mentre l'articolo ha un link di approfondimento |
| `{CLASS}` | classe CSS dalle parole chiave `*CSS-class*` e dai meta dell'articolo |
| `[SYSTEM]…[/SYSTEM]` | content part del blocco `SYSTEM` dell'articolo |

Il rendering dell'elenco usato da [SHOW_CONTENT](04-show-content.md) aggiunge campi in più: `{SUMMARY:n}` riepilogo limitato in parole, `{CATEGORYID}`, `{ARTICLELINK}` e `{TARGET}`, `{ARTICLEID}`, `{MORE}` come markup completo di approfondimento e `{SPACE}` tra le voci.

La navigazione dell'elenco di articoli è una stringa di template separata inserita in alto o in basso nell'elenco; al suo interno `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` o `{NAVI:1-3}` costruiscono i link di pagina e `{POS}` indica se si trova in alto o in basso. I dettagli per la paginazione analoga dei content part si trovano in [paginazione dei content part](06-cp-paginate.md).

## Titolo della pagina {/* #page-title */}

Per la vista articolo, phpwcms costruisce il titolo della pagina da tre parti: titolo del layout, nome del livello dell'articolo e titolo dell'articolo. Si uniscono nell'ordine configurato da `layout_title_order` (`0` a `14`, predefinito `0` = titolo del layout, livello, articolo), separati da `layout_title_spacer` (predefinito ` | `). Un titolo personalizzato impostato per l'articolo o il livello sovrascrive quello composto. Vedi [tag meta e head](07-meta.md).

## Esempi {/* #examples */}

Mostra la riga dell'autore solo quando esiste un autore:

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Mostra il nome del livello e una data dell'articolo formattata:

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- Le varianti `{ARTICLE:FIELD}` note dalla documentazione precedente non esistono in phpwcms 2.x. I campi dell'articolo arrivano ai template tramite i campi del template di riepilogo sopra, oppure tramite i valori meta dell'articolo — descrizione e parole chiave — descritti in [tag meta e head](07-meta.md).
- I tag di data vengono risolti su tutta la pagina, quindi puoi inserire `{DATE_ARTICLE}` e `{TIME_ARTICLE}` anche nel template di layout.
:::

## Vedi anche {/* #see-also */}

- [SHOW_CONTENT](04-show-content.md)
- [Tag meta e head](07-meta.md)
- [Data e ora](08-date-time.md)
- [Panoramica dei tag di sostituzione](01-overview.md)
