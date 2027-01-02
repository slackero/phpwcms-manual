---
title: Risoluzione dei problemi
description: "Diagnostica i problemi più comuni di phpwcms 2.x: pagine vuote, headers already sent, errori di memoria, aggiornamenti falliti, immagini mancanti, loop di login e articoli scomparsi."
sidebar_position: 5
---

# Risoluzione dei problemi

La maggior parte dei problemi di phpwcms ha un piccolo insieme di cause. Questa pagina raccoglie quelli ricorrenti dal forum di supporto e mostra come diagnosticarli con percorsi e strumenti di phpwcms 2.x.

## Pagina del frontend o del backend vuota {/* #blank-frontend-or-backend-page */}

Esegui questi controlli in ordine:

1. **Un file segnaposto `index.html` nel document root.** I web server caricano `index.html` prima di `index.php`. Elimina un `index.html` fornito dall'host nella web root e ricarica il sito.
2. **Versione di PHP.** phpwcms 2.x richiede PHP 8.5 o più recente. Controlla la versione di PHP servita dal tuo host.
3. **Visualizzazione degli errori PHP.** Un errore PHP fatale con visualizzazione nascosta produce una pagina bianca. Abilita temporaneamente la visualizzazione degli errori aggiungendo queste righe alla fine di `include/config/conf.inc.php`:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Ricarica la pagina, annota l'errore e rimuovi le righe in seguito. Il log degli errori PHP del server funziona allo stesso modo e resta attivo.

4. **Errore di sintassi della configurazione.** Un punto e virgola o una virgoletta mancante in `include/config/conf.inc.php` produce una pagina bianca. Confronta con il backup o ripristinalo.
5. **File mancanti.** Se il backend si carica ma il frontend è vuoto, controlla che il template di layout assegnato alla pagina iniziale esista e che la directory del set di template selezionato sia presente.

## "Headers already sent" o reindirizzamenti interrotti {/* #headers-already-sent-or-broken-redirects */}

`Cannot modify header information – headers already sent` significa che è stato prodotto output prima che phpwcms potesse inviare le intestazioni.

- Controlla i file modificati per ultimi: `include/config/conf.inc.php`, i file di sovrascrittura dei template, gli script in `template/inc_script/frontend_init/` e `frontend_render/`.
- Salva i file PHP come UTF-8 semplice senza BOM. Un BOM prima di `<?php` conta come output.
- Nessuna riga vuota o spazio prima di `<?php` o dopo un `?>` di chiusura.
- Gli script personalizzati non devono fare echo né stampare nulla; modificano invece `$content['all']`.

## Memoria esaurita durante il ridimensionamento delle immagini {/* #out-of-memory-while-resizing-images */}

Il messaggio compare di solito quando GD2 ridimensiona un'immagine sorgente grande.

1. Aumenta `memory_limit` di PHP sul server o nel tuo pannello di hosting.
2. Preferisci il motore Imagick in **Sistema → Configurazione** sotto **Immagini e media**.
3. Svuota la cache delle immagini dopo aver cambiato motore.
4. Imposta `gd_memcheck_off` solo quando sai che il server ha memoria sufficiente; salta il controllo preliminare della memoria di phpwcms prima del ridimensionamento.

## Azioni del backend falliscono silenziosamente, il login rimanda al frontend {/* #backend-actions-fail-silently-login-redirects-back-to-the-frontend */}

Gli errori del database sono nascosti al frontend per impostazione predefinita.

1. Imposta `$phpwcms['db_errorlog'] = true;` in `include/config/conf.inc.php`.
2. Riproduci il problema: accedi, salva un livello della struttura o elimina un utente.
3. Leggi il file di log `phpwcms_db_error.log` nella cartella `log/` della directory di archiviazione privata.
4. Correggi l'errore SQL segnalato, ad esempio un `AUTO_INCREMENT` mancante o una tabella con il motore sbagliato, poi disattiva di nuovo la registrazione.

Controlla anche che la directory di archiviazione privata sia scrivibile e che il prefisso delle tabelle in `conf.inc.php` corrisponda alle tabelle esistenti.

## L'aggiornamento fallisce o il backend restituisce errore 500 dopo un aggiornamento {/* #update-fails-or-the-backend-returns-error-500-after-an-update */}

1. Controlla eventuali revisioni del database in sospeso. Vengono eseguite al successivo accesso al backend; esci completamente e accedi di nuovo.
2. Se l'accesso continua a fallire, elimina i file marcatori di revisione obsoleti `r*.checked.tmp` nella cartella `tmp/` della directory di archiviazione privata, poi accedi di nuovo. Risiedono sotto `storage_path`, non in `content/tmp`.
3. Abilita `$phpwcms['db_errorlog'] = true;` e leggi il log nella cartella privata `log/`.
4. Non importare un vecchio dump del database in un'installazione più recente; lo schema non corrisponde più.
5. Per problemi più grandi, usa il ripristino della versione precedente in **Sistema → Aggiornamento del sistema** oppure ripristina il tuo backup. Vedi [Aggiornamenti](../administrator/updates/01-updates.md).

## Disconnesso con "CSRF check failed" {/* #kicked-out-with-csrf-check-failed */}

Il token di sicurezza non corrispondeva, di solito a causa di differenze di schema o host.

- Accedi tramite l'URL esatto che hai configurato, coerentemente con `https://`.
- Lascia vuoto `$phpwcms['site']` in modo che phpwcms rilevi l'URL del sito, oppure inserisci il vero URL HTTPS.
- Quando più nomi host raggiungono l'installazione, elenca quelli canonici in `$phpwcms['trusted_hosts']`.
- Controlla i cookie: il backend necessita di cookie di sessione funzionanti. Assicurati che il browser li accetti per il dominio.
- Una generazione di immagini rotta può interrompere una pagina del backend prima del rendering del campo token; correggi anche gli errori delle immagini.

## Un articolo o una pagina è scomparso o restituisce 404 {/* #an-article-or-page-disappeared-or-returns-404 */}

1. **Date dell'articolo:** apri l'articolo e controlla i campi data di inizio e di fine. Un articolo fuori dalla finestra di date è nascosto; una data di fine passata fa scomparire la pagina. Versioni precedenti di phpwcms 1.x impostavano una data di fine predefinita a dieci anni dalla creazione, che causava esattamente questo. I nuovi articoli 2.x non hanno una data di fine per impostazione predefinita.
2. **Visibilità:** controlla che livello e articolo siano attivi e pubblici nell'albero della struttura.
3. **Voci di reindirizzamento:** controlla **Amministrazione → Collegamento & Reindirizzamento** per un reindirizzamento che corrisponde all'URL.
4. **Cache del browser:** se hai modificato reindirizzamenti o URL, prova in un altro browser o svuota la cache; i browser ricordano i reindirizzamenti 301.
5. **Regole URL leggibili:** controlla che le esclusioni di `.htaccess` per le directory reali siano intatte.

## Le anteprime mancano {/* #thumbnails-are-missing */}

1. Apri direttamente un URL di test: `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. Nessun output di immagine significa che il motore grafico non è disponibile, la dimensione non è consentita da `cmsimage_settings` o i permessi dei file sono sbagliati.
3. Controlla che `content/images/` sia scrivibile.
4. Svuota la cache delle immagini dopo aver modificato motore, qualità o impostazioni di dimensione.
5. Gli URL legacy `image_resized.php` vengono riscritti in output; usa link `cmsimage.php` per i nuovi contenuti.

## CSS o asset personalizzati restituiscono 404 dopo uno spostamento o un aggiornamento {/* #custom-css-or-assets-return-404-after-moving-or-updating */}

- Controlla permessi e proprietà dei file; i file copiati senza permesso di lettura non vengono serviti.
- Controlla il nome esatto del file su Linux: i nomi dei file distinguono maiuscole e minuscole.
- I fogli di stile selezionati nel template di layout vengono cercati in `template/inc_css/`. Gli asset del set di template risiedono in `template/sets/<slug>/`.
- Svuota la cache del browser; `cache_timeout` può inviare intestazioni di cache a lunga durata.

## Loop di login del frontend o "session not writable" {/* #frontend-login-loop-or-session-not-writable */}

- PHP deve poter scrivere i file di sessione; controlla `session.save_path` di PHP nel tuo pannello di hosting.
- Lascia non impostato il nome della sessione in `conf.inc.php`; phpwcms deriva un nome di cookie per installazione.
- Il [content part Frontend login](../editor/content-parts/34-frontend-login.md) usa sessioni PHP. Controlla che PHP possa avviare sessioni e scrivere i file di sessione.
- Servi il sito su un unico schema e host in modo che il cookie di sessione resti valido.

## Le modifiche non sono visibili nel browser {/* #changes-are-not-visible-in-the-browser */}

phpwcms renderizza ogni pagina da zero, quindi il contenuto vecchio visibile di solito proviene dalla cache del browser o di un proxy.

- Controlla le intestazioni della risposta: `cache_timeout` invia `Cache-Control: public, max-age=…`.
- Imposta `cache_timeout` a `0` in **Sistema → Configurazione** sotto **Cache** a meno che tu non voglia pagine in cache.
- Le vecchie dimensioni delle immagini persistono finché non esegui **Sistema → Svuota cache immagini**.

## La posta non arriva {/* #mail-does-not-arrive */}

Vedi la sezione sulla posta in [Suggerimenti per l'amministratore](administrator-tips.md#mail-delivery-and-smtp): controlla l'indirizzo From e SPF/DKIM, prova con **Invia email di prova**, prova prima la porta 25 senza cifratura, poi la 587 con STARTTLS o la 465 con SSL, e abilita `SMTP_DEBUG` per l'output del protocollo.

## Ancora bloccato {/* #still-stuck */}

- Abilita temporaneamente gli interruttori di debug: `db_errorlog`, `log_404error`, visualizzazione degli errori. Disattivali tutti dopo la diagnosi.
- Confronta con le [pagine di riferimento](../index.md) per la funzionalità coinvolta.
- Chiedi nel [forum di supporto di phpwcms](https://forum.phpwcms.org/) indicando versione di phpwcms, versione di PHP, passaggi per riprodurre e messaggio di errore esatto.

## Vedi anche {/* #see-also */}

- [Suggerimenti per l'amministratore](administrator-tips.md)
- [Passaggio da phpwcms 1.x](migrating-from-1x.md)
- [Cache e prestazioni](../administrator/cache-performance/01-cache-performance.md)
- [Aggiornamenti](../administrator/updates/01-updates.md)
