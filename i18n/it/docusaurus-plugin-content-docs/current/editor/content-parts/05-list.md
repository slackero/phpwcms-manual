---
title: Elenco
description: "Trasforma una voce per riga in un semplice elenco puntato non collegato gestito da template."
sidebar_position: 5
---

# Elenco

Usa il content part **Elenco puntato** per aggiungere un elenco puntato piatto. Inserisci una voce per riga e phpwcms renderizza ogni riga come elemento di elenco tramite il template scelto; l'elenco non ha livelli di annidamento né link.

![Modulo del content part List con l'area di testo List](/img/manual/it/list/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| List (table) | Inserisci una voce di elenco per riga. |

## Esempio {/* #example */}

Inserisci una voce per riga nel campo **Indice puntuato**:

```text
First entry
Second entry
Third entry
```

Ogni riga diventa un elemento puntato.

## Note {/* #notes */}

:::note
Le righe vuote vengono ignorate e ogni riga viene ripulita dagli spazi prima di essere mostrata. Una riga che contiene solo spazi è considerata vuota e viene ignorata.
:::

:::note
Le voci sono memorizzate e mostrate come testo con escaping HTML. Il markup HTML e i tag di sostituzione in una voce vengono mostrati letteralmente, non elaborati.
:::

:::note
Il template controlla il contenitore dell'elenco e il markup di ogni elemento. I template forniti racchiudono le voci in un elenco non ordinato.
:::

:::note
Il backend etichetta sia questo content part sia **Lista** come **Elenco puntato**. Controlla i campi del modulo per distinguerli.
:::

:::note
Titolo e sottotitolo del content part compaiono sopra l'elenco quando il template li mostra.
:::

:::note
L'ordine delle righe nel campo è l'ordine degli elementi nell'elenco.
:::

:::warning
Senza voci, il blocco dell'elenco non viene prodotto affatto.
:::

:::tip
Controlla l'elenco nella pagina dopo il salvataggio, perché il template controlla il markup finale.
:::

## Vedi anche {/* #see-also */}

- [Elenco (lista HTML)](06-list-ul.md) per elenchi annidati, elenchi numerati o elenchi di definizioni
- [Elenco di link](08-linklist.md) per un elenco di link
- [Testo semplice](00-plaintext.md)
