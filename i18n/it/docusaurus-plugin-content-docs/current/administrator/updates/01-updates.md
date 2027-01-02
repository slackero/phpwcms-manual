---
title: Aggiornamenti
description: Verifica la disponibilità di nuove versioni di phpwcms, applica l'aggiornamento integrato e ripristina una versione precedente dalla pagina System Update.
sidebar_position: 1
---

# Aggiornamenti

Usa **Sistema → Aggiornamento del sistema** per verificare la disponibilità di una nuova versione di phpwcms e applicarla. La pagina mostra la versione installata, l'ultima versione disponibile, le note di rilascio, la cronologia degli aggiornamenti e le azioni di ripristino.

![La pagina System Update con le versioni installata e disponibile](/img/manual/it/updates/01-system-update.webp)

## Prima di aggiornare {/* #before-you-update */}

Esegui il backup del database e dei file prima di ogni aggiornamento. Conserva entrambi i backup fuori dal web server.

1. Esporta un dump completo del database.
2. Copia questi file in una posizione sicura fuori dal web server:
   - il file di configurazione `conf.inc.php`
   - la directory dei template
   - la directory dell'archivio file
   - la directory della cache delle immagini
   - la cartella temporanea dell'archiviazione privata
3. Salva un elenco delle directory dell'installazione attuale per documentare lo stato di partenza.

L'aggiornatore integrato crea un proprio backup nella cartella di backup dell'archiviazione privata sullo stesso server. Questo backup aiuta il rollback ma non protegge da guasti del server. Copia il backup anche fuori dall'host.

## Verificare la disponibilità di un aggiornamento {/* #check-for-an-update */}

1. Apri **Sistema → Aggiornamento del sistema**.
2. Leggi **Versione installata** e **Versione disponibile**.
3. Fai clic su **Controlla aggiornamenti** per recuperare di nuovo i dati dell'ultima versione.

La pagina recupera le informazioni sulla versione da GitHub alla prima visita e conserva il risultato per la sessione. Se il recupero fallisce, controlla la connessione a Internet e la disponibilità dell'API di GitHub, oppure riprova più tardi.

## Applicare un aggiornamento {/* #apply-an-update */}

1. Apri **Sistema → Aggiornamento del sistema** e conferma che è disponibile un aggiornamento.
2. Leggi le note di rilascio.
3. Fai clic su **Esegui backup & aggiorna ora**.
4. Conferma la finestra di dialogo.

L'aggiornatore esegue questi passaggi:

1. Esporta il database nella cartella di backup.
2. Scarica il pacchetto di rilascio da GitHub e verifica l'elenco dei suoi file.
3. Pianifica i file aggiunti, modificati ed eliminati. Salta `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/` e alcuni file nella radice (`.htaccess`, `robots.txt`). I file dei template fanno parte del rilascio e vengono aggiornati.
4. Applica le modifiche ai file in modalità manutenzione.
5. Aggiorna lo schema del database.
6. Registra l'esecuzione in **Cronologia aggiornamenti**.

L'aggiornatore richiede:
- una versione di phpwcms superiore a 2.0.0
- nessuna migrazione del database in sospeso o fallita
- l'estensione PHP `zip`
- una directory di backup scrivibile

Quando ci sono migrazioni in sospeso, accedi una volta al backend per eseguirle prima di aggiornare. Le installazioni dalla versione 2.0.0 o precedenti usano lo script di aggiornamento autonomo o un aggiornamento manuale da archivio.

Il pannello System Update non ha un campo per il percorso dell'archiviazione privata. Modifica `storage_path` nel gruppo di configurazione **Percorsi** quando la radice di archiviazione configurata non è scrivibile.

## Come funziona il sistema di aggiornamento {/* #how-the-update-system-works */}

Ogni versione di phpwcms allega due archivi alla propria release su GitHub:

- l'**archivio completo di rilascio** con tutti i file e le dipendenze Composer e
- un **archivio incrementale** chiamato `phpwcms-<version>-changes-from-<previous>.zip` che contiene solo i file modificati più un file `DELETE-THESE.txt` con l'elenco dei file da rimuovere.

L'aggiornatore integrato scarica il pacchetto completo di rilascio per la versione di destinazione, verifica l'elenco dei suoi file rispetto al manifest firmato e applica il piano dei file. Le modifiche al database vengono fornite come piccoli script di revisione (`rNNN`). Le revisioni in sospeso vengono eseguite automaticamente al successivo accesso al backend; per questo un aggiornamento appena eseguito può chiedere di accedere di nuovo.

## Aggiornare installazioni più vecchie {/* #update-older-installations */}

Le installazioni con phpwcms 2.0.0 o precedenti, compresi gli aggiornamenti dalle serie 1.x, non possono usare l'aggiornatore integrato nell'applicazione. Aggiornale con l'upgrader autonomo:

1. Esegui il backup di database e file come descritto sopra.
2. Scarica `setup/upgrade.php` dal [repository di phpwcms](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) e collocalo accanto all'installazione oppure eseguilo dalla riga di comando.
3. Esegui lo script con PHP 8.5, nel browser o tramite CLI. Crea un proprio dump del database e backup dei file, applica le modifiche ai file e esegue le revisioni del database in sospeso.
4. Gli aggiornamenti da phpwcms 1.x non hanno un manifest di aggiornamento; per questi lo script richiede l'opzione `--allow-unverified`.

:::tip
Per un passaggio da 1.x a 2.x, aggiorna prima una copia locale, controlla il risultato e poi scambia le cartelle. La procedura dettagliata si trova nella documentazione del repository sull'aggiornamento.
:::

## Aggiornamento manuale con gli archivi di rilascio {/* #manual-update-with-the-release-archives */}

Quando il server non può raggiungere GitHub o l'aggiornatore non è disponibile, esegui l'aggiornamento manualmente:

1. Estrai l'archivio incrementale sopra l'installazione oppure sostituisci i file dell'installazione con l'archivio completo di rilascio conservando `include/config/conf.inc.php`, le tue cartelle di contenuti e i tuoi template.
2. Elimina ogni file elencato in `DELETE-THESE.txt`.
3. Accedi al backend in modo che vengano eseguite le revisioni del database in sospeso.

Mantieni i tuoi template in `template/inc_cntpart/`, `template/inc_css/` e `template/inc_settings/` e non modificare mai sul posto i file dei set di template forniti o gli esempi forniti. L'aggiornatore e l'archivio incrementale sostituiscono quei file forniti.

## Dopo un aggiornamento {/* #after-an-update */}

1. Accedi di nuovo se l'aggiornamento ha modificato il cookie di sessione.
2. Apri **Sistema → Controllo di sicurezza** ed esegui **Ripara le risultanze sicure**. Gli aggiornamenti saltano `content/`, `upload/`, `filearchive/` e `include/config/`, quindi i file di protezione in quelle directory non vengono aggiornati automaticamente.
3. Controlla la pagina iniziale del frontend, un accesso al backend, il file center e il caricamento di un'immagine.
4. Svuota la cache delle immagini se l'aggiornamento ha modificato la gestione delle immagini.
5. Leggi le note di rilascio per i passaggi di intervento manuali.

## Problemi di aggiornamento {/* #update-problems */}

- **Aggiornamento bloccato o errore 500 dopo un aggiornamento:** marcatori di revisione non aggiornati nella cartella `tmp/` dell'archiviazione privata possono bloccare l'aggiornamento del database. Elimina i file `r*.checked.tmp` lì presenti, esci e accedi di nuovo. Vedi [Risoluzione dei problemi](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **Un file personalizzato è stato sovrascritto:** le personalizzazioni appartengono ai tuoi file. Ripristina il file dal backup e salvalo con un nuovo nome; vedi [Suggerimenti per l'integratore](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **Un tag deprecato ha smesso di funzionare:** i tag deprecati sono funzionalità rimosse e restano disattivati per impostazione predefinita. Sostituiscili con i tag attuali; vedi [Passaggio da phpwcms 1.x](../../tips/migrating-from-1x.md).

## Quale versione di PHP per quale linea di rilascio {/* #which-php-version-for-which-release-line */}

| Linea di phpwcms | PHP |
| --- | --- |
| 2.0.x (sviluppo attuale) | 8.5 o più recente |
| 1.12.x (stabile) | 8.2 o più recente |
| 1.9.x (legacy) | 7.4 o più recente |

Su host con PHP più vecchio, passa a una linea di rilascio compatibile con la versione di PHP disponibile. Un aggiornamento di PHP richiede una versione di phpwcms che lo supporti; non modificare i file core forniti.

## Ripristinare una versione precedente {/* #restore-a-previous-version */}

1. Apri **Sistema → Aggiornamento del sistema**.
2. Trova l'esecuzione dell'aggiornamento in **Cronologia aggiornamenti**.
3. Fai clic su **Ripristina versione precedente**.
4. Conferma la finestra di dialogo.

Il ripristino è offerto per le righe che dispongono di un backup dei file memorizzato. Il ripristino copia indietro i file salvati nel backup e contrassegna l'esecuzione come ripristinata. Ripristina il database dal tuo backup quando deve tornare indietro anche lo schema.

## Modalità manutenzione {/* #maintenance-mode */}

Durante le modifiche ai file, il sito funziona in modalità manutenzione. Il flag scade automaticamente dopo 15 minuti. Dopo un aggiornamento fallito, il flag resta attivo in modo che uno stato non funzionante non venga esposto. Fai clic su **Disattiva modalità manutenzione** dopo aver risolto la causa.

:::note
- Gli aggiornamenti conservano la configurazione e i file di proprietà dell'installazione.
- L'aggiornatore conserva `robots.txt`.
- La cartella di backup contiene un dump del database compresso con gzip, un mirror dei file e un elenco dei file modificati con hash. È protetta da un file deny.
- Prima dell'aggiornamento viene eseguito un controllo dello spazio libero su disco. Un'esecuzione viene interrotta quando sono liberi meno di 10 MB.
:::

:::warning
Se un aggiornamento viene rifiutato per una firma del manifest non valida, non aggirare il controllo. Verifica la sorgente del rilascio.
:::

:::tip
Dopo un aggiornamento, svuota le cartelle temporanea e cache dell'archiviazione privata e svuota la cache delle immagini quando è cambiata la gestione delle immagini.
:::

## Vedi anche {/* #see-also */}

- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
- [Cache e prestazioni](../cache-performance/01-cache-performance.md)
- [Archivio file](../file-storage/01-file-storage.md)
- [Risoluzione dei problemi](../../tips/troubleshooting.md)
- [Passaggio da phpwcms 1.x](../../tips/migrating-from-1x.md)
