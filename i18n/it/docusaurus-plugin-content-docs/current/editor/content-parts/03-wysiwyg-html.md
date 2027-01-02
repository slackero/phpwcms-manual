---
title: "HTML WYSIWYG"
description: "Modifica testo formattato con l'editor WYSIWYG configurato e campi personalizzati facoltativi."
sidebar_position: 3
---

# HTML WYSIWYG

Usa il content part **WYSIWYG HTML** per aggiungere testo formattato con l'editor di testo formattato configurato per il tuo account. L'editor produce HTML, che phpwcms memorizza e produce come inserito; a seconda del template scelto, il modulo può mostrare campi personalizzati aggiuntivi per contenuti strutturati.

![Modulo del content part WYSIWYG HTML con l'editor di testo formattato e campi personalizzati facoltativi](/img/manual/it/wysiwyg-html/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. Modificarlo ricarica il modulo quando il template ha campi personalizzati. |
| HTML text | Inserisci il contenuto principale con l'editor di testo formattato configurato. |
| Custom fields | Campi facoltativi definiti dal template, come campi di testo, aree di testo, elenchi a discesa, caselle di controllo o campi numerici. Le loro etichette e opzioni provengono dal template. |

## Campi personalizzati {/* #custom-fields */}

- Un campo personalizzato può essere una singola riga di testo, un'area di testo su più righe, una selezione da un elenco, un numero o un interruttore sì/no.
- Il template definisce quali campi personalizzati compaiono nel modulo e come ogni valore viene mostrato nella pagina.
- Un campo personalizzato ad area di testo può usare il tuo editor di testo formattato o restare testo semplice, a seconda del template.
- Un campo personalizzato può essere mostrato come testo semplice, Markdown, HTML o con l'editor di testo formattato.
- I valori in un campo di selezione provengono da un elenco fisso definito dal template.

## Note {/* #notes */}

:::note
L'editor che vedi dipende dall'impostazione del tuo utente del backend: TinyMCE, CKEditor o un campo di input di testo semplice.
:::

:::note
Al salvataggio viene rimosso il markup finale vuoto dell'editor. I tag vuoti che contengono una classe, un ID o uno stile vengono conservati, così icone e spaziatori sopravvivono.
:::

:::note
I campi personalizzati compaiono solo quando un template li definisce per questo content part.
:::

:::note
Se cambi template, i valori personalizzati inseriti restano nel modulo come campi nascosti quando la loro definizione passa a un altro template.
:::

:::note
Il contenuto del tuo editor è memorizzato come inserito, comprese le interruzioni di riga.
:::

:::note
Titolo e sottotitolo del content part compaiono sopra il testo quando il template li mostra.
:::

:::note
Se un campo personalizzato è un campo di selezione, le sue opzioni sono fissate dal template. Puoi scegliere solo dall'elenco mostrato.
:::

:::note
Se un campo personalizzato ha un valore predefinito, il modulo mostra quel valore finché non lo modifichi.
:::

:::note
L'altezza dell'editor è fissa e il testo più lungo scorre all'interno dell'area dell'editor.
:::

:::tip
Puoi lasciare vuoti i campi personalizzati facoltativi. Il template decide se e come viene mostrato un campo vuoto.
:::

:::tip
Puoi incollare contenuto formattato da altri programmi. Controlla il risultato, perché l'editor può mantenere o eliminare parte della formattazione.
:::

## Vedi anche {/* #see-also */}

- [HTML](02-html.md) per markup non elaborato
- [Testo semplice](00-plaintext.md) per testo non formattato
- [Testo con immagine](01-text-with-image.md) per testo con un'immagine
- [Profilo](../profile/01-profile.md) per l'impostazione dell'editor del tuo utente del backend
