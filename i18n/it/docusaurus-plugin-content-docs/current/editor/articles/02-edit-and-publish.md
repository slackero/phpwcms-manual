---
title: Modificare e pubblicare un articolo
description: Aggiungi content part a un articolo, modificane i dettagli e attivalo sul sito web.
sidebar_position: 2
---

# Modificare e pubblicare un articolo

Un articolo ha due parti: i suoi dettagli di base e una pila di content part. I content part contengono ciò che i visitatori vedono nella pagina.

## Prima di iniziare {/* #before-you-start */}

- L'articolo esiste nell'albero della struttura. Vedi [Creare un articolo](01-create-article.md).

## Aprire l'articolo {/* #open-the-article */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello che contiene l'articolo.
3. Fai clic sul pulsante matita nella riga dell'articolo per aprire **Edit article**. Il link al titolo dell'articolo apre invece l'anteprima nel frontend.
   Nell'intestazione di **Edit article**, fai clic sul titolo dell'articolo o sul pulsante matita per aprire i dettagli di base.

![Articolo con un content part di testo semplice](/img/manual/it/edit-and-publish/01-article-stack.webp)

La pagina **Edit article** mostra in alto le informazioni sull'articolo: alias, categoria, etichette di stato, autore, date, valore di ordinamento e priorità.

## Aggiungere un content part {/* #add-a-content-part */}

1. Sotto le informazioni sull'articolo, scegli un tipo di contenuto nell'elenco a discesa, ad esempio **Plain text**.
2. Fai clic su **Add new content part**.
3. Compila il modulo del content part e fai clic su **Save & close**.

Il content part compare nell'elenco dei blocchi, ad esempio sotto **Main column** `{CONTENT}`. Ogni riga ha una maniglia per trascinarla in una nuova posizione, pulsanti freccia per spostarla in alto o in basso e pulsanti per modificarla, mostrarla o nasconderla ed eliminarla. Un pulsante di anteprima **Preview** apre l'articolo nel frontend.

## Modificare i dettagli di base {/* #edit-the-basic-details */}

Fai clic sul titolo dell'articolo o sul pulsante matita accanto per aprire di nuovo i dettagli di base. Usa le quattro schede:

- **Content**: categoria, titolo, sottotitolo, alias e riepilogo.
- **Images**: un'immagine per la pagina dell'articolo e un'immagine per gli elenchi di articoli.
- **Meta data**: titolo della pagina, titolo nel menu, keywords, descrizione, autore e interruttori per i motori di ricerca.
- **Settings**: visibilità e pianificazione.

Il campo **Keywords** nella scheda **Meta data** è un elenco separato da virgole con suggerimenti. Mentre digiti vengono offerti i tag esistenti dall'insieme delle categorie (articoli, file, news, calendario); conferma ogni termine con il tasto tab. Le parole chiave degli articoli alimentano il filtro per tag del content part **Teaser/link article**. Vedi [Teaser/link articolo](../content-parts/17-teaser-link-article.md) e [Caricare file](../files-images/02-upload-files.md#keywords-versus-tags).

![Scheda Settings di un articolo](/img/manual/it/edit-and-publish/02-settings-tab.webp)

Nella scheda **Settings**:

1. Attiva o disattiva **Active**. Un articolo attivo è pubblicato sul sito web; un articolo inattivo è nascosto ai visitatori.
2. Facoltativo: imposta una data **From** per pubblicare l'articolo più tardi o una data **Ends** per nasconderlo dopo una certa data.
3. Facoltativo: modifica **Sort value** o **Prioritization** per influire sulla posizione in cui compare l'articolo.
4. Controlla gli interruttori **Status**: **Sitemap**, **No search**, **RSS**, **Allow Social Sharing** e **Available after end date (archive)**.
5. Fai clic su **Save & close** per applicare le modifiche.

## Passi successivi {/* #next-steps */}

- Riordina o sposta l'articolo: [Spostare e ordinare](03-move-and-sort.md).
- Aggiungi un nuovo articolo: [Creare un articolo](01-create-article.md).
- Esplora tutti i tipi di content part: [Content part](../content-parts/index.md).
- Carica un'immagine per l'articolo: [Caricare file](../files-images/02-upload-files.md).
