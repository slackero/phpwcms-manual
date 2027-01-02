---
title: Valori predefiniti dei template
description: Comprendi conf.template_default.inc.php, l'array template_default, il suo ordine di caricamento e sovrascrittura, e l'array settings con markup dei moduli e gruppi di campi personalizzati.
sidebar_position: 4
---

# Valori predefiniti dei template

`$template_default` è l'array che controlla il markup che phpwcms racchiude attorno al contenuto: titoli, spaziatori, tabelle di immagini, tabelle di navigazione, breadcrumb, formati di data e le impostazioni che cambiano il comportamento di moduli o content part. Si trova in `include/config/conf.template_default.inc.php` e viene inizializzato dal file fornito `include/config/dist.conf.template_default.inc.php`.

## I due file {/* #the-two-files */}

| File | Ruolo |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Template fornito. Documenta ogni chiave e il suo valore predefinito. Non modificarlo mai; gli aggiornamenti lo sostituiscono |
| `include/config/conf.template_default.inc.php` | Copia dell'installazione creata dalla procedura guidata di installazione dal template fornito. Sopravvive agli aggiornamenti. Modificalo per una modifica a livello di sito |

Il file fornito inizia con i valori predefiniti della tabella di navigazione semplice e prosegue con il markup di articoli, immagini, date, news, correlati e RSS, terminando con `$template_default['settings']` e `$template_default['tracking']`.

:::tip
Modifica un valore in `conf.template_default.inc.php` solo quando la modifica deve applicarsi a ogni pagina del sito. Il set di template attivo viene caricato dopo questo file e sovrascrive `classes`, `attributes`, `search_highlight` e `settings.form_field_markup` nel proprio `template_default.php`. Quando il set imposta la chiave che vuoi cambiare, usa invece un file di sovrascrittura del template di layout o del livello.
:::

## Ordine di caricamento {/* #load-order */}

phpwcms costruisce `$template_default` in questo ordine; i file successivi sovrascrivono i valori precedenti:

1. Il tuo `conf.template_default.inc.php` (inizializzato da `dist.conf.template_default.inc.php`). Quando quel file manca, phpwcms ripiega sul file fornito `dist.conf.template_default.inc.php`.
2. Classi e attributi core da `$phpwcms['default_template_classes']` e `$phpwcms['default_template_attributes']`, uniti a qualsiasi `$template_default['classes']` e `$template_default['attributes']` tu definisca. `data-gallery` è per impostazione predefinita `gallery`.
3. Il set di template attivo: `template/sets/<slug>/template_default.php`, poi `template/sets/<slug>/custom/template_default.php` quando presente.
4. Il file **Impostazioni** selezionato nel template di layout: `template/inc_settings/template_default/<file>`, con ripiego sul file delle impostazioni del set.
5. Il file **Impostazioni** selezionato sul livello della struttura, risolto allo stesso modo.

Fonti: `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

Gli elenchi a discesa **Impostazioni** del template di layout e del livello della struttura elencano solo file `.php` da `template/inc_settings/template_default/`; un file di sovrascrittura deve usare l'estensione `.php` per comparire lì. Il valore memorizzato è il nome semplice del file; phpwcms rimuove le barre dal valore prima di risolverlo. Un file non trovato viene saltato silenziosamente.

:::warning
Un file di sovrascrittura è PHP semplice incluso al momento del rendering. Può cambiare qualsiasi chiave di `$template_default`, comprese chiavi su cui si basa un altro template. Mantieni i file di sovrascrittura concentrati sulle chiavi necessarie al layout o al livello.
:::

## Chiavi di primo livello {/* #top-level-keys */}

| Chiave | Controlla |
| --- | --- |
| `nav_row` | Navigazione testuale semplice: markup prima, dopo e tra le voci, contenitori di link attivi e hover |
| `nav_table_simple_struct` | Navigazione a tabella semplice: larghezza, bordo, spaziatura interna ed esterna delle celle |
| `nav_table_struct` | Navigazione completa a tabella: markup di tabella, cella, riga, hover e attivo, immagini distanziatrici, sostituzioni `array_struct` per livello |
| `top_*` | Elenco degli articoli in alto: contenitore della voce, titolo, sottotitolo, testo e markup read-more, spazi, `top_count` |
| `list_*` | Voci di elenco nei livelli della struttura: immagine iniziale, markup del titolo |
| `article` | Rendering dell'articolo: contenitori di titolo, sottotitolo e riepilogo, spaziatori, testa e sottotesta del contenuto, classi di testo e codice, segni di link ed elenco, link superiore, celle di file e moduli, markup e dimensioni predefinite delle tabelle di immagini e elenchi di immagini |
| `article_order` | Ordinamento predefinito degli articoli in un livello: `0` manuale, `2` data di creazione, `4` data di inizio, più `1` per decrescente |
| `article_paginate_navi`, `article_paginate_show` | Markup della paginazione degli articoli e dove compare (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` renderizza l'ancora `jumpID` dell'articolo |
| `breadcrumb_*` | Spaziatore e contenitori attivo e non collegato per i breadcrumb |
| `date`, `time` | Stringhe predefinite di lingua e formato: `date` per date lunghe, medie, brevi e dell'articolo, `time` per orari lunghi e brevi |
| `imagegallery_default_*` | Numero di colonne, larghezza, altezza e spaziatura per le gallerie di immagini |
| `news` | Contenitori dell'elenco news, markup del link, impostazioni di taglio del titolo, formato e lingua della data, campo di ordinamento (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Markup degli articoli correlati e icona RSS |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Segnaposto di spaziatura tra sezioni della pagina |
| `body` | Valori `id` e `class` per il tag `<body>`; utili nei file di sovrascrittura |
| `search_highlight` | Markup di prefisso e suffisso attorno alle corrispondenze di ricerca; predefinito `<mark class="highlight">` e `</mark>` |
| `classes`, `attributes` | Nomi di classe e attributi uniti ai valori predefiniti core |
| `settings` | Interruttori di comportamento e gruppi di campi personalizzati, vedi sotto |

Il file fornito `dist.conf.template_default.inc.php` commenta ogni chiave in linea. Leggi quel file per il valore predefinito esatto di una chiave.

## L'array settings {/* #the-settings-array */}

`$template_default['settings']` contiene interruttori e definizioni ripetute che non rientrano nelle chiavi di markup. Ogni chiave è facoltativa; il file fornito contiene i valori predefiniti mostrati qui.

### `force_article_list_mode` {/* #force_article_list_mode */}

Predefinito `0`. Quando un livello della struttura contiene esattamente un articolo, phpwcms passa alla modalità di dettaglio dell'articolo e mostra direttamente l'articolo. Imposta il valore a `1` per mantenere la vista a elenco in quel caso (`content.func.inc.php:710`).

### `form_field_markup` {/* #form_field_markup */}

Predefinito array vuoto. Imposta il markup predefinito per i campi dei moduli in tutti i content part dei moduli. Le chiavi sono i tipi di elemento del modulo più le chiavi del contenitore del campo (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`):

| Chiave | Markup |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Contenitore e attributi per caselle di controllo e pulsanti di opzione che usano il markup Bootstrap (valori di layout modulo B3/B4/B5) |
| `checkbox`, `radio` | Lo stesso per ogni altro markup |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | `class` e `attributes` predefiniti |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | `class` predefinita per l'etichetta del campo, il contenitore del campo, i contenitori di messaggi di errore e successo e il contenitore del gruppo di campi; i valori predefiniti core sono `form-label`, `form-field`, `form-error`, `form-success` e vuoto |
| `form` | `class` predefinita per l'elemento form |

Sottochiavi di checkbox e radio: `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (booleano; `true` lascia che il contenitore inline sostituisca il contenitore normale invece di aggiungersi), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` e `label_position` (`wrap` mette l'input dentro l'etichetta, `after` mette l'etichetta dopo l'input). I valori `*_attributes` vengono inseriti alla lettera, quindi devono provenire solo dalla configurazione del template. Una classe impostata sul singolo campo nel modulo prevale sempre sul valore predefinito qui.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player` {/* #html5_player */}

Predefinito elenca le dimensioni predefinite per il content part **Flashplayer** (player HTML5): `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` più quattro predefinite 21:9 (`640x267`, `854x356`, `1280x533`, `1920x800`). Ogni voce associa una chiave `widthxheight` all'etichetta mostrata nell'editor. Aggiungi o rimuovi voci sotto `html5_player` → `sizes` per cambiare l'elenco nel selettore di dimensione del content part. Quando `sizes` è vuoto, phpwcms ripiega su un elenco integrato che contiene ancora dimensioni obsolete.

### Gruppi di campi personalizzati {/* #custom-field-groups */}

Cinque chiavi registrano campi di modulo aggiuntivi per i tipi di content part. Condividono la sintassi di definizione dei campi dei content part personalizzati:

| Chiave | Content part | Prefisso del tag |
| --- | --- | --- |
| `tabs_custom_fields` | Tabs | `TAB_` |
| `imagespecial_custom_fields` | Images special | `IMGSPCL_` |
| `wysiwyg_custom_fields` | HTML WYSIWYG | `WYSIWYG_` |
| `customctp_custom_fields` | Custom CP, gruppi di campi legacy basati su file | `CUSTCTP_` |
| `imgdiv_custom_fields` | Images `<div>` | `IMGDIV_` |

Ogni chiave contiene una mappa di nomi di gruppo in definizioni di gruppo:

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Regole di gruppo e campo:

- `legend` è l'etichetta del gruppo mostrata nel modulo del content part; `template` associa il gruppo a un nome di template di content part, e `default` è il gruppo attivo mentre il content part usa il template predefinito (nessun template selezionato).
- `fields` usa la sintassi di definizione dei campi dei content part personalizzati, ma i renderer legacy supportano meno tipi. Tabs, ad esempio, accetta `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` e `file`; qualsiasi altro tipo ripiega su `str` (`cnt32.inc.php:122`). Le opzioni supportate includono `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (preseleziona valori di opzione, radio e casella di controllo), `class` e `hr` (separatore). Controlla il template del modulo del content part prima di usare un tipo fuori da quell'elenco.
- Per `select` e `option`, definisci `values` come array `key => label`. La chiave selezionata viene renderizzata in `{TAB_OPTIONNAME}` e ogni opzione ha un blocco corrispondente `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]`.
- I tag dei campi usano il prefisso del content part, ad esempio `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` per un campo chiamato `string1` in un gruppo tabs. Gli esempi commentati in `dist.conf.template_default.inc.php` mostrano i tag per ogni content part.

:::note
I content part personalizzati creati in **Design → Custom Content Parts** non necessitano più di `customctp_custom_fields`. La chiave resta per le installazioni che usano ancora gruppi di campi basati su file; `customctp_custom_fields` è il ripiego quando un Custom CP non ha una riga di definizione corrispondente.
:::

### `tracking` {/* #tracking */}

Contiene modelli per codici di tracciamento Google Analytics, Google Tag Manager e Matomo. Il file fornito lascia ogni modello commentato e avverte di non sovrascriverli. Configura il tracciamento invece tramite la scheda **Tracking & Cookie Consent** del template di layout. Vedi [Editor di template](../template-editor/01-template-editor.md).

## Esempi pratici {/* #practical-examples */}

Cambiare la classe body solo per un template di layout: crea `template/inc_settings/template_default/theme-dark.php`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Poi inserisci `theme-dark.php` nel campo **Impostazioni** del template di layout. Solo le pagine che usano quel template ricevono la classe.

Cambiare la dimensione predefinita delle immagini per ogni pagina, in `include/config/conf.template_default.inc.php` (i set di template non sovrascrivono i valori predefiniti delle immagini di `article`):

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Conserva una copia di `conf.template_default.inc.php` con i backup dei template. Dopo un aggiornamento resta invariato, ma un ripristino del sito richiede quel file.
:::

## Vedi anche {/* #see-also */}

- [Sistema di template](01-template-system.md)
- [Layout pagina](02-layout-templates.md)
- [Set di template](03-template-sets.md)
- [Editor di template](../template-editor/01-template-editor.md)
- [Configurazione e ambiente](../../getting-started/07-configuration.md)
- [Creare e progettare content part personalizzati](../../administrator/custom-content-parts/01-build-and-design.md)
