---
title: SHOW_CONTENT
description: Incorpora riepiloghi di articoli o content part renderizzati da altri articoli nella pagina corrente.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` porta contenuto renderizzato nella pagina corrente: interi teaser di riepilogo di articoli (modalità `AS*`) oppure l'output di singoli content part (modalità `CP*`). Viene valutato una volta per pagina assemblata, quindi il contenuto incorporato non può contenere un altro `{SHOW_CONTENT}`.

## Sintassi {/* #syntax */}

```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` seleziona cosa recuperare e come ordinare; i valori restanti separati da virgole sono ID di articolo (per `AS*`) o ID di content part (per `CP*`).

## Parametri {/* #parameters */}

| # | Parametro | Predefinito | Descrizione |
| - | --------- | ------- | ----------- |
| 1 | modalità, `\|count` o `\|template` facoltativi | — | Modalità dalle tabelle sotto; la parte prima della prima virgola può portare `\|count` e/o `\|template` nelle modalità `AS`. |
| 2…n | elenco ID | — | ID di articolo (`AS*`) o ID di content part (`CP*`). Le voci non numeriche vengono scartate; vengono caricati solo ID numerici maggiori di 0. |

I suffissi `|count` e `|template` si applicano alle modalità `AS`: `AS|10` limita l'output a 10 articoli, `AS|10|custom.tmpl` nomina anche un template di elenco, `AS|custom.tmpl` nomina solo il template. Un nome di template è accettato quando esiste un template di elenco con quel nome nel set di template attivo o nei template personalizzati, oppure quando è il letterale `default`.

## Modalità AS — riepiloghi di articoli {/* #as-modes--article-summaries */}

`AS` restituisce riepiloghi di articoli renderizzati tramite un template di elenco. Suffissi di ordinamento (`L` = live, `K` = kill, `C` = data di modifica, `R` = casuale, `T` = parola chiave):

| Modalità | Ordinamento | Nota |
| ---- | ---- | ---- |
| `AS` | nessun ordinamento esplicito, ordine degli ID indicati | |
| `AS*P` (aggiungi `P` a una modalità base) | come la modalità base | aggiunge la priorità dell'articolo davanti alla colonna di ordinamento |
| `ASL` / `ASLD` | data live crescente / decrescente | data live |
| `ASK` / `ASKD` | data kill crescente / decrescente | data kill |
| `ASC` / `ASCD` | data di modifica crescente / decrescente | data di modifica |
| `AST` / `ASTD` | parola chiave crescente / decrescente | parola chiave |
| `ASR` | casuale | casuale |

### Opzioni di selezione AS {/* #as-selection-options */}

Invece di un elenco di ID, il secondo parametro può essere una parola chiave:

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Parola chiave | Comportamento |
| ------- | -------- |
| `new` (predefinita) | Articoli più recenti, data di creazione decrescente; limita il conteggio con il suffisso `\|count` nel blocco della modalità. |
| `random` | Scelta casuale dall'insieme corrispondente; stesso trattamento del conteggio. |
| `related` | Confronta il campo parole chiave dell'articolo con ogni parola chiave successiva; `\|AND` richiede ogni parola chiave, `\|OR` (predefinito) una qualsiasi. L'articolo corrente viene escluso automaticamente. |

Tutte le richieste `AS` escludono automaticamente gli articoli eliminati, rispettano la modalità di visibilità e la finestra live/kill ed escludono l'ID dell'articolo corrente.

## Modalità CP — content part {/* #cp-modes--content-parts */}

| Modalità | Comportamento |
| ---- | -------- |
| `CP` | Renderizza un content part tramite il suo ID CP. Salta i content part assegnati ai blocchi `CPSET` o `SYSTEM`. |
| `CPA` | Renderizza i content part dell'articolo stesso (ID = ID di articolo), escludendo `CPSET` e `SYSTEM`, nell'ordine di ordinamento manuale. |
| `CPAD` | Come `CPA`, decrescente. |
| `CPS` | Renderizza un content part tramite ID CP, solo blocco `SYSTEM`. |
| `CPAS` / `CPASD` | Come `CPA`, ma solo content part del blocco `SYSTEM`, crescente o decrescente. |

L'output di un content part riesegue l'intero renderer del content part con spaziatura, link superiore e link di modifica del frontend configurati per ogni content part. I content part alias risolvono la propria destinazione e i content part di modulo vengono renderizzati solo mentre il modulo è attivo. Nei template dei content part puoi stampare l'ID del content part con `{CPID}` o `[%CPID%]`.

Si applica il controllo degli accessi: i content part la cui impostazione di autorizzazione nega lo stato di login corrente del frontend vengono saltati.

## Output {/* #output */}

L'output `AS` proviene dal renderer dell'elenco di riepilogo degli articoli. Il template predefinito legge il ripiego del set di template attivo, poi il ripiego del set legacy; il blocco della modalità può nominare un altro template. I campi del template:

| Campo | Contenuto |
| ----- | -------- |
| `{TITLE}` / `{SUB}` | titolo e sottotitolo dell'articolo, protetti da `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | testo del riepilogo, limitato a `n` parole (valore negativo: caratteri) |
| `{CATEGORYID}` | ID del livello dell'articolo |
| `{CLASS}` | classe dell'articolo dalle parole chiave `*CSS-class*` e dai meta dell'articolo |
| `{IMAGE}` | elemento `img` dell'immagine dell'elenco |
| `{ZOOMIMAGE}` | markup zoom o popup del link quando configurato |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | valori dell'anteprima generata |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | valori dell'immagine zoom |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | valori del file originale |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | parti della didascalia dell'immagine dai dati del file |
| `{ARTICLELINK}` / `{TARGET}` | destinazione del link dell'articolo, attributo target |
| `{EDITOR}` / `{ARTICLEID}` | nome dell'autore, ID dell'articolo |
| `{MORE}` | markup di approfondimento dal valore predefinito del template del link di approfondimento |
| `{SPACE}` | impostato per ogni voce dopo la prima |
| `[SYSTEM]…[/SYSTEM]` | renderizza i content part del blocco `SYSTEM` dell'articolo (ambito dettaglio o elenco) |
| campi data | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, vedi [tag di data](08-date-time.md) |

Paginazione: il renderer dell'elenco di articoli renderizza anche la navigazione dell'elenco di articoli quando il livello pagina. La posizione in alto/in basso dell'elenco e un nome di tag globale vengono configurati con il valore predefinito del template di paginazione degli articoli; con un valore `rt{RT}` la navigazione è esposta alla pagina come tag globale `{RT}`.

## Esempi {/* #examples */}

```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
Non annidare `{SHOW_CONTENT}` nel contenuto che incorpora; il tag viene risolto una volta per pagina.
:::

:::tip
Per la vista di dettaglio di un singolo articolo, usa invece i [tag di articolo](05-article.md) e i campi del template di riepilogo.
:::

## Vedi anche {/* #see-also */}

- [Tag di articolo](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Data e ora](08-date-time.md)
- [Panoramica dei tag di sostituzione](01-overview.md)
