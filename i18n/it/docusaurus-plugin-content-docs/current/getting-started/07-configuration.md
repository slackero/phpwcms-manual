---
title: Configurazione e ambiente
description: "Scopri dove phpwcms memorizza la configurazione, quali file crea la procedura guidata di installazione e quali impostazioni dell'ambiente contano per un sito stabile."
sidebar_position: 3
---

# Configurazione e ambiente

La maggior parte delle impostazioni di phpwcms si modifica nel backend in **Sistema → Configurazione**. Alcune cose risiedono invece in file: il file di configurazione generato, le impostazioni dei template di proprietà dell'installazione, la directory di archiviazione privata e le regole del web server. Questa pagina spiega come si integrano questi elementi.

## Cosa farai {/* #what-you-will-do */}
- Capire quali file di configurazione esistono e quali sono di tua proprietà.
- Scoprire cosa contiene la directory di archiviazione privata.
- Controllare l'ambiente del server e le regole che lo proteggono.
- Trovare le impostazioni che esistono solo in `conf.inc.php`.

## Dove risiede la configurazione {/* #where-configuration-lives */}
| Luogo | Cosa contiene | Chi lo modifica |
| --- | --- | --- |
| **Sistema → Configurazione** | Impostazioni quotidiane: valori del sito, percorsi, cache, immagini, email, SEO e impostazioni predefinite dell'editor | Gli amministratori nel backend |
| `include/config/conf.inc.php` | La configurazione completa generata dalla procedura guidata di installazione. Contiene ogni valore del backend e opzioni aggiuntive senza campo nel backend | Procedura guidata di installazione, poi modifiche manuali se necessario |
| `include/config/dist.conf.inc.php` | Il template della configurazione fornito; documenta ogni chiave e valore predefinito | Solo con le release di phpwcms |
| `include/config/conf.template_default.inc.php` | Classi, markup e formati di data usati dai template | Copia dell'installazione; modificala per una modifica del markup a livello di sito |
| `include/config/conf.indexpage.inc.php` | Copia leggibile delle impostazioni della pagina iniziale | Riscritto dal backend; non modificarlo mai a mano |
| `include/config/feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php`, `iptc.inc.php` | Nomi dei feed, URL sitemap personalizzati e impostazioni predefinite IPTC | Modifica sul posto |
| Archiviazione privata (`storage_path`) | File temporanei, cache, log, backup e file dei moduli caricati | phpwcms a runtime |

La procedura guidata di installazione scrive `conf.inc.php` e crea i file dell'installazione dai rispettivi template `dist.*`. L'aggiornamento non sovrascrive mai `conf.inc.php` né i file di proprietà dell'installazione in `include/config/`. Un file eliminato da lì non viene ricreato dagli aggiornamenti.

:::tip
Tratta `include/config/conf.inc.php` come dato del sito: esegui un backup a ogni aggiornamento e tienilo fuori dal controllo di versione quando contiene password di database.
:::

## File di configurazione di proprietà dell'installazione {/* #installation-owned-configuration-files */}
Questi file vengono creati una volta dalla procedura guidata di installazione dai template `dist.*` forniti accanto. Le copie esistenti non vengono mai sovrascritte e gli aggiornamenti le lasciano invariate.

- `conf.indexpage.inc.php` — copia delle impostazioni della pagina iniziale. Una volta che il livello indice esiste nel database, il backend è la fonte di verità e riscrive questo file a ogni salvataggio.
- `conf.template_default.inc.php` — impostazioni predefinite dei template come classi del body, markup delle immagini e formati di data. Appartiene all'installazione e sopravvive agli aggiornamenti.
- `feeds.ini.php` — configurazione dei feed.
- `sitemap.custom.ini` e `sitemap.custom.php` — URL e voci personalizzate per la sitemap XML.

`iptc.inc.php` è facoltativo e non viene creato dalla procedura guidata. Copia `include/config/dist.iptc.inc.php` in `include/config/iptc.inc.php` quando ti servono impostazioni predefinite per i metadati IPTC; il runtime carica solo quel nome esatto.

Per cambiare le impostazioni predefinite dei template per un singolo layout o livello della struttura, non modificare il file globale. Usa un file di sovrascrittura. La directory del sito `template/inc_settings/template_default/` viene cercata prima delle impostazioni del set di template, e le impostazioni per livello si selezionano nel campo **Impostazioni** del livello. Vedi [Impostazioni predefinite dei template](../integrator/templates/04-template-defaults.md) per l'ordine di caricamento, le chiavi e l'array `settings`.

## Archiviazione privata {/* #private-storage */}
La directory di archiviazione privata si trova fuori dalla document root. La posizione predefinita è `../phpwcms-storage` accanto alla directory web; la procedura guidata crea questo albero con permessi restrittivi e le regole del server fornite bloccano l'accesso web.

| Cartella | Utilizzo |
| --- | --- |
| `tmp/` | File temporanei, file temporanei mPDF e marcatori di revisione come `r565.checked.tmp` |
| `cache/` | Dati in cache come il file della sitemap XML |
| `log/` | File di log, tra cui `phpwcms_db_error.log` quando il logging del database è abilitato |
| `backup/` | Dump del database e backup dei file creati dall'aggiornamento integrato |
| `form/` | File caricati tramite moduli, serviti solo tramite link firmati |

Cambia la posizione in **Sistema → Configurazione** sotto **Percorsi** o in `$phpwcms['storage_path']`. La directory deve rimanere fuori dalla document root ed essere scrivibile dall'utente PHP. Non puntarla mai in `content/`.

:::warning
Le vecchie istruzioni di phpwcms 1.x citano `content/tmp`, `content/log` e `content/cache`. Quei percorsi appartengono al layout 1.x. Nella 2.x tutto questo risiede nella directory di archiviazione privata.
:::

## Nozioni di base sull'ambiente del server {/* #server-environment-basics */}
- **PHP 8.5 o superiore** è richiesto. Le versioni precedenti non sono supportate dalla linea 2.x.
- **Database** MySQL 5.5+ o MariaDB 10.4+ con un database `utf8mb4`. La procedura guidata crea un database mancante e imposta la collation su `utf8mb4_unicode_ci`.
- **Motore per le immagini:** Imagick è consigliato. ImageMagick, GraphicsMagick, GD2 e NetPBM funzionano come alternative. Scegli il motore in **Sistema → Configurazione** sotto **Immagini e media**; cambiarlo richiede uno svuotamento della cache immagini.
- **Limite di memoria:** il ridimensionamento con GD2 richiede diversi byte per pixel. Per caricamenti grandi aumenta `memory_limit` o passa a Imagick. L'opzione `gd_memcheck_off` salta il controllo preventivo della memoria; usala solo quando sai che il server ha memoria sufficiente.
- **Sessioni:** viene usata la gestione delle sessioni di PHP. Le sessioni frontend sono disattivate a meno che non si usi il login frontend.
- **HTTPS:** servi il backend tramite HTTPS e mantieni coerente lo schema dell'URL del sito. Schemi misti causano errori CSRF nelle azioni del backend.

## Configurazione del web server {/* #web-server-configuration */}
Il pacchetto contiene set di regole corrispondenti per Apache (`_.htaccess`), Nginx (`nginx.conf`) e IIS (`web.config`). Svolgono tre compiti:

1. Riscrivono gli URL amichevoli verso phpwcms.
2. Bloccano l'accesso diretto alle parti interne di `include/`, ai file di configurazione, ai file nascosti, alle cartelle private dei template (`tmpl/`, `custom/`, `module/`) e alla cartella di archiviazione privata.
3. Nego l'esecuzione di PHP in `content/`, `upload/`, `filearchive/`, `picture/` e `template/`, mantenendo raggiungibili gli endpoint deliberati per il browser, come gli script di azione del backend e il servizio di ridimensionamento immagini.

Mantieni le esclusioni per le directory reali (`include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/`) nelle tue regole di rewrite. Senza di esse gli URL riscritti interrompono azioni e asset del backend.

Per Nginx adatta il server block da `nginx.conf`; le regole Apache equivalenti si trovano in `.htaccess`.

## Impostazioni che esistono solo in `conf.inc.php` {/* #settings-that-live-only-in-confincphp */}
Molte opzioni non hanno un campo nel backend. Modificale in `include/config/conf.inc.php`; i commenti in `include/config/dist.conf.inc.php` descrivono ogni chiave e valore predefinito. Le più utili:

| Impostazione | Scopo |
| --- | --- |
| `site` | URL del sito. Lascia vuoto per rilevarlo dalla richiesta; impostalo per proxy o URL canonici. |
| `root` | Nome della sottodirectory quando phpwcms non è installato nella document root. |
| `storage_path` | Posizione della directory di archiviazione privata. |
| `trusted_hosts`, `trusted_proxies` | Nomi host canonici e intervalli CIDR di proxy o CDN di cui fidarsi per gli header inoltrati. |
| `login.php` | Nome dello script di accesso al backend. Rinominarlo richiede regole del server corrispondenti. |
| `set_article_active`, `set_category_active`, `set_news_active` | `0` crea prima nuovi articoli, livelli o voci news nascosti, rendendo le bozze più sicure. |
| `frontend_edit` | `1` aggiunge link diretti di modifica del backend per gli utenti autenticati. |
| `render_device` | `1` abilita condizioni per dispositivo come `<!--if:mobile-->…<!--/if-->` nei template. |
| `js_in_body` | `1` sposta i tag script subito prima di `</body>`. |
| `preserve_image_name` | Mantiene il nome file originale per i file immagine ridimensionati. |
| `responsive` | `1` mantiene le immagini alla larghezza richiesta invece di limitarle alla larghezza della colonna dei contenuti. |
| `reserved_alias`, `force301_id2alias`, `force301_2struct`, `canonical_off` | Protezione alias, redirect canonici e comportamento del tag canonical. Vedi [Impostazioni SEO](../administrator/seo-settings/01-seo-settings.md). |
| `log_404error`, `db_errorlog` | Registra gli hit 404 per l'editor dei redirect e registra query ed errori del database nella cartella log privata. Disattiva entrambi dopo la diagnosi. |
| `parse_html_mode` | Controlla quando viene eseguito il livello di markup del testo e le coppie di replacement personalizzate: `before` (predefinito), `after` o `before+after`. |
| `enable_GDPR` | Anonimizza gli indirizzi IP memorizzati e supporta la gestione del consenso. Abilitato per impostazione predefinita. |
| `SMTP_*` | Trasporto mail, incluso OAuth2 per Microsoft 365 e Google. Preferisci il gruppo **Email** in **Sistema → Configurazione**; vedi [Suggerimenti e risoluzione dei problemi per l'amministratore](../tips/administrator-tips.md). |

### Modalità modifica frontend {/* #frontend-edit-mode */}
Con `frontend_edit = 1` in `conf.inc.php`, phpwcms aggiunge piccoli link di modifica al frontend mentre un utente del backend è autenticato nello stesso browser. Il link contiene un token CSRF e apre la pagina corrispondente del backend in una nuova finestra (`target="backend"`).

- Gli amministratori (modalità 2) ricevono link all'articolo, al suo riepilogo, al livello della struttura, a ciascun content part, alle voci news e ai content part dei moduli.
- I redattori (modalità 1) ricevono gli stessi tipi di link, ma i link ai content part e ai moduli compaiono solo per gli articoli di cui sono proprietari.
- I visitatori anonimi e i browser senza sessione del backend non vedono link di modifica, anche quando l'opzione è attiva.

I link usano le classi `fe-link fe-<type>` e caricano `frontend_edit.css` e un foglio di stile FontAwesome nella pagina. Disattiva l'opzione per i siti in produzione quando i redattori non hanno bisogno dei link.

:::caution
Non abilitare `enable_deprecated`, `allow_cntPHP_rt` o `enable_inline_php` con leggerezza. I tag deprecati sono funzionalità rimosse e il PHP inline concede l'esecuzione completa di PHP a chiunque possa modificare contenuti. Vedi [Passare da phpwcms 1.x](../tips/migrating-from-1x.md).
:::

## Modificare `conf.inc.php` in sicurezza {/* #editing-confincphp-safely */}
1. Scarica una copia del file prima di modificarlo.
2. Salva in UTF-8 semplice senza byte order mark (BOM). Il file deve iniziare con `<?php`; nessuna riga vuota né spazio prima.
3. Mantieni la sintassi PHP valida; un errore di sintassi produce una pagina vuota. Abilita temporaneamente la visualizzazione degli errori solo durante la diagnosi: vedi [Risoluzione dei problemi](../tips/troubleshooting.md).
4. Carica il file e ricarica il backend o il frontend.
5. Rimuovi poi le righe di debug temporanee e conserva il backup con i dati del sito, non nella web root.

:::note
La maggior parte delle impostazioni si può cambiare nel backend. Usa prima **Sistema → Configurazione** e modifica il file solo per le chiavi senza campo. Anche le modifiche del backend vengono salvate in `conf.inc.php`, quindi mantieni aggiornato il backup prima di modificare il file a mano.
:::

## Cosa hai imparato {/* #what-you-learned */}
- Quali file di configurazione esistono, chi li scrive e quali sopravvivono agli aggiornamenti.
- Cosa contiene la directory di archiviazione privata e dove risiede.
- Quali requisiti del server contano e quali regole proteggono l'installazione.
- Quali impostazioni richiedono ancora di modificare `conf.inc.php`.

## Passi successivi {/* #next-steps */}
- [Struttura delle directory](08-directory-structure.md) — il layout completo dei file di un'installazione.
- [Pannello di amministrazione](../administrator/admin-panel/01-admin-panel.md) — gruppi di configurazione nel backend.
- [Accedere al backend](02-login.md) — primo accesso dopo la configurazione.
