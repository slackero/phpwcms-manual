---
title: Caricamento di più file
description: Carica molti file contemporaneamente con la dropzone oppure acquisisci file caricati sul server via FTP.
sidebar_position: 3
---

# Caricamento di più file

La pagina di caricamento di più file porta molti file nel file center contemporaneamente. Trascina i file nella dropzone oppure copia i file sul server via FTP. Poi contrassegna i file nell'elenco e acquisiscili nel file center.

![Pagina di caricamento di più file con dropzone ed elenco di acquisizione dei file FTP](/img/manual/it/multiple-upload/01-multiple-upload.webp)

Apri **Files** nel menu principale e scegli **Multiple file upload**. La pagina contiene due schede: **Multiple file upload** e **Select previously uploaded files**.

:::note
La pagina è disponibile solo agli utenti del backend con permesso di caricamento di più file.
:::

## Caricamento con dropzone {/* #dropzone-upload */}

1. Trascina uno o più file dal tuo computer nella dropzone oppure fai clic sulla dropzone per selezionare file.
2. Il caricamento inizia immediatamente per ogni file selezionato. Usa **Cancel** su un file per interromperne il caricamento.
3. I file caricati sono memorizzati nella cartella FTP. Dopo ogni caricamento, la scheda **Select previously uploaded files** si aggiorna ed elenca i nuovi file. I file non sono ancora righe di file nel file center.
4. Controlla i messaggi sotto la dropzone quando un file è stato rifiutato. Un file che esiste già nella cartella FTP viene segnalato con un messaggio che nomina il file.

## Acquisizione FTP {/* #ftp-takeover */}

1. Copia i file nella cartella FTP configurata per il tuo sito sul server.
2. Apri **Multiple file upload**. La scheda **Select previously uploaded files** elenca tutti i file trovati nella cartella FTP con le colonne **Mark**, **Available files** e **Size**.
3. Contrassegna i file da acquisire. Usa la casella di controllo nella riga di intestazione per contrassegnare tutti i file (**All**).
4. Per rimuovere i file contrassegnati dalla cartella FTP, fai clic su **Delete selected files** e conferma la domanda.
5. Compila il modulo sotto l'elenco. I valori si applicano a ogni file contrassegnato.
6. Fai clic su **Take over selected files**. Il messaggio **Every selected file was taken over!** conferma l'importazione.

:::note
Quando la cartella FTP non contiene file, l'elenco mostra **There are no files available – you have to upload one by ftp or the the multiple file upload.**
:::

:::note
Il pulsante **Take over selected files** resta disabilitato finché non viene contrassegnato almeno un file.
:::

## Campi di acquisizione {/* #takeover-fields */}

| Campo | Scopo |
| --- | --- |
| Directory | Cartella di destinazione nel file center. **Root directory** è il livello di base. |
| Create folder | Crea una nuova cartella con questo nome nella directory principale e importa al suo interno. |
| IPTC data | La casella **Use for caption, copyright etc. as long yet unset** compila i campi dei metadati vuoti dai dati IPTC delle immagini. |
| Title (attribute), Description, Copyright, Alternative text | Metadati per i file acquisiti. Un insieme per ogni lingua abilitata; **Default** è la scheda della lingua predefinita. |
| Keywords | Categorie di parole chiave predefinite. Una categoria obbligatoria necessita di un valore selezionato. |
| Additional | Breve riga di informazioni aggiuntive per i file. |
| Tags | Tag liberi. Inserisci un termine e conferma con il tasto tab. |
| Status | Interruttori **Active**, **Public** e **Replace eponymous files** per tutti i file contrassegnati. |

:::note
**Replace eponymous files** sostituisce i file attivi con lo stesso nome nella cartella di destinazione e mantiene il loro ID e link, come il modulo di caricamento di un singolo file.
:::

:::note
La dropzone rifiuta un file che esiste già nella cartella FTP con un messaggio che nomina il file.
:::

:::warning
I file caricati via FTP o con la dropzone non sono visibili nel file center finché non li acquisisci. Dopo l'acquisizione diventano normali righe di file con lo stato impostato nel modulo di acquisizione.
:::

## Passi successivi {/* #next-steps */}

- Sfoglia e organizza i file: [Centro file](01-file-center.md).
- Carica un singolo file: [Caricare file](02-upload-files.md).
- Usa le immagini in un articolo: [Immagini](../content-parts/09-images.md).
