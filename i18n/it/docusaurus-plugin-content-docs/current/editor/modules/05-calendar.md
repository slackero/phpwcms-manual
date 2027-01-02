---
title: Calendario
description: Gestisci eventi datati e regole di ripetizione nel modulo calendario e mostrali nel frontend.
sidebar_position: 5
---

# Calendario

Il modulo calendario memorizza eventi con data, ora, luogo, descrizione e immagine. Il backend mostra gli eventi in una vista mensile. Apri **Moduli** nel menu principale e scegli **Calendario/Eventi**.

![Panoramica del calendario con navigazione mensile, numeri delle settimane, righe dei giorni e pulsanti di aggiunta per giorno](/img/manual/it/calendar/01-calendar.webp)

## Panoramica del backend {/* #backend-overview */}

Il titolo della pagina è **Calendario** e il pannello principale è **Panoramica calendario**. Mostra il mese corrente con una riga per giorno e i numeri delle settimane nella colonna di sinistra.

- Fai clic sulla freccia sinistra o destra per cambiare mese.
- Fai clic su **Oggi** per tornare al mese corrente.
- Fai clic sul pulsante calendario con più nella riga di un giorno per creare un evento in quel giorno.
- Fai clic sul pulsante matita di un evento per modificarlo e sul pulsante di eliminazione per rimuoverlo.

## Creare un evento {/* #create-an-event */}

1. Apri **Moduli** > **Calendario/Eventi**.
2. Fai clic sul pulsante calendario con più nella riga del giorno.
3. Compila **Cosa** e la data in **Quando**.
4. Imposta **A** per la data e ora di fine.
5. Attiva **tutto il giorno** quando l'evento non ha un orario.
6. Scegli la regola di ripetizione in **Ripetizione** e imposta **Periodo** e **fino a** quando si ripete.
7. Compila **Dove**, **Calendario** e il link facoltativo.
8. Aggiungi **Testo teaser**, **Descrizione** e un'**Immagine**.
9. Attiva **Attivato** e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| what | Titolo dell'evento obbligatorio. |
| when | Data e ora di inizio. |
| to | Data e ora di fine. Predefinita a un'ora dopo l'inizio. |
| all day | Nasconde i campi orario e contrassegna l'evento come tutto il giorno. |
| repeats | Regola di ripetizione. Scegli **Non si ripete**, **Giornaliero**, **Settimanale**, **Mensile**, **Annuale** o una regola per giorno della settimana. |
| time period / till | Data di inizio e di fine dell'intervallo di ripetizione. Mostrato quando è selezionata una regola di ripetizione. |
| where | Luogo dell'evento. Usato anche come valore del filtro per luogo nel frontend. |
| calendar | Tag separati da virgole per filtrare gli eventi. |
| AID/alias/url | Destinazione nel frontend per il link dell'evento. Genera il seguente link nel frontend. |
| teaser text | Testo breve per le viste di elenco. |
| description | Testo completo dell'evento nell'editor WYSIWYG. |
| Image | Immagine dell'evento con opzioni **Enlarge**, **Lightbox**, **Titolo** e link. |
| Status | **Attivato** mostra l'evento nel frontend. |
| Save entry as duplicate | Memorizza di nuovo l'evento come nuova copia. |

:::note
Il modulo non ha un content part. Mostra gli eventi su una pagina con il tag di sostituzione `{CALENDAR}` in un articolo o in un template.
:::

:::note
Le voci di tag sono gestite nel modulo dell'evento. Non esiste una pagina separata di gestione dei tag.
:::

:::note
Le regole di ripetizione includono daily, weekdays only, Monday to Friday, single weekdays, weekly, monthly, yearly, Wednesday to Sunday e weekends.
:::

:::note
Le date di ripetizione si applicano solo all'interno di **Periodo** e **fino a**.
:::

:::note
**AID/alias/url** accetta un ID di pagina, un alias di articolo o un URL completo.
:::

:::note
Gli eventi richiedono uno stato attivo e una data all'interno dell'intervallo selezionato per comparire nelle query del frontend.
:::

:::note
I visitatori possono cambiare l'intervallo di date e il filtro per luogo nel frontend quando il template offre questi controlli.
:::

## Vedi anche {/* #see-also */}

- Aggiungi il tag di sostituzione a una pagina: [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
- Cerca i tag di sostituzione: [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
