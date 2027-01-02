---
title: Iscritti alla newsletter
description: Visualizza, filtra, importa ed esporta gli iscritti alla newsletter e il loro stato di verifica.
sidebar_position: 2
---

# Iscritti alla newsletter

L'elenco degli iscritti contiene ogni indirizzo email che si iscrive alle tue newsletter. Apri **Communication** nel menu principale e scegli **Newsletter subscribers** per visualizzare l'elenco, controllare lo stato di verifica, importare indirizzi da un file CSV o esportare l'elenco.

:::note
Solo gli utenti super amministratori possono aprire la pagina. Il menu **Communication** richiede anche permessi per la newsletter nel tuo gruppo di utenti.
:::

![Panoramica degli iscritti alla newsletter con pulsanti di azione, filtri e tabella degli iscritti](/img/manual/it/communication-subscribers/01-subscribers.webp)

## Elenco degli iscritti {/* #subscriber-list */}

La scheda **Overview Subscribers** elenca tutti gli iscritti con le colonne **Email** e **Name**. I controlli di paginazione si trovano nella barra strumenti dei filtri sopra la tabella e compaiono quando l'elenco ha più di una pagina.

Usa la barra degli strumenti sopra la tabella:

- **Add recipient** apre il modulo per un nuovo iscritto.
- **Delete duplicates** rimuove gli indirizzi email duplicati dall'elenco.
- **Import** apre la pagina di importazione CSV.
- **Export selection** scarica l'elenco degli iscritti come file tabella HTML chiamato `*_newsletterRecipients.html`.

Usa la riga dei filtri per restringere l'elenco:

- Il pulsante occhio mostra gli iscritti attivi.
- Il pulsante occhio barrato mostra gli iscritti inattivi.
- Il pulsante busta mostra gli iscritti agli elenchi della newsletter.
- Inserisci un termine nel campo di filtro per filtrare per indirizzo email o nome e fai clic su **Filter**.

Ogni riga offre tre azioni:

- Il pulsante matita apre l'iscritto per la modifica.
- Il pulsante occhio contrassegna l'iscritto come verificato. Un occhio verde significa verificato; fai clic per passare l'indirizzo a non verificato.
- Il pulsante cestino elimina solo quella riga di iscritto. Le voci duplicate dello stesso indirizzo restano nell'elenco; usa **Delete duplicates** per rimuoverle.

## Aggiungere o modificare un iscritto {/* #add-or-edit-a-subscriber */}

1. Fai clic su **Add recipient** o sul pulsante matita di un iscritto.
2. Compila **Email** e **Name**.
3. Seleziona gli elenchi **Subscription** a cui appartiene l'iscritto.
4. Attiva **Status** **Activated** quando l'indirizzo è verificato.
5. Fai clic su **Create** o **Update** per salvare e restare nel modulo, **Save & close** per salvare e tornare all'elenco oppure **Close** per tornare senza salvare.

:::note
Una riga di iscritto può appartenere a più di un elenco di iscrizione.
:::

:::note
Gli iscritti si registrano tramite il content part di iscrizione alla newsletter e confermano il proprio indirizzo con il link di verifica nella mail di registrazione.
:::

## Importazione CSV {/* #csv-import */}

1. Fai clic su **Import** per aprire la scheda **Import of newsletter recipients**.
2. Prepara un file CSV o TXT con un iscritto per riga e l'indirizzo email nella prima colonna. La pagina mostra il formato come `emailA;nameA` e `"emailB";"nameB"`.
3. Fai clic su **Select CSV file** e scegli il file.
4. Inserisci il **Delimeter**. Il valore predefinito è `;`.
5. Seleziona gli elenchi **Subscription** per gli indirizzi importati.
6. Attiva **Status** **Activated** quando gli indirizzi importati sono verificati.
7. Invia il modulo per importare gli indirizzi. La pagina dei risultati riporta le voci importate.

:::note
L'importazione legge l'indirizzo email dalla prima colonna e il nome dalla seconda colonna.
:::

## Esportazione {/* #export */}

Fai clic su **Export selection** per scaricare l'elenco degli iscritti come file tabella HTML chiamato `*_newsletterRecipients.html`. L'esportazione rispetta il filtro attivo e la selezione attivi o inattivi. Contiene le colonne **verified**, **email**, **name**, **last change**, **all** e una colonna per ogni elenco di iscrizione. Il download si apre in una nuova scheda o finestra del browser.

## Passi successivi {/* #next-steps */}

- Scrivi e invia un numero: [Newsletter](01-newsletter.md).
- Crea elenchi di iscrizione: [Iscrizioni alla newsletter](03-subscriptions.md).
- Aggiungi il modulo di iscrizione a una pagina: [Content part Newsletter](../content-parts/27-newsletter-cp.md).
