---
title: Suggerimenti per l'integratore
description: "Ricette per template e layout per phpwcms 2.x: blocchi condizionali del layout, sezioni di template basate su file, voci head, controllo dei meta, tag personalizzati, navigazione e lingue."
sidebar_position: 3
---

# Suggerimenti per l'integratore

Ricette per chi costruisce template: nascondere colonne vuote, spostare il markup del layout nei file, iniettare CSS e JavaScript, controllare titoli e metadati, aggiungere tag personalizzati e costruire una navigazione multilingue.

## Mostrare una colonna solo quando ha contenuto {/* #show-a-column-only-when-it-has-content */}

Ogni blocco nel template di layout è una sezione condizionale. Il contenuto tra `[LEFT]` e `[/LEFT]` viene renderizzato solo quando il blocco left contiene contenuto; `[LEFT_ELSE]…[/LEFT_ELSE]` viene renderizzato quando è vuoto.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

Lo stesso funziona per `{HEADER}`, `{RIGHT}`, `{FOOTER}` e ogni blocco personalizzato: usa il nome del blocco in maiuscolo come nome di tag e sezione. Combinalo con `[IF_CAT:id,id]` o `[LEVEL1_ID]` per limitare il markup a livelli specifici.

Vedi [Tag di layout](../integrator/layout-tags/01-layout-tags.md) per il riferimento completo di blocchi e sezioni.

## Blocchi personalizzati e blocchi annidati {/* #custom-blocks-and-nested-blocks */}

Un blocco personalizzato è definito per page layout e riempito dai content part assegnati ad esso.

1. Aggiungi il nome del blocco nel campo dei blocchi personalizzati del page layout.
2. Usa `{BLOCKNAME}` nella sezione del template di layout per quel blocco.
3. In ogni content part, scegli il blocco nel campo **Visualizzazione**.

I content part assegnati a un blocco personalizzato vengono renderizzati solo all'interno di un page layout che definisce il blocco. Un nome di blocco mancante nel page layout non mostra quindi alcun output e non compare nell'elenco display del content part.

Per blocchi comprimibili come FAQ o fisarmoniche, preferisci i content part [FAQ](../editor/content-parts/33-faq.md) o [Schede](../editor/content-parts/35-tabs.md) con le loro varianti del set di template. Usano elementi nativi `<details>` o il JavaScript del framework e non richiedono MooTools né script personalizzati.

## Tenere il markup del layout nei file {/* #keep-layout-markup-in-files */}

I blocchi del template di layout possono caricare il proprio contenuto da file invece che dal database. Questo rende più facile versionare i layout grandi.

1. Metti il markup in un file sotto `template/inc_cntpart/template-sections/<section>/`, ad esempio `template/inc_cntpart/template-sections/main/default.html`.
2. Apri **Design → Modelli** e modifica il template di layout.
3. Seleziona il file nel selettore di file accanto all'area di testo del blocco, ad esempio **Principale**.
4. Salva il template.

Le sezioni disponibili sono `head`, `header`, `main`, `footer`, `left`, `right` e `error`. I file in `template-sections/` del set di template attivo vengono risolti come ripiego; i file del sito prevalgono. Un blocco con un file selezionato ignora il testo nel campo del database, quindi lascia vuota l'area di testo per evitare confusione.

## Sezioni di template e marcatori di commento {/* #template-sections-and-comment-markers */}

Oltre alle sezioni tra parentesi quadre, phpwcms comprende marcatori di commento HTML per intervalli di template:

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

L'output di stampa passa a `print_layout.css`; il template di layout di stampa è quello con il flag di stampa. Le sezioni `[LOGGED_IN]…[/LOGGED_IN]` e `[LOGGED_OUT]…[/LOGGED_OUT]` mostrano contenuto a seconda dello stato di login del frontend.

Preferisci le forme tra parentesi quadre `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]` dove esistono; la forma a commento conta soprattutto quando il marcatore deve sopravvivere a un editor HTML.

## Aggiungere CSS e JavaScript dal template {/* #add-css-and-javascript-from-the-template */}

I commenti nell'head inseriscono file e frammenti nell'head della pagina:

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- Un nome `.css` semplice si risolve sotto `template/inc_css/`.
- I percorsi con `{TEMPLATE}` o un percorso relativo alla radice vengono emessi come scritti.
- Qualsiasi altro valore JS senza estensione di file è trattato come nome di plugin da `template/lib/jquery/plugin/`.
- Il JS inline contenente `;`, `//` o `/*` viene emesso una volta; anteponigli `ready`, `domready` o `onload` per racchiuderlo in un handler DOM-ready.
- Gli URL remoti sono consentiti con un hash di integrità facoltativo `|sha384-…`.

Il [riferimento dei tag di layout](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks) elenca i dettagli.

## Metadati e titoli delle pagine {/* #meta-data-and-page-titles */}

phpwcms costruisce automaticamente titolo, descrizione, parole chiave, URL canonico e tag Open Graph e Twitter Card.

- Compila i campi titolo, descrizione e parole chiave su livelli della struttura e articoli. I valori dell'articolo sovrascrivono i valori del livello.
- Rimuovi i tag `<title>`, `description` o `keywords` codificati a mano dal campo **Head dell’html** del template di layout. I tag automatici vengono aggiunti solo quando il template non li definisce già.
- Sovrascrivi o aggiungi meta tag da uno script render con `set_meta()`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

Per cambiare il formato del titolo, attiva l'esempio fornito `customPageTitle.php`: compone il titolo da nome del livello, titolo del layout e titolo dell'articolo.

Dettagli: [Impostazioni SEO](../administrator/seo-settings/01-seo-settings.md) e [Tag meta e head](../integrator/replacement-tags/07-meta.md).

## Classe body per articolo dalle parole chiave {/* #per-article-body-class-from-keywords */}

Gli articoli possono aggiungere una classe CSS all'elemento `<body>` memorizzando un token `*CSS-…*` nelle parole chiave dell'articolo. phpwcms rimuove automaticamente il token dai meta keywords generati.

1. Inserisci `*CSS-dark*` nel campo parole chiave dell'articolo.
2. Attiva questo script render in `template/inc_script/frontend_render/`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

Il tag body legge quindi `<body class="theme-dark">`. Per aggiungere anche l'ID del livello, attiva lo script init fornito `inject_body_id.php`: riempie `$content['body_id']` con l'ID della struttura di primo livello, e il tag body lo aggiunge all'id e all'attributo class quando sono impostati. In quel caso termina il valore della classe con uno spazio, ad esempio `'theme-dark level-'`, per ottenere `<body class="theme-dark level-2">`. Per lo stile puro delle sezioni, `inject_body_id.php` da solo è più semplice — imposta l'ID del livello come id body.

## Tag di sostituzione personalizzati {/* #custom-replacement-tags */}

Uno script render sostituisce i propri segnaposto. Il modo affidabile è una sostituzione diretta sulla pagina finita:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Registrare tag in `$content['globalRT']` funziona anche, ma solo quando `parse_html_mode` è impostato su `after` o `before+after`. Con il valore predefinito `before`, il passaggio di sostituzione viene eseguito prima degli script render e il tag resta nella pagina. Vedi [Script frontend](../integrator/frontend-scripts/01-frontend-scripts.md).

## Navigazione a partire dal livello corrente {/* #navigation-starting-at-the-current-level */}

Gli ID di livello codificati a mano in `{NAV_LIST_UL:F,5,…}` si rompono quando l'albero cambia. Proteggi invece il tag con il tag di livello:

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

La navigazione parte quindi dal primo livello del percorso corrente, il che funziona per ogni sezione di primo livello. I due parametri finali aggiungono le classi percorso attivo e attivo alle voci dell'elenco. L'elenco completo dei parametri si trova in [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

Non abilitare i tag deprecati per far funzionare vecchi tag di navigazione come `{NAV_TABLE_COLUMN}`. Sostituiscili con `{NAV_LIST_UL}` più CSS.

## Template multilingue e domini multipli {/* #multilingual-templates-and-multiple-domains */}

- Assegna a ogni albero di lingua il proprio livello e seleziona la lingua per livelli e articoli. I blocchi `[LANG:de]…[/LANG:de]` nei template mostrano il testo solo per quella lingua del frontend.
- I token `@@Text@@` si risolvono tramite **Design → Traduzioni dei template**; vedi [Lingue](../editor/languages/01-languages.md).
- La lingua di un livello imposta automaticamente l'attributo `lang` della pagina.
- La lingua del frontend viene scelta da `?lang=de`, la lingua del contenuto, la sessione, un cookie o la lingua del browser.
- Per reindirizzamenti basati su browser o dominio, attiva gli esempi forniti `lang.init.php`, `lang_redirect.php` e `domaincheck.php`. Associa domini o ID di primo livello a URL di home di lingua e usa reindirizzamenti 301. Vedi [Reindirizzare i visitatori alla loro lingua](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- Quando un'installazione serve più domini, elencali in `$phpwcms['trusted_hosts']` in modo che i link generati usino l'host canonico.

## Markup specifico del dispositivo {/* #device-specific-markup */}

Con `$phpwcms['render_device'] = 1;` i template possono contenere condizionali del dispositivo:

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Combinalo con i set di template responsive invece di costruire un sito mobile separato.

## Cosa hai imparato {/* #what-you-learned */}

- Come le sezioni condizionali dei blocchi nascondono colonne vuote e limitano il markup.
- Come funzionano sezioni di template basate su file, marcatori di commento e commenti nell'head.
- Come controllare metadati, tag personalizzati e classi body da uno script render.
- Come costruire navigazione relativa ai livelli e template multilingue.

## Passi successivi {/* #next-steps */}

- [Ricette per script frontend](frontend-scripts.md)
- [Sistema di template](../integrator/templates/01-template-system.md)
- [Tag di sostituzione](../integrator/replacement-tags/01-overview.md)
