---
title: Immagini speciali
description: Mostra una galleria in cui ogni immagine ha la propria anteprima, immagine zoom, didascalia, testo informativo e URL.
sidebar_position: 11
---

# Immagini speciali

Usa il content part **Immagini speciali** per mostrare una galleria in cui ogni immagine è una voce con impostazioni proprie. Ogni voce può avere un'anteprima separata e un'immagine zoom, una didascalia, un testo informativo, un URL e campi personalizzati, così puoi mostrare un file come piccola anteprima e un altro file come vista ingrandita.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part Images special con opzioni globali e voci delle immagini](/img/manual/it/images-special/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template della galleria. L'opzione **Standard** usa il template del set di template attivo. |
| Image alignment | Centra le immagini orizzontalmente, verticalmente o entrambi. L'opzione è disponibile solo quando la dimensione dell'anteprima è impostata. |
| Column | Imposta quante immagini compaiono per riga. |
| Image space | Imposta il valore di spaziatura che il template usa tra le immagini. |
| Thumbnail Width | Imposta la larghezza della vista piccola in pixel. |
| Thumbnail Height | Imposta l'altezza della vista piccola in pixel. |
| Thumbnail Crop | Ritaglia l'anteprima alla dimensione indicata invece di scalarla proporzionalmente. |
| Zoom Width | Imposta la larghezza della vista ingrandita in pixel. |
| Zoom Height | Imposta l'altezza della vista ingrandita in pixel. |
| Zoom Crop image | Ritaglia la vista ingrandita alla dimensione indicata invece di scalarla proporzionalmente. |
| Click enlarge | Collega ogni anteprima alla sua vista ingrandita. |
| Gallery image | Raggruppa le immagini per la lightbox. Questa opzione attiva anche **Clicca per fare allargare**. |
| Hide caption for thumbnails | Non mostra le didascalie per le anteprime. |
| Effect 1 | Abilita il primo blocco di effetto facoltativo del template. |
| Effect 2 | Abilita il secondo blocco di effetto facoltativo del template. |
| Effect 3 | Abilita il terzo blocco di effetto facoltativo del template. |
| Thumbnail | Seleziona l'immagine mostrata come vista piccola. Una voce senza anteprima non viene mostrata. |
| Zoomed view | Seleziona l'immagine mostrata come vista ingrandita. Se lo lasci vuoto, viene usato il file dell'anteprima. |
| Caption | Inserisci la riga di didascalia con parti separate da barre verticali: `caption \| alt \| link target \| title \| copyright`. Le parti vuote usano i valori del file center dell'immagine di anteprima. |
| Info text | Aggiungi un testo per questa immagine. Compare sotto o accanto all'immagine dove il template lo inserisce. |
| URL | Inserisci un indirizzo web per questa immagine. Aggiungi una destinazione come seconda parola per impostare dove si apre il link. |
| Custom fields | Compila i campi che il template di layout dell'articolo definisce per il template selezionato. |
| Active | Disattiva una voce per nasconderla senza eliminarla. |
| HTML editor | Aggiungi un testo che riempie l'area di testo principale del template. |

## Note {/* #notes */}

:::note
L'anteprima e la vista ingrandita sono file indipendenti. Puoi mostrare una piccola anteprima e un file diverso e più grande al clic.
:::

:::note
I tre interruttori di effetto funzionano solo quando il template selezionato contiene un blocco di effetto corrispondente.
:::

:::tip
Per rendere l'immagine cliccabile, imposta la destinazione del link nella riga **Titolo**. Il campo **URL** è disponibile per il template come link e non racchiude l'immagine stessa.
:::

:::warning
Una voce con **Attivo** disattivato resta nel backend ma non viene mostrata sul sito web.
:::

:::warning
La galleria non viene renderizzata quando non viene trovato alcun template.
:::

## Vedi anche {/* #see-also */}

- [Images `<div>`](10-images-div.md) per una galleria standard
- [Immagini](09-images.md) per la classica galleria a tabella
- [Centro file](../files-images/01-file-center.md)
