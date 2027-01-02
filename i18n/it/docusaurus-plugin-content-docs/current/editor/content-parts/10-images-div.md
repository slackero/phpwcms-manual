---
title: "Immagini <div>"
description: "Mostra una galleria di immagini in un layout a griglia o slider con testo introduttivo e campi personalizzati facoltativi."
sidebar_position: 10
---

# Immagini &lt;div&gt;

Usa il content part **Images `<div>`** per mostrare una galleria di immagini costruita da sezioni di template strutturate. Puoi scegliere un template a griglia o slider, aggiungere un testo introduttivo sopra la galleria e compilare i campi personalizzati che il template definisce; il content part non ha un selettore di posizione, quindi il template controlla il posizionamento.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part Images div con opzioni della galleria ed elenco delle immagini](/img/manual/it/images-div/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template della galleria, ad esempio un template a griglia, griglia di schede o slider. L'opzione **Standard** usa il template del set di template attivo. |
| Image alignment | Centra le immagini orizzontalmente, verticalmente o entrambi. L'opzione è disponibile solo quando **Max. larghezza** e **Max. altezza** sono entrambi impostati. |
| Max width | Imposta la larghezza massima dell'anteprima in pixel. |
| Max height | Imposta l'altezza massima dell'anteprima in pixel. |
| Crop thumbnail | Ritaglia le anteprime alla dimensione indicata invece di scalarle proporzionalmente. L'opzione è disponibile solo quando entrambe le dimensioni sono impostate. |
| Images max. | Limita quante immagini vengono mostrate. Lascia il campo vuoto per mostrare ogni immagine. |
| Select images randomly | Mescola le immagini prima di mostrarle. |
| Column | Imposta quante immagini compaiono per riga. |
| Image space | Imposta il valore di spaziatura che il template usa tra le immagini. |
| Click enlarge | Collega ogni immagine a una versione più grande. |
| Gallery image | Raggruppa le immagini per la lightbox. Questa opzione attiva anche **Clicca per fare allargare**. |
| Hide caption for thumbnails | Non mostra le didascalie per le immagini. |
| Images | Seleziona le immagini dal file center. Usa i pulsanti freccia per cambiarne l'ordine e il pulsante di rimozione per togliere un'immagine. |
| Caption | Inserisci una riga per immagine. Il numero della riga corrisponde al numero dell'immagine. Separa le parti con una barra verticale: `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Compila i campi che il template di layout dell'articolo definisce per il template selezionato. |
| Text | Aggiungi un testo introduttivo. Compare dove il template lo inserisce, di solito sopra la galleria. |

## Note {/* #notes */}

:::note
Una riga di didascalia può impostare il testo alternativo, la destinazione del link, il titolo e il copyright. Le parti vuote usano i valori memorizzati per l'immagine nel file center.
:::

:::note
Quando un'immagine non ha testo di didascalia, il template può mostrare invece un blocco di ripiego.
:::

:::note
I template slider usano i valori **Colonna** e **Spazio immagine** per costruire slide e indicatori.
:::

:::note
I campi personalizzati appartengono al template selezionato. Cambia template per vedere i campi che fornisce.
:::

:::note
Il campo **Testo** compare dove lo inserisce il template selezionato. I template a griglia lo mostrano sopra la galleria.
:::

:::warning
La galleria non viene renderizzata quando non viene trovato alcun template. Assicurati che sia disponibile un template per il set di template selezionato.
:::

:::tip
**Allineamento immagine** e **Ritaglia miniatura** richiedono entrambi i campi di dimensione. Compila prima **Max. larghezza** e **Max. altezza**.
:::

## Vedi anche {/* #see-also */}

- [Immagini](09-images.md) per una semplice galleria basata su tabella
- [Immagini speciali](11-images-special.md) per schede informative per immagine
- [Centro file](../files-images/01-file-center.md)
