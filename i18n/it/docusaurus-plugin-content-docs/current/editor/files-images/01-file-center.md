---
title: Centro file
description: Sfoglia, organizza e gestisci i file caricati dal file center del backend.
sidebar_position: 1
---

# Centro file

Il file center contiene ogni file e cartella caricati dal tuo sito web. Apri **File** nel menu principale e scegli **Amministrazione files** per lavorare con i tuoi file privati, l'elenco dei file pubblici, la ricerca dei file e il cestino.

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso al backend con accesso a **File** nel menu principale. Vedi [Accedere al backend](../../getting-started/02-login.md).

![File center con le schede Private files, Public files, Search e Trash can](/img/manual/it/file-center/01-file-center.webp)

## Schede {/* #tabs */}

| Scheda | Scopo |
| --- | --- |
| Private files | Il tuo albero di cartelle e i tuoi file. Un utente con pieni diritti di amministrazione vede i file di tutti gli utenti. |
| Public files | Elenco in sola lettura dei file contrassegnati come pubblici. I file sono raggruppati per utente. |
| Search | Cerca nomi di file, info **Aggiuntivo**, **Descrizione** e **Parole chiave** predefinite. Seleziona **AND** o **O**, seleziona **Tutti i files**, **Privati** o **Pubblico**, inserisci il termine in **Cerca** e fai clic su **Inizia la ricerca**. |
| Trash can | File spostati nel cestino. Ripristina un file con **Ripristina** oppure eliminalo con **Cancellazione definitiva**. |

La barra degli strumenti a destra della riga delle schede è specifica per la scheda aperta. In **Files privati** offre un pulsante per caricare un file nella directory principale e un pulsante per creare una nuova cartella nella directory principale. Entrambe le schede offrono **Apri tutte le cartelle** e **Close all directories**, un interruttore per le anteprime e la finestra di guida dei file che spiega ogni icona.

## Righe di cartelle e file {/* #folder-and-file-rows */}

- Una riga di cartella inizia con un'icona di cartella. Fai clic sul piccolo triangolo o sulla cartella per aprire o chiudere la cartella.
- Una riga di file mostra il nome del file e un'anteprima quando le anteprime nell'elenco sono abilitate.
- Fai clic sul pulsante matita di un file per aprire i suoi metadati con **Edita le informazioni del file**. Su una cartella lo stesso pulsante apre **Edita cartella** per nome e descrizione della cartella.
- Fai clic sull'icona occhio per alternare una riga tra attiva e inattiva.
- Fai clic sull'icona lucchetto per alternare una riga tra pubblica e privata.
- Il menu delle azioni di un file offre **Taglia**, **Scarica file** e **Metti nel cestino**. Un file in uso non può essere spostato nel cestino.
- Il menu delle azioni di una cartella offre il caricamento di un file nella cartella, la creazione di una sottocartella e **Cancella cartella** quando la cartella è vuota.

## Punto di utilizzo {/* #usage-dot */}

Ogni riga di file mostra un punto colorato che indica se il file è in uso:

| Punto | Significato |
| --- | --- |
| Rosso | Un content part o un modulo usa attualmente il file. Non puoi eliminarlo. |
| Giallo | Il file è stato caricato meno di 24 ore fa e non è ancora in uso. |
| Verde | Il file non è in uso e ha più di 24 ore. |
| Nero | Il file è stato usato in precedenza ma non è più referenziato. |

## Taglia e incolla {/* #cut-and-paste */}

1. Apri il menu delle azioni di un file e scegli **Taglia** per mettere il file negli appunti.
2. Trova la riga della cartella di destinazione. Nel suo menu delle azioni, **Incolla file** sostituisce **Crea nuova directory**.
3. Fai clic su **Incolla file** per spostare il file nella cartella.
4. Per spostare il file di nuovo al livello di base, fai clic sul pulsante della barra strumenti **Incolla nella root il file in memoria**. Sostituisce il pulsante di nuova cartella nella barra strumenti mentre un file è negli appunti.

## Cestino {/* #trash-can */}

I file nel cestino restano sul server finché un utente con permesso di eliminazione file non esegue la pulizia finale. Apri **Cestino** per ripristinare un file con **Ripristina** o per rimuoverlo con **Cancellazione definitiva**. **Elimina tutti i file nel cestino** rimuove ogni file nell'elenco del cestino e **Mostra i files privati** torna alla scheda privata.

:::note
Solo il proprietario di un file o un utente con pieni diritti di amministrazione può spostare il file nel cestino.
:::

:::note
Una cartella non può essere eliminata finché contiene file o sottocartelle.
:::

:::note
I file sostituiti da un nuovo caricamento con lo stesso nome vengono conservati come file sostituiti e rimossi dalla stessa pulizia finale.
:::

## Passi successivi {/* #next-steps */}

- Carica un singolo file: [Caricare file](02-upload-files.md).
- Carica molti file contemporaneamente: [Caricamento di più file](03-multiple-upload.md).
- Usa le immagini in un articolo: [Immagini](../content-parts/09-images.md).
