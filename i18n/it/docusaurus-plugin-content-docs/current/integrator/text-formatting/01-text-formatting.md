---
title: Formattazione del testo
description: Formatta il testo con regole di testo semplice, MarkDown, Textile, BBCode, modalità di rendering dei campi personalizzati, blocchi di lingua e token di traduzione.
sidebar_position: 1
---

# Formattazione del testo

phpwcms formatta il testo con regole di testo semplice, MarkDown o Textile. Il testo semplice supporta i tag BBCode di base. I campi personalizzati scelgono la propria modalità di rendering e l'analisi delle lingue gestisce il testo multilingue.

![Editor del content part Plain text nel backend di phpwcms](/img/manual/it/text-formatting/01-plaintext-editor.webp)

## Content part Plain text {/* #plain-text-content-part */}

1. Aggiungi un content part **Testo semplice** a un articolo.
2. Seleziona un template di content part oppure lascialo vuoto per usare il valore predefinito del set.
3. Seleziona una delle opzioni di formato: **Testo semplice**, **MarkDown** o **Textile**.
4. Inserisci il testo nell'editor.
5. Salva il content part.

La modalità di sintassi dell'editor segue il formato selezionato: testo semplice, Markdown o Textile.

| Formato | Risultato |
| --- | --- |
| **Testo semplice** | Applica l'escaping HTML, converte le interruzioni di riga singole in `<br />`, crea paragrafi dalle righe vuote e renderizza il BBCode di base |
| **MarkDown** | Converte il markup Markdown in HTML |
| **Textile** | Converte il markup Textile in HTML |

Anche il content part **Elenco puntato** annidato (CP 100) formatta le proprie voci come testo semplice. Il content part **Elenco puntato** piatto gestito da template (CP 4, anch'esso etichettato List) applica il template selezionato e applica l'escaping HTML solo alle voci; non renderizza il BBCode.

## BBCode di base nel testo semplice {/* #basic-bbcode-in-plain-text */}

Il testo semplice e le voci annidate di **Elenco puntato** (CP 100) renderizzano questi tag BBCode:

| Tag | Risultato |
| --- | --- |
| `[b]…[/b]` | Testo in grassetto |
| `[strong]…[/strong]` | Testo forte |
| `[i]…[/i]` | Testo in corsivo |
| `[em]…[/em]` | Enfasi |
| `[u]…[/u]` | Testo sottolineato |
| `[s]…[/s]` | Testo barrato |
| `[p]…[/p]` | Paragrafo |
| `[br]` | Interruzione di riga |
| `[nowrap]` | Impedisce il ritorno a capo |

Esempio:

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

I tag BBCode funzionano senza MarkDown o Textile. In modalità MarkDown o Textile il formatter selezionato gestisce l'output.

## Elenchi annidati {/* #nested-lists */}

Il content part **Elenco puntato** costruisce un elenco annidato da testo semplice. Seleziona il tipo di elenco `<ul>`, `<ol>` o `<dl>`, poi inserisci una voce per riga. Le tilde iniziali impostano la profondità di annidamento.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| Tipo di elenco | Risultato |
| --- | --- |
| **Unordered list** | `<ul>` con un `<li>` per riga |
| **Numbered list** | `<ol>` con un `<li>` per riga |
| **Definition list** | `<dl>` con una barra che separa termine e descrizione |

Le voci accettano i tag BBCode di base. In un elenco di definizioni, scrivi `Term|Description` su una riga.

## Content part HTML WYSIWYG {/* #wysiwyg-html-content-part */}

Il content part **WYSIWYG HTML** modifica testo formattato nell'editor configurato e memorizza l'HTML risultante come inserito. Il template selezionato controlla il markup attorno al testo e può aggiungere campi personalizzati. I campi personalizzati sono definiti nella configurazione del template e associati a un template di content part.

## Modalità di rendering dei campi personalizzati {/* #custom-field-render-modes */}

I campi personalizzati nei content part HTML WYSIWYG, Tabs, Images `<div>`, Images special e Custom CP accettano una modalità di rendering. La modalità di rendering decide come il valore memorizzato compare nel frontend.

| Modalità di rendering | Output |
| --- | --- |
| `html` | Markup memorizzato così come scritto |
| `markdown` | Valore memorizzato convertito da Markdown |
| `plain` | Valore memorizzato con escaping come testo semplice e interruzioni di riga convertite |
| `wysiwyg` | Modificato in un editor di testo formattato nel backend e prodotto come memorizzato |

HTML WYSIWYG, Images `<div>` e Images special supportano `html`, `markdown`, `plain` e `wysiwyg`. Tabs supporta `html`, `markdown` e `plain`, senza `wysiwyg`. Custom CP supporta `markdown`, `plain`, `html` e `wysiwyg`.

Una definizione di campo imposta la modalità di rendering, ad esempio su un campo textarea. I campi senza modalità di rendering producono il proprio valore con escaping HTML e interruzioni di riga convertite. I campi opzione e select stampano il valore/chiave selezionato e compilano i blocchi condizionali specifici dell'opzione.

| Tipo di campo | Comportamento |
| --- | --- |
| Booleano | Attiva o disattiva il blocco condizionale |
| Integer, float | Stampa il numero |
| Textarea | Usa la modalità di rendering |
| Option, select | Stampa il valore/chiave selezionato e compila il blocco per l'opzione selezionata |

## Campi di testo Custom CP {/* #custom-cp-text-fields */}

Il content part **Custom CP** renderizza i valori dei campi tramite un file template. I campi textarea rispettano le modalità di rendering `markdown`, `plain`, `html` e `wysiwyg`. Gli altri tipi di campo producono il proprio valore sanitizzato:

| Tipo di campo | Output |
| --- | --- |
| Text | Testo con escaping HTML |
| Color, date, URL | Testo con escaping HTML |
| WYSIWYG o textarea HTML | Markup così come memorizzato |
| File, image | Link di download o URL dell'immagine in cache |

Usa un campo textarea con una modalità di rendering quando gli editori devono scrivere testo formattato all'interno di un content part strutturato.

## Analisi della lingua del backend {/* #backend-language-parsing */}

L'impostazione `be_lang_parse` in **Sistema** → **Configurazione**, gruppo **Lingua e codifica**, seleziona come vengono analizzati i blocchi di lingua del backend:

| Valore | Significato |
| --- | --- |
| `false` | L'analisi dei blocchi di lingua del backend è disattivata; questo è il valore predefinito |
| `BBCode` | Analisi dei blocchi di lingua del backend con markup di lingua in stile BBCode |
| `BraceCode` | Analisi dei blocchi di lingua del backend con markup di lingua in stile graffe |

Nel codice attuale di phpwcms 2.x l'impostazione viene memorizzata e mostrata in **Configurazione**, ma nessun renderer di testo del backend la legge; il valore predefinito `false` mantiene disattivata l'analisi dei blocchi di lingua del backend. Lasciala a `false` a meno che tu non esegua codice che legge l'impostazione.

## Vedi anche {/* #see-also */}

- [Content part Plain text](../../editor/content-parts/00-plaintext.md)
- [Content part HTML WYSIWYG](../../editor/content-parts/03-wysiwyg-html.md)
- [Content part List](../../editor/content-parts/05-list.md)
- [Tag di funzioni e varie](../replacement-tags/11-functions-misc.md)
