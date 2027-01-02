---
title: Preferenze dello shop
description: Imposta valuta, IVA, spedizione, sconti, metodi di pagamento e opzioni dei prodotti per lo shop.
sidebar_position: 4
---

# Preferenze dello shop

La scheda **Preferenze** contiene tutte le impostazioni condivise del modulo Shop/Prodotti: valuta, aliquote IVA, indirizzi email, fasce di spedizione, supplementi, sconti, metodi di pagamento, termini e accesso API. Apri **Moduli** > **Negozio/Prodotti** e scegli la scheda **Preferenze**.

![Scheda Preferences con valuta, IVA, spedizione, sconti, metodi di pagamento e impostazioni dei termini](/img/manual/it/shop-options/01-preferences.webp)

## Modificare le preferenze {/* #edit-preferences */}

1. Apri **Moduli** > **Negozio/Prodotti** e scegli **Preferenze**.
2. Modifica le impostazioni che ti servono.
3. Fai clic su **Salva & chiudi**. Il pulsante diventa attivo dopo la prima modifica.
4. Fai clic su **Pulsante di ripristino** per scartare le modifiche non salvate.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Frontend language support | Crea record di prodotto per lingua e mantiene un carrello separato per ogni lingua. |
| Currency | Simbolo di valuta usato nei prezzi e nei riepiloghi. |
| Unit - Weight | Suffisso dell'unità di peso. Esempi: `kg`, `oz`, `g`. |
| VAT rates | Aliquote IVA offerte sui prodotti, un'aliquota per riga. Di serie sono fornite `0.00`, `7.00` e `19.00`. |
| Email new order (To) | Destinatari delle email di nuovo ordine. Separa più indirizzi con `;`. |
| Email sender (From) | Indirizzo del mittente delle email dell'ordine. |
| Shop target | ID di pagina o URL della pagina iniziale dello shop per i link a categorie e prodotti. |
| Cart target | ID di pagina o URL della pagina del carrello. |
| Shipping | Modalità di spedizione e fasce di costo. Vedi **Modalità di spedizione** sotto. |
| Self pickup | Consente il ritiro in sede al checkout. Attiva **Spedizione gratuita** per eliminare le spese di spedizione per gli ordini con ritiro. |
| Starting address | Indirizzo di base per la spedizione in base alla distanza. |
| Low order | Aggiunge un supplemento agli ordini inferiori all'importo netto indicato. Imposta soglia, supplemento e IVA. |
| Inventory | **NON diminuire scorta all'ordine** interrompe la sottrazione della giacenza dopo un ordine. |
| Discount | Fino a tre fasce, ciascuna con percentuale, importo netto minimo e **Spedizione gratuita**. Si applica la fascia corrispondente più alta. |
| Payment method | Abilita i metodi di pagamento al checkout. Vedi **Metodi di pagamento** sotto. |
| Terms & conditions | Testo dei termini per il checkout. Scegli **Testo** o **HTML** come formato. |
| API | **Consenti accesso** attiva l'API JSON degli ordini. La **Chiave API** protegge le richieste. |

## Modalità di spedizione {/* #shipping-modes */}

Scegli un pulsante di opzione. Ogni modalità ha cinque righe di fascia:

- **Weight, max.** imposta le spese in base al peso del carrello in chilogrammi.
- **Price, Net** imposta le spese in base al subtotale dell'ordine.
- **Distanza (km)** imposta le spese in base alla distanza dall'**Indirizzo di origine** all'indirizzo di consegna. Inserisci un titolo per fascia. Questa modalità richiede una connessione a Internet per cercare gli indirizzi.

## Metodi di pagamento {/* #payment-methods */}

Abilita i metodi offerti al checkout:

- **Pagamento anticipato**
- **Contrassegno**
- **Fattura**
- **Contanti**

Il modulo elenca anche **PayPal** e **Carta di credito** con **E-mail PayPal** e i circuiti di carte supportati. Il modulo memorizza queste scelte e registra la selezione nell'ordine, ma non dispone di un gateway di pagamento. Nessun pagamento con carta o PayPal viene addebitato.

## Opzioni dei prodotti {/* #product-options */}

Inserisci le opzioni nell'area di testo dell'opzione 1 o dell'opzione 2 nel modulo del prodotto. Ogni area di testo contiene un'opzione per riga:

- La prima riga è il titolo dell'elenco a discesa, ad esempio `Size`.
- Ogni riga successiva usa `Description|price|suffix`.

Esempi:

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` è l'etichetta dell'elenco a discesa.
- `price` è facoltativo. `-50.00` sottrae dal prezzo base, `=99.00` sostituisce il prezzo base e qualsiasi altro valore lo incrementa.
- `suffix` è facoltativo e viene aggiunto al numero d'ordine del prodotto nel carrello.
- Senza una riga di opzione, il prodotto salta l'elenco a discesa.
- Quando un prodotto ha opzioni, il visitatore deve scegliere un valore prima di aggiungerlo al carrello.

## Impostazioni del content part dello shop {/* #shop-content-part-settings */}

Nel content part **Plug-in**, scegli il modulo shop e compila:

| Impostazione | Scopo |
| --- | --- |
| Shop template | File template per l'output dello shop. Lascia vuoto per il template predefinito. |
| Shop action | **Elenco categorie**, **Categoria singola**, **Elenco prodotti**, **Carrello / ordine** o **Carrello piccolo**. |
| Action settings | Opzioni per l'azione selezionata. |
| Configuration | **Personalizzazioni INI** per il template scelto. |

Il pannello **Impostazioni azione** cambia con l'azione selezionata:

- Azioni di categoria: **Etichetta «Tutti i prodotti»**, posizione, **Mostra numero di prodotti**, **Elenca prodotti sotto la categoria** e **Ordina prodotti per**.
- **Categoria singola** aggiunge **ID categoria** per la radice del menu.
- **Elenco prodotti** aggiunge **Dimensioni miniatura**, **Ritaglia miniatura** e **Lightbox miniatura**.
- **Carrello / ordine** aggiunge **Formato numero d’ordine**, ad esempio `EN%05s` o `RANDOM`.
- **Carrello piccolo** aggiunge **URL personalizzato del carrello**.

## Passi successivi {/* #next-steps */}

- Leggi la panoramica del modulo: [Shop/Prodotti](01-shop.md).
- Gestisci prodotti e categorie: [Prodotti e categorie](02-shop-catalog.md).
- Esamina gli ordini in arrivo: [Ordini](03-shop-ordering.md).
