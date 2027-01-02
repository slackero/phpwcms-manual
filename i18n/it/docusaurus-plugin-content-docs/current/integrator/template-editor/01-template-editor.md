---
title: Editor di template
description: Modifica i template di layout nel backend di phpwcms per gestire testi dei blocchi, variabili dei template, CSS, JavaScript, tracciamento e consenso ai cookie.
sidebar_position: 1
---

# Editor di template

L'editor di template modifica un template di layout. Un template di layout contiene lo scheletro HTML e i testi dei blocchi che racchiudono tutte le pagine che lo usano.

![Editor di template nel backend di phpwcms](/img/manual/it/template-editor/01-editor.webp)

## Aprire l'editor di template {/* #open-the-template-editor */}

1. Nel backend, apri **Design** → **Modelli**.
2. L'elenco mostra tutti i template di layout.
3. Fai clic sul nome di un template per modificarlo oppure su **Crea nuova newsletter** per aggiungere un template.
4. L'editor mostra i campi per il template di layout selezionato in quattro schede: **Layout** (impostazioni di base), **Blocco** (testi dei blocchi), **Head dell’html** (markup dell'head e libreria JavaScript) e **Tracking & Cookie Consent** (template di consenso ai cookie e blocco del consenso per i codici di tracciamento). Le sezioni corrispondenti qui sotto seguono quell'ordine; i campi **Tracking** appartengono alla scheda **Tracking & Cookie Consent** e sono documentati accanto alle impostazioni del consenso ai cookie.

## Impostazioni di base {/* #base-settings */}

| Campo | Scopo |
| --- | --- |
| **Nome** | Etichetta mostrata nell'elenco dei template |
| **Standard** | Usato per i livelli della struttura senza un template selezionato |
| **Layout** | Page layout usato per comporre i blocchi |
| **Set di template** | Template di ripiego e asset del framework da `template/sets/<slug>/` |
| **Tratta come modello OnePage** | Collega tutti i livelli della struttura come anchor `#<alias>` in una pagina |
| **Impostazioni** | File da `template/inc_settings/template_default/` che sovrascrive i valori predefiniti dei template |
| **File css** | Selezione multipla di file da `template/inc_css/`; ogni file viene renderizzato come link a foglio di stile |
| **URL login FE** | Destinazione di reindirizzamento per i livelli riservati ai registrati; `{SITE}` viene sostituito con l'URL del sito |

Cambiare il page layout può cambiare i blocchi disponibili. L'editor mostra un avviso e chiede conferma quando esistono differenze rilevanti per i blocchi.

## Blocchi {/* #blocks */}

L'editor mostra un'area di testo di codice per blocco: header, main, left, right, footer, il blocco di errore e ogni blocco personalizzato definito nel page layout collegato.

Ogni blocco offre un selettore di file. Il selettore elenca i file in `template/inc_cntpart/template-sections/<dir>/`, usando una directory per blocco come `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` ed `error/`. Quando viene selezionato un file, il suo contenuto sostituisce il contenuto dell'area di testo.

Il blocco di errore comprende due sezioni:

| Sezione | Contenuto |
| --- | --- |
| `[404]…[/404]` | Mostrata quando è stato rilevato un 404 |
| `[404_ELSE]…[/404_ELSE]` | Mostrata quando la pagina viene renderizzata senza contenuto |

## Variabili dei template {/* #template-variables */}

Scrivi tag di layout e tag di output dei content part nei testi dei blocchi. I principali tag di blocco sono:

| Tag | Output |
| --- | --- |
| `{HEADER}` | Content part dell'header |
| `{LEFT}` | Content part del blocco left |
| `{CONTENT}` | Pila dell'articolo renderizzata |
| `{RIGHT}` | Content part del blocco right |
| `{FOOTER}` | Content part del footer |
| `{<CUSTOMBLOCK>}` | Content part di un blocco personalizzato |

I testi dei blocchi accettano anche tag di navigazione come `{NAV_LIST_UL:…}`, tag del sito come `{SITE}` e `{TEMPLATE}`, tag di data, condizionali e commenti di iniezione nell'head. Vedi [Tag di layout](../layout-tags/01-layout-tags.md) per l'elenco completo.

## Head HTML e JavaScript {/* #html-head-and-javascript */}

| Campo | Scopo |
| --- | --- |
| **Head dell’html** | Markup emesso nell'head della pagina così come scritto, come meta tag, link e script |
| **Libreria JS** | Libreria JavaScript di base per il template |
| **Carica sempre** | Carica la libreria di base su ogni pagina |
| **Usa CDN** | Carica la libreria JavaScript da una CDN quando disponibile |
| **Js onload** | Chiamate JavaScript unite nel blocco DOM-ready |
| **Carica frontend.js (per motivi storici)** | Carica sempre `template/inc_js/frontend.js` |

Un valore di libreria non valido ripiega su `jquery-3.8-migrate`.

## Tracciamento {/* #tracking */}

L'editor offre interruttori di abilitazione e campi ID per Google Analytics con gtag.js, Google Tag Manager e Matomo o Piwik.

| Servizio | Valori richiesti |
| --- | --- |
| Google Analytics | Interruttore di abilitazione, **ID di tracciamento** (segnaposto legacy `UA-XXXXX-Y`), opzioni facoltative di anonimizzazione IP e cookie |
| Google Tag Manager | Interruttore di abilitazione e ID del contenitore |
| Matomo / Piwik | Interruttore di abilitazione, URL dell'host senza schema e ID del sito |

Gli script di tracciamento vengono renderizzati solo quando è impostato un ID corrispondente.

## Consenso ai cookie {/* #cookie-consent */}

L'editor supporta due varianti di consenso. Quando sono abilitate entrambe, la versione 3 ha la precedenza.

| Gruppo | Impostazioni |
| --- | --- |
| Version 2 | Testi di messaggio, chiudi, maggiori informazioni e link, destinazione del link e tema |
| Version 3 | Abilitazione, ricaricamento alla modifica, testi di pulsanti e finestra modale, tema, layout della finestra modale e testi per categoria |

Le categorie della versione 3 sono General, Necessary, Functional, Analytics, Marketing, Social e More. Ogni categoria ha un flag attivo, un titolo e una descrizione. Le traduzioni vengono caricate da `template/lib/cookieconsent3/lang/<lang>.json` con ripiego in inglese.

| Opzione | Scopo |
| --- | --- |
| **Disattiva il codice di tracciamento senza consenso** | Sopprime gli script di tracciamento finché non esiste il cookie di consenso con nome e valore configurati. Il rendering degli altri script non è interessato. |

## Salvare, copiare ed eliminare {/* #save-copy-and-delete */}

1. Fai clic su **Salva template** per memorizzare il template di layout.
2. L'editor aggiorna la cache del backend, quindi elenchi e moduli della struttura vedono subito la modifica.
3. Usa **Copia modello** per creare un nuovo template con le stesse impostazioni.
4. Elimina un template di layout dall'elenco dei template.

L'editor di template unisce i valori memorizzati ai valori predefiniti correnti al caricamento. Le nuove opzioni aggiunte in un aggiornamento di phpwcms restano disponibili per i vecchi template.

## Pagine correlate {/* #related-pages */}

- [Sistema di template](../templates/01-template-system.md)
- [Layout pagina](../templates/02-layout-templates.md)
- [Tag di layout](../layout-tags/01-layout-tags.md)
