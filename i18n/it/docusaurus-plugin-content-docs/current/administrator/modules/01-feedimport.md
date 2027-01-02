---
title: Da feed ad articolo
description: "Importa voci da un feed RSS o Atom come articoli in un livello della struttura."
sidebar_position: 1
---

# Da feed ad articolo

Il modulo Feed to article importa voci da un feed RSS o Atom come articoli. Crei una sorgente di feed, scegli il livello della struttura di destinazione e i template, ed esegui le importazioni richiamando l'URL di attivazione dell'importazione. Il modulo non pianifica le importazioni autonomamente.

![Elenco del modulo Feed to article (risultato di ricerca vuoto)](/img/manual/it/feedimport/01-feedimport.webp)

## Prima di iniziare {/* #before-you-start */}

- Un URL di feed RSS o Atom valido e raggiungibile.
- Un livello della struttura di destinazione, template per gli articoli importati e una cartella file per le immagini degli allegati.

## Creare una sorgente di feed {/* #create-a-feed-source */}

1. Apri **Moduli** nel menu principale e scegli **Feed in articoli**.
2. Fai clic su **Aggiungi fonte feed**.
3. Inserisci un **Titolo** per la sorgente di feed e il **URL fonte feed**.
4. Seleziona la **Categoria** in cui vengono inseriti gli articoli importati.
5. Seleziona i template **Dettaglio articolo** e **Elenco articoli**, la cartella immagini e l'autore.
6. Imposta l'intervallo di aggiornamento e le opzioni di importazione.
7. Fai clic su **Crea contenuto** per salvare e continuare la modifica, oppure su **Salva & chiudi** per tornare all'elenco. Le sorgenti di feed esistenti mostrano **Aggiorna contenuto** invece di **Crea contenuto**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Title | Nome della sorgente di feed nell'elenco. |
| Feed source URL | Indirizzo del feed RSS o Atom. L'URL deve essere valido e raggiungibile. |
| Category | Livello della struttura in cui vengono creati gli articoli importati. |
| Article detail | Template di dettaglio per gli articoli importati. **Standard** usa il template del set di template attivo. |
| Article listing | Template di elenco per gli articoli importati. **Standard** usa il template del set di template attivo. |
| Import image to folder | Cartella file in cui vengono memorizzate le immagini degli allegati del feed. |
| Image-URL replace search string | Coppia di ricerca e sostituzione nella forma `search>replace` per gli URL delle immagini allegate. |
| Enable custom update intervals | Abilita il controllo dell'intervallo per questa sorgente di feed. |
| Update interval | Tempo tra due importazioni. Puoi scegliere da 1 Minute a 1 Month. Il valore predefinito è 4 Hours. |
| Set new articles visible by default | Mostra immediatamente gli articoli importati nel frontend. Lascialo disattivato per importarli nascosti. |
| Article owner | Utente del backend impostato come proprietario degli articoli importati. |
| Fallback Author | Nome dell'autore usato quando una voce del feed non ha autore. Il proprietario dell'articolo viene impostato separatamente. |
| Add feed item source link | Aggiunge al testo dell'articolo un link alla voce originale del feed. |
| Source link text | Etichetta del link alla sorgente. Il testo predefinito è `@@Source@@`. |
| Import status email | Indirizzo email che riceve il log dell'importazione dopo ogni esecuzione. |
| Activate | Fa partecipare la sorgente di feed alle importazioni. |
| Import trigger URL | URL in sola lettura che avvia l'importazione. Compare dopo aver salvato la sorgente di feed. |

## Eseguire un'importazione {/* #run-an-import */}

1. Apri la sorgente di feed e copia l'**URL trigger di importazione**.
2. Richiama l'URL in un browser oppure punta su di esso uno scheduler esterno a intervalli regolari.
3. L'importazione viene eseguita solo quando è trascorso l'intervallo di aggiornamento dall'ultima importazione.
4. Aggiungi `-now` alla fine dell'URL di attivazione per eseguire l'importazione immediatamente e ignorare l'intervallo.
5. Controlla l'articolo nella **Categoria** selezionata oppure leggi il log nell'indirizzo email impostato in **Email stato importazione**.

## Gestire le sorgenti di feed {/* #manage-feed-sources */}

- Fai clic sul nome del feed o sul pulsante matita per modificare una sorgente di feed.
- Fai clic sul pulsante occhio per attivare o disattivare **Attiva**.
- Fai clic sul pulsante cestino per eliminare una sorgente di feed. Conferma il messaggio per eliminarla.
- L'elenco mostra il **Nome**, il **Source Host** e le azioni disponibili.

:::note
- L'URL della sorgente di feed viene controllato quando salvi il modulo. Gli URL non validi o non raggiungibili mostrano un errore.
- Ogni importazione salta le voci importate in precedenza. L'URL del feed, il titolo della voce e la data della voce identificano una voce.
- La data della voce diventa la data di inizio dell'articolo e il riepilogo della voce diventa il riepilogo dell'articolo.
- Il corpo ripulito della voce è memorizzato nel primo content part del nuovo articolo.
- Le immagini allegate vengono scaricate nella cartella impostata in **Importa immagine nella cartella**.
- L'intervallo di aggiornamento si applica solo quando **Abilita intervalli di aggiornamento personalizzati** è attivo. Altrimenti le importazioni vengono eseguite a ogni richiesta dell'URL di attivazione.
- L'accesso al modulo segue le impostazioni del gruppo di moduli nell'editor dei gruppi di utenti.
:::

:::warning
Le sorgenti di feed inattive non vengono importate e i loro URL di attivazione non fanno nulla.
:::

## Vedi anche {/* #see-also */}

- [Log SEO](02-seolog.md)
- [Statistiche](03-statistic.md)
- [Content part RSS feed](../../editor/content-parts/22-rss-feed.md)
