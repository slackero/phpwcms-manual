---
title: Tag di sostituzione
description: Spiega cosa sono i tag di sostituzione, dove funzionano e come sono organizzati i gruppi di tag.
sidebar_position: 1
---

# Tag di sostituzione

I tag di sostituzione sono marcatori `{NAME}` o `{NAME:parameter}` che phpwcms risolve in HTML, testo o valori generati. Sono il livello dello sviluppatore di template tra contenuto grezzo e pagina finita. phpwcms li risolve in fase avanzata della richiesta, dopo il rendering di ogni content part, così un tag inserito ovunque in un template — o incollato in un campo di contenuto — riceve lo stesso trattamento.

## Dove funzionano i tag di sostituzione {/* #where-replacement-tags-work */}

Tutto ciò che il renderer produce finisce in un'unica stringa di pagina assemblata, e il passaggio di sostituzione viene eseguito su quella stringa. I tag funzionano quindi ovunque tu possa scrivere testo di template:

- **Template di layout** — lo scheletro della pagina gestito nel pannello di amministrazione.
- **Template dei content part** — template nel set di template attivo, template personalizzati e valori predefiniti forniti.
- **Codice di header e footer di amministrazione di un template** — i campi dei blocchi `HEADER` e `FOOTER` memorizzati nel record del template.
- **Blocchi personalizzati** — blocchi aggiuntivi definiti da un template di layout.
- **Campi di livelli della struttura e articoli** — ad esempio parole chiave del livello o un valore canonico personalizzato.

I tag di blocco del layout come `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` e `{FOOTER}` vengono riempiti direttamente dalla pila dell'articolo renderizzata prima del passaggio di sostituzione. Vedi i [tag di layout](../layout-tags/index.md) per questi.

## Sintassi {/* #syntax */}

| Forma | Scopo |
| ---- | ------- |
| `{NAME}` | Tag semplice senza parametri. |
| `{NAME:parameter}` | Tag con un parametro. |
| `{NAME:a,b,c}` | Tag con parametri separati da virgole; lascia vuoti i parametri finali (`,,`) quando li salti. |
| `[NAME]…[/NAME]` | Sezione che mantiene il proprio contenuto quando esiste un valore o una condizione. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Sezione che mantiene il proprio contenuto quando il valore o la condizione non esiste. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Marcatori di sezione di commento; il contenuto interno viene conservato o rimosso in blocco. |
| `[comment]…[/comment]` | Rimosso prima del passaggio di sostituzione; usalo per spiegazioni o per nascondere markup. |

I parametri sono separati da virgole a meno che un tag non documenti un separatore diverso. Non racchiudere nomi di classe o valori tra graffe. I nomi dei tag distinguono maiuscole e minuscole: scrivi `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` e `{SHOW_CONTENT:…}` esattamente come mostrato. I blocchi di template renderizzati dal motore dei template dei content part, come `[IMAGE]…[/IMAGE]`, e il tag `{URL:…}` corrispondono indipendentemente da maiuscole e minuscole; tutti gli altri tag e blocchi, compresi `{SOCIAL_SHARE}` e `[PRINT]`, distinguono maiuscole e minuscole.

## Ordine di elaborazione {/* #processing-order */}

phpwcms renderizza tutti i content part dell'articolo corrente (o l'elenco di articoli del livello), assembla il layout e poi risolve la pagina in questo ordine:

1. Blocchi `[404]…[/404]` e `[404_ELSE]…[/404_ELSE]`.
2. Rendering del layout o layout di stampa; `{CONTENT}` viene sostituito dal contenuto renderizzato, `{CURRENT_URL}` in modalità stampa.
3. Blocchi personalizzati: `{KEY}` riempito dal valore del blocco, racchiuso da `[KEY]…[/KEY]` e `[KEY_ELSE]…[/KEY_ELSE]`.
4. Rimozione dei blocchi `[comment]…[/comment]`.
5. Marcatori delle schede dei content part.
6. Sezioni `[IF_LIST_MODE]` e `[ELSE_LIST_MODE]`.
7. Condizionali del dispositivo `<!--if:…-->…<!--/if-->` (primo passaggio).
8. `{CURRENT_ARTICLEID}` e `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` con `{LEVEL<n>_ID}`.
10. Sezioni `[IF_CAT:id,id]` e `[IF_NOTCAT:…]` con `{IF_CAT_ID}` e `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` e `{TEMPLATE}`; poi i tag PHP inline quando il PHP inline è abilitato.
13. `{BREADCRUMB…}`, poi `{NAV_LIST_UL:…}`, poi i tag di navigazione deprecati quando la modalità deprecata è impostata.
14. Tag fissi di data e ora: `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Segnaposto del modulo di ricerca `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. Il livello di markup del testo — BBCode, Markdown e formattazione di input simile — più tutte le coppie globali di sostituzione registrate. L'opzione di configurazione `parse_html_mode` decide se questo viene eseguito qui (vuoto o `before`, il valore predefinito), più tardi (`after`) o due volte (`before+after`).
18. Script render frontend e render frontend dei moduli; gli script possono aggiungere qui le proprie coppie globali di sostituzione.
19. Condizionali del dispositivo (passaggio finale), di nuovo PHP inline, `{LAZY_LOADING}`.
20. Meta automatici `description` e `keywords`, Open Graph e Twitter Cards, e meta `generator`.
21. Link `[PRINT]` e `[PRINT_PDF]`, poi `{AUTHOR}`, la famiglia `{DATE:…}` e `{CATEGORY}`.
22. `{SOCIAL_SHARE…}` e commenti di iniezione nell'head per JS e CSS.
23. Paginazione dei content part: `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` e `[CP_PAGINATE_MENU]`.
24. Sezioni `LOGGED_IN` e `LOGGED_OUT`, conversione `[HTML]` e `[HTML_SPECIAL]`.
25. Consenso ai cookie, codici di tracciamento, riscrittura URL alias, blocchi di lingua `[LANG:xx]` e token `@@Text@@`.
26. Pulizia finale `[comment]…[/comment]` e rimozione dei commenti HTML inline ordinari.
27. Assemblaggio del documento: doctype con `{DOCTYPE_LANG}`, base href, `title`, file CSS, codice head personalizzato, tag body e JS del body.

I tag fissi `{DATE_*}` e `{TIME_*}` e la famiglia parametrica `{DATE:…}` vengono eseguiti sull'intera pagina, quindi i tag di data si risolvono ovunque — layout, header e footer e output dei content part allo stesso modo.

## Tag di sostituzione personalizzati {/* #custom-replacement-tags */}

Uno script render del frontend registra i propri tag aggiungendo coppie di chiave e valore all'elenco globale di sostituzione:

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

Le coppie vengono applicate con una semplice sostituzione di stringa durante il livello di markup del testo e dopo gli script, quindi mantieni la chiave una stringa letterale con graffe. Uno script render del frontend risiede nella cartella degli script attiva e viene eseguito a ogni richiesta del frontend.

## Esempi {/* #examples */}

Tag in un template di layout:

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Guardia di sezione attorno a un valore facoltativo:

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Gruppi di tag {/* #tag-groups */}

| Pagina | Gruppo |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | Navigazione ul/li dall'albero della struttura |
| [Tag di sito e server](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | Incorpora articoli e content part |
| [Tag di articolo](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, campi del riepilogo dell'articolo |
| [Paginazione dei content part](06-cp-paginate.md) | `{CP_PAGINATE}` e tag correlati |
| [Tag meta e head](07-meta.md) | Titolo della pagina, canonical, Open Graph, `{DOCTYPE_LANG}` |
| [Data e ora](08-date-time.md) | `{DATE_*}`, `{TIME_*}`, famiglia `{DATE:…}` |
| [Funzioni di login](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, tag di login del frontend |
| [RSS](10-rss.md) | `{RSSIMG}`, link ai feed |
| [Tag di funzioni e varie](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, modulo di ricerca, blocchi di lingua, `@@Text@@` |

## Tag di sostituzione deprecati {/* #deprecated-replacement-tags */}

I seguenti tag esistono ancora ma vengono renderizzati solo quando la modalità deprecata è abilitata nel file di configurazione:

- Navigazione: `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Immagini: `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Altri due comportamenti legacy non dipendono da quell'interruttore: `{GT:…}` viene renderizzato solo quando è impostata l'opzione del modulo di traduzione Google, e gli URL legacy delle immagini ridimensionate vengono riscritti nel percorso di ridimensionamento attuale in fase di output. Non usare tag deprecati nei nuovi template.

## Vedi anche {/* #see-also */}

- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Tag di funzioni e varie](11-functions-misc.md)
- [Tag di layout](../layout-tags/01-layout-tags.md)
