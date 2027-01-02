---
title: Tag di sito e server
description: Risolve URL dell'installazione, percorsi dei template, valori della richiesta e output degli helper per le immagini.
sidebar_position: 3
---

# Tag di sito e server

Questi tag rappresentano percorsi e valori della richiesta a livello di installazione. Funzionano ovunque venga eseguito il passaggio di sostituzione — template di layout, template dei content part e codice di header/footer di amministrazione.

## Sintassi {/* #syntax */}

```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

Sono tutti tag semplici senza parametri.

## Tag {/* #tags */}

| Tag | Si risolve in | Descrizione |
| --- | ----------- | ----------- |
| `{SITE}` | URL dell'installazione | URL assoluto dell'installazione, consapevole del protocollo. Vedi [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | percorso dei template | Percorso URL della directory dei template corrente, ad esempio `template/`. |
| `{PHPWCMS_URL}` | URL dell'installazione | Stesso valore di `{SITE}`; vedi [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | percorso dei template | Stesso valore di `{TEMPLATE}`. |
| `{IP}` | IP del visitatore | IP del client, anonimizzato in modalità GDPR. Vedi [Modalità GDPR](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | percorso di ridimensionamento immagini | `img/cmsimage.php` oppure, con la riscrittura URL abilitata, `im`. |
| `{LAZY_LOADING}` | stringa dell'attributo loading | `loading="…" decoding="async"` dal valore di configurazione `lazy_loading` (`lazy`, `eager` o `auto`, predefinito `lazy`); vuoto quando disabilitato. I content part lo aggiungono ai propri tag `img`. |
| `{RSSIMG}` | markup dell'icona RSS | Valore del valore predefinito del template dell'immagine RSS, un'icona feed SVG inline. |

`{RSSIMG}` appartiene al [gruppo RSS](10-rss.md) ed è elencato qui solo per completezza.

## Esempi {/* #examples */}

`{SITE}` e `{TEMPLATE}` vengono sostituiti due volte in modo che sia la pagina finale sia il livello di markup del testo li vedano:

- Nel passaggio di sostituzione principale, prima del rendering della navigazione.
- Nel livello di markup del testo dopo l'analisi del testo dei content part, così anche un `{SITE}` nel testo dell'articolo viene risolto.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` viene eseguito in un unico passaggio alla fine della cascata di sostituzione, perché i content part lo incorporano nei tag immagine durante il rendering.

## PHPWCMS_URL {/* #phpwcms_url */}

`{SITE}` e `{PHPWCMS_URL}` portano lo stesso valore, ma vengono eseguiti in fasi diverse:

| Tag | Usato in | Eseguito per |
| --- | ------- | -------- |
| `{SITE}` | output della pagina e livello di markup del testo | ogni richiesta del frontend |
| `{PHPWCMS_URL}` | passaggio globale di sostituzione | testo delle email della newsletter e output di verifica del frontend |

Usa `{PHPWCMS_URL}` nei template forniti sia al browser sia nel testo delle email, ad esempio un template di conferma della newsletter. Altrimenti usa `{SITE}`.

## Modalità GDPR {/* #gdpr-mode */}

Con la modalità GDPR abilitata nel file di configurazione, `{IP}` restituisce un indirizzo anonimizzato — la seconda metà dell'indirizzo viene azzerata (stile IPv4 `76.97.0.0`) — invece dell'indirizzo grezzo del client. Il tag si risolve solo all'interno del passaggio globale di sostituzione, quindi è disponibile nel testo delle email della newsletter e nella verifica del frontend, non nell'output principale della pagina.

## Tag non presenti in 2.x {/* #tags-not-present-in-2x */}

Versioni precedenti e documentazione di terze parti elencano tag di sito aggiuntivi che non esistono più. Non usarli; la tabella mostra cosa li ha sostituiti:

| Tag rimosso | Sostituzione |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | testo semplice del template; i nomi dei livelli provengono dalla struttura, la navigazione da [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | non disponibile come tag di sostituzione |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | non gestiti; usa i condizionali del dispositivo `<!--if:…-->` o uno script render del frontend |
| `{PHPWCMS_DOMAIN}` | non gestito |

## Vedi anche {/* #see-also */}

- [Tag meta e head](07-meta.md)
- [Funzioni di login](09-login-functions.md)
- [RSS](10-rss.md)
- [Tag di funzioni e varie](11-functions-misc.md)
