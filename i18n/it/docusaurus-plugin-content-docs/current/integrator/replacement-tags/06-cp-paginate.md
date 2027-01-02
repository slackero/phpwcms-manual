---
title: Paginazione dei content part
description: Divide un articolo in pagine con i tag di paginazione dei content part e le opzioni del menu.
sidebar_position: 6
---

# Paginazione dei content part

La paginazione dei content part trasforma un articolo in più pagine: ogni content part appartiene a una pagina di paginazione e il lettore si sposta con link numerati o link precedente/successivo. I tag sotto vengono renderizzati solo quando l'articolo usa la paginazione; quando l'articolo non ha una seconda pagina, l'intera sezione `CP_PAGINATE` del template viene rimossa.

## Sintassi {/* #syntax */}

```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Inseriscili nel template di riepilogo dell'articolo — il ripiego del set di template attivo, un template di riepilogo personalizzato o una variante di paginazione. Proteggili con le sezioni tra parentesi quadre corrispondenti, ad esempio `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, così il markup scompare quando una direzione non esiste.

## Come vengono raccolte le pagine {/* #how-pages-are-collected */}

Per ogni content part il backend memorizza un numero di pagina di paginazione e un titolo di pagina facoltativo. Le pagine `0` e `1` sono la stessa pagina; i content part senza un numero di paginazione appartengono ad essa. Il renderer raccoglie pagine distinte solo dai content part nel blocco `CONTENT` che sono visibili e dentro la loro finestra live/kill. La pagina richiesta arriva come parte dopo il primo trattino dell'ID dell'articolo, quindi `index.php?aid=12-2` mostra la pagina 2 dell'articolo 12.

Mentre viene mostrata una pagina maggiore di 1, il template di riepilogo dell'articolo ripiega sulla variante di paginazione quando esiste: un template di paginazione nella cartella dei template selezionata, il ripiego di paginazione del set di template attivo, il ripiego del set legacy oppure un ripiego integrato con link precedente, successivo e numerati.

## Tag {/* #tags */}

| Tag | Predefinito | Descrizione |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | Un link per pagina, etichetta = numero di pagina. Classi dei link da `cp-paginate-link` e `cp-paginate-link-active`. Proteggi con `[CP_PAGINATE]…[/CP_PAGINATE]`. |
| `{CP_PAGINATE_PREV}` | — | URL assoluto della pagina precedente, vuoto a pagina 1. |
| `{CP_PAGINATE_NEXT}` | — | URL assoluto della pagina successiva, vuoto nell'ultima pagina. |
| `{CP_PAGINATE_CLASS}` | — | Valore della classe `cp-paginate-link`, una comodità per template fuori dal rendering standard dell'elenco. |

I link numerati sono costruiti dagli attributi del template `cp-paginate`: ogni link è racchiuso da `link-prefix` e `link-suffix` e la sua etichetta da `value-prefix` e `value-suffix`. La gestione della pagina attiva usa la classe `cp-paginate-link-active`.

Quando i link successivo/precedente non sono disabilitati nella configurazione, il renderer scrive anche elementi `link` con `rel="prev"` e `rel="next"` nell'head del documento per la pagina corrente.

## CP_PAGINATE_MENU {/* #cp_paginate_menu */}

`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` renderizza un link per pagina usando il titolo di pagina memorizzato di ogni pagina come etichetta (ripiego: numero di pagina `#n`). I parametri personalizzati sovrascrivono i valori predefiniti:

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Parametro | Predefinito | Descrizione |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML prima di ogni link di voce. |
| 2 | `item_suffix` | `link-suffix` | HTML dopo ogni link di voce. |
| 3 | `active_class` | `cp-paginate-link-active` | Classe per il link della pagina attiva; quando vuota viene usata la classe predefinita `cp-paginate-link-active` (`page-link active`). |
| 4 | `hide_active` | `0` | `1` esclude dal menu la pagina attiva invece di contrassegnarla. |

Con parametri personalizzati il contorno esterno (`wrap-prefix` e `wrap-suffix`) viene omesso; senza di essi si applicano i valori predefiniti, quindi il menu viene renderizzato come elenco `<ul class="pagination">` per impostazione predefinita.

## Esempi {/* #examples */}

Template con markup predefinito:

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Output per un articolo di due pagine in cui la pagina richiesta arriva come `aid=12-2`:

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Link precedente e successivo protetti da sezioni:

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menu con titoli delle pagine e pagina attiva nascosta:

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- Il link alla pagina 1 rimanda all'alias della pagina — alias dell'articolo quando l'articolo ne ha uno, altrimenti alias del livello, altrimenti l'ID dell'articolo; tutte le altre pagine usano l'ID dell'articolo e il numero di pagina anche quando l'articolo ha un alias.
- I nomi predefiniti di classi e attributi provengono dalla configurazione predefinita: classi `page-link`, `page-link active` e `page-link disabled`, e attributi `cp-paginate` `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), con `value-prefix`, `value-suffix` e `href-disabled` vuoti. Un template può sovrascriverli nel proprio include dei valori predefiniti del template.
- I marcatori di commento `CP_PAGINATE_START` e `CP_PAGINATE_END` attorno al blocco di paginazione vengono eliminati mentre la paginazione funziona, e l'intera sezione scompare quando l'articolo non ha pagine.
- Il link canonico dell'articolo usa l'URL paginato (`aid=<id>-<page>`); vedi [tag meta e head](07-meta.md).
:::

## Vedi anche {/* #see-also */}

- [Tag di articolo](05-article.md)
- [Tag meta e head](07-meta.md)
- [Panoramica dei tag di sostituzione](01-overview.md)
