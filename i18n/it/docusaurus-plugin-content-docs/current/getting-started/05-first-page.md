---
title: "Creare la prima pagina"
description: "Crea un livello della struttura, un articolo e contenuti, poi visualizza in anteprima e pubblica la pagina."
sidebar_position: 5
---

# Creare la prima pagina

Questo tutorial illustra l'intero flusso di lavoro del redattore su un piccolo esempio: aggiungi una nuova sezione al sito, scrivi un articolo, lo pubblichi e controlli il risultato nel frontend.

## Cosa farai {/* #what-you-will-do */}
- Creare un livello della struttura chiamato **Notizie**.
- Creare un articolo al suo interno.
- Aggiungere un content part con del testo.
- Visualizzare la pagina in anteprima e pubblicarla.

## Prima di iniziare {/* #before-you-start */}
- Hai effettuato l'accesso al backend con un account utente che può modificare gli articoli. Vedi [Accedere al backend](02-login.md).
- L'account dispone dei permessi per articoli e livelli della struttura.

## 1. Creare un livello della struttura {/* #1-create-a-structure-level */}
1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Fai clic su **Azioni** nella riga **Home** e scegli **Inserisci livello di struttura**.
3. Compila **Titolo della categoria** con `News`.
4. Fai clic su **Salva & chiudi**.

Il nuovo livello compare nella struttura ad albero sotto la home page.

![Struttura ad albero con il nuovo livello News sotto Home](/img/manual/it/structure-tree/01-structure-tree.webp)

## 2. Creare un articolo {/* #2-create-an-article */}
1. Fai clic su **Azioni** nella riga **Notizie** e scegli **Crea articolo nuovo**.
2. Si apre il modulo **Informazioni articolo** nella scheda **Contenuto**.
3. Compila **Titolo articolo** con `Welcome to our news`.
4. Facoltativo: compila **Sottotitolo** e **Alias articolo**.
5. Fai clic su **Crea contenuto** per salvare l'articolo e rimanere nel modulo.

![Nuovo modulo articolo nella scheda Content con il livello News preselezionato](/img/manual/it/create-article/01-article-basis.webp)

## 3. Aggiungere contenuti {/* #3-add-content */}
1. Chiudi il modulo dell'articolo con **Salva & chiudi**, poi riapri l'articolo dal **Amministrazione articoli** con il pulsante a matita nella sua riga.
2. In **Aggiungi nuova parte di contenuto**, scegli un tipo di contenuto dall'elenco a discesa, per esempio **Testo semplice** o **Testo c/immagine**, e fai clic su **Aggiungi nuova parte di contenuto**.
3. Inserisci il testo nel modulo del content part.
4. Fai clic su **Salva & chiudi**.

Il content part compare ora nella pila dei content part dell'articolo.

![Articolo con un content part nel blocco Main column](/img/manual/it/edit-and-publish/01-article-stack.webp)

## 4. Visualizzare in anteprima e pubblicare {/* #4-preview-and-publish */}
1. Fai clic su **Anteprima** nell'intestazione dell'articolo per aprirlo nel frontend.
2. Per pubblicare, fai clic sul pulsante a matita accanto al titolo dell'articolo per riaprire i dettagli di base.
3. Passa alla scheda **Impostazioni** e assicurati che **Attivo** sia attivato.
4. Facoltativo: imposta una data **Da** per pianificare l'inizio, o una data **Finisce** per nascondere l'articolo in seguito.
5. Fai clic su **Salva & chiudi**.

La pagina è ora visibile ai visitatori sotto il livello **Notizie**.

:::tip
Apri di nuovo la struttura ad albero e fai clic sul nome del livello per controllarlo nel frontend. Il livello e i suoi articoli compaiono non appena il livello è attivo.
:::

## Cosa hai imparato {/* #what-you-learned */}
- I livelli della struttura organizzano il sito e contengono gli articoli.
- Un articolo ha dettagli di base, immagini, meta dati e impostazioni, più una pila di content part.
- L'interruttore **Attivo** nelle impostazioni dell'articolo controlla se i visitatori vedono l'articolo.
- **Anteprima** mostra il risultato senza uscire dal backend.

## Passi successivi {/* #next-steps */}
- Approfondisci i termini: [Come funziona phpwcms](04-concepts.md).
- Aggiungi immagini e file: [Caricare file](../editor/files-images/02-upload-files.md).
- Esplora tutti i tipi di content part: [Content part](../editor/content-parts/index.md).
- Modifica, sposta e ordina articoli: [Modificare e pubblicare un articolo](../editor/articles/02-edit-and-publish.md), [Spostare e ordinare](../editor/articles/03-move-and-sort.md).
