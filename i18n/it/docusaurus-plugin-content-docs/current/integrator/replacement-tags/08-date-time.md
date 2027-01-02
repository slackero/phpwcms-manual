---
title: Data e ora
description: Documenta i tag di sostituzione fissi e parametrici per data e ora e le loro opzioni di formattazione.
sidebar_position: 8
---

# Data e ora

Esistono due gruppi di tag di data: tag fissi che prendono il formato dalla configurazione e tag parametrici che nominano direttamente il formato `date()` di PHP all'interno del tag.

## Sintassi {/* #syntax */}

```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Tag fissi {/* #fixed-tags */}

| Tag | Formato predefinito | Descrizione |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Data corrente, estesa (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Data corrente, media (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Data corrente. |
| `{DATE_ARTICLE}` | `Y/m/d` | Data dell'articolo mostrato, formattata con il valore predefinito del template della data dell'articolo. |
| `{TIME_LONG}` | `H:i:s` | Ora corrente con secondi. |
| `{TIME_SHORT}` | `H:i` | Ora corrente. |
| `{TIME_ARTICLE}` | `H:i` (formato ora breve) | Ora dell'articolo mostrato. |

I tag di data fissi si formattano con i valori predefiniti del template di data, quindi l'impostazione della lingua della data localizza i nomi di mesi e giorni. Tutti i valori derivano per impostazione predefinita dalla configurazione; nei valori predefiniti del template configuri la chiave della lingua e le stringhe di formato.

## Tag parametrici {/* #parametric-tags */}

Il passaggio parametrico delle date viene eseguito sulla pagina assemblata dopo il rendering dell'articolo e per voce all'interno dei template dell'elenco di articoli, sostituendo:

| Tag | Data usata |
| --- | --------- |
| `{DATE:format}` | Data dell'articolo in vista articolo, ora corrente altrimenti. |
| `{NOW:format}` | Sempre l'ora corrente. |
| `{LIVEDATE:format}` | Data live dell'articolo. Il contenuto `[LIVEDATE]…[/LIVEDATE]` resta solo quando impostata. |
| `{KILLDATE:format}` | Data kill dell'articolo. Il contenuto `[KILLDATE]…[/KILLDATE]` resta solo quando impostata. |

Fuori dalla vista di dettaglio dell'articolo il passaggio usa l'ora corrente per tutti e quattro i valori, quindi `{LIVEDATE:…}` e `{KILLDATE:…}` renderizzano lì l'ora corrente.

Il formato segue i codici `date()` di PHP.

### Parametro lang {/* #lang-parameter */}

```
{DATE:j. F Y lang=de}
```

Quando il tag termina con ` lang=<due lettere>`, il renderer passa a nomi localizzati di giorni e mesi per quella lingua. I file di lingua delle date forniti coprono le lingue di phpwcms, con alias `cz` in `cs`, `se` in `sv`, `vn` in `vi`, `el` in `gr`, `uk` in `ua`, `zh` in `zh-cn` e `in` in `id`. Una lingua vuota usa `{DOCTYPE_LANG}`.

Senza il parametro `lang`, le lettere di formato per giorni e mesi si localizzano comunque automaticamente quando la lingua del documento non è `en` e il formato contiene `M`, `F`, `D` o `l`; altrimenti viene eseguito il formato `date()` semplice.

### Opzione set {/* #set-option */}

```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

I callback delle date accettano un ` set=` finale nella parte del formato: un valore numerico è il timestamp diretto, una stringa viene analizzata in un timestamp. Senza di esso il tag usa la data dell'articolo.

## Variante GMDATE {/* #gmdate-variant */}

Un'altra coppia parametrica si applica solo al testo delle email della newsletter e alla verifica del frontend, non alle pagine normali:

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` accetta un timestamp o una stringa di data; `{GMDATE:…}` renderizza in UTC. Usa la famiglia `{DATE:…}` sopra sulle pagine normali.

## SORTDATE {/* #sortdate */}

Il content part News aggiunge `{SORTDATE:format}` all'interno dei propri template delle voci, associato alla data di ordinamento della voce — un tag con ambito del content part. Il tag si risolve tramite gli stessi callback delle date sopra.

## Esempi {/* #examples */}

```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- La documentazione precedente elenca `{DATE_M_<format>}` e varianti simili per i mesi; in phpwcms 2.x non esiste alcun handler di questo tipo. Usa `{DATE:format lang=xx}` per ottenere un output localizzato.
- `{DOCTYPE_LANG}` imposta la lingua predefinita del documento per la localizzazione delle date; vedi [tag meta e head](07-meta.md).
- Le date dell'articolo che alimentano i tag parametrici sono descritte in [tag di articolo](05-article.md).
:::

## Vedi anche {/* #see-also */}

- [Tag di articolo](05-article.md)
- [Tag meta e head](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
