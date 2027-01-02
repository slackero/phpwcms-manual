---
title: Installare phpwcms
description: "Prepara il server, carica i file e avvia la procedura guidata di installazione per una nuova installazione di phpwcms 2.x."
sidebar_position: 1
---

# Installare phpwcms

Questa pagina prepara una nuova installazione di phpwcms 2.x: requisiti del server, file, permessi e impostazioni del web server. Quando i file sono al loro posto, prosegui con la [procedura guidata di installazione illustrata](06-install-wizard.md).

## Cosa farai {/* #what-you-will-do */}

1. Controlla l'ambiente del server.
2. Scarica e carica i file di phpwcms.
3. Configura il web server e i permessi delle directory.
4. Apri la procedura guidata di installazione e completa l'installazione.
5. Rimuovi la directory `setup`.

## Prima di iniziare {/* #before-you-start */}

phpwcms 2.x funziona solo su infrastrutture attuali. Verifica con il tuo provider prima di caricare i file.

| Area | Requisito |
| --- | --- |
| Web server | Apache 2.4, Nginx o IIS con supporto PHP |
| PHP | 8.5 o più recente |
| Database | MySQL 5.5+ o MariaDB 10.4+, database e utente creati |
| Elaborazione immagini | Almeno uno tra Imagick, ImageMagick CLI, GraphicsMagick, GD2 o NetPBM |
| Disco | Spazio sufficiente per i caricamenti più una directory di archiviazione privata fuori dalla web root |
| HTTPS | Consigliato; esegui la procedura guidata di installazione su HTTPS diretto |

Le estensioni PHP richieste sono `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` e `ctype`; `curl` e `bcmath` servono per le API esterne e l'esportazione PDF facoltativa. La procedura guidata di installazione le controlla tutte per te nella sua seconda pagina.

:::tip
Gli utenti Docker possono saltare la configurazione di PHP e database e avviare invece lo stack incluso. Vedi [Eseguire lo stack Docker incluso](#run-the-bundled-docker-stack).
:::

## Eseguire lo stack Docker incluso {/* #run-the-bundled-docker-stack */}

Il repository sorgente di phpwcms include uno stack completo di sviluppo locale in `docker-compose.yml`. È un ambiente di sviluppo: non esporlo alla produzione così com'è.

1. Clona il repository ed entra nella directory.
2. Avvia lo stack:

   ```bash
   docker compose up -d
   ```

3. Apri la procedura guidata di installazione su `http://localhost:8080/setup/index.php`.
4. Nel passaggio del database inserisci host `db`, porta `3306`, database `phpwcms`, utente `phpwcms`, password `phpwcmspassword`.
5. Completa la procedura guidata e accedi su `http://localhost:8080/`.

| Servizio | Porta sull'host | Scopo |
| --- | --- | --- |
| `web` | `8080` | phpwcms su Apache con il repository montato in collegamento in `/var/www/html` |
| `nginx` | `8082` | Lo stesso codice tramite nginx e PHP-FPM, per verificare le regole nginx fornite |
| `db` | `3307` | MariaDB 10.11 con set di caratteri predefinito `utf8mb4` |
| `phpmyadmin` | `8081` | Interfaccia del database; host `db`, porta `3306` |
| `mailpit` | `8026` web, `1026` SMTP | Intercetta ogni email in uscita; lo stack instrada qui la `mail()` di PHP |

I volumi con nome `db_data` e `phpwcms_storage` conservano il database e la directory di archiviazione privata. La directory web è la tua copia di lavoro, quindi le modifiche ai sorgenti compaiono immediatamente. `docker compose down` arresta lo stack e conserva i volumi; aggiungi `-v` per rimuoverli e ripartire da un'installazione pulita.

:::note
Le immagini Docker includono PHP 8.5 con le estensioni necessarie, Imagick con supporto PDF/EPS/PS/XPS in sola lettura, gli strumenti a riga di comando per le immagini e la posta instradata a Mailpit. La posta in uscita arriva quindi all'interfaccia web di Mailpit su `http://localhost:8026` invece che a Internet.
:::

:::warning
Questi valori (`rootpassword`, `phpwcmspassword`, Mailpit senza autenticazione) sono valori predefiniti di sviluppo. Non riutilizzarli mai su un server raggiungibile da Internet.
:::

## Scaricare e caricare i file {/* #download-and-upload-the-files */}

1. Scarica un archivio di rilascio di phpwcms 2.x dalle [release di phpwcms](https://github.com/slackero/phpwcms/releases). Gli archivi di rilascio includono la directory vendor di Composer, quindi non serve alcun passaggio di build.
2. Estrai l'archivio e carica l'intero albero di directory nel tuo spazio web, nel document root oppure in una sottodirectory come `www.example.com/phpwcms/`.
3. Mantieni invariati i nomi delle directory. I nomi dei file distinguono maiuscole e minuscole sui server Linux.

Installare da un checkout Git invece che da un archivio di rilascio richiede un passaggio in più. Esegui `composer install --no-dev --optimize-autoloader` con PHP 8.5 nella directory del checkout prima di eseguire la procedura guidata.

La struttura del pacchetto è descritta in [Struttura delle directory](08-directory-structure.md).

## Configurare il web server {/* #configure-the-web-server */}

phpwcms include file di configurazione del server pronti nella radice del pacchetto:

| Server | File nel pacchetto | Uso |
| --- | --- | --- |
| Apache | `_.htaccess` | Rinominalo o copialo in `.htaccess`. La procedura guidata crea `.htaccess` da esso quando non esiste. |
| Nginx | `nginx.conf` | Adatta le regole al tuo blocco server. |
| IIS | `web.config` | Usalo come configurazione del sito. |

Le regole di riscrittura per gli URL leggibili fanno parte di questi file. Se gestisci un tuo `.htaccess`, mantieni le esclusioni di directory per `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` e `picture/`. Senza di esse, gli URL riscritti interrompono azioni e risorse del backend.

Le regole fornite bloccano anche l'accesso diretto ai file di configurazione, alle interne di `include/`, alle directory private dei template e l'esecuzione PHP nelle cartelle di caricamento. Non rimuoverle. Mantieni le regole al loro posto e adatta solo ciò che serve al tuo server.

## Impostare i permessi delle directory {/* #set-directory-permissions */}

L'utente PHP deve poter scrivere in queste posizioni. La proprietà da parte dell'utente del web server è preferibile a permessi troppo aperti; `chmod 777` non è necessario.

| Percorso | Scopo |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Asset pubblici del frontend e anteprime generate |
| `filearchive/` | Archivio file privato servito tramite download |
| `upload/` | Area di caricamento FTP |
| `template/` e `template/template_lang/` | Template del sito e traduzioni |
| `include/config/` | La procedura guidata scrive `conf.inc.php` e i file di configurazione dell'installazione |
| `include/` | Solo quando durante la configurazione viene installato l'addon PDF facoltativo |
| `setup/setup.conf.inc.php` | File di stato di lavoro della procedura guidata |
| Directory di archiviazione privata | Predefinita `../phpwcms-storage` accanto al document root; la procedura guidata la crea con permessi restrittivi |

L'archiviazione privata si trova fuori dal document root in modo che file temporanei, cache, log, backup e file di modulo caricati non vengano mai serviti direttamente. Se la directory genitore del tuo document root non è scrivibile, inserisci un percorso assoluto per l'archiviazione privata nel passaggio dei percorsi della procedura guidata.

## Eseguire la procedura guidata di installazione {/* #run-the-setup-wizard */}

1. Apri `https://<your-site>/setup/index.php` in un browser.
2. Se `/setup/` reindirizza alla radice del sito, il file `setup/index.html` fornito ha la precedenza su `setup/index.php` nell'ordine della directory index del server; apri invece il percorso completo `setup/index.php`.
3. Segui le otto pagine della procedura guidata. Ogni passaggio è documentato con schermate nella [procedura guidata di installazione](06-install-wizard.md).
4. Tieni pronto le credenziali del database e la password dell'amministratore. La procedura guidata crea il database quando non esiste e crea le tabelle iniziali.

![La procedura guidata di installazione di phpwcms inizia con il passaggio della licenza](/img/manual/install/01-license.webp)

## Dopo l'installazione {/* #after-installation */}

1. Elimina l'intera directory `setup` dal server oppure blocca l'accesso a livello di web server. L'ultima pagina della procedura guidata te lo ricorda.
2. Conferma che `include/config/conf.inc.php` non sia leggibile dal browser. Le regole server fornite lo bloccano; apri l'URL una volta per controllare.
3. Apri `https://<your-site>/login.php` e accedi con l'account amministratore che hai creato.
4. Esegui **Sistema → Controllo di sicurezza** e correggi eventuali risultati sicuri offerti.
5. Prosegui con [Accedere al backend](02-login.md) e il [Tour del backend](03-backend-tour.md).

:::warning
Non lasciare mai una directory `setup` raggiungibile su un server pubblico. Un visitatore potrebbe eseguire di nuovo l'installer su un'installazione funzionante.
:::

## Cosa hai imparato {/* #what-you-learned */}

- Quale ambiente richiede un'installazione di phpwcms 2.x.
- Quali file e directory devono essere scrivibili e quali parti del pacchetto restano invariate.
- Dove si trova la directory di archiviazione privata e perché è fuori dalla web root.
- Come avviare la procedura guidata di installazione e cosa ripulire dopo.

## Passi successivi {/* #next-steps */}

- [Procedura guidata di installazione](06-install-wizard.md) — ogni pagina della procedura guidata con schermate e spiegazioni dei campi.
- [Configurazione e ambiente](07-configuration.md) — cosa scrive la procedura guidata e dove risiedono le impostazioni.
- [Aggiornamenti](../administrator/updates/01-updates.md) — mantieni aggiornata l'installazione.
