---
title: "HTML"
description: "Produce un blocco HTML non elaborato modificato in un editor di codice sorgente."
sidebar_position: 2
---

# HTML

Usa il content part **HTML** per inserire il tuo markup HTML in una pagina. Modifichi il markup in un editor sorgente e il frontend lo produce invariato senza pulizia, riformattazione o escaping.

![Modulo del content part HTML con l'editor sorgente Plain html](/img/manual/it/html/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| Plain html | Inserisci il markup HTML. Il campo apre un editor di codice con evidenziazione della sintassi HTML. |

## Esempio {/* #example */}

Inserisci il markup direttamente nel campo **HTML semplice**:

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

Il markup viene inserito nella pagina come digitato, senza pulizia dell'editor.

## Note {/* #notes */}

:::note
Il markup è memorizzato esattamente come lo digiti. Interruzioni di riga, rientri e markup finale vengono conservati.
:::

:::note
Questo content part non ha un editor di testo formattato, quindi non viene eseguita alcuna pulizia dell'editor al salvataggio.
:::

:::note
I tag di markup nel testo vengono prodotti come inseriti. I tag di sostituzione globali come `{SITE}` vengono comunque risolti dalla fase di sostituzione.
:::

:::note
Se è selezionato un template, il suo titolo e sottotitolo vengono mostrati attorno al markup quando il template li definisce.
:::

:::note
L'editor applica l'evidenziazione della sintassi HTML mentre digiti. L'evidenziazione è solo un ausilio di modifica e non cambia il markup memorizzato.
:::

:::warning
L'output non viene sanitizzato. Inserisci solo markup di cui ti fidi e controlla la pagina dopo il salvataggio.
:::

:::warning
Controlla la pagina dopo il salvataggio, perché tag malformati o non bilanciati possono influire sul layout circostante.
:::

## Vedi anche {/* #see-also */}

- [HTML WYSIWYG](03-wysiwyg-html.md) per modificare testo formattato con un editor di testo formattato
- [Codice](04-code.md) per mostrare il codice come codice invece di renderizzarlo
- [Testo semplice](00-plaintext.md) per testo semplice senza markup
- [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md)
