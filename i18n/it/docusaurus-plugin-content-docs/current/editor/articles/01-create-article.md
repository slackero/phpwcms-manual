---
title: Creare un articolo
description: Aggiungi un nuovo articolo a un livello della struttura e compila titolo e dettagli di base.
sidebar_position: 1
---

# Creare un articolo

Gli articoli contengono il contenuto di una pagina. Ogni articolo appartiene a un livello della struttura e lo crei da quel livello.

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso al backend con accesso a **Articles** nel menu principale. Vedi [Accedere al backend](../../getting-started/02-login.md).
- Conosci il livello della struttura a cui l'articolo deve appartenere. Vedi [Albero della struttura](../structure/01-structure-tree.md).

![Scheda Content del modulo Article basis information per un nuovo articolo](/img/manual/it/create-article/01-article-basis.webp)

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Fai clic su **Actions** nel livello in cui l'articolo deve comparire e scegli **Create new article**.
   Puoi anche usare **New article** nel menu principale; poi scegli il livello nel campo **Category** del modulo.
3. Si apre il modulo **Article basis information** con quattro schede: **Content**, **Images**, **Meta data** e **Settings**.
4. Nella scheda **Content**, **Category** mostra il livello della struttura dell'articolo. Modificalo per spostare l'articolo in un altro livello.
5. Compila almeno il campo **Article title**. È obbligatorio.
6. Campi facoltativi nella stessa scheda:
   - **Subtitle**: una seconda riga sotto il titolo.
   - **Article alias**: la parte dell'indirizzo web per questo articolo. I pulsanti **Article alias**, **Parental alias** e **Site structure** propongono un alias dal titolo, dal livello superiore o dal percorso completo della struttura.
   - **Hide**: nasconde il titolo nel frontend.
   - **Language**: disponibile quando l'installazione usa più di una lingua. Usa il selettore per collegare l'articolo alla sua controparte nella lingua predefinita.
   - **Alias ID**: l'ID di un altro articolo di cui questo articolo mostra contenuto e metadati.
   - **Use this article's header data**: mantiene i dati di intestazione di questo articolo quando è impostato **Alias ID**.
   - L'editor sotto i campi contiene il testo di riepilogo dell'articolo.
7. Usa **Create** per salvare l'articolo e restare nel modulo, oppure **Save & close** per salvare e tornare all'albero della struttura. **Cancel** esce senza salvare.

Dopo il salvataggio, l'articolo compare sotto il suo livello nell'albero della struttura. Il passaggio successivo è aggiungergli contenuti: vedi [Modificare e pubblicare un articolo](02-edit-and-publish.md).

## Passi successivi {/* #next-steps */}

- Sposta l'articolo in un altro livello: [Spostare e ordinare](03-move-and-sort.md).
- Modifica il livello o i suoi articoli: [Azioni sul livello](../structure/02-level-actions.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
