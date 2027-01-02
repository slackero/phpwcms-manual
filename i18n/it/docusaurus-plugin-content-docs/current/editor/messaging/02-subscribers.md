---
title: Iscritti alla newsletter
description: Visualizza, filtra, importa ed esporta gli iscritti alla newsletter e il loro stato di verifica.
sidebar_position: 2
---

# Iscritti alla newsletter

L'elenco degli iscritti contiene ogni indirizzo email che si iscrive alle tue newsletter. Apri **Messaggi** nel menu principale e scegli **Iscritti newsletter** per visualizzare l'elenco, controllare lo stato di verifica, importare indirizzi da un file CSV o esportare l'elenco.

:::note
Solo gli utenti super amministratori possono aprire la pagina. Il menu **Messaggi** richiede anche permessi per la newsletter nel tuo gruppo di utenti.
:::

![Panoramica degli iscritti alla newsletter con pulsanti di azione, filtri e tabella degli iscritti](/img/manual/it/communication-subscribers/01-subscribers.webp)

## Elenco degli iscritti {/* #subscriber-list */}

La scheda **Overview Subscribers** elenca tutti gli iscritti con le colonne **Email** e **Nome**. I controlli di paginazione si trovano nella barra strumenti dei filtri sopra la tabella e compaiono quando l'elenco ha più di una pagina.

Usa la barra degli strumenti sopra la tabella:

- **Aggiungi destinatario** apre il modulo per un nuovo iscritto.
- **Elimina duplicati** rimuove gli indirizzi email duplicati dall'elenco.
- **Importa** apre la pagina di importazione CSV.
- **Esporta selezione** scarica l'elenco degli iscritti come file tabella HTML chiamato `*_newsletterRecipients.html`.

Usa la riga dei filtri per restringere l'elenco:

- Il pulsante occhio mostra gli iscritti attivi.
- Il pulsante occhio barrato mostra gli iscritti inattivi.
- Il pulsante busta mostra gli iscritti agli elenchi della newsletter.
- Inserisci un termine nel campo di filtro per filtrare per indirizzo email o nome e fai clic su **Filtro**.

Ogni riga offre tre azioni:

- Il pulsante matita apre l'iscritto per la modifica.
- Il pulsante occhio contrassegna l'iscritto come verificato. Un occhio verde significa verificato; fai clic per passare l'indirizzo a non verificato.
- Il pulsante cestino elimina solo quella riga di iscritto. Le voci duplicate dello stesso indirizzo restano nell'elenco; usa **Elimina duplicati** per rimuoverle.

## Aggiungere o modificare un iscritto {/* #add-or-edit-a-subscriber */}

1. Fai clic su **Aggiungi destinatario** o sul pulsante matita di un iscritto.
2. Compila **Email** e **Nome**.
3. Seleziona gli elenchi **Iscrizione** a cui appartiene l'iscritto.
4. Attiva **Stato** **Attivato** quando l'indirizzo è verificato.
5. Fai clic su **Crea contenuto** o **Aggiorna contenuto** per salvare e restare nel modulo, **Salva & chiudi** per salvare e tornare all'elenco oppure **Chiudi** per tornare senza salvare.

:::note
Una riga di iscritto può appartenere a più di un elenco di iscrizione.
:::

:::note
Gli iscritti si registrano tramite il content part di iscrizione alla newsletter e confermano il proprio indirizzo con il link di verifica nella mail di registrazione.
:::

## Importazione CSV {/* #csv-import */}

1. Fai clic su **Importa** per aprire la scheda **Importazione dei destinatari della newsletter**.
2. Prepara un file CSV o TXT con un iscritto per riga e l'indirizzo email nella prima colonna. La pagina mostra il formato come `emailA;nameA` e `"emailB";"nameB"`.
3. Fai clic su **Seleziona file CSV** e scegli il file.
4. Inserisci il **Delimitatore**. Il valore predefinito è `;`.
5. Seleziona gli elenchi **Iscrizione** per gli indirizzi importati.
6. Attiva **Stato** **Attivato** quando gli indirizzi importati sono verificati.
7. Invia il modulo per importare gli indirizzi. La pagina dei risultati riporta le voci importate.

:::note
L'importazione legge l'indirizzo email dalla prima colonna e il nome dalla seconda colonna.
:::

## Esportazione {/* #export */}

Fai clic su **Esporta selezione** per scaricare l'elenco degli iscritti come file tabella HTML chiamato `*_newsletterRecipients.html`. L'esportazione rispetta il filtro attivo e la selezione attivi o inattivi. Contiene le colonne **verified**, **Email**, **Nome**, **Ultima modifica**, **Tutti** e una colonna per ogni elenco di iscrizione. Il download si apre in una nuova scheda o finestra del browser.

## Passi successivi {/* #next-steps */}

- Scrivi e invia un numero: [Newsletter](01-newsletter.md).
- Crea elenchi di iscrizione: [Iscrizioni alla newsletter](03-subscriptions.md).
- Aggiungi il modulo di iscrizione a una pagina: [Content part Newsletter](../content-parts/27-newsletter-cp.md).
