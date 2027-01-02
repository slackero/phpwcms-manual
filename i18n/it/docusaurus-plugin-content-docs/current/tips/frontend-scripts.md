---
title: Ricette per script frontend
description: "Usa gli script frontend forniti con phpwcms 2.x: attiva gli esempi pronti, scrivi tag di sostituzione personalizzati e trigger dei content part."
sidebar_position: 4
---

# Ricette per script frontend

phpwcms 2.x fornisce un insieme di script frontend pronti nelle cartelle `disabled/` delle directory di hook. Molte funzionalità che in phpwcms 1.x richiedevano add-on della community ora sono a un file spostato di distanza. Questa pagina elenca gli script forniti, mostra come attivarli e come scrivere i propri.

## Cosa farai {/* #what-you-will-do */}

- Attivare uno script fornito spostandolo fuori da `disabled/`.
- Scegliere l'esempio giusto per un'attività.
- Scrivere un proprio script render con un tag di sostituzione personalizzato o un trigger di content part.

## Come vengono caricati gli script frontend {/* #how-frontend-scripts-load */}

I meccanismi sono descritti in [Script frontend](../integrator/frontend-scripts/01-frontend-scripts.md). In breve:

- `template/inc_script/frontend_init/` viene eseguito prima del rendering dell'articolo. Usalo per reindirizzamenti, lingua e contesto.
- `template/inc_script/frontend_render/` viene eseguito sul markup finito della pagina in `$content['all']`. Usalo per sostituzioni e markup aggiunto.
- Vengono caricati solo file `.php` direttamente nella directory, in ordine alfabetico. Le sottodirectory come `disabled/` vengono ignorate.
- Gli interruttori `allow_ext_init` e `allow_ext_render` in `include/config/conf.inc.php` sono attivi per impostazione predefinita.

Per attivare un esempio, sposta il file di un livello più in alto:

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Ogni script viene eseguito a ogni richiesta del frontend. Due script che sostituiscono lo stesso tag o riscrivono `$content['all']` possono entrare in conflitto. Attiva solo ciò che ti serve e controlla la pagina dopo ogni nuovo script.
:::

## Script init forniti {/* #shipped-init-scripts */}

Tutti gli esempi risiedono in `template/inc_script/frontend_init/disabled/`.

| Script | Cosa fa |
| --- | --- |
| `lang_redirect.php` | Associa domini ad alberi di lingua e reindirizza con 301; rilevamento facoltativo della lingua del browser. Modifica l'array `$_DOMAIN_REDIRECT` all'inizio. |
| `domaincheck.php` | Reindirizza al dominio corretto le richieste il cui host non corrisponde al dominio del livello. |
| `lang.init.php` | Definisce la mappa livello-lingua `$phpwcms['id_lang']` e imposta la lingua del frontend dall'albero corrente. |
| `inject_body_id.php` | Imposta l'ID della struttura di primo livello come `<body id>`, comodo per CSS per sezione. |
| `trigger_test.php` | Esempio di trigger di content part che sostituisce `{CPDATE}` con la data di creazione del content part. |
| `felogin.init.php` | Parte init dell'insieme facoltativo di script di login del frontend; vedi `template/inc_script/felogin/README.txt`. |

## Script render forniti {/* #shipped-render-scripts */}

Tutti gli esempi risiedono in `template/inc_script/frontend_render/disabled/`.

| Script | Cosa fa |
| --- | --- |
| `h3_menu.php` | Sostituisce `{H3_MENU}` con un menu di piè di pagina o barra laterale: ogni livello superiore come `<h3>` più il suo sottomenu. |
| `customPageTitle.php` | Compone il titolo della pagina da nome del livello, titolo del layout e titolo dell'articolo. Modifica ordine e separatori nell'array all'inizio. |
| `keywords.php` | Esempio per `set_meta()`: estende le parole chiave e imposta tag description, robots e http-equiv. |
| `email_subject.php` | Sostituisce il valore del campo nascosto del modulo `[%GLOBAL_FORM_SUBJECT%]` con `web form: <page title>`. |
| `makeEmailSpamSave.php` | Offusca indirizzi email e link `mailto:` nella pagina finita. |
| `logged_in.php` | Esempio per contenuto condizionale `[LOGGED_IN]…[/LOGGED_IN]` tramite `render_cnt_template()`. |
| `switchCSS.php` | Selettore di foglio di stile basato su cookie: `?switchCSS=<name>` sceglie `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Selettore di dimensione del carattere basato su cookie per template che forniscono i link corrispondenti. |
| `breadcrumb.php` | Breadcrumb alternativo `{BREADCRUMB_ARTICLE}` che include il titolo dell'articolo. |
| `list_form_entries.php` | Renderizza le voci di modulo memorizzate in `{FORM_RESULT_LISTING}` usando il tuo markup di intestazione, voce e piè di pagina. Imposta `FORM_ID` e `FIELDS`. |
| `fe_user.php` | Helper di registrazione e gestione per utenti del frontend (usa `feuser_regkey`). |
| `grouped-accordion.php` | Fisarmonica JavaScript vanilla per gruppi di content part. |
| `gallery.php` | Classe di galleria immagini basata su cartelle `phpwcmsImageGallery`. |
| `calendar.php` | Sostituisce `{CALENDAR}` con un calendario dinamico costruito da `template/calendar/calendar.ini`. |
| `vgwort.php` | Pixel di conteggio per VG Wort: legge `VGW:<code>` dalle parole chiave dell'articolo e sostituisce `{VGWort}`. |
| `memory_usage.php` | Aggiunge l'utilizzo di memoria PHP alla pagina; solo per debug. |
| `menuStructure.php` | Stampa `$LEVEL_ID` e le strutture con `dumpVar()`; solo per debug. |
| `felogin.render.php` | Parte render dell'insieme facoltativo di script di login del frontend. |
| `lang.render.php`, `lang_replace.php` | Tag di cambio lingua `{SWITCH_LANG}`, `{LANG}` e filtro di blocchi `[en]…[/en]`. Vedi i commenti nei file e [Lingue](../editor/languages/01-languages.md). |

:::note
`email_subject.php` funziona con l'attuale content part Form: aggiungi un campo nascosto il cui valore è `[%GLOBAL_FORM_SUBJECT%]`, poi usa quel campo come oggetto della mail o come parte di esso.
:::

## Scrivere un proprio script render {/* #write-your-own-render-script */}

Parti dallo stesso schema usato da ogni script fornito:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Regole pratiche:

- Non stampare né fare echo direttamente. Output prima del rendering del template interrompe reindirizzamenti e cookie (`headers already sent`).
- Applica l'escaping ai valori dinamici con `html_specialchars()` quando costruisci markup.
- Proteggi il lavoro costoso con `str_contains()` così le pagine senza il segnaposto non pagano nulla.
- Mantieni rare le query al database; `_dbQuery()` è disponibile quando ti servono dati.
- Elimina il file o rinominalo in `*.php.off` per disattivare uno script.

## Aggiungere un trigger di content part {/* #add-a-content-part-trigger */}

Un trigger di content part riceve ogni content part renderizzato e il suo record del database. Usalo quando un segnaposto necessita di valori del record come la data di creazione, il commento o il flag di autorizzazione.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Tra i campi utili del record ci sono `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` e `acontent_granted`. La registrazione del trigger supporta modalità di ordinamento (`FIRST`, `LAST`, `RFIRST`, `RLAST`) e viene eseguita da uno script init o render.

## Valori di debug {/* #debugging-values */}

- `dumpVar($value)` stampa un dump leggibile di qualsiasi valore; usalo temporaneamente solo su una copia di sviluppo.
- `memory_usage.php` mostra quanta memoria richiede un rendering.
- `menuStructure.php` stampa `$LEVEL_ID` e i dati della struttura.
- Per controlli rapidi, aggiungi uno script render temporaneo che accoda un commento a `$content['all']`, poi rimuovilo.

Non abilitare mai il PHP inline nei content part per eseguire il debug su un sito con più editori. Vedi [Passaggio da phpwcms 1.x](migrating-from-1x.md).

## Cosa hai imparato {/* #what-you-learned */}

- Come attivare gli script forniti senza toccare i file core.
- Quale esempio copre quale attività comune.
- Come scrivere uno script render sicuro e un trigger di content part.

## Passi successivi {/* #next-steps */}

- [Suggerimenti per l'integratore](integrator-tips.md)
- [Riferimento script frontend](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Risoluzione dei problemi](troubleshooting.md)
