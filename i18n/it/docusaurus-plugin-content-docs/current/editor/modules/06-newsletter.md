---
title: Newsletter
description: Crea numeri della newsletter, gestisci elenchi di iscrizione e iscritti e invia newsletter dal browser.
sidebar_position: 6
---

# Newsletter

Gli strumenti della newsletter fanno parte del core di phpwcms e si trovano in **Messaggi** nel menu principale, non in **Moduli**. Le pagine della newsletter richiedono i diritti di super amministratore. Il menu **Messaggi** richiede anche permessi per la newsletter nel tuo gruppo di utenti.

- [Newsletter](../messaging/01-newsletter.md): crea numeri, compila il contenuto e inviali.
- [Iscritti alla newsletter](../messaging/02-subscribers.md): visualizza, filtra, importa, esporta e verifica indirizzi.
- [Iscrizioni alla newsletter](../messaging/03-subscriptions.md): crea e gestisci elenchi di iscrizione.

## Informazioni chiave {/* #key-facts */}

- Inserisci segnaposto come `###RECIPIENT_NAME###` nel campo **Contenuto HTML newsletter** o **Contenuto TESTO newsletter** del modulo del numero. Fai clic su un'etichetta di segnaposto per inserirla nell'ultimo campo attivo.
- Attiva **Newsletter attiva** e salva il numero per costruire la coda. La vista di invio si apre dall'icona aereo di carta nella riga della panoramica. L'icona compare per un numero attivo che dispone di una coda.
- Quando il numero ha un corpo **Contenuto TESTO newsletter**, il mailer lo usa come alternativa in testo semplice. Senza un corpo testuale, il mailer converte il contenuto HTML in testo semplice.

:::note
Il modulo del numero non ha un pulsante di invio né una casella di controllo per salvare come duplicato. Le azioni della riga nella panoramica sono modifica (matita), duplicato (copia) ed eliminazione (cestino).
:::

:::note
Una voce della coda ha uno di quattro stati: non inviata, inviata, errore o reimpostata (mai inviata). Un invio seleziona solo le voci non inviate. I destinatari falliti con stato di errore non vengono ritentati all'invio successivo.
:::

:::warning
Riattivare il numero reimposta le vecchie voci non inviate e ricostruisce la coda.
:::

## Vedi anche {/* #see-also */}

- Crea e invia un numero: [Newsletter](../messaging/01-newsletter.md).
- Gestisci i destinatari: [Iscritti alla newsletter](../messaging/02-subscribers.md).
- Gestisci gli elenchi: [Iscrizioni alla newsletter](../messaging/03-subscriptions.md).
- Aggiungi il modulo di iscrizione a una pagina: [Content part Newsletter](../content-parts/27-newsletter-cp.md).
