---
title: Elenco (lista HTML)
description: "Costruisci elenchi ul, ol o dl annidati da marcatori di rientro con tilde in testo semplice."
sidebar_position: 6
---

# Elenco (lista HTML)

Usa il content part **Lista** per costruire un elenco annidato da testo semplice. Inserisci una voce per riga e le tilde iniziali indicano la profondità di annidamento; scegli anche se l'elenco è non ordinato, numerato o un elenco di definizioni.

![Modulo del content part List (HTML list) con le opzioni del tipo di elenco e l'area di testo](/img/manual/it/list-ul/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| List type | Seleziona l'elemento di output: un elenco non ordinato, un elenco numerato o un elenco di definizioni. |
| List | Inserisci una voce per riga. Usa una tilde per il primo livello, due tilde per il secondo livello e così via. Per un elenco di definizioni, separa il termine dalla descrizione con una barra verticale. |

## Esempio {/* #example */}

Inserisci l'elenco nel campo **Elenco puntato**:

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

Le due tilde iniziali producono una sottolista rientrata.

Per un elenco di definizioni, scrivi ogni voce come termine e descrizione:

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Note {/* #notes */}

:::note
La prima riga inizia con una tilde. Ogni tilde aggiuntiva aggiunge un livello di annidamento.
:::

:::note
Il suggerimento del modulo recita: `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
Se una riga non ha una tilde iniziale, phpwcms ne aggiunge una automaticamente.
:::

:::note
Il campo **Elenco puntato** accetta BBCode di base come `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]` e `[nowrap]` e conserva le interruzioni di riga singole.
:::

:::note
Per un elenco di definizioni, una riga senza barra verticale mostra solo il termine.
:::

:::note
Il markup di output è fisso e questo content part non ha una selezione di template.
:::

:::warning
Senza alcuna tilde nel testo, il contenuto viene mostrato come testo normale con escaping invece che come elenco.
:::

## Vedi anche {/* #see-also */}

- [Elenco](05-list.md) per un elenco puntato piatto con markup degli elementi definito dal template
- [Elenco di link](08-linklist.md) per un elenco di link
- [Testo semplice](00-plaintext.md)
