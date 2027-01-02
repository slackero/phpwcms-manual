---
title: Shop/Prodotti
description: Gestisci prodotti, categorie, ordini e preferenze dello shop dal modulo Shop/Prodotti.
sidebar_position: 1
---

# Shop/Prodotti

Il modulo Shop/Prodotti aggiunge un piccolo negozio online a phpwcms. Contiene prodotti e categorie, un carrello e il checkout, email di ordine e un backend degli ordini. Apri **Moduli** nel menu principale e scegli **Negozio/Prodotti**. Il modulo è disponibile quando il tuo gruppo di utenti dispone dell'accesso allo shop.

![Backend Shop/Products con le schede Orders, Products, Categories e Preferences](/img/manual/it/shop/01-shop.webp)

## Schede del backend {/* #backend-tabs */}

La pagina del modulo si chiama **Negozio/Prodotti** e ha quattro schede. La scheda **Ordini** si apre per prima.

| Scheda | Scopo |
| --- | --- |
| Orders | Visualizza gli ordini in arrivo, apre i dettagli dell'ordine, cambia lo stato dell'ordine, scrive al cliente ed elimina ordini. |
| Products | Crea e modifica prodotti, compresi prezzi, giacenza, descrizioni, immagini, file e opzioni. |
| Categories | Costruisce l'albero delle categorie di prodotti. |
| Preferences | Imposta valuta, aliquote IVA, indirizzi email, spedizione, sconti, metodi di pagamento, termini e accesso API. |

:::note
Prodotti, categorie, ordini e preferenze restano nella stessa pagina del modulo.
:::

## Nozioni di base sul frontend {/* #frontend-basics */}

1. Crea le pagine per lo shop, l'elenco dei prodotti e il carrello.
2. Apri **Articoli** e modifica l'articolo che mostra lo shop.
3. Aggiungi il content part **Plug-in** e seleziona il modulo shop.
4. Scegli la **Azione del negozio** per la pagina: **Elenco categorie**, **Categoria singola**, **Elenco prodotti**, **Carrello / ordine** o **Carrello piccolo**.
5. Imposta **Destinazione negozio** e **Destinazione carrello** nella scheda **Preferenze** sugli ID di pagina o gli URL delle pagine dello shop e del carrello.

Una pagina dello shop mostra il menu delle categorie, un elenco o il dettaglio di un prodotto oppure il carrello e il checkout. Più content part dello shop nella stessa pagina usano il template e le impostazioni del primo.

:::note
I link alle categorie e ai prodotti usano la pagina **Destinazione negozio**. I link del carrello usano la pagina **Destinazione carrello**.
:::

:::note
Il carrello è conservato nella sessione del visitatore e viene cancellato al termine della sessione.
:::

## Metodi di pagamento {/* #payment-methods */}

Il checkout offre i metodi di pagamento abilitati nella scheda **Preferenze**. Per impostazione predefinita sono abilitati tutti e sei:

- **PayPal**
- **Carta di credito**
- **Pagamento anticipato**
- **Contrassegno**
- **Fattura**
- **Contanti**

Il modulo non dispone di un gateway di pagamento. Registra il metodo selezionato nell'ordine e lo include nelle email dell'ordine. Qualsiasi pagamento online con carta o PayPal richiede un'integrazione separata.

:::note
I numeri d'ordine e i valori di stato vengono impostati quando viene creato un ordine e modificati nella scheda **Ordini**.
:::

## Passi successivi {/* #next-steps */}

- Aggiungi prodotti e costruisci l'albero delle categorie: [Prodotti e categorie](02-shop-catalog.md).
- Esamina e gestisci gli ordini: [Ordini](03-shop-ordering.md).
- Imposta le impostazioni dello shop e le opzioni del content part: [Preferenze dello shop](04-shop-options.md).
