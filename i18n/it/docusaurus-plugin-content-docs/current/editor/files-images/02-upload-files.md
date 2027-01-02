---
title: Caricare file
description: Carica un singolo file con titolo, descrizione, copyright, testo alternativo, tag e impostazioni di stato.
sidebar_position: 2
---

# Caricare file

Usa il modulo di caricamento per aggiungere un singolo file a una cartella del file center e descriverlo direttamente. Il file memorizzato riceve una voce nell'elenco dei file con tutti i metadati inseriti qui.

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso al backend con accesso a **File** nel menu principale. Vedi [Accedere al backend](../../getting-started/02-login.md).

![Modulo di caricamento con directory, selezione del file, campi dei metadati e interruttori di stato](/img/manual/it/upload-files/01-upload-form.webp)

1. Apri **File** nel menu principale e scegli **Amministrazione files**.
2. Fai clic sul pulsante di caricamento nella barra strumenti di **Files privati** per caricare nella directory principale, oppure apri il menu delle azioni di una cartella e scegli **Carica files**.
3. Scegli la destinazione in **Cartella** e seleziona il file in **Carica**.
4. Compila i metadati, controlla gli interruttori di stato e fai clic su **Carica files**.
5. Fai clic su **Chiudi** per tornare all'elenco dei file senza caricare.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Directory | Cartella di destinazione per il caricamento. **Cartella di root** è il livello di base dei tuoi file privati. |
| Upload | Il file da caricare. Carichi un file per invio. |
| IPTC data | La casella **Utilizza per didascalia, copyright ecc. se non ancora impostati** compila titolo, descrizione, copyright e testo alternativo dai dati IPTC di un'immagine, ma solo per i campi ancora vuoti. |
| Title (attribute) | Titolo del file e attributo title per i file mostrati nei content part. |
| Description | Descrizione più lunga del file. |
| Copyright | Nota di copyright per il file. |
| Alternative text | Testo alternativo per le immagini. |
| Keywords | Categorie di parole chiave predefinite. Una categoria contrassegnata **Obbligatorio (selezionare almeno un file)** necessita di un valore selezionato. |
| Additional | Breve riga di informazioni aggiuntive per il file. |
| Tags | Tag liberi per il file. Inserisci un termine e conferma con il tasto tab; i tag esistenti vengono suggeriti. |
| Sorting | Valore di ordinamento all'interno della cartella. I file con lo stesso valore sono ordinati per nome. |
| Status | Interruttori **Attivo**, **Solo download frontend protetto**, **Pubblico** e **Consenti download in galleria**. |
| Replace eponymous files | Quando nella cartella di destinazione esiste un file attivo con lo stesso nome, il caricamento ne sostituisce il contenuto e mantiene l'ID e il link del file. |

Gli interruttori funzionano così:

- **Attivo** rende il file visibile negli elenchi. I file inattivi restano nel file center ma non vengono offerti.
- **Pubblico** mostra il file nell'elenco dei file pubblici e lo rende disponibile agli altri utenti del backend.
- **Solo download frontend protetto** limita i download del frontend ai visitatori connessi.
- **Consenti download in galleria** contrassegna il file per la gestione dei download nelle gallerie.
- **Sostituisci i file omonimi** sostituisce il contenuto di un file con lo stesso nome invece di aggiungere un secondo file. Il vecchio caricamento viene contrassegnato come file sostituito e non compare nel cestino. Un super amministratore rimuove i file sostituiti con **Sistema** → **Rimuovi i file eliminati**. Le anteprime in cache del file sostituito vengono cancellate.

## Parole chiave e tag {/* #keywords-versus-tags */}

Il modulo ha due campi che sembrano simili ma funzionano diversamente:

| Campo | Tipo | Provenienza |
| --- | --- | --- |
| **Parole chiave** | Categorie predefinite, un elenco per categoria con chiavi fisse | Definite da un amministratore in **Amministrazione → Categorie dei file** |
| **Tag** | Termini liberi separati da virgole | Digitati per ogni file, con suggerimenti dai tag esistenti |

**Tag** offrono suggerimenti dall'insieme condiviso delle categorie: tutti i nomi di tag memorizzati tranne le voci `module_shop`, quindi parole chiave degli articoli, tag dei file, tag di news e tag del calendario possono comparire come suggerimenti. Ogni elemento memorizza comunque il proprio elenco: i tag dei file sono salvati come categorie di tipo `file`, le parole chiave degli articoli come tipo `article`. La ricerca del file center cerca nomi di file, **Aggiuntivo**, **Descrizione** e **Parole chiave**. I **Tag** liberi non vengono cercati.

**Parole chiave** sono metadati strutturati: una categoria contrassegnata **Richiesto** rifiuta il salvataggio finché non viene scelta una chiave. Sono definite in **Amministrazione → Categorie dei file**. Vedi [Categorie file](../../administrator/file-categories/01-file-categories.md).

L'interruttore **Solo download frontend protetto** nasconde i file ai visitatori anonimi; vedi [Proteggere i contenuti con il login del frontend](../protect-content/01-protect-content.md).

Quando il sito consente più di una lingua, i campi dei metadati mostrano una scheda per lingua. La scheda **Standard** contiene la lingua predefinita e le altre schede contengono le traduzioni di titolo, descrizione, copyright e testo alternativo.

## Restrizioni al caricamento {/* #upload-restrictions */}

:::note
I file chiamati `.htaccess`, `web.config`, `lighttpd.conf` o `nginx.conf` e i nomi che iniziano con un punto vengono rifiutati per motivi di sicurezza.
:::

:::note
I file senza estensione e i file con un'estensione fuori dall'elenco di caricamento consentito vengono rifiutati con un messaggio che nomina le estensioni consentite.
:::

:::note
La dimensione del caricamento è limitata dal limite di caricamento del server e dalla dimensione massima configurata del file. Un file più grande viene rifiutato con un messaggio che nomina la dimensione massima consentita.
:::

:::warning
Se nella cartella di destinazione esiste un file con lo stesso nome e **Sostituisci i file omonimi** è disattivato, il caricamento viene rifiutato con un messaggio che nomina il file esistente.
:::

## Passi successivi {/* #next-steps */}

- Organizza file e cartelle: [Centro file](01-file-center.md).
- Carica molti file contemporaneamente: [Caricamento di più file](03-multiple-upload.md).
- Usa le immagini in un articolo: [Immagini](../content-parts/09-images.md).
- Definisci categorie di parole chiave: [Categorie file](../../administrator/file-categories/01-file-categories.md).
- Nascondi i file ai visitatori anonimi: [Proteggere i contenuti con il login del frontend](../protect-content/01-protect-content.md).
