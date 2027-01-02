---
title: Tag di funzioni e varie
description: Raccoglie elenchi di articoli, link correlati e per parola chiave, inclusione URL esterna, breadcrumb, navigazione, ricerca, blocchi di lingua e altri tag a livello di pagina.
sidebar_position: 11
---

# Tag di funzioni e varie

Questa pagina raccoglie i tag di sostituzione fuori dai gruppi con pagine dedicate. Vengono tutti eseguiti nella cascata finale, dopo [SHOW_CONTENT](04-show-content.md) e la navigazione.

## NEW e RELATED {/* #new-and-related */}

### `{NEW:max[:category]}` {/* #newmaxcategory */}

Elenca gli articoli più recenti dell'installazione o di una categoria.

| # | Parametro | Predefinito | Descrizione |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Numero massimo di link; `0` elenca senza limite. |
| 2 | `category` | *(vuoto)* | ID del livello della struttura a cui limitare l'elenco. |

L'output proviene dai valori predefiniti del template `news`: contenitore `before` (`<div class="news">`) e `after`, per link `link_before` (`<p>`) e `link_after` (`</p>`), `link_symbol`, `link_target` facoltativi, titolo tagliato a `link_length` con `cut_title_add` e — quando `date_format` è impostato — un prefisso di data racchiuso da `date_before` e `date_after` (`<span class="datelink">…</span>`, separatore ` - `). L'ordinamento segue l'impostazione `sort_by` di `news`: `cdate` (creazione), `ldate` (data live), `kdate` (data kill), altrimenti data di modifica. Gli articoli senza link di approfondimento vengono saltati; gli articoli reindirizzati collegano alla loro destinazione di reindirizzamento.

### `{RELATED:max}` e `{RELATED:max:keywords}` {/* #relatedmax-and-relatedmaxkeywords */}

Elenca gli articoli il cui campo parole chiave corrisponde.

| # | Parametro | Predefinito | Descrizione |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Numero massimo di link; `0` senza limite. |
| 2 | `keywords` | parole chiave dell'articolo corrente | Elenco separato da virgole; `ALLKEYWORDS` si espande nella raccolta di parole chiave della pagina; un `-` iniziale esclude una parola chiave; le parole chiave più corte di 3 caratteri vengono scartate. |

La corrispondenza è `LIKE %KEY%` su ogni parola chiave; si applicano modalità visibile, eliminazione e finestra live/kill, e l'articolo corrente viene escluso. L'output usa i valori predefiniti del template `related`: contenitore, prefisso e suffisso del link, simbolo, target, taglio del titolo — analoghi a `{NEW}`. L'ordinamento segue l'impostazione `sort_by` di `related`: `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, predefinito data di modifica decrescente.

## `{KEYWORD:keyword[,keyword]}` {/* #keywordkeywordkeyword */}

Trova gli articoli il cui campo parole chiave contiene marcatori `*keyword*` e restituisce un link. Un articolo corrispondente viene renderizzato come singolo link con l'elenco delle parole chiave come testo del link. Più corrispondenze renderizzano la parola chiave come testo semplice seguita da una coppia di parentesi quadre con link numerati separati da barre verticali: `Keyword [1|2]`. Nessuna corrispondenza renderizza le parole chiave come testo. L'output si racchiude con i valori predefiniti del template `keyword_before` e `keyword_after` di `article`.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` e `{BROWSE:PREV:text:flag}` {/* #browseuptext-browsenexttextflag-and-browseprevtextflag */}

| Tag | Comportamento | Flag |
| --- | -------- | ---- |
| `{BROWSE:UP:text}` | Link al livello della struttura superiore. | — |
| `{BROWSE:NEXT:text:flag}` | Link all'articolo successivo del livello corrente. | `1` prosegue nei sottolivelli e poi al livello successivo della stessa profondità del genitore. |
| `{BROWSE:PREV:text:flag}` | Link all'articolo precedente del livello corrente. | Stesso comportamento di continuazione. |

Il parametro `text` è il testo del link (`UP`, `NEXT`, `PREV` quando vuoto). Quando non esiste una destinazione il testo viene renderizzato come testo semplice; con una destinazione diventa un elemento `a`. I livelli nascosti senza alias usano URL con ID di livello.

## `{URL:address [CACHE=seconds]}` {/* #urladdress-cacheseconds */}

Le parti `address` e `CACHE=seconds` sono separate da uno spazio. Include una pagina HTML esterna — ma solo la parte tra il tag `body` e il tag di chiusura `body`. Gli attributi relativi `href`, `src` e `action` diventano assoluti. Il markup viene filtrato con una allowlist che rimuove script, stili, gestori di eventi, elementi sconosciuti e URL non sicuri, antepone `ext-` a tutti i valori `id` così non possono sovrascrivere gli ID del layout e consente `target` (`_blank`, `_self`, `_parent`, `_top`). Altri attributi come `data-*` vengono eliminati, il charset viene convertito nel charset dell'installazione e i marcatori PHP vengono sottoposti a escaping HTML prima dell'inserimento.

```
{URL:https://example.com/news.html CACHE=3600}
```

Con `CACHE=seconds` il contenuto viene memorizzato nella cartella di archiviazione temporanea e riutilizzato fino alla scadenza del timeout. Il caricamento remoto non scrive contenuto quando la richiesta fallisce. Non confonderlo con il campo URL semplice all'interno dei template dei content part di download.

## `{BREADCRUMB}` {/* #breadcrumb */}

Renderizza il percorso dei livelli della struttura dal livello corrente fino alla radice.

| # | Parametro | Predefinito | Descrizione |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | ID del livello dove si ferma il percorso (incluso). Un valore negativo non si ferma mai e arriva alla radice. |
| 2 | `category only` | `0` | `1` omette il titolo dell'articolo — senza di esso, le pagine di articolo nominano l'articolo dopo il percorso. |

Output: nomi dei livelli nell'ordine del percorso. Anche la posizione corrente è collegata, con la classe `breadcrumb-active`, a meno che l'impostazione del breadcrumb del livello disabiliti i link; le regole dei livelli nascosti e l'impostazione del breadcrumb di ogni livello decidono se un livello compare e se è collegato. La parte attiva porta prefisso e suffisso attivi del breadcrumb (predefiniti `<strong aria-current="page">`), le voci non collegate si racchiudono con prefisso e suffisso no-link del breadcrumb e le parti sono separate dal valore predefinito del template dello spaziatore del breadcrumb (predefinito ` <span class="breadcrumb-spacer">&gt;</span> `).

## Segnaposto del modulo di ricerca {/* #search-form-placeholders */}

Il modulo del content part Search usa segnaposto offuscati che la cascata riscrive in fase avanzata:

| Segnaposto | Sostituito da |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — il nome reale dell'input. |
| `###search_input_value###` | Parole cercate correnti dalla richiesta, l'attributo value dell'input. |
| `###search_input_action:<article id>###` | URL dell'articolo che contiene il content part Search; si risolve solo mentre quell'articolo esiste ed è attivo. |

L'evidenziazione dei risultati di ricerca funziona con i marcatori `<!--SEARCH_HIGHLIGHT_START//-->` e `<!--SEARCH_HIGHLIGHT_END//-->` — con un parametro GET `highlight` il testo tra di essi viene racchiuso dal markup di evidenziazione configurato, altrimenti i marcatori vengono rimossi.

## Blocchi di lingua e @@Text@@ {/* #language-blocks-and-text */}

| Tag | Descrizione |
| --- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Markup di divisione per lingua, mantenuto per la lingua attiva del frontend con `lang_parse` abilitato; funziona anche la forma legacy `[xx]…[/xx]`. |
| `@@Text@@` | Sostituzione i18n, applicata quando `i18n_parse` è abilitato; i token sono memorizzati per lingua del frontend nella cartella delle lingue dei template. |

:::note
Dalla versione 2.0, un token `@@Text@@` oltre `i18n_token_max_length` caratteri o contenente caratteri di controllo viene renderizzato come testo semplice e non viene scritto nel file di lingua. Un file di lingua oltre `i18n_lang_file_max_size` smette di ricevere nuove voci.
:::

Esempio di blocco di lingua:

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` e commenti HTML inline {/* #comment-and-inline-html-comments */}

`[comment]…[/comment]` rimuove tutto ciò che sta tra i tag al caricamento del template e come primo passaggio dell'analisi del template, prima che i tag globali di sostituzione vengano eseguiti, quindi può contenere spiegazioni o nascondere markup e tag senza renderizzarli né analizzarli. I tag non distinguono maiuscole e minuscole e i blocchi annidati sono supportati; un `[comment]` non chiuso viene lasciato invariato.

```
[comment]Draft section kept out of the rendered page[/comment]
```

I template del set fornito e i template dei content part usano `[comment]<!-- … -->[/comment]` per commenti esplicativi mentre i commenti strutturali e di impostazioni restano commenti HTML; i delimitatori interni del commento mantengono l'output del template grezzo commentato se renderizzato fuori da phpwcms. I commenti HTML inline ordinari (`<!-- … -->`) vengono risolti (rimossi) dal contenuto renderizzato alla fine della cascata di sostituzione. I commenti usati per struttura o impostazioni del template vengono conservati: marcatori di sezione (`<!--NAME_START//-->` / `<!--NAME_END//-->`), commenti di iniezione nell'head (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, condizionali del dispositivo (`<!--if:…-->`, `<!--!if:…-->`), commenti condizionali IE e direttive SSI (`<!--#…-->`).

## Altri tag a livello di pagina {/* #other-page-wide-tags */}

| Tag | Descrizione |
| ----------- | ----------- |
| `{CURRENT_URL}` | URL assoluto della pagina; solo il template di layout di stampa/PDF lo applica. |
| `[PRINT]…[/PRINT]` | Link di stampa, `print=1`, classe `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | Link PDF, `print=2`, classe `link-print-pdf`; richiede l'output PDF abilitato e l'addon mPDF facoltativo, oppure l'impostazione legacy del convertitore esterno. |
| `[BACK]…[/BACK]` | Link indietro della cronologia del browser, classe `link-back`; il contenuto è il testo del link. |
| `[HTML]…[/HTML]` | Testo interno tramite codifica di entità HTML. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Testo interno tramite escaping HTML. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Mantiene il contenuto interno quando l'ID del livello corrente corrisponde; `{IF_CAT_ID}` stampa l'ID corrispondente. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Variante negata; `{IF_NOTCAT_ID}` stampa l'ID del livello corrente. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Tag di guardia del livello; `{LEVEL<n>_ID}` si risolve nell'ID del livello alla profondità `n` (radice = 0). |
| `{LAZY_LOADING}` | Attributo di caricamento differito, vedi [tag di sito](03-site.md). |
| `{RSSIMG}` | Icona RSS, vedi [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Percorso di ridimensionamento immagini, vedi [tag di sito](03-site.md). |
| `{GT:style}text{/GT}` | Deprecato: racchiude il testo in un elemento con classe `gt-style`; viene renderizzato solo con l'opzione del modulo di traduzione Google abilitata. |

## Esempi {/* #examples */}

```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- La documentazione precedente elenca più tag in questo gruppo che non hanno un handler in phpwcms 2.x: `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` e `{EMAIL_*}`. I tag immagine `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` e `{RANDOM_PNG}` esistono solo quando la modalità deprecata è abilitata.
- I campi di paginazione dell'elenco di articoli `{PREV}`, `{NEXT}` e `{NAVI}` sono descritti in [tag di articolo](05-article.md).
:::

## Vedi anche {/* #see-also */}

- [Panoramica dei tag di sostituzione](01-overview.md)
- [Tag di sito e server](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Data e ora](08-date-time.md)
