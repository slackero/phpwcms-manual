---
title: Testo con immagine
description: "Inserisci testo formattato con un'immagine e scegli posizione, dimensione, didascalia e comportamento dello zoom."
sidebar_position: 1
---

# Testo con immagine

Usa il content part **Testo c/immagine** per combinare un blocco di testo formattato con un'immagine dal file center. Scegli dove si trova l'immagine rispetto al testo, la sua dimensione e come si comporta la didascalia; senza un'immagine il content part mostra solo il testo.

![Modulo del content part Text w/image con editor di testo, selettore di immagine e opzioni di posizione](/img/manual/it/text-with-image/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| HTML text | Inserisci il testo principale. Il campo usa l'editor di testo formattato configurato per il tuo account o la sua modalità sorgente. |
| Image | Scegli un'immagine dal file center con il browser delle immagini oppure rimuovi l'immagine attuale. |
| Position | Seleziona una di dieci posizioni: top left, top center, top right, bottom left, bottom center, bottom right, float left, float right, column left o column right. |
| Max width | Inserisci la larghezza massima dell'immagine in pixel. Lascialo vuoto per usare la larghezza predefinita dei contenuti. |
| Max height | Inserisci l'altezza massima dell'immagine in pixel. Lascia entrambi i campi di dimensione a 0 per scalare proporzionalmente. |
| Crop thumbnail | Attiva per ritagliare l'immagine alla dimensione indicata invece di scalarla proporzionalmente. |
| Click enlarge | Attiva per collegare l'immagine al file originale. Richiede una lightbox nella pagina. |
| Gallery image | Attiva per forzare lo script lightbox per questa immagine. Questa opzione abilita anche **Clicca per fare allargare**. |
| Hide caption for thumbnails | Attiva per nascondere la didascalia di questa immagine. |
| Title | Inserisci la prima riga della didascalia, nella sezione **Titolo**. |
| Description | Inserisci il testo alternativo dell'immagine. È mostrato anche come seconda riga della didascalia. |
| Link | Inserisci un URL da applicare alla didascalia. |
| Target | Scegli dove si apre il link della didascalia: in una nuova finestra, nel frame padre, nella stessa finestra senza frame o nello stesso frame o finestra. Lascialo vuoto per il valore predefinito. |

## Posizioni dell'immagine {/* #image-positions */}

- Le posizioni **Intestazione** mettono l'immagine sopra il testo.
- Le posizioni **Basso** mettono l'immagine sotto il testo.
- Le posizioni **Float** fanno scorrere il testo attorno all'immagine a sinistra o a destra.
- Le posizioni **Colonna** mettono immagine e testo affiancati in due colonne.

## Note {/* #notes */}

:::note
Le dieci posizioni corrispondono a classi CSS definite dal tuo template. Viene prodotto solo il blocco della posizione scelta.
:::

:::note
Senza un'immagine selezionata, il content part renderizza il testo formattato da solo.
:::

:::note
Le posizioni Float usano una larghezza massima più stretta in modo che il testo attorno resti leggibile.
:::

:::note
Il valore **Descrizione** serve anche come testo alternativo dell'immagine per l'accessibilità.
:::

:::note
**Obiettivo** si applica al valore **Link** attorno alla didascalia, non all'immagine stessa.
:::

:::tip
**Immagine galleria** implica **Clicca per fare allargare**, quindi non devi abilitare entrambi.
:::

:::tip
Se imposti larghezza massima e altezza massima entrambe a 0, l'immagine si scala proporzionalmente per adattarsi.
:::

:::warning
Un'immagine ingrandita si apre in una lightbox solo quando la pagina ha uno script lightbox abilitato.
:::

:::warning
**Nascondi didascalia per le miniature** sopprime tutto l'output della didascalia, compreso il testo **Descrizione**.
:::

## Vedi anche {/* #see-also */}

- [Immagini](09-images.md), [Images `<div>`](10-images-div.md) e [Immagini speciali](11-images-special.md) per content part di sole immagini
- [Link ed email](07-link-email.md) per testo semplice con un singolo link
- [Centro file](../files-images/01-file-center.md)
