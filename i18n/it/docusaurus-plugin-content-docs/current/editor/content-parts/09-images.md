---
title: Immagini
description: Inserisci una galleria di immagini dal file center in colonne con didascalie, zoom e lightbox.
sidebar_position: 9
---

# Immagini

Usa il content part **Immagini** per mostrare una galleria di immagini dal file center. Scegli le immagini, le disponi in colonne, aggiungi una riga di didascalia per immagine e puoi ingrandire le immagini al clic in un popup o in una lightbox e ritagliare le anteprime a una dimensione fissa.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part Images con elenco delle immagini e opzioni della galleria](/img/manual/it/images/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template della galleria. L'opzione **Standard** usa il template del set di template attivo. |
| Images | Seleziona le immagini dal file center. Usa i pulsanti freccia per cambiarne l'ordine e il pulsante di rimozione per togliere un'immagine. L'ordine dell'elenco è l'ordine di visualizzazione. |
| Position | Posiziona la galleria in alto a sinistra, in alto al centro, in alto a destra, in basso a sinistra, in basso al centro, in basso a destra, float a sinistra o float a destra del flusso dell'articolo. |
| Table | Produce le immagini in una tabella HTML invece che in contenitori `div`. Attivalo quando ti serve un layout a tabella. |
| Max width | Imposta la larghezza massima dell'anteprima in pixel. |
| Max height | Imposta l'altezza massima dell'anteprima in pixel. |
| Crop thumbnail | Ritaglia le anteprime alla dimensione indicata invece di scalarle proporzionalmente. |
| Images max. | Mostra solo le prime immagini dell'elenco. Scegli **Tutti** per mostrare ogni immagine. |
| Select images randomly | Mescola le immagini prima di mostrarle. Combinalo con **Immagini max.** per un teaser casuale. |
| Column | Imposta quante immagini compaiono per riga. |
| Image space | Imposta la spaziatura in pixel tra le colonne di immagini in modalità tabella. |
| Click enlarge | Collega ogni anteprima a una versione più grande dell'immagine. |
| Gallery image | Raggruppa le immagini per la lightbox. Questa opzione attiva anche **Clicca per fare allargare**. |
| Hide caption for thumbnails | Non mostra le didascalie sotto le anteprime. |
| Caption | Inserisci una riga per immagine. Il numero della riga corrisponde al numero dell'immagine. Separa le parti con una barra verticale: `caption \| alt \| link target \| title \| copyright`. |

## Note {/* #notes */}

:::note
Le immagini compaiono nello stesso ordine dell'elenco **Immagini**.
:::

:::note
Quando **Immagine galleria** è attivo, tutte le immagini del content part si aprono in un unico gruppo lightbox.
:::

:::note
**Max. larghezza** e **Max. altezza** impostano la dimensione dell'anteprima. L'immagine originale resta invariata nel file center.
:::

:::note
**Clicca per fare allargare** senza **Immagine galleria** apre l'immagine ingrandita in una finestra popup.
:::

:::note
**Immagine galleria** apre l'immagine ingrandita in una lightbox e consente ai visitatori di spostarsi tra tutte le immagini della galleria.
:::

:::tip
**Immagini max.** e **Seleziona immagini in modo casuale** funzionano insieme. Ad esempio, seleziona 20 immagini, attiva **Seleziona immagini in modo casuale** e imposta **Immagini max.** a 3 per mostrare 3 immagini casuali.
:::

:::tip
**Spazio immagine** influisce sulla spaziatura solo quando **Tabella** è attivo. Senza **Tabella**, la spaziatura è controllata dal template.
:::

:::warning
Se una riga di didascalia contiene una destinazione di link, fare clic sull'immagine apre quel link invece dell'immagine ingrandita.
:::

:::warning
**Seleziona immagini in modo casuale** viene eseguito a ogni caricamento della pagina. L'ordine può cambiare tra una visita e l'altra.
:::

## Vedi anche {/* #see-also */}

- [Images `<div>`](10-images-div.md) e [Immagini speciali](11-images-special.md) per gallerie con più opzioni di layout
- [Immagini rollover](14-rollover-images.md)
- [Centro file](../files-images/01-file-center.md)
