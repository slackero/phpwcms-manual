---
title: Prodotti e categorie
description: Aggiungi prodotti e costruisci l'albero delle categorie di prodotti nel modulo Shop/Prodotti.
sidebar_position: 2
---

# Prodotti e categorie

La scheda **Prodotti** elenca tutti i prodotti dello shop e la scheda **Categorie** costruisce l'albero delle categorie. Entrambe le schede si trovano in **Moduli** > **Negozio/Prodotti**.

![Scheda Products con il pulsante Add product, filtri, ricerca ed elenco dei prodotti](/img/manual/it/shop-catalog/01-products.webp)

## Aggiungere un prodotto {/* #add-a-product */}

1. Apri **Moduli** > **Negozio/Prodotti** e scegli la scheda **Prodotti**.
2. Fai clic su **Crea nuovo prodotto**.
3. Compila i campi del prodotto. **N° ordine** e **Prodotto** sono obbligatori.
4. Seleziona almeno una categoria in **Categoria prodotto**.
5. Seleziona immagini e file dal file center.
6. Fai clic su **Salva & chiudi**.

## Elenco dei prodotti {/* #product-list */}

- Usa i due pulsanti di stato per mostrare prodotti attivi, prodotti inattivi o entrambi.
- Digita nel campo di ricerca e fai clic sul pulsante di ricerca per filtrare per numero d'ordine, modello, nome del prodotto, tag, prezzo o descrizione.
- Scegli il numero di prodotti per pagina nel selettore dell'elenco.
- Usa il pulsante matita per modificare un prodotto, il pulsante occhio per attivare o disattivare la sua visibilità e il pulsante di eliminazione per rimuoverlo.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Order number | Numero di prodotto obbligatorio, univoco tra i prodotti della stessa lingua. |
| Model/type | Nome del modello o del tipo facoltativo. |
| Language | Lingua del prodotto quando **Supporto lingua frontend** è attivo. |
| Product | Nome del prodotto obbligatorio mostrato negli elenchi, nel titolo della pagina e nelle email. |
| Additional | Seconda riga del nome facoltativa. |
| Weight | Peso del prodotto nell'unità impostata nella scheda **Preferenze**. |
| Inventory | Conteggio della giacenza. Gli ordini lo riducono a meno che la riduzione della giacenza non sia disattivata nelle preferenze. |
| Unit | Unità di vendita mostrata con il prezzo. |
| Price | Prezzo del prodotto. |
| Gross | Disattivato: inserisci il prezzo senza IVA. Attivato: inserisci il prezzo con IVA. |
| VAT | Aliquota IVA per il prodotto. |
| e.g. size | Area di testo dell'opzione 1. La prima riga è il titolo dell'elenco a discesa. |
| e.g. color | Area di testo dell'opzione 2. Usa lo stesso formato di riga dell'opzione 1. |
| Short description | Testo del teaser per gli elenchi di prodotti e meta description di ripiego. |
| Description | Testo completo del prodotto nell'editor WYSIWYG. |
| Product info 1 | Campo aggiuntivo di testo semplice. |
| Product info 2 | Campo aggiuntivo di testo semplice. |
| Image | Immagini del prodotto dal file center. La prima immagine è l'immagine dell'elenco. |
| Caption | Righe di didascalia per le immagini selezionate. |
| Files | File scaricabili selezionati dal file center. |
| Description | Righe di didascalia per i file selezionati. |
| Product link | URL esterno facoltativo del prodotto. |
| Product category | Una o più categorie dello shop per il prodotto. |
| Tag (*,*) | Tag separati da virgole. |
| Order on request | Sostituisce il pulsante del carrello con un link di richiesta. Inserisci il link in **URL richiesta**. |
| Status | **Attivato** attiva il prodotto. |
| List under "All products" | Mostra il prodotto senza filtro di categoria attivo. |
| Product detail overwrites metadata | I dati del prodotto sostituiscono i metadati dell'articolo nella pagina di dettaglio. |
| Allow Social Sharing | Aggiunge dati OpenGraph del prodotto alla pagina di dettaglio. |
| Save entry as duplicate | Memorizza una copia del prodotto. Mostrato solo durante la modifica. |

## Aggiungere una categoria {/* #add-a-category */}

1. Scegli la scheda **Categorie** e fai clic su **Crea nuova categoria**.
2. Inserisci il nome della categoria in **Categoria**.
3. Seleziona il genitore in **Sottocategoria di** oppure lascialo vuoto per una categoria di primo livello.
4. Compila **Testo info** e **Ordinamento**.
5. Mantieni attivo **Attivato** e fai clic su **Salva & chiudi**.

Le categorie supportano un livello di annidamento. Una categoria può essere figlia solo di una categoria di primo livello. I nomi delle categorie devono essere univoci.

:::warning
Eliminare una categoria elimina anche le sue sottocategorie.
:::

:::note
Le categorie inattive ed eliminate scompaiono dalla selezione dei prodotti e dagli elenchi del frontend.
:::

:::tip
Le righe delle opzioni usano il formato `Description|price|suffix`. Vedi [Preferenze dello shop](04-shop-options.md) per le regole delle opzioni.
:::

:::note
I prodotti senza una categoria attiva compaiono comunque quando **Elenca sotto "Tutti i prodotti"** è attivo.
:::

:::note
Le dimensioni delle immagini dei prodotti provengono dal template dello shop, non dai campi del prodotto.
:::

:::note
Solo la prima immagine compare negli elenchi di prodotti. La vista di dettaglio mostra tutte le immagini.
:::

:::note
L'azione di eliminazione nasconde un prodotto. Non rimuove il record dal database.
:::

## Passi successivi {/* #next-steps */}

- Leggi la panoramica del modulo: [Shop/Prodotti](01-shop.md).
- Esamina gli ordini in arrivo: [Ordini](03-shop-ordering.md).
- Imposta valuta, IVA e spedizione: [Preferenze dello shop](04-shop-options.md).
