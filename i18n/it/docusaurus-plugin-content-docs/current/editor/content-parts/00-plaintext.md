---
title: Testo semplice
description: "Inserisci testo non formattato e renderizzalo con la formattazione testo semplice, Markdown o Textile."
sidebar_position: 0
---

# Testo semplice

Usa il content part **Testo semplice** per aggiungere un blocco di testo senza un editor di testo formattato. Digiti testo semplice e phpwcms lo converte in HTML formattato in base all'opzione **Formato** quando la pagina viene mostrata.

![Modulo del content part Plain text con l'opzione Format e l'area di testo](/img/manual/it/plaintext/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| Format | Seleziona come viene convertito il testo per l'output: **Testo semplice**, **MarkDown** o **Textile**. |
| Plain text | Inserisci il testo. L'editor usa un campo di input in stile codice la cui evidenziazione segue il formato selezionato. |

## Esempi di formattazione {/* #formatting-examples */}

Con **Testo semplice** come formato, un singolo a capo diventa un'interruzione di riga nella pagina e una riga vuota inizia un nuovo paragrafo. L'HTML viene sottoposto a escaping e non interpretato. Il BBCode di base è riconosciuto: `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]` e `[nowrap]`.

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

Con **MarkDown** usi la sintassi Markdown come titoli, elenchi ed enfasi. Con **Textile** usi la sintassi Textile.

## Note {/* #notes */}

:::note
Il tuo testo è memorizzato esattamente come digitato. Gli spazi iniziali e finali non vengono rimossi.
:::

:::note
Il template mostra titolo e sottotitolo del content part sopra il testo quando sono compilati. Non puoi impostarli dall'area di testo.
:::

:::note
Se un formato non è disponibile o il valore memorizzato non è valido, l'output ripiega su **Testo semplice**.
:::

:::tip
L'evidenziazione dell'editor segue il formato selezionato, così puoi individuare errori di sintassi mentre digiti.
:::

## Vedi anche {/* #see-also */}

- [HTML WYSIWYG](03-wysiwyg-html.md) per testo formattato con titoli e stili inline
- [Testo con immagine](01-text-with-image.md) per testo combinato con un'immagine
- [Codice](04-code.md) per codice sorgente che deve essere mostrato esattamente come digitato
- [Formattazione del testo](../../integrator/text-formatting/01-text-formatting.md)
