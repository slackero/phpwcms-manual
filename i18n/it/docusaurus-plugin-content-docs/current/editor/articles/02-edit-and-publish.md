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

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello che contiene l'articolo.
3. Fai clic sul pulsante matita nella riga dell'articolo per aprire **Edita articolo**. Il link al titolo dell'articolo apre invece l'anteprima nel frontend.
   Nell'intestazione di **Edita articolo**, fai clic sul titolo dell'articolo o sul pulsante matita per aprire i dettagli di base.

![Articolo con un content part di testo semplice](/img/manual/it/edit-and-publish/01-article-stack.webp)

La pagina **Edita articolo** mostra in alto le informazioni sull'articolo: alias, categoria, etichette di stato, autore, date, valore di ordinamento e priorità.

## Aggiungere un content part {/* #add-a-content-part */}

1. Sotto le informazioni sull'articolo, scegli un tipo di contenuto nell'elenco a discesa, ad esempio **Testo semplice**.
2. Fai clic su **Aggiungi nuova parte di contenuto**.
3. Compila il modulo del content part e fai clic su **Salva & chiudi**.

Il content part compare nell'elenco dei blocchi, ad esempio sotto **Colonna principale** `{CONTENT}`. Ogni riga ha una maniglia per trascinarla in una nuova posizione, pulsanti freccia per spostarla in alto o in basso e pulsanti per modificarla, mostrarla o nasconderla ed eliminarla. Un pulsante di anteprima **Anteprima** apre l'articolo nel frontend.

## Modificare i dettagli di base {/* #edit-the-basic-details */}

Fai clic sul titolo dell'articolo o sul pulsante matita accanto per aprire di nuovo i dettagli di base. Usa le quattro schede:

- **Contenuto**: categoria, titolo, sottotitolo, alias e riepilogo.
- **Immagini**: un'immagine per la pagina dell'articolo e un'immagine per gli elenchi di articoli.
- **Metadati**: titolo della pagina, titolo nel menu, keywords, descrizione, autore e interruttori per i motori di ricerca.
- **Impostazioni**: visibilità e pianificazione.

Il campo **Parole chiave** nella scheda **Metadati** è un elenco separato da virgole con suggerimenti. Mentre digiti vengono offerti i tag esistenti dall'insieme delle categorie (articoli, file, news, calendario); conferma ogni termine con il tasto tab. Le parole chiave degli articoli alimentano il filtro per tag del content part **Link articolo**. Vedi [Teaser/link articolo](../content-parts/17-teaser-link-article.md) e [Caricare file](../files-images/02-upload-files.md#keywords-versus-tags).

![Scheda Settings di un articolo](/img/manual/it/edit-and-publish/02-settings-tab.webp)

Nella scheda **Impostazioni**:

1. Attiva o disattiva **Attivo**. Un articolo attivo è pubblicato sul sito web; un articolo inattivo è nascosto ai visitatori.
2. Facoltativo: imposta una data **Da** per pubblicare l'articolo più tardi o una data **Finisce** per nasconderlo dopo una certa data.
3. Facoltativo: modifica **Valore ordinamento** o **Priorità** per influire sulla posizione in cui compare l'articolo.
4. Controlla gli interruttori **Stato**: **Mappa del sito**, **Nessuna ricerca**, **RSS**, **Consenti condivisione sui social** e **Disponibile dopo la data di fine (archivio)**.
5. Fai clic su **Salva & chiudi** per applicare le modifiche.

## Passi successivi {/* #next-steps */}

- Riordina o sposta l'articolo: [Spostare e ordinare](03-move-and-sort.md).
- Aggiungi un nuovo articolo: [Creare un articolo](01-create-article.md).
- Esplora tutti i tipi di content part: [Content part](../content-parts/index.md).
- Carica un'immagine per l'articolo: [Caricare file](../files-images/02-upload-files.md).
