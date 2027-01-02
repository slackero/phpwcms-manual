---
title: Suggerimenti per l'amministratore
description: "Ricette pratiche per gli amministratori del sito: recupero dell'account, reindirizzamenti e pagine 404, controllo della cache, posta e SMTP, manutenzione delle immagini, file per i crawler e sicurezza."
sidebar_position: 2
---

# Suggerimenti per l'amministratore

Ricette per gestire un sito phpwcms 2.x: recuperare un account bloccato, ripulire gli accessi 404, controllare la cache del browser, far arrivare la posta, mantenere in salute le immagini e proteggere l'installazione.

## Bloccato: reimpostare l'account amministratore {/* #locked-out-reset-the-administrator-account */}

Le password del backend sono memorizzate come hash `password_hash()` da phpwcms 2.x. Nomi di login e password distinguono maiuscole e minuscole.

Se puoi ancora accedere con un altro amministratore, apri **Users** e reimposta lì la password. Se nessun amministratore può accedere, reimposta la password nel database:

1. Genera un nuovo hash sul server, usando PHP 8.5:

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Apri la tabella utenti, per impostazione predefinita `phpwcms_user` (la tua installazione può usare un altro prefisso delle tabelle), in uno strumento per database.
3. Trova la riga dell'amministratore e sostituisci `usr_pass` con l'hash completo, compreso il prefisso `$2y$…`.
4. Salva e accedi con la nuova password.

:::warning
Non incollare mai in `usr_pass` un vecchio valore MD5 né una password in testo semplice. Funziona solo il valore con hash. Sostituisci subito la password temporanea dopo l'accesso.
:::

Le password degli utenti del frontend sono separate. Gli utenti del [content part Frontend login](../editor/content-parts/34-frontend-login.md) reimpostano la password tramite il suo flusso di promemoria password.

## Reindirizzamenti e pagine 404 {/* #redirects-and-404-pages */}

phpwcms 2.x dispone di un gestore dei reindirizzamenti, quindi i vecchi script PHP di reindirizzamento non servono più.

1. Imposta `$phpwcms['log_404error'] = true;` in `include/config/conf.inc.php` per registrare gli URL mancanti.
2. Lascia che i visitatori raggiungano i vecchi indirizzi, poi apri **Amministrazione → Collegamento & Reindirizzamento** nel backend.
3. Crea voci di reindirizzamento con stato `301` per spostamenti permanenti, `302` o `307` per quelli temporanei. Le destinazioni possono essere un livello della struttura, un articolo, un alias o un URL libero.
4. Disattiva di nuovo `log_404error` quando hai finito.

Per una pagina di errore personalizzata, crea un articolo in un livello nascosto e assegnagli l'alias `r404`. Punta il web server su di esso:

```apache
ErrorDocument 404 /index.php?r404
```

Adatta il percorso per un'installazione in sottodirectory. La pagina renderizza il blocco `[404]…[/404]` del tuo template, quindi può includere un modulo di ricerca o link utili.

Per fare in modo che phpwcms canonicalizzi gli URL duplicati, usa `force301_id2alias` (gli URL con ID reindirizzano all'URL dell'alias) e `force301_2struct` (gli articoli nei livelli con un solo articolo reindirizzano all'URL del livello). Entrambi sono descritti in [Impostazioni SEO](../administrator/seo-settings/01-seo-settings.md).

## Controllare la cache del browser {/* #control-browser-caching */}

phpwcms 2.x renderizza ogni pagina su richiesta. Non esiste una tabella di cache delle pagine. Le impostazioni di cache controllano solo le intestazioni HTTP di cache e con i valori predefiniti nulla viene memorizzato nella cache dai browser.

- **A livello di sito:** `cache_timeout` in **Sistema → Configurazione** sotto **Cache**. `0` non invia intestazioni di cache; un valore in secondi invia `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` e `Pragma`.
- **Per livello della struttura:** l'impostazione di cache del livello sovrascrive il valore predefinito globale oppure disattiva la cache per quel livello.
- **Per articolo:** l'impostazione di cache dell'articolo sovrascrive di nuovo.

Le pagine con login del frontend, moduli o altri dati di sessione inviano automaticamente intestazioni no-cache.

:::tip
Se i visitatori vedono ancora contenuto vecchio dopo una modifica, browser o proxy conservano una copia in cache. Controlla prima le intestazioni della risposta; imposta `cache_timeout` a `0` a meno che tu non voglia intenzionalmente pubblicare pagine memorizzabili in cache.
:::

La cache delle immagini è diversa: le anteprime generate sono file in `content/images/`. **Sistema → Svuota cache immagini** le rimuove; vengono ricreate alla richiesta successiva. Vedi [Cache e prestazioni](../administrator/cache-performance/01-cache-performance.md).

## Recapitolazione della posta e SMTP {/* #mail-delivery-and-smtp */}

Apri **Sistema → Configurazione**, gruppo **Email**, e usa **Invia email di prova** dopo ogni modifica.

1. **From / Reply-To Email** deve appartenere al tuo dominio, altrimenti i provider rifiutano o riscrivono la mail. Configura SPF e DKIM per il dominio.
2. **PHP mail()** funziona solo quando l'host lo consente. **SMTP Server** è la scelta affidabile.
3. Per SMTP, chiedi al tuo provider l'host esatto. Combinazioni comuni:
   - Porta `25`, cifratura **Nessuno** — provala per prima; funziona su molti host.
   - Porta `587`, cifratura **STARTTLS (TLS)**
   - Porta `465`, cifratura **SMTPS (SSL)**
4. Abilita **Use SMTP Authentication** quando il server richiede un login e inserisci utente e password.
5. Per account Microsoft 365, Exchange Online o Google, scegli OAuth2 come tipo di autenticazione e seleziona il provider. Genera il refresh token sul server:

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

Per Google usa `--provider=google`; fornisci client ID e secret dalla tua app OAuth2.

Se la posta fallisce ancora, imposta `SMTP_DEBUG` da `1` a `4` in `include/config/conf.inc.php` per ottenere l'output del protocollo, riproduci l'invio e rimuovi l'impostazione in seguito. Controlla anche che il provider di hosting non blocchi la posta in uscita.

:::note
Il vecchio [Email form generator (old)](../editor/content-parts/26-email-form-old.md) è legacy. Crea i nuovi moduli con l'attuale [content part Form](../editor/content-parts/25-form.md).
:::

## Protezione antispam {/* #spam-protection */}

- **Moduli:** aggiungi un campo di protezione a ogni modulo. **Protezione spam matematico** e i due tipi di campo captcha sono locali e non richiedono servizi di terze parti; reCAPTCHA richiede chiavi. Vedi [Modulo](../editor/content-parts/25-form.md).
- **Tracciamento dei moduli:** conserva mittente, ora e durata in una tabella separata e rifiuta le ripetizioni sospette. Memorizza dati personali; disattivalo per modulo quando non ti serve. `enable_GDPR` è attivo per impostazione predefinita e anonimizza gli indirizzi IP memorizzati.
- **Indirizzi email nei contenuti:** attiva lo script render fornito `makeEmailSpamSave.php`. Offusca i link `mailto:` e gli indirizzi email scritti. Il vecchio tag di sostituzione `{NOSPAM_EMAIL}` non esiste in 2.x.
- **Libro ospiti** i controlli di flooding e tempo fanno parte delle impostazioni del content part; vedi [Guestbook](../editor/content-parts/28-guestbook.md).

## Manutenzione delle immagini {/* #image-maintenance */}

**Sistema → Svuota cache immagini** elimina ogni file immagine generato in `content/images/` e segnala il conteggio. Gli originali in `filearchive/` restano invariati; le immagini vengono rigenerate alla richiesta successiva.

- Cambiare qualità JPEG o WebP, dimensioni delle anteprime o motore grafico richiede lo svuotamento della cache. Altrimenti i vecchi file con le impostazioni precedenti continuano a essere serviti.
- Le impostazioni di qualità si applicano sia a GD2 sia a Imagick e agli strumenti a riga di comando.
- Un URL di test diretto isola la pipeline di ridimensionamento: apri `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` nel browser. Nessuna immagine significa che il motore non è disponibile, i permessi sono sbagliati o la dimensione non è consentita.
- Gli amministratori possono limitare le dimensioni dinamiche con `cmsimage_settings`; una dimensione non elencata fallisce di conseguenza. `cmsimage_redirect` reindirizza all'URL dell'immagine generata invece di trasmetterla in streaming.

Se l'elenco del file center smette di caricarsi dopo aver caricato un'immagine, disattiva le anteprime dell'elenco per la tua sessione aprendo `include/inc_act/act_file.php?thumbnail=0` mentre sei connesso, elimina l'immagine rotta, poi riattiva con `?thumbnail=1`.

## File per i crawler e sitemap {/* #crawler-files-and-sitemap */}

- Copia `example.robots.txt` in `robots.txt` e adattalo. Esclude percorsi di backend e interni. Gli URL di download sotto `download.php` sono intenzionalmente non indicizzati; per indicizzare i file dovresti esporre `filearchive/`, cosa non consigliata.
- La sitemap XML è generata da `sitemap.php`. Compaiono solo i livelli e gli articoli con l'interruttore **Mappa del sito** abilitato. Invia `https://<your-site>/sitemap.php` ai motori di ricerca.
- La sitemap è memorizzata in cache per 12 ore nella cartella `cache/` dell'archiviazione privata. Elimina lì il file di cache per forzare un aggiornamento dopo grandi modifiche.
- Gli URL statici aggiuntivi vanno in `include/config/sitemap.custom.ini` e `sitemap.custom.php`.

I dettagli sono in [Impostazioni SEO](../administrator/seo-settings/01-seo-settings.md).

## Collisioni di alias e nomi riservati {/* #alias-collisions-and-reserved-names */}

Gli alias che collidono con nomi interni (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …) non vengono rifiutati: phpwcms aggiunge un suffisso come `-view`, `_20261013` o `-12`. Aggiungi i tuoi nomi bloccati con `$phpwcms['reserved_alias']`:

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Routine di sicurezza {/* #security-routine */}

1. Mantieni aggiornati phpwcms e PHP. Vedi [Aggiornamenti](../administrator/updates/01-updates.md).
2. Dopo ogni aggiornamento apri **Sistema → Controllo di sicurezza** ed esegui *Repair safe findings*. Gli aggiornamenti saltano `content/`, `upload/`, `filearchive/` e `include/config/`, quindi i file di protezione in quelle cartelle non vengono aggiornati automaticamente.
3. Elimina la directory `setup/` dopo l'installazione; vedi [Installare phpwcms](../getting-started/01-install.md).
4. Segnala le vulnerabilità tramite la policy di sicurezza del progetto: [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) e gli avvisi pubblicati.

## Cosa hai imparato {/* #what-you-learned */}

- Come recuperare l'accesso da amministratore.
- Come funzionano reindirizzamenti, pagine 404 e intestazioni di cache in 2.x.
- Quali impostazioni SMTP e strumenti di test fanno arrivare la posta.
- Come pulire e diagnosticare le immagini e quali file per i crawler contano.

## Passi successivi {/* #next-steps */}

- [Risoluzione dei problemi](troubleshooting.md)
- [Suggerimenti per l'integratore](integrator-tips.md)
- [Aggiornamenti](../administrator/updates/01-updates.md)
