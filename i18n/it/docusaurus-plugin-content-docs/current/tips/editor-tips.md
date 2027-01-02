---
title: Suggerimenti per l'editore
description: "Ricette pratiche per la modifica quotidiana: link diretti ai content part, paginazione, immagini e file del file center, moduli, ricerca e contenuti multilingue."
sidebar_position: 1
---

# Suggerimenti per l'editore

Piccole ricette che rendono più rapido il lavoro quotidiano sui contenuti: collegare direttamente a un paragrafo, dividere articoli lunghi in pagine, usare le immagini del file center senza ridigitare URL ed evitare le solite insidie con moduli, ricerca e lingue.

## Saltare a un content part {/* #jump-to-a-content-part */}

Ogni content part può portare un'ancora. I link a uno specifico paragrafo funzionano quindi anche da altre pagine.

1. Apri l'articolo e modifica il content part.
2. Seleziona **Ancora** nelle impostazioni del content part e salva.
3. Il content part renderizza ora un elemento ancora con id `cpid<ID>`, ad esempio `cpid123`. L'elenco dei content part mostra la destinazione dell'ancora corrispondente nel suo suggerimento.

Collegalo con l'alias della pagina seguito dall'ancora:

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
I nomi delle ancore sono in minuscolo (`cpid123`, non `CPID123`). Passa sul link dell'ancora per controllare l'ID esatto.
:::

## Paginare i content part {/* #paginate-content-parts */}

Gli articoli lunghi possono dividere i propri content part su più pagine.

1. Apri le impostazioni dell'articolo e seleziona **Impagina parti di contenuto**.
2. Aggiungi i tag di paginazione al template di riepilogo dell'articolo (il ripiego del set di template attivo, un template di riepilogo personalizzato o una variante di paginazione). Una versione minima:

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

La sezione esterna `[CP_PAGINATE]…[/CP_PAGINATE]` rimuove l'intera navigazione quando l'articolo non è paginato.

L'elenco completo dei tag, compreso il menu dei titoli `[CP_PAGINATE_MENU]`, si trova in [Paginazione dei content part](../integrator/replacement-tags/06-cp-paginate.md).

## Raggruppare i content part come schede {/* #group-content-parts-as-tabs */}

Il [content part Tabs](../editor/content-parts/35-tabs.md) renderizza più content part come blocco a schede. I set di template includono varianti corrispondenti:

- `bootstrap-5:pills.tmpl` sui set Bootstrap
- `accordion.tmpl` su Tailwind, UIkit, Bulma, Pico, Plain e Legacy

Seleziona la variante nel campo template del content part. Per le FAQ esiste la stessa scelta con `cards.tmpl` e `accordion.tmpl`.

## Inserire immagini e file del file center nel testo {/* #place-file-center-images-and-files-in-text */}

Immagini e download dal file center possono essere incorporati nei campi di testo e nei template dei content part tramite ID. Nessun URL da digitare, e sostituire il file nel file center mantiene funzionante il link.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

L'ID è l'ID del file mostrato nel file center. Il testo tra i tag diventa il titolo o l'etichetta del link. I vecchi tag `[imgx …]` non fanno parte di phpwcms 2.x.

## Ridimensionare qualsiasi immagine del file center tramite URL {/* #resize-any-file-center-image-by-url */}

Il servizio immagini `img/cmsimage.php` renderizza su richiesta una versione ridimensionata, ritagliata o in scala di grigi di qualsiasi immagine pubblica del file center:

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

I segmenti sono larghezza x altezza x ritaglio x qualità, più il `GS` facoltativo per la scala di grigi. Vengono serviti solo i file resi pubblici. Con gli URL leggibili il percorso può essere scritto anche come `/im/100x100x1x90/123.jpg`.

:::note
Gli amministratori possono limitare le dimensioni consentite con `cmsimage_settings`. Se una dimensione di immagine non restituisce un'immagine, chiedi quali dimensioni sono consentite. Vedi [Suggerimenti per l'amministratore](administrator-tips.md#image-maintenance).
:::

## Creare una vera pagina iniziale {/* #create-a-real-start-page */}

La pagina iniziale è il livello **Home** dell'albero della struttura. Alias, template e articoli si modificano lì.

- Inserisci l'articolo iniziale nel livello Home oppure lascia che Home reindirizzi a un altro livello.
- Non modificare `include/config/conf.indexpage.inc.php`. Rispecchia le impostazioni della pagina iniziale e il backend lo riscrive a ogni salvataggio.
- Un livello può reindirizzare a un altro livello nelle proprie impostazioni; il reindirizzamento si applica a ogni visitatore.

## La ricerca non restituisce nulla {/* #search-returns-nothing */}

Il [content part Search](../editor/content-parts/20-search.md) cerca solo nei livelli selezionati come **Start level**.

- Nessun livello iniziale selezionato significa nessun risultato.
- Su un sito multilingue, assegna a ogni albero di lingua la propria pagina di ricerca e seleziona la radice di quell'albero come livello iniziale.
- La ricerca da una pagina che non contiene un content part Search fallisce; collega il modulo di ricerca alla pagina che lo ospita.

## Moduli che reindirizzano ed email con un oggetto utile {/* #forms-that-redirect-and-mails-with-a-useful-subject */}

Il [content part Form](../editor/content-parts/25-form.md) gestisce i casi comuni senza codice:

- **In caso di successo** e **In caso di errore** possono mostrare un testo, HTML o reindirizzare a un URL.
- La protezione antispam è un tipo di campo: **Codice captcha**, **Immagine captcha**, **Protezione spam matematico** o reCAPTCHA. Usa un campo di protezione per modulo.
- Il tracciamento dei moduli registra mittente, ora e durata per i controlli anti-bot; disattivalo per modulo quando non lo usi.

Per un oggetto della mail costruito dal titolo della pagina, aggiungi un campo nascosto il cui valore è `[%GLOBAL_FORM_SUBJECT%]` e attiva lo script di esempio fornito `email_subject.php` descritto in [Ricette per script frontend](frontend-scripts.md).

## Contenuti multilingue {/* #multilingual-content */}

- Assegna a ogni lingua il proprio albero della struttura oppure usa il campo lingua su livelli e articoli, poi collega le traduzioni nella scheda lingua. Vedi [Lingue](../editor/languages/01-languages.md).
- I testi dei template cambiano con i blocchi `[LANG:de]…[/LANG:de]`. Le etichette ripetute come i testi dei pulsanti diventano token `@@Edit@@` e vengono tradotte in **Design → Traduzioni dei template**.
- I visitatori scelgono la lingua del frontend con `?lang=de` su qualsiasi URL oppure tramite un menu di selezione della lingua.

## Cosa hai imparato {/* #what-you-learned */}

- Come le ancore creano link diretti ai content part.
- Come paginare un articolo e scegliere varianti di template per schede e FAQ.
- Come fare riferimento a immagini e file del file center tramite ID e ridimensionarli tramite URL.
- Dove risiedono le impostazioni della pagina iniziale e della ricerca e come vengono gestiti moduli e lingue.

## Passi successivi {/* #next-steps */}

- [Suggerimenti per l'amministratore](administrator-tips.md)
- [Suggerimenti per l'integratore](integrator-tips.md)
- [Content part](../editor/content-parts/index.md)
