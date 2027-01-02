---
title: "Suggerimenti e trucchi"
description: "Ricette pratiche, insidie e risoluzione dei problemi raccolti dalla community di phpwcms e aggiornati per phpwcms 2.x."
sidebar_position: 0
---

# Suggerimenti e trucchi

Questa sezione raccoglie ricette pratiche che vanno oltre le pagine di riferimento. Il materiale proviene dal precedente wiki della community di phpwcms, dal sito di documentazione ripristinato e dalle risposte ricorrenti nel forum di supporto, riscritto e verificato su phpwcms 2.x.

:::note[Informazioni su questa sezione]

Il vecchio materiale della community era scritto per phpwcms 1.x: percorsi come `content/tmp` o `include/inc_conf`, script MooTools e PHP inline sono obsoleti. Tutto qui usa la struttura dei file 2.x, TinyMCE 8, i set di template e la directory di archiviazione privata. La [tabella di migrazione](migrating-from-1x.md) associa le vecchie posizioni e funzionalità alle controparti attuali.

:::

## Trovare la pagina giusta {/* #find-the-right-page */}

| Pagina | Per | Domande tipiche |
| --- | --- | --- |
| [Suggerimenti per l'editore](editor-tips.md) | Editori | Link diretti ai content part, paginazione e raggruppamento dei contenuti, immagini del file center, moduli, contenuti multilingue |
| [Suggerimenti per l'amministratore](administrator-tips.md) | Amministratori | Account bloccati, reindirizzamenti e pagine 404, cache, posta e SMTP, manutenzione delle immagini, robots e sitemap |
| [Suggerimenti per l'integratore](integrator-tips.md) | Integratori e costruttori di template | Sezioni condizionali del layout, sezioni di template basate su file, voci head, controllo dei meta, tag personalizzati, navigazione e lingue |
| [Ricette per script frontend](frontend-scripts.md) | Integratori | Uso degli script forniti in `disabled/`, scrittura di tag personalizzati e trigger dei content part |
| [Risoluzione dei problemi](troubleshooting.md) | Tutti | Pagine vuote, errori headers-already-sent, errori di memoria, problemi di aggiornamento, immagini mancanti, loop di login |
| [Passaggio da phpwcms 1.x](migrating-from-1x.md) | Chi aggiorna | Vecchi percorsi e funzionalità associati a 2.x, tag deprecati, PHP inline, modifiche all'editor |

## Come sono organizzati i suggerimenti {/* #how-the-tips-are-organized */}

- Ogni ricetta nomina il luogo del backend o il file che tocca.
- Gli frammenti di codice sono completi per phpwcms 2.x: PHP 8.5, guardia `PHPWCMS_ROOT` ed escaping dell'output.
- Dove una pagina di riferimento spiega già in dettaglio un meccanismo, il suggerimento rimanda ad essa invece di ripeterlo.

## Passi successivi {/* #next-steps */}

- [Suggerimenti per l'editore](editor-tips.md)
- [Suggerimenti per l'amministratore](administrator-tips.md)
- [Suggerimenti per l'integratore](integrator-tips.md)
- [Risoluzione dei problemi](troubleshooting.md)
