---
title: Set di template
description: Scegli un set di template integrato, assegnalo a un template di layout e gestisci le risorse CSS e JavaScript che fornisce.
sidebar_position: 3
---

# Set di template

Un set di template raggruppa template di ripiego, valori predefiniti dei template e asset del framework per un framework CSS. Ogni template di layout seleziona un set di template.

I set di template sono il modo in cui phpwcms 2.x fornisce frontend pronti all'uso. Un set contiene template di ripiego completi per ogni content part, i file CSS e JavaScript del framework con le rispettive licenze e preset facoltativi del page layout. Su una nuova installazione la procedura guidata di installazione crea i template di layout dai preset dei set selezionati, così un nuovo sito renderizza pagine stilizzate senza modificare alcun template. I tuoi template prevalgono sempre sui file del set, il che mantiene le personalizzazioni separate dai file forniti e al sicuro attraverso gli aggiornamenti.

![Selettore del set di template nel template editor](/img/manual/it/template-sets/01-template-sets.webp)

## Set di template integrati {/* #built-in-template-sets */}

| Set | Framework incluso | Note |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Set predefinito con template di ripiego completi |
| **Bootstrap 6** | Bootstrap 6.0 alpha, Bootstrap Icons | Set di anteprima finché Bootstrap 6 resta alpha |
| **Tailwind CSS** | Tailwind CSS 4 | Stili di utilità precompilati |
| **UIkit** | UIkit 3, icone | Template UIkit con classi `uk-*` |
| **Bulma** | Bulma 1.0 | Template Bulma per colonne, schede e moduli |
| **Pico CSS** | Pico CSS 2 | Template semantici stilizzati da Pico |
| **Plain** | nessuno | Template semantici senza framework |
| **Legacy** | nessuno | Template di ripiego originali per i layout esistenti |

Il set predefinito è Bootstrap 5. Il set legacy non ha asset del framework e non è offerto nella procedura guidata di installazione.

## Template di layout forniti {/* #shipped-layout-templates */}

Su una nuova installazione, la procedura guidata di installazione crea template di layout dai preset del page layout di ogni set moderno. Con il set predefinito ottieni queste voci in **Design** → **Modelli**:

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

Il template **Full width** renderizza solo il contenuto. **Left sidebar** aggiunge una barra laterale sinistra con `{LEFT}`. **Right sidebar** aggiunge una barra laterale destra con `{RIGHT}`.

## Assegnare un set di template {/* #assign-a-template-set */}

1. Apri **Design** → **Modelli**.
2. Fai clic su un template di layout per modificarlo.
3. Seleziona il set nel campo **Set di template**.
4. Salva il template.

Il set selezionato si applica all'intero template di layout, compresi i template espliciti dei content part e l'output di stampa o PDF. Il set controlla anche i valori predefiniti dei template e i template di ripiego usati da tutte le pagine del template.

I template di layout esistenti senza un set memorizzato si risolvono in `legacy`.

## Asset e librerie dei template {/* #template-assets-and-libraries */}

Ogni set vive nella propria directory sotto `template/sets/<slug>/`:

| Directory | Contenuto |
| --- | --- |
| `tmpl/` | Template di ripiego per content part e funzionalità |
| `custom/` | Sovrapposizione del set con varianti e impostazioni selezionabili dei content part |
| `css/` | CSS specifico del set |
| `js/` | JavaScript specifico del set |
| `img/` | Immagini specifiche del set |
| `vendor/` | File del framework inclusi e licenze |
| `module/` | Sostituzioni dei template dei moduli |

Il manifest del set elenca gli asset CSS e JS che phpwcms emette nell'head della pagina. Gli asset del set vengono caricati prima del CSS del template dal campo **File css** del template di layout. Le directory `css/`, `js/`, `img/` e `vendor/` sono pubbliche. Le directory `tmpl/`, `custom/`, `module/` e i file manifest PHP sono bloccati dall'accesso web diretto.

I template fanno riferimento ai file locali del set con `{SET}`. Si risolve nel percorso del set attivo sotto `template/sets/<slug>/`. Il segnaposto è vuoto per il set `legacy`.

I set sono autonomi. Non caricano file da `template/lib/` né da una CDN.

## Varianti dei content part dai set {/* #content-part-variants-from-sets */}

Ogni set fornisce varianti selezionabili dei content part. Il selettore del template di content part le elenca con il prefisso del set, ad esempio `bootstrap-5:gallery-cards.tmpl`.

| Content part | Varianti | Set |
| --- | --- | --- |
| Images | `gallery-cards.tmpl`, `gallery-grid.tmpl` | Tutti i set |
| Images special | `gallery-cards.tmpl` | Tutti i set |
| File list | `cards.tmpl`, `singleline.tmpl` | Tutti i set |
| FAQ | `cards.tmpl`, `accordion.tmpl` | Tutti i set |
| Tabs | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Tabs | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Selezionando una variante si memorizza nel content part il nome del template qualificato dal set.

## Directory dei template del sito {/* #site-template-directory */}

La directory `template/lib/` contiene librerie per il markup dei template fuori dai set:

| Libreria | Scopo |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | CSS Bootstrap e bundle JS per layout legacy |
| `jquery/` | Versioni e plugin di jQuery |
| `glightbox/` | Lightbox per gallerie di immagini |
| `cookieconsent2/`, `cookieconsent3/` | Script e temi di consenso ai cookie |
| `splide/` | Slider |
| `simplegmaps/` | Wrapper per Google Maps |
| `video-js/` | Player video |
| `swfobject/` | Contenuto Flash legacy |

Non fare riferimento a `template/lib/` da un set. Per un layout moderno, usa gli asset forniti dal set.

## Cambiare il set di template {/* #switch-the-template-set */}

1. Apri **Design** → **Modelli**.
2. Apri il template di layout.
3. Seleziona il nuovo set in **Set di template**.
4. Salva il template.
5. Controlla l'output del frontend per link duplicati del framework nel campo **Head dell’html**.

Quando il tuo template di layout include ancora manualmente Bootstrap o Bootstrap Icons nel campo **Head dell’html**, rimuovi quei link dopo aver selezionato il set Bootstrap 5. Altrimenti la pagina include gli asset due volte.

## Progetti correlati {/* #related-projects */}

I framework e le librerie inclusi sono progetti open source. I loro file sono forniti sotto `template/sets/<slug>/vendor/` insieme ai rispettivi file di licenza.

| Set o libreria | Progetto |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 e anteprima Bootstrap 6 |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — lightbox per gallerie |
| **jQuery** | [jquery.com](https://jquery.com/) — usato da `template/lib/jquery/` e dai plugin |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — banner di consenso |
| **Splide** | [splidejs.com](https://splidejs.com/) — libreria slider |
| **Video.js** | [videojs.com](https://videojs.com/) — player video |
| **SimpleGmaps** | [subzane.github.io/simplegmaps](https://subzane.github.io/simplegmaps/) — wrapper per Google Maps |

L'elenco completo con le licenze si trova nella pagina **About** del backend e nel README del repository di phpwcms. Vedi anche [Struttura delle directory](../../getting-started/08-directory-structure.md) per la disposizione delle cartelle di `template/sets/` e `template/lib/`.

## Pagine correlate {/* #related-pages */}

- [Sistema di template](01-template-system.md)
- [Editor di template](../template-editor/01-template-editor.md)
- [Struttura delle directory](../../getting-started/08-directory-structure.md)
- [Suggerimenti per l'integratore](../../tips/integrator-tips.md)
