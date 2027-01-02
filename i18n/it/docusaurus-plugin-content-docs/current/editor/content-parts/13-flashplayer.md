---
title: Player multimediale HTML5/Flash
description: Riproduci video o audio con un player multimediale che supporta più sorgenti di formato e un ripiego Flash facoltativo.
sidebar_position: 13
---

# Player multimediale HTML5/Flash

Usa il content part **Lettore multimediale HTML5/Flash** per aggiungere un player multimediale per video o audio. Puoi aggiungere un file sorgente per ogni formato in modo che il player funzioni in più browser e impostare immagine di copertina, didascalie, marcatori e comportamento del player.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part HTML5/Flash media player con sorgenti di formato e impostazioni del player](/img/manual/it/flashplayer/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template per l'output del player. L'opzione **Standard** usa il template del set di template attivo. |
| Player size | Scegli una dimensione predefinita oppure inserisci **Larghezza** e **Altezza** in pixel. Le predefinite coprono da 240p a 4k e formati 21:9. |
| HTML5 H.264 | Aggiungi un file o URL sorgente per formati video e audio H.264, come MP4, MOV, M4A o MP3. |
| HTML5 WebM | Aggiungi un file o URL sorgente in formato WebM. |
| HTML5 Ogg | Aggiungi un file o URL sorgente in formato Ogg, come OGV o OGA. |
| Flash | Aggiungi un file o URL sorgente di ripiego. Accetta formati multimediali e di immagine come MP4, MP3, FLV, SWF, JPG o PNG. |
| Caption | Aggiungi un testo che compare con il player dove il template lo inserisce. |
| Link | Aggiungi un URL e, come seconda parola, una destinazione per il link della didascalia. |
| Thumbnail | Seleziona un'immagine di copertina che compare prima della riproduzione. |
| Markers | Aggiungi una riga per marcatore. Le parti sono separate da barre verticali: `time \| text \| overlay text \| css class`. Il tempo è in secondi, ad esempio `10.5`. |
| HTML5 only | Mostra un player HTML5 semplice senza lo script Video.js e senza il ripiego Flash. |
| Audio only | Mostra un player audio e tratta le sorgenti come file audio. |
| Autostart | Avvia la riproduzione non appena la pagina viene caricata. |
| Loop | Ripete il contenuto multimediale dopo la fine. |
| Hide HTML5 download button | Nasconde il pulsante di download nei controlli del player. |
| Preload | Imposta come il browser carica il contenuto multimediale: **Automatico (Sistema)**, **Metadata** o **Disattivato**. |
| Skin HTML5 | Scegli lo stile dei controlli del player HTML5. |
| Controlbar | Scegli **Standard**, **Nascondi** o **Sopra** per la barra dei controlli. **Nascondi** nasconde la barra. |
| Volume | Imposta il volume iniziale da 0 a 100. Il valore 0 avvia il player in muto. |
| Background color (HEX) | Imposta il colore di sfondo della barra dei controlli Flash. |
| Foreground color (HEX) | Imposta il colore di testo e icone della barra dei controlli Flash. |
| Watermark (URL) | Aggiungi un'immagine logo per il player Flash come sovrapposizione. |

## Note {/* #notes */}

:::note
Aggiungi tante sorgenti di formato quanti ne richiedono i tuoi browser. Il player sceglie una sorgente che il browser del visitatore può riprodurre.
:::

:::note
Usa **Miniatura** per mostrare un'immagine di anteprima prima della riproduzione. Una sorgente con estensione di immagine annulla l'immagine di copertina.
:::

:::note
Le opzioni **Flash**, **Colore di sfondo**, **Colore di primo piano** e **Filigrana** influiscono solo sul ripiego Flash. Con **Solo HTML5** attivo vengono ignorate.
:::

:::note
I marcatori saltano a un tempo in secondi. Un link può saltare a una posizione del player con il parametro URL `?fmp=<content part ID>-<seconds>`.
:::

:::note
Imposta **Solo audio** per MP3 e altri file audio in modo che il browser tratti la sorgente come audio.
:::

:::tip
Per un singolo file multimediale semplice, usa **Multimedia**.
:::

:::warning
I file dal file center vengono riprodotti tramite il link di download del file. Assicurati che il file sia pubblico e attivo.
:::

## Vedi anche {/* #see-also */}

- [Multimedia](12-multimedia.md)
- [Centro file](../files-images/01-file-center.md)
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
