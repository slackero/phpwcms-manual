---
title: Gestire le voci di news
description: Crea, modifica, filtra e ordina i record di news nella pagina News del backend e mostrali con il content part News.
sidebar_position: 1
---

# Gestire le voci di news

Le voci di news sono record che esistono separatamente dagli articoli. Le crei e modifichi nella pagina **Notizie** del backend, e un content part **Notizie** su un articolo le elenca e le apre come pagine di dettaglio. Gli stessi record alimentano ricerca, filtri per tag dei teaser e feed RSS.

![La pagina News con l'elenco delle voci, i filtri e il pulsante Create news entry](/img/manual/it/news-backend/01-news-list.webp)

## Prima di iniziare {/* #before-you-start */}

- Il tuo account dispone del permesso **Notizie**. Chiedi a un amministratore quando la voce manca nel menu **Articoli**. Vedi [Utenti e gruppi di utenti](../../administrator/users-usergroups/01-users-and-usergroups.md).
- Sai quale articolo contiene l'elenco. Il content part **Notizie** costruisce l'elenco e la vista di dettaglio. Vedi [Content part News](../content-parts/19-news.md).

## Aprire la pagina News {/* #open-the-news-page */}

1. Apri **Articoli** nel menu principale.
2. Scegli **Notizie** nel sottomenu.

La pagina elenca ogni voce di news con titolo, data di inizio, data di fine, data di ordinamento, priorità e azioni della riga. La barra degli strumenti sopra l'elenco la filtra:

| Controllo | Effetto |
| --- | --- |
| Pulsanti occhio e occhio barrato | Alternano la visualizzazione di voci attive, voci inattive o entrambe. Per impostazione predefinita sono illuminati entrambi |
| Elenco a discesa **Ordinamento** | Ordina per priorità, titolo, data di inizio, data di fine o data di ordinamento, in ordine crescente o decrescente |
| Elenco a discesa **Tag** | Limita l'elenco alle voci che contengono un tag di news |
| Campo di ricerca e pulsante **Filtro** | Limita l'elenco alle voci il cui titolo o testo contiene il termine |
| Elenco a discesa degli elementi per pagina | Numero di voci per pagina dell'elenco |
| **Crea voce di news** | Apre il modulo vuoto della voce di news |

![Modulo della voce di news con titolo, formato del testo, date, tag e interruttori di stato](/img/manual/it/news-backend/02-news-form.webp)

## Creare o modificare una voce di news {/* #create-or-edit-a-news-entry */}

1. Fai clic su **Crea voce di news** oppure sul pulsante di modifica in una riga dell'elenco.
2. Compila i campi del modulo, vedi la tabella sotto.
3. Fai clic su **Crea contenuto** (voce esistente: **Aggiorna contenuto**) per restare nel modulo oppure su **Salva & chiudi** per tornare all'elenco.

| Campo | Scopo |
| --- | --- |
| Content title | Titolo della voce. Obbligatorio; il salvataggio viene rifiutato quando è vuoto |
| Subtitle | Seconda riga facoltativa sotto il titolo |
| Text format | Formato del testo del teaser: **Testo semplice**, **Markdown**, **Textile** o **Line breaks** (`br`) |
| Teaser text | Riepilogo mostrato nell'elenco e usato come descrizione della pagina nella vista di dettaglio |
| Start date and time | Data da cui la voce compare; le voci con data di inizio futura restano nascoste |
| End date and time | Data dopo la quale la voce è considerata archiviata |
| Sorting date and time | Data usata dall'ordinamento **Ordina per data** del content part News |
| Title | Titolo URL usato per l'alias e i link |
| Alias | Nome URL della vista di dettaglio. Fai clic sull'etichetta alias per compilarlo dal titolo |
| Author | Nome mostrato come autore |
| Place | Riga del luogo per la voce; disponibile come campo di ordinamento nel content part |
| Tags | Tag di news separati da virgole. I tag esistenti sono suggeriti; conferma ognuno con il tasto tab |
| Language | Lingua della voce. Mostrata quando l'installazione usa più di una lingua |
| Prioritization | Valore di priorità; **Applica priorità** nel content part elenca prima i valori più alti |
| Template | Template del content part per l'elenco e il markup di dettaglio. **Standard** usa il set di template attivo |
| More URL/ID | Destinazione del link di approfondimento, ad esempio un URL esterno o un articolo |
| Template image, file and caption | Immagine e file di download facoltativi con titolo, descrizione, copyright e testo alternativo per la voce |
| Link [More…] | Attiva il link di dettaglio. I link di dettaglio funzionano solo per le voci con questo interruttore attivo |
| No search | Tiene la voce fuori dall'indice di ricerca e dalla ricerca del sito |
| Allow Social Sharing | Aggiunge metadati OpenGraph per la voce |
| Available after end date (archive) | Mantiene disponibile la voce dopo la data di fine invece di nasconderla |
| Save entry as duplicate | Salva il modulo come nuova voce invece di sovrascrivere quella corrente |
| Publish | Rende la voce attiva nel frontend e nell'elenco |

Il modulo offre anche i pulsanti **Apri browser immagini** e **Apri browser files** per scegliere immagine e file del template dal file center, più i campi **Descrizione** e **Sito web** per i metadati della voce.

## Copiare, attivare/disattivare ed eliminare {/* #copy-toggle-and-delete */}

Ogni riga dell'elenco offre quattro pulsanti: il pulsante occhio alterna la voce tra attiva e inattiva, la matita apre il modulo di modifica, il pulsante di copia apre il modulo precompilato con gli stessi dati così puoi salvarlo come nuova voce e il pulsante cestino elimina la voce dopo una conferma. L'interruttore di pubblicazione è disponibile anche nel modulo di modifica come **Pubblica**; l'interruttore **Salva voce come duplicato** lì crea una voce duplicata.

:::note
I tag di news sono memorizzati nel loro tipo di categoria `news` e non sono i tag dei file o le parole chiave degli articoli. Il modulo News suggerisce solo nomi di tag di news. I campi delle parole chiave degli articoli e dei tag dei file suggeriscono dall'intero insieme delle categorie, quindi anche lì possono comparire nomi di tag di news. Le parole chiave del glossario sono un sistema separato. Digita i tag sui quali vuoi filtrare nel content part News.
:::

:::warning
Una voce di news compare nel frontend solo quando è passata la sua data di inizio e l'impostazione di archiviazione lo consente. Il campo **Altro URL/ID** controlla dove porta il link di dettaglio; senza **Read more** la voce non ha un link di dettaglio.
:::

## Come il content part News mostra le voci {/* #how-the-news-content-part-shows-entries */}

Il content part **Notizie** su un articolo elenca le voci e apre **Altro URL/ID** o la vista di dettaglio integrata. Ordinamento, filtri per tag, filtro della lingua, archiviazione, limiti di elementi, numero di elementi saltati e paginazione sono configurati per content part, non globalmente. Vedi [Content part News](../content-parts/19-news.md).

I content part correlati leggono gli stessi record:

- **Ricerca** può includere risultati di news e filtrarli per tag.
- **Link articolo** raccoglie record di news che contengono i tag selezionati.
- **Feed RSS** può pubblicare voci di news come elementi del feed.

## Vedi anche {/* #see-also */}

- [Content part News](../content-parts/19-news.md)
- [Content part Search](../content-parts/20-search.md)
- [Teaser/link articolo](../content-parts/17-teaser-link-article.md)
- [Utenti e gruppi di utenti](../../administrator/users-usergroups/01-users-and-usergroups.md)
