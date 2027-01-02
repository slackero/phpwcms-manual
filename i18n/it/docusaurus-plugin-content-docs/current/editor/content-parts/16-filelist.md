---
title: Elenco file
description: Pubblica file selezionati dal file center come elenco di download con testo facoltativo.
sidebar_position: 16
---

# Elenco file

Usa il content part **Lista dei file** per pubblicare file dal file center come elenco ordinato di download. Scegli i file, imposti nome visualizzato, titolo, destinazione, dimensione dell'anteprima e riga di copyright e aggiungi un testo introduttivo sopra l'elenco.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part File list con template, selezione dei file e campo Description](/img/manual/it/filelist/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template per l'elenco di download. L'opzione **Standard** usa il template del set di template attivo. |
| Download | Attiva **Diretto (non raccomandato!)** per collegare direttamente il file invece di usare il gestore dei download. Questa opzione è disabilitata quando l'archivio file blocca l'accesso diretto. |
| Files | Seleziona i file dal file center. Usa i pulsanti freccia per cambiarne l'ordine e il pulsante di rimozione per togliere un file. |
| Description | Inserisci una riga per file. Separa le parti con una barra verticale: `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Aggiungi un testo che compare sopra l'elenco dei file. |

## Note {/* #notes */}

:::note
La riga **Descrizione** appartiene al file nella stessa posizione dell'elenco **File**. Il suggerimento sotto il campo elenca le colonne in ordine.
:::

:::note
Nella parte **Obiettivo**, inserisci `_blank`, `_parent` o `_self`. Se è vuota, il link si apre in una nuova finestra. Qualsiasi altro valore è trattato come URL di link personalizzato e la parola successiva è la sua destinazione.
:::

:::note
Imposta la parte **imagesize** per i file immagine per mostrare un'anteprima di quella dimensione. Lasciala vuota per mostrare invece l'icona del file.
:::

:::note
Il set di template offre varianti come griglie di schede ed elenchi compatti su una riga. Seleziona la variante nel campo **Modello**.
:::

:::note
La parte **display name** sostituisce il nome reale del file nell'elenco. Lasciala vuota per mostrare il nome reale del file.
:::

:::note
La parte **Titolo** compare come titolo del link. Lasciala vuota per non mostrare alcun titolo.
:::

:::note
La parte **Copyright** compare accanto alla voce del file dove il template la inserisce.
:::

:::note
La parte **custom URL** fa collegare il nome del file a quell'indirizzo invece che al download. Aggiungi una destinazione dopo l'URL se necessario.
:::

:::note
Ogni voce di file mostra estensione, dimensione, data e contatore di download dove il template li inserisce. Il contatore di download di ogni file conta i clic sul link di download.
:::

:::note
L'ordine dell'elenco **File** è l'ordine sul sito web. Usa i pulsanti freccia per spostare un file in alto o in basso.
:::

:::tip
La riga **Descrizione** resta con il file nella stessa posizione. Riordina i file e controlla che le righe corrispondano ancora.
:::

:::tip
Il campo **Testo** viene mostrato sopra l'elenco di download. Usalo per spiegare i file.
:::

:::tip
Imposta il file come pubblico e attivo nel file center prima di selezionarlo qui.
:::

:::warning
Nella finestra di selezione dei file compaiono solo i file che sono pubblici, attivi e in una categoria pubblica. I file che richiedono un login del frontend non sono elencati nella finestra di selezione. Controlla prima l'accesso del file nel file center.
:::

:::warning
Con **Diretto (non raccomandato!)** attivo, il link punta al file nell'archivio file. Questo funziona solo quando l'archivio file consente l'accesso diretto.
:::

:::warning
Se l'elenco dei file è vuoto, il content part non mostra nulla.
:::

## Vedi anche {/* #see-also */}

- [Elenco di link](08-linklist.md) per elencare link invece di file
- [Centro file](../files-images/01-file-center.md)
- [Caricare file](../files-images/02-upload-files.md)
