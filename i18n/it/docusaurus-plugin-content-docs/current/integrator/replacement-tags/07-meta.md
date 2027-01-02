---
title: Tag meta e head
description: Spiega come phpwcms compila titolo della pagina, descrizione, parole chiave, link canonici, Open Graph e altri valori dell'head.
sidebar_position: 7
---

# Tag meta e head

phpwcms costruisce automaticamente l'head del documento: doctype e lingua del documento, content type, base href, titolo della pagina, descrizione, parole chiave, link canonico e meta di condivisione social. Puoi aggiungere voci con le voci head registrate da uno script render del frontend oppure con codice personalizzato nei campi head di un template.

## Sintassi {/* #syntax */}

```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` è l'unico tag di sostituzione in questo gruppo. Gli altri valori dell'head sono prodotti dall'articolo, dal livello e dalle impostazioni di configurazione descritti sotto.

## Lingua del documento {/* #document-language */}

L'attributo `lang` dell'elemento `html` proviene dall'impostazione della lingua del doctype. Il segnaposto `{DOCTYPE_LANG}` si trova nella stringa del template del doctype e riceve il codice di due lettere della lingua del frontend (ad esempio `en`, `de`). Con `use_content_lang` abilitato, la lingua di un livello della struttura sovrascrive il valore predefinito, così un sottoalbero tradotto serve un attributo `lang` corrispondente. Lo stesso valore alimenta `og:locale` e i [tag di data](08-date-time.md) localizzati.

I doctype XHTML (modalità 1 e 2) emettono anche `xml:lang`; le forme HTML 4.01 e HTML5 emettono solo `lang`.

## Titolo della pagina {/* #page-title */}

phpwcms scrive il titolo della pagina nell'elemento `title`. Il valore si costruisce da tre parti — titolo del layout, nome del livello della struttura e titolo dell'articolo — unite nell'ordine configurato da `layout_title_order` (predefinito `0`: titolo del layout, livello, articolo), separate da `layout_title_spacer` (predefinito ` | `). Gli ordini da `1` a `14` producono altre combinazioni fino a una singola parte; le parti vuote vengono escluse e i duplicati vengono fusi.

Un titolo personalizzato prevale su quello composto: il titolo della pagina dell'articolo per l'articolo, il titolo della pagina del livello per il livello. Le coppie di tag di sostituzione nel titolo della pagina vengono ripulite prima dell'output — le coppie `{TAG}…{/TAG}` sono sostituite dal loro contenuto interno — così tag estranei non trapelano mai nel titolo.

| Fonte | Priorità |
| ------ | -------- |
| Campo titolo della pagina dell'articolo | 1 — vista di dettaglio dell'articolo |
| Campo titolo della pagina del livello | 2 — vista del livello e modalità elenco |
| Titolo composto da layout, livello e articolo | 3 — ripiego |

## Descrizione e parole chiave {/* #description-and-keywords */}

| Valore | Fonte | Comportamento |
| ----- | ------ | -------- |
| `description` | Campo Description dell'articolo mostrato | Aggiunto quando l'articolo ne definisce una; alimenta `og:description`. |
| `description` | Testo informativo del livello corrente | Ripiego quando la pagina non ha ancora una descrizione e il livello contiene un testo informativo. |
| `keywords` | Parole chiave dell'articolo più parole chiave del livello | Unite, parole chiave di classe `*CSS-…*` filtrate, aggiunte come un solo meta `keywords` quando non ne era stato definito alcuno. |

Descrizione e parole chiave automatiche vengono aggiunte al blocco head personalizzato solo quando prima non è stato impostato alcun meta `description` o `keywords` — un template o uno script render del frontend può impostare prima la stessa voce per mantenere il proprio valore.

Robots: quando i meta dell'articolo definiscono `noindex` o `nofollow`, phpwcms emette un elemento meta `robots` e l'intestazione HTTP `X-Robots-Tag` corrispondente.

## Link canonico {/* #canonical-link */}

Il link canonico si risolve in questo ordine:

| Fonte | Campo o impostazione | Comportamento |
| ------ | ---------------- | -------- |
| Canonical personalizzato dell'articolo | Campo canonical dell'articolo | Sostituisce qualsiasi altro canonical. |
| Canonical personalizzato del livello | Campo canonical del livello | I valori relativi si risolvono rispetto all'URL dell'installazione; un valore che inizia con `{SITE}` viene prima espanso nell'URL dell'installazione. |
| Canonical automatico | predefinito, a meno che `canonical_off` | Punta all'alias dell'articolo oppure all'alias del livello quando il livello mostra esattamente un articolo. |
| Disattivato | Impostazione `canonical_off` | Nessun link canonico. |

Con `force301_2struct` abilitato, il canonical automatico diventa un vero reindirizzamento 301 all'alias del livello dove il reindirizzamento è consentito. Un livello può escludersi dal reindirizzamento, e le richieste POST e le viste paginate dai content part mantengono il proprio URL. Il reindirizzamento del livello al proprio alias viene eseguito prima per i semplici URL di livello (`force301_2struct`) e per gli URL di articolo con alias (`force301_id2alias`).

## Open Graph e condivisione social {/* #open-graph-and-social-sharing */}

Quando il rendering dei link social è abilitato e la pagina consente la condivisione (per livello o articolo), il renderer aggiunge:

| Meta | Valore |
| ---- | ----- |
| `og:type` | `website` nelle pagine di livello, `article` nelle pagine di articolo. |
| `og:title` | Titolo Open Graph sanitizzato — titolo dell'articolo, nome del livello o titolo del layout, con coppie `{TAG}…{/TAG}` ripulite. |
| `og:url` | URL della pagina senza i valori GET `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` e `subscribe`. |
| `og:site_name` | Titolo del layout quando impostato. |
| `og:locale` | Locale impostato da uno script frontend, altrimenti il locale canonico di `{DOCTYPE_LANG}` con la lingua predefinita e `en` come ripieghi. |
| `og:description` | Descrizione dell'articolo quando impostata. |
| `og:image` | Immagine di shop, news o articolo nella dimensione dell'immagine Open Graph configurata (predefinita `1200x630x0`; `1200x630x1` viene usata solo quando l'impostazione è vuota), altrimenti l'immagine Open Graph predefinita quando presente. |

Twitter e X Cards: `twitter:card` è per impostazione predefinita `summary_large_image` quando la pagina ha un'immagine, altrimenti `summary`. Un commento di template `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` o `<!--TWITTER:app-->` lo sovrascrive, come anche il valore `twitter:card` impostato da uno script frontend. `twitter:site` proviene dal valore del sito Twitter configurato; `twitter:creator` proviene dal nome dell'autore dell'articolo quando inizia con `@`.

## Meta generator {/* #generator-meta */}

L'elemento meta `generator` e l'intestazione `X-phpwcms-Release` vengono renderizzati a meno che il generator non sia disabilitato nella configurazione o l'installazione funzioni in modalità whitelabel.

## Base href e viewport {/* #base-href-and-viewport */}

phpwcms aggiunge un elemento base quando `base_href` è impostato (`true` usa l'URL dell'installazione; un percorso usa quel percorso) e un meta `viewport` dall'impostazione `viewport`. Il passaggio del doctype scrive anche il meta content type dal charset dell'installazione, oppure la forma breve HTML5 `<meta charset="…">` in modalità doctype 3 (`<!DOCTYPE html>`).

## Aggiungere meta dagli script {/* #adding-meta-from-scripts */}

Gli script render del frontend registrano voci head aggiuntive con `set_meta($name, $content, $type, $return, $allow_multiple)`:

| Valore | Predefinito | Descrizione |
| ----- | ------- | ----------- |
| Nome o proprietà | — | Nome meta (`description`) o proprietà (`og:image`). |
| Contenuto | — | Valore, con escaping HTML in output. |
| Tipo di attributo | `name` | `name`, `property`, `itemprop`, `http-equiv` o qualsiasi nome di attributo. |
| Restituisci markup | disattivato | Attivato, restituisce la stringa meta creata invece di registrarla nel codice head. |
| Consenti più voci | disattivato | Attivato, aggiunge invece di sovrascrivere — usato per più valori `og:image`. |

## Esempi {/* #examples */}

```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Le voci head personalizzate vengono inserite come scritte e non passano attraverso il passaggio di sostituzione. Scrivi un URL completo per una voce `og:image`, ad esempio `https://example.com/images/share.png`; un tag `{SITE}` nel codice head resta letterale.

:::note
- `{DOCTYPE_LANG}` seleziona anche nomi localizzati di mesi e giorni nei [tag di data](08-date-time.md).
- `{SITE}` in un valore canonico si espande nell'URL dell'installazione; vedi [tag di sito e server](03-site.md).
- Un valore che inizia con `{SITE}` in un URL del modulo di login si espande allo stesso modo; vedi [funzioni di login](09-login-functions.md).
:::

## Vedi anche {/* #see-also */}

- [Tag di sito e server](03-site.md)
- [Tag di articolo](05-article.md)
- [Data e ora](08-date-time.md)
- [Funzioni di login](09-login-functions.md)
