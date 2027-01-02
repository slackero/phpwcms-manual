---
title: Immagini rollover
description: Mostra un'immagine grande che cambia quando un visitatore porta il mouse su una riga di anteprime.
sidebar_position: 14
---

# Immagini rollover

Usa il content part **Rollover images** per mostrare un'immagine grande con una riga di piccole anteprime. La prima immagine nell'elenco è la vista grande; quando un visitatore porta il mouse su un'anteprima, l'immagine grande cambia in quell'immagine e il livello della didascalia si aggiorna.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

![Modulo del content part Rollover images con elenco immagini e dimensioni di riferimento delle immagini](/img/manual/it/rollover-images/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template per l'output. L'opzione **default** usa il template del set di template attivo. |
| Plain text | Aggiungi un testo che compare a destra delle immagini. Le interruzioni di riga vengono conservate. |
| Image | Seleziona le immagini dal file center. Usa i pulsanti freccia per cambiarne l'ordine. La prima immagine è la vista grande. |
| Caption | Inserisci una riga per immagine. Il numero della riga corrisponde al numero dell'immagine. La riga è usata come testo alternativo, titolo e testo del livello della didascalia. |
| Zoom | Apre l'immagine ingrandita in una finestra popup quando si fa clic su un'anteprima. |
| **Large reference image** |  |
| Max width | Imposta la larghezza massima dell'immagine grande in pixel. |
| Max height | Imposta l'altezza massima dell'immagine grande in pixel. |
| Border | Imposta la larghezza del bordo dell'immagine grande in pixel. |
| **Small reference images** |  |
| Alignment | Scegli **Horizontal** per inserire tutte le anteprime in una riga oppure **Vertical** per inserire un'anteprima per riga. |
| Cell position | Imposta l'allineamento di ogni cella di anteprima. Scegli una combinazione di sinistra, centro o destra e alto, medio o basso. |
| Block w | Imposta la larghezza disponibile per la riga di anteprime in pixel. |
| Block h | Imposta l'altezza disponibile per la riga di anteprime in pixel. |
| Image space | Imposta la spaziatura in pixel tra le anteprime. |
| Border | Imposta la larghezza del bordo delle anteprime in pixel. |

## Note {/* #notes */}

:::note
Ogni immagine, compresa la prima, compare come anteprima. Portare il mouse su un'anteprima sostituisce l'immagine grande.
:::

:::note
La dimensione dell'anteprima è calcolata dai valori **Block w** e **Block h**, da **Image space** e dal numero di anteprime. Il risultato è di almeno 10 pixel.
:::

:::note
La larghezza dell'immagine grande è limitata alla larghezza dell'area dei contenuti.
:::

:::note
**Zoom** apre una finestra popup. Questo content part non usa una lightbox.
:::

:::note
Il livello della didascalia mostra solo la prima riga della didascalia.
:::

:::tip
L'immagine grande viene scambiata con l'anteprima mostrata a grandezza naturale. Per una qualità migliore, usa immagini di dimensioni simili.
:::

:::tip
Il campo **Plain text** compare a destra del blocco immagini. Mantienilo breve in modo che le immagini abbiano spazio.
:::

:::tip
Cambia **Alignment** in **Vertical** quando hai molte anteprime e non entrano in una riga.
:::

:::warning
Servono almeno due immagini. Con una sola immagine, la riga di anteprime non compare.
:::

## Vedi anche {/* #see-also */}

- [Immagini](09-images.md) e [Images `<div>`](10-images-div.md) per gallerie con lightbox e più opzioni di layout
- [Immagini speciali](11-images-special.md)
