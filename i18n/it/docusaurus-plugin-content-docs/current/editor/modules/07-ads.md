---
title: Banner pubblicitari
description: Crea campagne di banner e spazi pubblicitari, poi mostra i banner nel frontend con il codice del banner.
sidebar_position: 7
---

# Banner pubblicitari

Il modulo Banner ads gestisce campagne di banner e spazi pubblicitari. Uno spazio pubblicitario è la posizione in una pagina. Una campagna fornisce il contenuto multimediale del banner e l'URL di destinazione. Apri **Moduli** nel menu principale e scegli **Gestione annunci/banner**.

![Backend Banner ads con Create new campaign, Create ad place e le schede Campaign e Banner ads format](/img/manual/it/ads/01-ads.webp)

## Creare uno spazio pubblicitario {/* #create-an-ad-place */}

1. Apri **Moduli** > **Gestione annunci/banner**.
2. Fai clic su **Crea spazio pubblicitario**.
3. Inserisci l'**Titolo dello spazio pubblicitario**.
4. Seleziona un **Formato pubblicitario**, ad esempio Leaderboard o Banner. La dimensione in pixel proviene dal formato.
5. Compila **Prefisso HTML** e **Suffisso HTML** quando l'output richiede markup di contorno.
6. Mantieni attivo **Attivato** e fai clic su **Salva & chiudi**.
7. Copia il **Codice banner** e incollalo in un articolo o in un template dove deve comparire il banner.

:::tip
Per il banner code, incollalo nella stessa posizione in cui deve comparire l'annuncio.
:::

## Creare una campagna {/* #create-a-campaign */}

1. Apri **Moduli** > **Gestione annunci/banner** e fai clic su **Crea nuova campagna**.
2. Inserisci il **Nome della campagna** e seleziona l'**Spazio pubblicitario**.
3. Inserisci il **URL di destinazione** e scegli la finestra **Obiettivo**, ad esempio `_blank`.
4. Imposta l'inizio in **Inizio** e la fine in **Fine**.
5. Inserisci **Visualizzazioni max.**, **Click max.** e **Visualizzazioni max./visitatore** per limitare la consegna.
6. Scegli l'**Tipo di banner** e carica o inserisci il contenuto multimediale.
7. Compila **Testo ALT**, **Testo TITLE**, **Colore di sfondo** e **Colore del bordo** quando necessari.
8. Mantieni attivo **Attivato** e fai clic su **Salva & chiudi**.

:::warning
Il caricamento e la selezione dei file multimediali sono possibili solo quando crei una nuova campagna.
:::

Il modulo memorizza anche una nota **Annotazioni** e un'opzione di copia **Salva voce come duplicato**.

## Campi della campagna {/* #campaign-fields */}

| Campo | Scopo |
| --- | --- |
| Title of campaign | Nome interno della campagna. |
| Ad place | Spazio in cui viene consegnata la campagna. La dimensione dello spazio è mostrata in sola lettura. |
| Target URL | Destinazione del link del banner. |
| Target | Finestra in cui si apre il link: `_blank`, `_top`, `_self` o `_parent`. |
| When / To | Data e ora di inizio e fine della consegna. |
| Limit to | Limiti di consegna: **Visualizzazioni max.**, **Click max.** e **Visualizzazioni max./visitatore** con conteggio **Unico (Cookie)**. |
| Ad type | **Immagine**, **Flash (obsoleto)**, **HTML**, **Livello Flash (obsoleto)** o **HTML remoto**. |
| Media | Immagine (`gif`, `jpg`, `jpeg`, `png`, `webp`), video (`mp4`, `webm`) o pacchetto zip HTML5 con file CSS facoltativo. |
| HTML | HTML non elaborato per campagne **HTML** e **HTML remoto**. |
| ALT text / TITLE text | Attributi dell'immagine. |
| Background color / Border color | Colori della casella di contorno. |
| Annotations | Nota interna. |
| Activated | Stato della campagna. |
| Save entry as duplicate | Memorizza una copia al salvataggio. |

## Campi dello spazio pubblicitario {/* #ad-place-fields */}

| Campo | Scopo |
| --- | --- |
| Ad place title | Nome dello spazio. |
| Banner ads format | Formato con larghezza e altezza fisse. |
| HTML prefix / HTML suffix | Markup facoltativo attorno all'output del banner. |
| banner code | Segnaposto pronto da copiare nella forma `{ADS_<id>}`. |
| Activated | Stato dello spazio pubblicitario. |

## Schede {/* #tabs */}

- **Campagna** elenca tutte le campagne con titolo della campagna, intervallo di date `from–to`, spazio pubblicitario e azioni.
- **Formato pubblicitario** elenca tutti gli spazi pubblicitari con titolo, formato, dimensione, codice del banner e azioni.
- Usa il campo di ricerca e i pulsanti di stato per filtrare le voci.
- Duplicare una campagna copia le sue impostazioni e i riferimenti ai contenuti multimediali.
- Eliminare una campagna la nasconde e rinomina i suoi file multimediali con un prefisso di eliminazione.

:::note
Il segnaposto `{ADS_<id>}` attiva la consegna del banner nel frontend. Ogni spazio pubblicitario ha il proprio ID, mostrato nel **Codice banner**.
:::

:::note
La consegna sceglie una campagna corrispondente casuale che sia attiva, dentro la sua finestra di date e sotto tutti i limiti.
:::

:::note
I bot e i browser sconosciuti non ricevono alcun banner.
:::

:::note
I contatori di visualizzazioni e clic sono memorizzati per visitatore e campagna.
:::

:::note
Il tracciamento dei clic inoltra il visitatore al **URL di destinazione**.
:::

:::note
I contenuti multimediali caricati per le campagne sono memorizzati nella directory dei contenuti e non possono eseguire script PHP.
:::

## Vedi anche {/* #see-also */}

- Aggiungi il codice del banner a una pagina: [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
- Cerca i tag di sostituzione: [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
