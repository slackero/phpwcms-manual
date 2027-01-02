---
title: Cache e prestazioni
description: Scopri come phpwcms serve le pagine, cosa controllano le impostazioni di cache e quali azioni di manutenzione svuotano i dati in cache.
sidebar_position: 1
---

# Cache e prestazioni

phpwcms 2.x esegue il rendering di ogni pagina su richiesta. Non esiste alcuna tabella di cache a pagina intera nel database né una tabella `phpwcms_cache`. Le impostazioni di cache in **Sistema → Configurazione** controllano intestazioni HTTP e timeout, non copie delle pagine memorizzate.

![Il gruppo di impostazioni Cache nella pagina Configuration](/img/manual/it/cache-performance/01-cache.webp)

## Impostazioni di cache {/* #cache-settings */}

Apri **Sistema → Configurazione** ed espandi **Cache**:

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `cache_enabled` | `0` | Interruttore legacy mantenuto per compatibilità con la configurazione. Non abilita la cache delle pagine in 2.x. |
| `cache_timeout` | `0` | Se impostato su un valore in secondi, le pagine inviano intestazioni HTTP di cache con una validità massima pari a quel valore. `0` disabilita queste intestazioni. |

Quando `cache_timeout` è impostato, il frontend invia le intestazioni `Expires`, `Last-Modified`, `Cache-Control` e `Pragma` con ogni pagina. Il valore `0` non ne invia nessuna.

La compressione dell'output non è gestita da phpwcms. La compressione gzip o Brotli è gestita dal web server.

## Cache dei dati {/* #data-caches */}

| Cache | Posizione | Svuotata o ricostruita |
| --- | --- | --- |
| Cache delle immagini | File generati nella directory della cache delle immagini | **Sistema → Svuota cache immagini**. Le nuove dimensioni vengono rigenerate alla richiesta successiva. |
| Cache dei metadati della struttura | Valori di sistema del database | Ricostruita automaticamente durante il rendering delle pagine. Non è richiesta alcuna azione manuale. |
| Cache della sitemap | File sitemap nella cartella cache di archiviazione privata | Ricostruita dopo 12 ore o immediatamente quando si elimina il file. |
| Cache di conversione delle immagini | File nella directory della cache delle immagini | Svuotata insieme alla cache delle immagini. |

## Azioni di manutenzione {/* #maintenance-actions */}

**Sistema → Svuota cache immagini** chiede conferma ed elimina ogni file JPG, PNG, GIF, SVG e WebP generato nella directory della cache delle immagini. Segnala il numero di file eliminati. I file di origine nell'archivio file restano invariati.

**Sistema → Rimuovi i file eliminati** chiede conferma e gestisce i file contrassegnati come eliminati. In base all'impostazione `trash_delete_files`, ogni file viene eliminato o spostato nella cartella di eliminazione nell'archivio file. Svuota manualmente la cartella di eliminazione.

## Caricamento differito {/* #lazy-loading */}

L'impostazione `lazy_loading` nel gruppo **Immagini e media** controlla come vengono caricati immagini e iframe:

| Valore | Effetto |
| --- | --- |
| `lazy` | Carica le immagini quando entrano nel viewport. È il valore predefinito e consigliato. |
| `eager` | Carica le immagini immediatamente. |
| `auto` | Lascia la decisione al browser. |

I template inseriscono il valore di caricamento differito nel markup dell'immagine tramite un tag di sostituzione.

## Interruttori di prestazioni {/* #performance-switches */}

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `version_check` | `1` | Verifica online la disponibilità di nuove versioni di phpwcms. Imposta `0` su server senza accesso a Internet. |
| `gd_memcheck_off` | `0` | Imposta `1` per saltare il controllo preliminare della memoria PHP prima del ridimensionamento delle immagini con GD. |
| `render_clean_html` | `0` | Interruttore di compatibilità per la gestione dei commenti HTML. |

## Interruttori di debug {/* #debug-switches */}

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `db_errorlog` | `false` | Registra nel log le query e gli errori del database. Abilitalo solo durante la diagnosi di un problema. |
| `log_404error` | `false` | Registra nel log gli accessi 404 per l'editor dei reindirizzamenti. |
| `disable_generator` | `false` | Rimuove il meta tag generator e l'intestazione di risposta della versione. |
| `disable_processed_in` | `false` | Rimuove l'intestazione di risposta del tempo di elaborazione della pagina. |

Disattiva gli interruttori di debug dopo la diagnosi. La modalità whitelabel rimuove le intestazioni di generator e tempo di elaborazione indipendentemente da queste impostazioni.

:::tip
- Dopo aver modificato le impostazioni delle immagini, svuota la cache delle immagini. Altrimenti le vecchie dimensioni continuano a essere servite con dimensioni e qualità precedenti.
- La directory della cache delle immagini cresce a ogni combinazione distinta di dimensioni, ritaglio, qualità e nitidezza. Svuotala dopo modifiche importanti ai contenuti.
:::

:::note
- Le aree di login del frontend avviano sessioni per ogni richiesta. Mantieni disattivata l'inizializzazione delle sessioni frontend quando non viene usato il login frontend. Gli user agent dei bot non avviano mai sessioni.
- Eliminare il file della cache della sitemap forza una nuova sitemap dopo la pubblicazione dei contenuti.
:::

## Vedi anche {/* #see-also */}

- [Elaborazione immagini](../image-processing/01-image-processing.md)
- [Archivio file](../file-storage/01-file-storage.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
