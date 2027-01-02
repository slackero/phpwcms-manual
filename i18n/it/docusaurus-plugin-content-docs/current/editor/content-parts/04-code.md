---
title: Codice
description: "Pubblica frammenti di codice sorgente con escaping per la visualizzazione come codice."
sidebar_position: 4
---

# Codice

Usa il content part **Codice** per mostrare codice sorgente come codice sorgente: phpwcms applica l'escaping al testo e lo mostra all'interno di un blocco di codice. Il frammento non viene mai eseguito e i marcatori come i tag di sostituzione vengono mostrati letteralmente.

![Modulo del content part Code con l'editor sorgente del codice](/img/manual/it/code/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| Code | Inserisci il codice sorgente. Il campo apre un editor di codice con evidenziazione della sintassi PHP. |

## Esempio {/* #example */}

Inserisci il frammento direttamente nel campo **Codice**:

```php
<?php
echo "Hello world";
?>
```

Il frammento viene mostrato come digitato e non viene eseguito.

## Note {/* #notes */}

:::note
Il codice è memorizzato senza rimozione degli spazi. Le righe vuote iniziali nel frammento sopravvivono.
:::

:::note
I caratteri HTML come `<`, `>` e `&` vengono sottoposti a escaping, quindi il markup viene mostrato invece di essere interpretato.
:::

:::note
Gli spazi vengono preservati e ogni tabulazione viene mostrata come quattro spazi.
:::

:::note
Le parentesi quadre e graffe vengono convertite in entità HTML, quindi la sintassi dei tag di sostituzione nel frammento viene mostrata letteralmente e non viene mai elaborata.
:::

:::note
Se il template non racchiude il codice in un elemento `<pre>`, le interruzioni di riga vengono convertite in interruzioni di riga HTML.
:::

:::note
L'evidenziazione della sintassi nell'editor segue la sintassi PHP. È solo un ausilio di modifica e non influisce sul testo memorizzato.
:::

:::note
Titolo e sottotitolo del content part compaiono sopra il blocco di codice quando il template li mostra.
:::

:::note
Le righe lunghe non vengono mandate a capo a meno che il template fornisca il ritorno a capo.
:::

:::tip
Controlla la pagina dopo il salvataggio per confermare che il blocco di codice si trovi nel layout previsto.
:::

## Vedi anche {/* #see-also */}

- [HTML](02-html.md) e [HTML WYSIWYG](03-wysiwyg-html.md) per renderizzare il markup invece di mostrarlo
- [Testo semplice](00-plaintext.md) per testo non formattato senza blocco di codice
