---
title: Archivio file
description: Configura i percorsi dell'archivio file, i limiti di caricamento e la gestione dei file nella pagina Configuration di phpwcms.
sidebar_position: 1
---

# Archivio file

Tutti i file caricati sono memorizzati in una directory dell'archivio file sul server. Il database associa ogni file al nome con cui è memorizzato. I valori dell'archivio file sono impostazioni di configurazione. Modificali in **Sistema → Configurazione** nei gruppi **Percorsi**, **Contenuto**, **Valori predefiniti contenuto** e **Immagini e media**.

![Il gruppo di impostazioni Paths nella pagina Configuration](/img/manual/it/file-storage/01-paths.webp)

## Impostazioni di archiviazione {/* #storage-settings */}

Apri **Sistema → Configurazione** ed espandi **Percorsi** per visualizzare queste impostazioni:

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `root` | vuoto | Sottodirectory del document root quando il sito viene eseguito in una sottocartella. Lascia vuoto per la web root. |
| `file_path` | `filearchive` | Nome della directory dell'archivio file sotto il document root. |
| `templates` | `template` | Nome della directory dei template sotto il document root. |
| `storage_path` | `../phpwcms-storage` | Directory privata di archiviazione fuori dal document root. Contiene backup, file temporanei, file di cache e log. |
| `ftp_path` | `upload` | Directory letta dalla sezione **Seleziona i file precedentemente caricati** in **File → Caricamento multiplo file**. Non iniziare o terminare il valore con una barra. |

Apri i gruppi **Contenuto**, **Valori predefiniti contenuto** e **Immagini e media** per le impostazioni di caricamento e download:

| Impostazione | Predefinito | Gruppo | Effetto |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Dimensione massima di caricamento per file in byte (50 MB). |
| `allowed_upload_ext` | elenco lungo | Content defaults | Elenco separato da virgole di estensioni di caricamento consentite. I caricamenti con altre estensioni vengono rifiutati. |
| `multimedia_ext` | elenco di estensioni audio e video | Images & media | Estensioni che il file browser tratta come voci multimediali. |
| `trash_delete_files` | `false` | Content defaults | Se abilitato, svuotare il cestino dei file elimina il file memorizzato. Se disabilitato, il file viene spostato nella cartella di eliminazione. |
| `sanitize_dlname` | `0` | Content defaults | Riscrive i caratteri speciali nei nomi dei file scaricati quando un browser ha problemi con essi. |
| `inline_download` | `1` | Content defaults | Apre i file supportati nel browser invece di forzare il download. Qualificano immagini, PDF, testo semplice, CSV, audio e video. Gli altri tipi vengono sempre scaricati. |

Modifica il valore e fai clic su **Salva valori**. Alcuni valori risiedono in `conf.inc.php` sul server. Modificali lì quando l'impostazione non è mostrata nella pagina Configuration.

## Valori a livello di server {/* #server-level-values */}

L'amministratore del server imposta questi valori direttamente in `conf.inc.php`:

- I valori di connessione al database.
- L'account amministratore e la password.
- Le impostazioni contrassegnate come protette nel confronto della configurazione.

Non modificare i valori protetti dalla pagina Configuration. La pagina blocca le modifiche agli stessi.

Dopo aver modificato un valore a livello di server, chiedi al tuo provider di hosting o all'amministratore di confermare che l'utente del web server possa scrivere nelle directory di archiviazione.

## Controlli sul caricamento {/* #upload-checks */}

Ogni caricamento esegue questi controlli in ordine:

1. Il nome del file viene ripulito e l'estensione viene rilevata.
2. La dimensione del file viene confrontata con `file_maxsize`.
3. La cartella di destinazione sotto l'archivio file viene creata.
4. L'estensione viene confrontata con `allowed_upload_ext`.
5. Per le immagini, i dati effettivi dell'immagine devono corrispondere a un tipo di immagine supportato.

Anche i limiti PHP `upload_max_filesize` e `post_max_size` limitano ogni caricamento. Il limite effettivo è il minore tra `file_maxsize` e i limiti PHP.

## Selezionare file caricati in precedenza {/* #select-previously-uploaded-files */}

1. Carica i file via FTP nella directory `ftp_path`.
2. Apri **File → Caricamento multiplo file** nel backend e usa la sezione **Seleziona i file precedentemente caricati**.
3. Seleziona i file da importare.
4. Scegli una cartella file di destinazione.
5. Invia il modulo.

Ogni file importato riceve un nome memorizzato e una voce nel database. Ogni file importato supera comunque i controlli sul caricamento.

## Struttura dell'archivio file {/* #file-storage-layout */}

| Voce | Significato |
| --- | --- |
| File memorizzati | Originali caricati con i loro nomi memorizzati. |
| `can_be_deleted/` | Cartella di eliminazione per i file spostati da **Rimuovi i file eliminati**. Non viene mai svuotata automaticamente. Elimina manualmente il suo contenuto. |
| Immagine segnaposto | Mostrata quando un'immagine referenziata è mancante. |
| Immagine di memoria | Mostrata quando la memoria PHP è troppo bassa per ridimensionare un'immagine. |

I download passano attraverso lo script di download di phpwcms con supporto agli intervalli e intestazioni ETag. I collegamenti diretti ai file nella directory di archiviazione non rappresentano il percorso previsto.

:::note
- Non esiste una quota di archiviazione. Gli unici limiti sono `file_maxsize` per file e lo spazio su disco dell'host.
- La cartella di eliminazione non viene rimossa dagli aggiornamenti. Controlla di tanto in tanto il suo contenuto ed elimina manualmente i file vecchi.
:::

:::tip
- Dopo aver modificato `trash_delete_files`, esegui **Sistema → Rimuovi i file eliminati** per gestire i file già contrassegnati come eliminati.
- Svuota la cache delle immagini dopo aver modificato le impostazioni delle immagini. Vedi [Elaborazione immagini](../image-processing/01-image-processing.md).
:::

## Vedi anche {/* #see-also */}

- [Elaborazione immagini](../image-processing/01-image-processing.md)
- [Cache e prestazioni](../cache-performance/01-cache-performance.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
