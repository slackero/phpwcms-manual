---
title: Sistema di template
description: Scopri come phpwcms compone le pagine del frontend da template di layout, page layout, set di template e template dei content part.
sidebar_position: 1
---

# Sistema di template

phpwcms separa il layout della pagina dal contenuto. Ogni pagina del frontend viene composta da un template di layout, un page layout e i template dei content part nella pagina.

![Panoramica dei template nel backend di phpwcms](/img/manual/it/template-system/01-templates.webp)

## Componenti di base {/* #building-blocks */}

| Componente | Scopo | Gestito in |
| --- | --- | --- |
| Template di layout | Contiene lo scheletro HTML, i testi dei blocchi, CSS, JavaScript e impostazioni di tracciamento | **Design** → **Modelli** |
| Page layout | Definisce come vengono composti i blocchi e quanto è larga o stilizzata ogni blocco | **Design** → **Aspetto della pagina** |
| Set di template | Fornisce template di ripiego e CSS/JS del framework per un intero template di layout | Selettore **Set di template** nel template di layout |
| Template di content part | Controlla il markup di un content part | Selettore di template nella finestra del content part |

Sono obbligatori sia un template di layout sia un page layout. Se non esiste alcun page layout, il frontend non può comporre la pagina.

## Come viene composta una pagina {/* #how-a-page-is-assembled */}

1. Il livello della struttura apre un articolo.
2. Il template di layout fornisce i testi dei blocchi per header, main, left, right, footer, blocchi personalizzati e blocco di errore.
3. I testi dei blocchi contengono tag di layout come `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` e `{FOOTER}`.
4. I content part assegnati a un blocco arrivano nel tag corrispondente.
5. Ogni content part viene renderizzato tramite il template di content part selezionato.
6. Il page layout decide la modalità di rendering e le dimensioni dei blocchi attorno ai testi dei blocchi.

L'assegnazione di un content part a un blocco usa il selettore di blocco nella finestra del content part. I nomi riservati `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` e `SYSTEM` non possono essere usati come nomi di blocchi personalizzati.

## Template di layout e page layout {/* #layout-template-and-page-layout */}

Il template di layout contiene testi di blocchi modificabili. Scrivi le estensioni dell'head HTML e il contenuto dei blocchi header, main, left, right, footer ed errore nel template editor.

Il page layout contiene le regole di composizione. Seleziona il rendering custom, table o div e memorizza larghezze, colori, sfondi e classi per blocco. In modalità di rendering custom, i testi dei blocchi vengono prodotti così come scritti. In modalità table e div, il page layout racchiude i blocchi in una struttura fissa a colonne.

## Dove risiedono i template {/* #where-templates-live */}

Tutti i template risiedono sotto la directory `template/` dell'installazione:

| Posizione | Contenuto |
| --- | --- |
| `template/sets/<slug>/` | Set di template autonomi con `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` e `module/` facoltativo |
| `template/inc_cntpart/<type>/` | Template dei content part del sito; i file qui prevalgono su quelli del set |
| `template/inc_settings/template_default/` | File di sovrascrittura per i valori predefiniti dei template |
| `template/inc_cntpart/template-sections/` | File di testo che possono sostituire i testi dei blocchi nel template di layout |
| `template/inc_css/` | Fogli di stile selezionabili nel template di layout |
| `template/inc_js/` | Script frontend specifici del sito |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Script di hook del frontend |
| `template/lib/` | Librerie incluse per il markup dei template |

Le directory del sito come `template/inc_cntpart/` e `template/inc_settings/template_default/` restano fuori dai set di template. Le tue personalizzazioni sopravvivono agli aggiornamenti dei set.

## Set di template e ripieghi {/* #template-sets-and-fallbacks */}

Ogni template di layout seleziona un set di template. Il set fornisce asset del framework e template di ripiego per i content part che non hanno un template esplicito.

L'ordine di ripiego per un template di content part è:

1. Il template selezionato: un nome qualificato dal set `<set>:<name>` si risolve in `custom/cntpart/<type>/<name>` di quel set. Un nome non qualificato si risolve in `template/inc_cntpart/<type>/<name>`, poi in `custom/cntpart/<type>/<name>` del set attivo.
2. Il ripiego del set attivo `custom/tmpl/<name>.tmpl`, poi `tmpl/<name>.tmpl`.
3. Il ripiego del set legacy `sets/legacy/custom/tmpl/<name>.tmpl`, poi `sets/legacy/tmpl/<name>.tmpl`.
4. Il markup minimo integrato del renderer, quando esiste.

Se a un livello della struttura non è assegnato alcun template di layout, viene usato il template contrassegnato come predefinito. Se il template di layout non fa riferimento ad alcun page layout, viene usato il page layout contrassegnato come predefinito.

## Set di template predefinito {/* #default-template-set */}

Il set predefinito è `bootstrap-5`. Include Bootstrap 5 e Bootstrap Icons e fornisce template di ripiego per tutti i content part.

Il set `legacy` contiene i template di ripiego originali senza asset del framework. I template di layout esistenti senza un set selezionato si risolvono in `legacy`.

Le nuove installazioni creano template di layout dai preset del page layout dei set selezionati durante l'installazione. I preset `Full width`, `Left sidebar` e `Right sidebar` coprono i layout comuni.

## Controllare l'assegnazione di una pagina {/* #check-the-assignment-of-a-page */}

1. Apri **Design** → **Aspetto della pagina** e verifica che esista un page layout predefinito.
2. Apri **Design** → **Modelli** e seleziona il template di layout.
3. Controlla i campi **Layout** e **Set di template**.
4. Apri il livello della struttura e controlla il template selezionato.
5. Apri un articolo e verifica blocco e template di ogni content part.

## Pagine correlate {/* #related-pages */}

- [Layout pagina](02-layout-templates.md)
- [Set di template](03-template-sets.md)
- [Valori predefiniti dei template](04-template-defaults.md) — `$template_default`, file di sovrascrittura e array delle impostazioni
- [Editor di template](../template-editor/01-template-editor.md)
- [Tag di layout](../layout-tags/01-layout-tags.md)
