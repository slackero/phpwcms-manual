---
title: Multimedia
description: Incorpora un file multimediale video, audio o Flash dal file center o da un URL esterno.
sidebar_position: 12
---

# Multimedia

Usa il content part **Multimedia** per inserire un file video o audio in un articolo dal file center o da un URL esterno. Puoi impostare il tipo di player, la dimensione e la posizione e aggiungere un'immagine e un testo di ripiego.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

![Modulo del content part Multimedia con tipo di contenuto multimediale, player e opzioni della sorgente](/img/manual/it/multimedia/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template per l'output del player. L'opzione **default** usa il template del set di template attivo. |
| Media type | Scegli **Video**, **Audio** o **Flash**. Scegliere **Flash** passa il player a **Flash Plugin**. Scegliere **Video** o **Audio** riporta il player a un player HTML5. |
| Player | Scegli **Quicktime**, **RealPlayer**, **MediaPlayer** o **Flash Plugin**. I primi tre mostrano il contenuto multimediale in un player HTML5. **Flash Plugin** usa un oggetto Flash. |
| Show control bar | Mostra i controlli del player. |
| Autoplay | Avvia la riproduzione non appena la pagina viene caricata. |
| Flash transparent | Mostra lo sfondo Flash come trasparente invece che opaco. Questa opzione si applica solo a Flash. |
| Source | Scegli **Internal** e seleziona un file dal file center oppure scegli **External** e inserisci un URL completo. |
| Position | Posiziona il player in alto a sinistra, in alto al centro, in alto a destra, float a sinistra o float a destra del flusso dell'articolo. |
| Width | Imposta la larghezza del player in pixel. |
| Height | Imposta l'altezza del player in pixel. |
| Alt. image | Seleziona un'immagine che compare come contenuto di ripiego all'interno del player. |
| Alt. text | Aggiungi un testo che compare sotto l'immagine di ripiego. |

## Note {/* #notes */}

:::note
Un file multimediale dal file center viene riprodotto dall'archivio file. Controlla che il file sia disponibile lì.
:::

:::note
Scegliere **Flash** passa il player a **Flash Plugin**. Per usare di nuovo un player HTML5, scegli **Video** o **Audio**.
:::

:::note
**Show control bar** aggiunge i pulsanti di riproduzione e pausa al player HTML5. Disattivalo per un player senza controlli.
:::

:::note
Usa i pulsanti di dimensione predefinita per riempire dimensioni comuni oppure inserisci **Width** e **Height** manualmente. Il pulsante di cancellazione svuota entrambi i campi.
:::

:::note
**Alt. image** e **Alt. text** vengono mostrati durante il caricamento del contenuto multimediale e nei browser che non possono riprodurre il file.
:::

:::note
**Flash transparent** lascia vedere lo sfondo della pagina attraverso il player Flash, ad esempio dietro un video trasparente.
:::

:::note
In questo content part entra un solo file multimediale. Per un player con più sorgenti di formato, usa **HTML5/Flash media player**.
:::

:::tip
Per un singolo file MP3 o video senza opzioni aggiuntive, questo content part è sufficiente.
:::

:::warning
Un URL esterno viene usato prima di un file interno quando sono impostati entrambi.
:::

:::warning
I file interni devono essere pubblici e attivi nel file center. I file che richiedono un login del frontend vengono riprodotti solo per i visitatori connessi.
:::

:::warning
**Autoplay** avvia il contenuto multimediale al caricamento della pagina. Molti browser bloccano la riproduzione automatica con audio finché il visitatore non interagisce con la pagina.
:::

:::warning
Se non è impostata alcuna sorgente multimediale, vengono mostrati solo titolo e sottotitolo del content part.
:::

## Vedi anche {/* #see-also */}

- [Player multimediale HTML5/Flash](13-flashplayer.md)
- [Centro file](../files-images/01-file-center.md)
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
