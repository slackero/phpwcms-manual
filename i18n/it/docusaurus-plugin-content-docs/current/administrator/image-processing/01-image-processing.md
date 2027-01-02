---
title: Elaborazione immagini
description: Configura il motore grafico, la qualità delle immagini, l'output WebP e le estensioni multimediali in phpwcms.
sidebar_position: 1
---

# Elaborazione immagini

phpwcms genera immagini ridimensionate e ritagliate su richiesta dagli originali caricati. Il motore grafico e la qualità di output sono impostazioni di configurazione. Modificali in **Sistema → Configurazione** nel gruppo **Immagini e media**.

![Il gruppo di impostazioni Images & media nella pagina Configuration](/img/manual/it/image-processing/01-images-media.webp)

## Impostazioni principali {/* #core-settings */}

Apri **Sistema → Configurazione** ed espandi **Immagini e media**:

| Impostazione | Predefinito | Effetto |
| --- | --- | --- |
| `image_library` | `GD2` | Motore grafico. Selezionalo dall'elenco di opzioni. |
| `library_path` | vuoto | Directory dei binari per motori a riga di comando come ImageMagick, GraphicsMagick o NetPBM. Non necessaria per GD2 o Imagick. |
| `jpg_quality` | `85` | Qualità di output JPEG da 25 a 100. |
| `webp_enable` | `1` | Fornisce immagini ridimensionate come WebP quando il browser lo supporta. Il file originale resta invariato. |
| `webp_quality` | `85` | Qualità di output WebP. |
| `resize_animated_gif` | `true` | Ridimensiona i fotogrammi delle GIF animate. Questo può rendere i file più grandi. |
| `sharpen_level` | `1` | Nitidezza da 0 (disattivata) a 5 (extra nitida). Si applica solo a ImageMagick, GraphicsMagick e Imagick. GD2 la ignora. |
| `imgext_disabled` | vuoto | Tipi di immagine esclusi dalla gestione, separati da virgole, ad esempio `pdf,ps`. |
| `multimedia_ext` | elenco | Estensioni di file separate da virgole che il file browser tratta come voci multimediali. |

Modifica i valori e fai clic su **Salva valori**.

## Motori grafici {/* #graphics-engines */}

| Motore | Requisito | Note |
| --- | --- | --- |
| `GD2` | Estensione PHP GD | Predefinito. Gestisce JPG, GIF, PNG, WebP e AVIF quando GD supporta AVIF. Nessuna nitidezza. Non è in grado di leggere sorgenti TIFF, PSD, PDF, EPS o AI. |
| `Imagick` | Estensione PHP Imagick | Consigliato quando installato. Gestisce tutti i formati comuni. |
| `ImageMagick` | Strumento a riga di comando ImageMagick | Imposta `library_path` sulla directory dei binari. |
| `GraphicsMagick` o `GM` | Strumento a riga di comando GraphicsMagick | Imposta `library_path` sulla directory dei binari. |
| `NetPBM` | Strumenti a riga di comando NetPBM | Imposta `library_path` sulla directory dei binari. |

Imagick ha la priorità di raccomandazione più alta, seguito da ImageMagick, GraphicsMagick e GD2.

## Supporto dei formati di origine {/* #source-format-support */}

| Origine | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Supportato | Supportato |
| TIFF, PSD, BMP, TGA, ICO e simili | Non supportato | Convertito in JPG |
| EPS, PS, AI, PDF | Non supportato | Renderizzato in PNG. Richiede Ghostscript e una policy che consenta l'accesso in lettura. |

Aggiungi un'estensione a `imgext_disabled` quando quei tipi di origine non devono essere elaborati come immagini.

## Applicare nuove impostazioni delle immagini {/* #apply-new-image-settings */}

1. Apri **Sistema → Configurazione** e modifica i valori in **Immagini e media**.
2. Fai clic su **Salva valori**.
3. Apri **Sistema → Svuota cache immagini**.
4. Conferma la finestra di dialogo.

Lo svuotamento elimina solo i file ridimensionati e ritagliati generati. Gli originali caricati restano nell'archivio file. Le nuove dimensioni vengono generate alla richiesta successiva.

## Alias di immagini {/* #image-aliases */}

**Amministrazione → Alias immagini** elenca i file immagine senza alias. Usalo per generare alias in batch dai nomi dei file, facoltativamente con un prefisso. Gli alias restano modificabili per file nel file center.

:::note
- Il limite di memoria PHP influisce sul ridimensionamento con GD2. Aumentalo quando le immagini di grandi dimensioni non riescono a essere elaborate.
- `imgext_disabled` è un elenco di estensioni di file. Separa i valori con virgole e non aggiungere spazi.
- I motori a riga di comando richiedono che `library_path` configurato punti alla directory che contiene i binari.
:::

:::tip
- Se i colori sembrano sbagliati con i motori basati su ImageMagick, prova a impostare lo spazio colore delle immagini su SRGB.
- La cache delle immagini memorizza un file per ogni combinazione di dimensioni, ritaglio, qualità, nitidezza e spazio colore. Modificare un valore non aggiorna i file già in cache finché non svuoti la cache.
:::

## Vedi anche {/* #see-also */}

- [Archivio file](../file-storage/01-file-storage.md)
- [Cache e prestazioni](../cache-performance/01-cache-performance.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
