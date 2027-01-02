---
title: Tag di layout
description: Riferimento sui tag dei template di layout, sezioni, parametri ed esempi pratici per header, main, left, right, footer, navigazione, date e selezione dei contenuti.
sidebar_position: 1
---

# Tag di layout

I tag di layout sono segnaposto nei testi dei blocchi del template di layout e nel markup della pagina. Un tag inserisce un valore oppure racchiude una sezione condizionale.

Esistono due notazioni: `{TAG}` inserisce un valore, facoltativamente con parametri come `{TAG:parameter}`. `[TAG]…[/TAG]` mantiene il proprio contenuto quando il valore esiste, e `[TAG_ELSE]…[/TAG_ELSE]` viene renderizzato quando il valore è vuoto.

I tag funzionano sia nei blocchi del template di layout sia nei template dei content part. La maggior parte dei tag distingue maiuscole e minuscole e deve essere scritta in maiuscolo; solo pochi handler accettano maiuscole e minuscole miste, come `{URL:…}`.

## Blocchi di contenuto {/* #content-blocks */}

| Tag | Descrizione |
| --- | --- |
| `{CONTENT}` | Pila dell'articolo renderizzata, in modalità elenco o modalità dettaglio articolo |
| `{HEADER}` | Content part assegnati al blocco header |
| `{LEFT}` | Content part assegnati al blocco left |
| `{RIGHT}` | Content part assegnati al blocco right |
| `{FOOTER}` | Content part assegnati al blocco footer |
| `{<CUSTOMBLOCK>}` | Content part assegnati a un blocco personalizzato, usando il nome del blocco in maiuscolo |

Ogni blocco comprende anche `[BLOCK]…[/BLOCK]` e `[BLOCK_ELSE]…[/BLOCK_ELSE]` per blocchi vuoti o pieni. Quando un testo di blocco è vuoto, i content part grezzi vengono inseriti nella cella del page layout. Tag come `{CONTENT_LEFT}` o `{CONTENT_TOP}` non esistono.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Contesto della pagina {/* #page-context */}

| Tag | Descrizione |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | ID dell'articolo corrente (`0` in modalità elenco) e ID del livello della struttura corrente |
| `{LEVEL<n>_ID}` | ID del livello della struttura alla profondità `<n>` del breadcrumb; la profondità `0` è la radice; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` mantiene il contenuto quando il livello esiste |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Mantiene il contenuto quando il livello corrente corrisponde a uno degli ID; il tag contiene l'ID corrispondente |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Mantiene il contenuto quando il livello corrente non corrisponde a nessuno degli ID; il tag contiene l'ID corrispondente |

## Percorsi del sito {/* #site-paths */}

| Tag | Descrizione |
| --- | --- |
| `{SITE}` | URL assoluto del sito compresa la cartella di installazione. `{PHPWCMS_URL}` è un alias solo nei contesti `replaceGlobalRT()` come newsletter e email di verifica. |
| `{TEMPLATE}` | Percorso relativo della directory dei template. `{PHPWCMS_TEMPLATE}` è un alias solo nei contesti `replaceGlobalRT()` come newsletter e email di verifica. |
| `{SITE_URL}` | Nome host nei contesti di posta e sistema |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` o `loading="auto"` con `decoding="async"`; vuoto solo quando l'impostazione non è valida o è vuota |
| `{PHPWCMS_RESIZE_IMAGE}` | Percorso del ridimensionatore di immagini oppure `im` quando la riscrittura URL è attiva |

## Navigazione e struttura {/* #navigation-and-structure */}

| Tag | Descrizione |
| --- | --- |
| `{NAV_LIST_UL:…}` | Navigazione principale a elenco; accetta i parametri di `NAV_LIST_UL` |
| `{BREADCRUMB}` | Percorso del breadcrumb dall'albero dei livelli |
| `{BREADCRUMB:<depth>}` | Breadcrumb limitato alla profondità indicata |
| `{BREADCRUMB:<depth>,<flag>}` | Breadcrumb con `<flag>` `1` che mostra la pagina corrente come testo semplice |
| `[PRINT]…[/PRINT]` | Link alla vista di stampa della pagina corrente |
| `[PRINT_PDF]…[/PRINT_PDF]` | Link alla vista PDF quando l'output PDF è abilitato |
| `{SOCIAL_SHARE}` | Link di condivisione social |
| `{SOCIAL_SHARE:options}` | Link di condivisione social con opzioni |
| `{RSSIMG}` | Icona RSS predefinita |

## Date e informazioni sull'articolo {/* #dates-and-article-information */}

| Tag | Descrizione |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Data corrente nei formati configurati |
| `{DATE_ARTICLE}` | Data dell'articolo in formato breve |
| `{TIME_LONG}`, `{TIME_SHORT}` | Ora corrente |
| `{TIME_ARTICLE}` | Ora dell'articolo |
| `{DATE:<format>}` | Data corrente in qualsiasi formato di data PHP |
| `{NOW:<format>}` | Data corrente; accetta `set=<timestamp>` in minuscolo |
| `{LIVEDATE:<format>}` | Data di inizio dell'articolo |
| `{KILLDATE:<format>}` | Data di fine dell'articolo |
| `{AUTHOR}` | Nome dell'autore dell'articolo o ripiego del livello |
| `{CATEGORY}` | Nome del livello corrente |

Nei template di pagina, i tag di data accettano un suffisso `set=<timestamp>` in minuscolo, ad esempio `{DATE:d.m.Y set=1700000000}`. La forma in maiuscolo `SET:<timestamp>` è gestita solo da `replaceGlobalRT()` per `{DATE:…}` e `{GMDATE:…}` nei contesti di posta.

## Selezione dei contenuti {/* #content-selection */}

| Tag | Descrizione |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Porta articoli o content part in qualsiasi blocco |
| `{RELATED:<count>}` | Articoli che condividono parole chiave con l'articolo corrente |
| `{RELATED:<count>:<opts>}` | Articoli correlati con opzioni |
| `{NEW:<count>[:<category-id>]}` | Articoli più recenti; l'ID di categoria facoltativo del livello della struttura limita l'elenco |
| `{KEYWORD:<keywords>}` | Trasforma un elenco di parole chiave in link ad articoli corrispondenti |
| `{URL:<url>}` | Include il body di una pagina HTML esterna. Disabilitato a meno che `enable_url_rptag = true`. Cache con uno spazio: `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Link al livello superiore; `{BROWSE:NEXT:<text>:<catdown>}` e `{BROWSE:PREV:<text>:<catup>}` collegano all'articolo successivo e precedente; il flag `0` o `1` controlla la discesa nei sottolivelli |

Le modalità `SHOW_CONTENT` includono `AS`, varianti di ordinamento come `ASL`, `AST`, `ASC` e `ASR` (casuale), `D` facoltativo sulle varianti di ordinamento per decrescente, `CP` per ID di content part, `CPS`, `CPC`, `CPAD`, `CPAS` e `CPASD`. Aggiungi opzioni con barra verticale alla modalità `AS`: `{SHOW_CONTENT:AS|5,new}` limita il conteggio e `{SHOW_CONTENT:AS|5|template.tmpl,…}` seleziona anche un template di elenco.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Marcatori del modulo di ricerca {/* #search-form-markers */}

I moduli di ricerca costruiti a mano usano `###search_input_field###`, `###search_input_value###` e `###search_input_action:<article-id>###`. L'ultimo marcatore punta il modulo all'articolo di ricerca.

## Sezioni di stampa {/* #print-sections */}

| Sezione o tag | Descrizione |
| --- | --- |
| `{CURRENT_URL}` | URL della pagina corrente nell'output di stampa e PDF |
| `[NO_PRINT]…[/NO_PRINT]` | Rimosso nell'output di stampa e PDF |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | Opzioni INI per l'output PDF: `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Le viste di stampa e PDF usano `print.tmpl` o `pdf.tmpl` del set attivo.

## Stato di accesso {/* #login-state */}

`[LOGGED_IN]…[/LOGGED_IN]` viene renderizzato per gli utenti del frontend connessi, `[LOGGED_OUT]…[/LOGGED_OUT]` per i visitatori anonimi. Non esistono tag di layout `{LOGIN_*}`; il modulo di accesso è un content part.

## Modalità elenco, paginazione ed errori {/* #list-mode-pagination-and-errors */}

| Sezione o tag | Descrizione |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Contenuto mentre il livello renderizza un elenco di articoli; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` viene renderizzato in modalità dettaglio articolo |
| `[404]…[/404]` | Contenuto del blocco di errore quando è stato rilevato un 404; `[404_ELSE]…[/404_ELSE]` viene renderizzato quando non viene renderizzato alcun contenuto |
| `{CP_PAGINATE}` | Numeri di pagina della paginazione dei content part |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | URL della pagina precedente e successiva |
| `[CP_PAGINATE_MENU]` | Menu dei titoli dei content part paginati |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Racchiude l'elenco di paginazione |

## Commenti, iniezione nell'head e blocchi di lingua {/* #comments-head-injection-and-language-blocks */}

`[comment]…[/comment]` rimuove il proprio contenuto al caricamento del template. Usalo per le note del template.

I commenti di iniezione nell'head inseriscono script e fogli di stile nell'head della pagina:

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

Un percorso `.js` o `.css` viene emesso così come scritto. Usa `{TEMPLATE}` o un percorso relativo alla radice per i file di script e fogli di stile; un nome `.css` semplice si risolve sotto `template/inc_css/`. Un valore JS che contiene `;`, `//` o `/*` è trattato come codice inline ed emesso una volta per codice univoco; anteponi `ready`, `domready` o `onload` (seguiti da spazio o `:`) per unirlo al blocco DOM-ready. Qualsiasi altro valore JS è trattato come nome di plugin da `template/lib/jquery/plugin/`. Il CSS senza l'estensione `.css` diventa un blocco di style inline.

Con l'analisi della lingua del frontend abilitata, `[LANG:de]…[/LANG:de]` e il legacy `[de]…[/de]` mantengono il contenuto per la lingua attiva del frontend. Il token `@@Text@@` si risolve nelle tabelle di traduzione quando l'analisi dei token di traduzione è abilitata.

## Tag deprecati {/* #deprecated-tags */}

Tag come `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` e `{GT:…}` vengono renderizzati solo quando il supporto ai tag deprecati è abilitato.

## Vedi anche {/* #see-also */}

- [Tag di sostituzione](../replacement-tags/01-overview.md)
- [Sistema di template](../templates/01-template-system.md)
- [Editor di template](../template-editor/01-template-editor.md)
- [Layout pagina](../templates/02-layout-templates.md)
