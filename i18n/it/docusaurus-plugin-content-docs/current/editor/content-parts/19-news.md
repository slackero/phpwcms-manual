---
title: News
description: Elenca i record di news come teaser e apri un singolo record come pagina di dettaglio.
sidebar_position: 19
---

# News

Usa il content part **Notizie** per elencare i record di news nel frontend. Funziona come vista di elenco e di dettaglio contemporaneamente: i visitatori vedono l'elenco per impostazione predefinita e aprono un record quando seguono il suo link di dettaglio.

I record stessi vengono creati e modificati nella pagina del backend **Articoli → Notizie**. Vedi [Gestire le voci di news](../news/01-manage-news.md) per i campi della voce, i tag, le date e gli interruttori di stato.

![Modulo del content part News](/img/manual/it/news/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout per la vista di elenco e di dettaglio. **Standard** usa il template del set di template attivo. |
| Sorting | Campo e direzione per l'ordine delle voci, ad esempio **Ordina per data**, **Data di creazione**, **Data di modifica**, **Data inizio**, **Data termine**, **Titolo del contenuto**, **Autore**, **Titolo** o **Luogo**, crescente o decrescente. |
| Apply priorization | Elenca prima i record con priorità più alta, prima dell'ordinamento scelto. |
| Tags | Limita l'elenco ai record che contengono questi tag di news. |
| Or / AND / Not | Scegli come si combinano più tag: record con qualsiasi tag, tutti i tag o nessuno dei tag. |
| Language | Limita l'elenco ai record nelle lingue selezionate. Mostrato solo quando l'installazione usa più di una lingua. |
| Archived items | Scegli **Includi**, **Escludi** o **Esclusivamente** per i record archiviati, oppure elenca tutti i record la cui data di inizio è passata. |
| Items | Numero massimo di voci nell'elenco. Lascia il campo vuoto per mostrare tutte le voci. |
| Skip top items | Numero di voci iniziali da saltare. |
| Pagination | Aggiunge link di pagina sotto l'elenco. |
| Pagination basis | Scegli come si dividono le pagine: per **Numero**, **Giorno**, **Settimana**, **Mese** o **Anno**. |
| Items (next to Pagination basis) | Numero di voci per pagina. Usato quando la base di paginazione è **Numero**. |
| Archive | Articolo di destinazione per il link di archivio. Il modulo memorizza questo valore, ma il renderer delle news non lo valuta, quindi l'impostazione non ha effetto. |
| News article | Articolo di destinazione che apre la vista di dettaglio. Lascia il campo vuoto per aprire i dettagli nell'articolo che contiene questo content part. |

## Configurare l'elenco {/* #configure-the-list */}

1. Scegli il **Modello** per la vista di elenco e di dettaglio. Lascia **Standard** per usare il template del set di template attivo.
2. Scegli campo e direzione di **Ordinamento**. Attiva **Applica priorità** per elencare prima i record con priorità più alta.
3. Facoltativo: inserisci **Tag** e scegli **O**, **AND** o **Non** per filtrare i record per tag.
4. Facoltativo: seleziona la **Lingua** quando i record esistono in più di una lingua.
5. Scegli il comportamento di **Elementi archiviati**: **Includi**, **Escludi**, **Esclusivamente** oppure elenca tutti i record la cui data di inizio è passata.
6. Facoltativo: limita l'elenco con **Elementi** e **Salta i primi elementi**.
7. Facoltativo: attiva **Impaginazione** e scegli la **Base di impaginazione** e il numero di **Elementi** per pagina.
8. Facoltativo: inserisci l'articolo di destinazione **Articolo di news** con il browser degli articoli. La destinazione **Archivio** viene memorizzata ma non valutata dal renderer delle news, quindi non ha effetto sui link.
9. Fai clic su **Salva & chiudi**.

## Note {/* #notes */}

:::note
Nella vista di dettaglio, il titolo del record sostituisce il titolo della pagina e il testo del teaser è usato come descrizione della pagina per i motori di ricerca.
:::

:::note
Usa **Articolo di news** con un alias di articolo o un ID di articolo. Puoi scegliere l'articolo con il browser degli articoli accanto al campo. La destinazione **Archivio** non ha effetto.
:::

:::warning
Un record compare solo quando è passata la sua data di inizio e l'impostazione di archiviazione lo consente.
:::

:::warning
I link di dettaglio funzionano solo per i record che consentono l'opzione read-more.
:::

## Vedi anche {/* #see-also */}

- [Gestire le voci di news](../news/01-manage-news.md)
- [Teaser/link articolo](17-teaser-link-article.md)
- [Menu articoli](18-article-menu.md)
- [Feed RSS](22-rss-feed.md)
