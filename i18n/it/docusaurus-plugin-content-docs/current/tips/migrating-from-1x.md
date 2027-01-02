---
title: Passaggio da phpwcms 1.x
description: "Associa vecchi percorsi, tag e funzionalità di phpwcms 1.x a phpwcms 2.x: posizione dei file, tag di sostituzione deprecati, PHP inline, modifiche all'editor e moduli."
sidebar_position: 6
---

# Passaggio da phpwcms 1.x

La maggior parte dei vecchi suggerimenti della community, delle pagine wiki e delle risposte del forum descrive phpwcms 1.x. Prima di seguirne qualcuno, controlla questa pagina: i percorsi sono cambiati, alcuni tag di sostituzione sono deprecati e il PHP inline è disattivato per impostazione predefinita. Questa pagina associa il vecchio mondo a phpwcms 2.x.

## Vecchio percorso, nuovo percorso {/* #old-path-new-path */}

| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` per i layout esistenti; i nuovi layout usano un set di template |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` e `content/images/` per le anteprime | `content/images/` per le immagini generate; `filearchive/` per i file caricati |
| `content/tmp/`, `content/log/`, `content/cache/` | Directory di archiviazione privata: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Directory di archiviazione privata: `storage_path/form/` |
| URL `image_resized.php` | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (gli URL legacy vengono riscritti in output) |
| Script personalizzati in `config/phpwcms/` | Conserva gli script in `template/inc_script/`; nulla appartiene a `include/config/` tranne i file di configurazione |

La guida alla migrazione nel repository copre l'aggiornamento di database e file: [Aggiornamenti](../administrator/updates/01-updates.md).

## Tag di sostituzione e PHP inline {/* #replacement-tags-and-inline-php */}

- **Tag di navigazione e immagine deprecati** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — vengono renderizzati solo quando `enable_deprecated` è attivato. Non attivarlo in produzione. Sostituiscili con `{NAV_LIST_UL}`, template di content part e content part di immagini. Vedi [Tag di sostituzione](../integrator/replacement-tags/01-overview.md).
- **Vecchi script di supporto** come `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` e `[downloadx…]` sono script utente del wiki. Le loro funzionalità sono integrate: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` e `[download=ID]`.
- **PHP inline nei contenuti** — `[PHP]…[/PHP]`, `{PHP:file}` e `{PHPVAR:…}` sono disattivati per impostazione predefinita. Vengono eseguiti solo quando sono impostati sia `allow_cntPHP_rt = 1` sia `enable_inline_php = true` in `conf.inc.php`. `enable_inline_php` concede l'esecuzione completa di PHP a chiunque possa modificare contenuti; non abilitarlo mai su un sito con più editori. Usa invece un template di content part o uno script frontend.
- **Inclusioni esterne** — `{URL:…}` richiede `enable_url_rptag = true`. Le inclusioni remote tramite `{PHP:…}` richiedono `allow_remote_URL = 1`. Entrambi sono disattivati per impostazione predefinita.
- **Tag di data** — `{DATEX_…}` era uno script utente. Usa `{DATE:<format>}` e `{NOW:<format>}` integrati.
- **Modifiche CSS del template nel backend** — l'editor CSS del backend non esiste più. Modifica i file CSS in `template/inc_css/` o nel set di template attivo e selezionali nel template di layout.

## Modifiche all'editor {/* #editor-changes */}

- L'editor WYSIWYG predefinito è **TinyMCE 8**. CKEditor 4 resta selezionabile come editor legacy nel profilo utente. FCKeditor non esiste più; i vecchi consigli sulla configurazione di FCK non si applicano.
- Il browser di file e immagini dell'editor apre il file center di phpwcms tramite `filebrowser.php` e `articlebrowser.php`. Il vecchio nome di impostazione `FCK_FileBrowser` controlla ancora questo.
- I paragrafi vuoti finali e le interruzioni di riga dell'editor vengono rimossi al salvataggio con `wysiwyg_strip_trailing`.
- Il vecchio Email form generator è legacy. Usa l'attuale [content part Form](../editor/content-parts/25-form.md).

## Chiavi di configurazione cambiate {/* #configuration-keys-that-changed */}

| Vecchia chiave | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) e `library_path` |
| `compress_page` | Rimossa; la compressione del web server gestisce gzip e Brotli |
| `gt_mod` e modulo Graphical Text | Rimossi; `{GT:…}` non esiste più |
| `phpmyadmin` | Rimosso; usa lo strumento per database del tuo host |
| `cache_enabled`, `cache_timeout`, tabella `phpwcms_cache` | Nessuna tabella di cache delle pagine. `cache_timeout` invia solo intestazioni HTTP di cache. Vedi [Cache e prestazioni](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` da solo per PHP inline | Necessita anche di `enable_inline_php = true`; non consigliato |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Lascia `site` vuoto per il rilevamento automatico; imposta `trusted_hosts` per più domini |
| Modifica manuale di `conf.indexpage.inc.php` | Modifica il livello Home nel backend; il file è uno specchio |
| `enable_deprecated = true` per ripristinare funzionalità | Non abilitare; migra ai tag attuali |

## Moduli e add-on {/* #modules-and-add-ons */}

I moduli della community e gli add-on del wiki dell'era 1.x non sono compatibili con 2.x. I moduli forniti — shop, calendario, newsletter, annunci, rubrica indirizzi, glossario, SEO log, statistiche e importazione feed — si configurano nel backend in **Modules**; vedi [Moduli per l'amministratore](../administrator/modules/index.md).

## Esempi di script frontend {/* #frontend-script-examples */}

I vecchi frammenti di wiki e forum che copiavano un file in `include/inc_script/frontend_init/` o `frontend_render/` descrivono ancora l'idea giusta. In 2.x:

- Le cartelle sono `template/inc_script/frontend_init/` e `template/inc_script/frontend_render/`.
- Molti frammenti un tempo popolari sono ora forniti come esempi pronti nelle sottocartelle `disabled/`. Controlla [Ricette per script frontend](frontend-scripts.md) prima di migrare il codice.
- MooTools e `initMootools()` non esistono più; i set di template portano il proprio JavaScript di framework o elementi nativi `<details>`.

## Requisiti PHP {/* #php-requirements */}

Ogni linea di phpwcms punta a una generazione di PHP:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (sviluppo attuale) | 8.5 o più recente |
| 1.12.x (stabile) | 8.2 o più recente |
| 1.9.x (legacy) | 7.4 o più recente |

Un server con PHP più vecchio non può eseguire 2.x. Aggiorna prima PHP oppure resta sulla linea corrispondente. I consigli storici della 1.x sugli errori di aggiornamento da PHP 5.5 o 5.6 non si applicano più.

## Cosa hai imparato {/* #what-you-learned */}

- Dove si sono spostati file, configurazione e valori predefiniti dei template della 1.x.
- Quali vecchi tag di sostituzione e script di supporto sono sostituiti da funzionalità integrate.
- Perché PHP inline e la modalità deprecata dovrebbero restare disattivati.
- Quali modifiche a editor e moduli contano durante la migrazione dei contenuti.

## Passi successivi {/* #next-steps */}

- [Risoluzione dei problemi](troubleshooting.md)
- [Aggiornamenti](../administrator/updates/01-updates.md)
- [Configurazione e ambiente](../getting-started/07-configuration.md)
