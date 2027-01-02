---
title: Ordini
description: Esamina gli ordini in arrivo, apri i dettagli degli ordini e cambia lo stato dell'ordine nel modulo Shop/Prodotti.
sidebar_position: 3
---

# Ordini

La scheda **Orders** elenca tutti gli ordini aperti del modulo Shop/Prodotti. Apri un ordine per vedere l'indirizzo del cliente, i prodotti ordinati, i totali, il metodo di pagamento selezionato ed entrambe le email dell'ordine memorizzate. La scheda si apre per prima quando selezioni **Modules** > **Shop/Products**.

![Pagina Shop/Products con la scheda Orders aperta e l'elenco degli ordini vuoto](/img/manual/it/shop-ordering/01-orders.webp)

## Visualizzare e gestire gli ordini {/* #view-and-handle-orders */}

1. Apri **Modules** > **Shop/Products**. La scheda **Orders** è attiva.
2. Leggi l'elenco degli ordini. Gli ordini sono ordinati per data, dal più recente.
3. Fai clic sul pulsante matita in una riga dell'ordine per aprire **Order details**.
4. Controlla l'indirizzo, le posizioni dell'ordine, i totali e le email memorizzate.
5. Usa i pulsanti di stato per aggiornare l'ordine.

## Colonne dell'elenco degli ordini {/* #order-list-columns */}

| Colonna | Contenuto |
| --- | --- |
| ord# | Numero d'ordine. Compare una bandierina della lingua quando il supporto multilingue è attivo. |
| date | Data e ora dell'ordine. |
| customer | Nome del cliente. |
| net total | Totale dell'ordine senza IVA. |
| gross total | Totale dell'ordine con IVA. |
| pay by | Metodo di pagamento scelto al checkout. |

## Azioni della riga {/* #row-actions */}

| Azione | Scopo |
| --- | --- |
| Edit order | Apre la pagina di dettaglio dell'ordine. |
| Mail to customer | Apre il tuo programma di posta con l'indirizzo del cliente e il numero d'ordine come oggetto. |
| Delete | Chiude l'ordine. La riga dell'ordine viene conservata nel database. |

## Dettaglio dell'ordine {/* #order-detail */}

Il dettaglio dell'ordine mostra l'indirizzo di fatturazione, compresi i campi di checkout personalizzati, la tabella delle posizioni con i prezzi, le righe dei totali e le due email dell'ordine. Le email restano leggibili dopo l'invio.

Usa i pulsanti di stato per contrassegnare l'ordine:

| Pulsante di stato | Significato |
| --- | --- |
| Paid | Il pagamento è arrivato. |
| Sent/Picked up | La merce è stata spedita o ritirata. |
| Completed | L'ordine è completo. |
| Return | La merce è tornata indietro. |

Un nuovo ordine inizia con lo stato **NEW-ORDER**. I pulsanti di stato combinano i loro flag, quindi un ordine può essere pagato e spedito contemporaneamente. Il messaggio **Order status changed.** conferma l'aggiornamento.

## Passaggi del checkout {/* #checkout-steps */}

Il content part **Cart / order** esegue tre passaggi:

1. Il visitatore controlla il carrello e apre il checkout.
2. Il visitatore compila l'indirizzo di fatturazione, email, telefono e metodo di pagamento.
3. Il visitatore accetta i **Terms & conditions** e invia l'ordine.

Dopo un invio riuscito, il cliente vede la conferma e vengono create entrambe le email dell'ordine. In caso di errore, il cliente vede una sezione di errore con un ripiego via email.

:::note
Il carrello vive nella sessione del visitatore. Non ha una vista nel backend.
:::

:::note
Il numero d'ordine è casuale o segue il formato **Order number format** impostato nel content part del carrello, ad esempio `EN%05s`.
:::

:::note
Gli ordini chiusi e archiviati non compaiono nell'elenco.
:::

:::note
Le giacenze diminuiscono in caso di ordine riuscito a meno che **do NOT reduce inventory on order** non sia attivo nelle preferenze.
:::

:::note
Spese di spedizione, sconti e supplemento per ordini di importo basso provengono dalla scheda **Preferences**.
:::

:::note
Il checkout offre tutti i metodi di pagamento abilitati nella scheda **Preferences**. Per impostazione predefinita sono abilitati tutti e sei: **PayPal**, **Credit card**, **Advance payment**, **Cash on delivery**, **On account** e **Cash**. Il modulo non dispone di un gateway di pagamento.
:::

:::note
Le email dell'ordine usano gli oggetti impostati nel template dello shop e vengono inviate dall'indirizzo **Email sender (From)** nelle preferenze.
:::

## Passi successivi {/* #next-steps */}

- Leggi la panoramica del modulo: [Shop/Prodotti](01-shop.md).
- Gestisci prodotti e categorie: [Prodotti e categorie](02-shop-catalog.md).
- Cambia spedizione, sconti e metodi di pagamento: [Preferenze dello shop](04-shop-options.md).
