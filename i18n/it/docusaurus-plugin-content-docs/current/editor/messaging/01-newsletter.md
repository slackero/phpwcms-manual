---
title: Newsletter
description: Crea numeri della newsletter, gestisci la coda di invio e inviali agli iscritti.
sidebar_position: 1
---

# Newsletter

Il menu **Messaggi** contiene tre voci: **Invio newsletter**, **Iscritti newsletter** e **Iscrizioni alla newsletter**. Usa **Invio newsletter** per scrivere un numero, preparare i destinatari e inviarlo. phpwcms 2.x non offre la messaggistica interna tra utenti del backend in questo menu; le vecchie pagine Message center e New message non sono raggiungibili. I moduli di contatto e gli altri moduli del frontend inviano i loro dati via email.

:::note
Solo gli utenti super amministratori possono aprire le pagine della newsletter. Il menu **Messaggi** richiede anche permessi per la newsletter nel tuo gruppo di utenti e mostra solo le voci consentite da quei permessi.
:::

![Pagina di panoramica della newsletter con il menu Communication, l'elenco vuoto dei numeri e i pulsanti Create new](/img/manual/it/communication-newsletter/01-newsletter.webp)

## Panoramica della newsletter {/* #newsletter-overview */}

Apri **Messaggi** nel menu principale e scegli **Invio newsletter**. La scheda **Overview Newsletter** elenca tutti i numeri con queste colonne:

| Colonna | Significato |
| --- | --- |
| Subject | Oggetto della newsletter. |
| Language | Lingua della newsletter. |
| Start date | Data di pubblicazione della newsletter. |
| Last sending | Data e ora dell'ultimo lotto di invio. |
| Total/Queuing/Sent/Open | Numero di destinatari in totale, in coda di invio, inviati e aperti. |

Fai clic su **Crea nuova newsletter** per aprire un modulo vuoto della newsletter. In una riga, il pulsante matita apre **Modifica newsletter**, il pulsante di copia crea un **Duplica** e il pulsante cestino elimina il numero. Il pulsante aereo di carta avvia la vista di invio per un numero attivo che dispone di una coda.

## Creare una newsletter {/* #create-a-newsletter */}

1. Apri **Messaggi** e scegli **Invio newsletter**.
2. Fai clic su **Crea nuova newsletter**.
3. Compila i campi e il contenuto del numero.
4. Attiva **Newsletter attiva** per costruire la coda di invio. Tutti i destinatari verificati delle iscrizioni selezionate vengono aggiunti alla coda a blocchi al momento del salvataggio.
5. Fai clic su **Salva & chiudi** per memorizzare la newsletter e tornare alla panoramica.
6. Apri la vista di invio con il pulsante aereo di carta per inviare il numero.

:::warning
Disattivare **Newsletter attiva** elimina dalla coda le righe non ancora inviate. Attivare di nuovo la newsletter reimposta le vecchie righe non inviate e ricostruisce la coda.
:::

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Start date | Data di pubblicazione mostrata nella panoramica. |
| Subject | Oggetto. Obbligatorio. |
| From name | Nome del mittente mostrato nell'email. |
| From email | Indirizzo email del mittente. Deve essere un indirizzo valido. |
| Reply email | Indirizzo reply-to della newsletter. Deve essere un indirizzo valido. |
| Language | Lingua della newsletter. |
| Subscription | Elenchi di iscrizione che ricevono il numero. **Tutte le iscrizioni** invia a tutti gli iscritti verificati. |
| Template | Template facoltativo della newsletter che racchiude il contenuto. |
| HTML newletter content | Corpo HTML dell'email, modificato nell'editor WYSIWYG. |
| TEXT newletter content | Corpo in testo semplice dell'email. |
| Placeholder | Fai clic su un'etichetta di segnaposto per inserirla nella posizione del cursore dell'ultimo campo di contenuto HTML o testo attivo. |
| Status | Interruttore **Newsletter attiva**. La nota **Tutti i destinatari saranno inseriti nella coda di invio** spiega l'effetto. |

I segnaposto disponibili sono `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` e `###OPENER###`. Il mittente li sostituisce per ogni destinatario. `###OPENER###` inserisce l'immagine di tracciamento che conta una newsletter aperta.

:::note
Il contatore **Apri** conta l'immagine di tracciamento `###OPENER###`. I destinatari senza posta HTML ricevono una versione testuale del contenuto HTML.
:::

## Inviare una newsletter {/* #send-a-newsletter */}

1. Apri la vista di invio con il pulsante aereo di carta nella panoramica della newsletter.
2. **Invia newsletter** è abilitato quando inserisci un indirizzo **Email di test** valido o selezioni **Sì, invia la newsletter a tutti i destinatari!** nella parte **Conferma invio**. Non esiste un'azione separata per l'invio di test.
3. Inserisci un indirizzo **Email di test** e fai clic su **Invia newsletter** per inviare un messaggio di prova a quell'indirizzo. Quando è compilato un indirizzo di test, il pulsante invia solo all'indirizzo di test. Un messaggio di prova non tocca la coda di invio.
4. Per inviare a tutti i destinatari in coda, lascia vuoto **Email di test** e seleziona **Sì, invia la newsletter a tutti i destinatari!**
5. Facoltativamente seleziona il numero di **Destinatario** per ciclo e la **Pausa:** in secondi tra i lotti.
6. Fai clic su **Invia newsletter**.
7. Mantieni aperta la finestra del browser durante il processo di invio. La scheda **Processo di invio** mostra l'avanzamento dei lotti.

:::warning
Salva la newsletter prima di inviarla. Le modifiche non salvate non vengono usate per l'invio.
:::

:::warning
L'invio è guidato dalla finestra del browser aperta. Non interrompere il processo di invio, altrimenti un destinatario potrebbe ricevere la newsletter più di una volta.
:::

## Passi successivi {/* #next-steps */}

- Gestisci gli iscritti: [Iscritti alla newsletter](02-subscribers.md).
- Raggruppa i destinatari in elenchi: [Iscrizioni alla newsletter](03-subscriptions.md).
- Aggiungi il modulo di iscrizione a una pagina: [Content part Newsletter](../content-parts/27-newsletter-cp.md).
- Leggi la panoramica del modulo: [Newsletter](../modules/06-newsletter.md).
