---
title: Ricerca
description: Mostra un modulo di ricerca e un elenco di risultati ordinati per articoli, record di news e moduli.
sidebar_position: 20
---

# Ricerca

Usa il content part **Ricerca** per mostrare un modulo di ricerca e l'elenco dei risultati corrispondenti. Lo stesso content part serve entrambi gli stati: mostra prima il modulo e poi i risultati dopo che un visitatore invia una ricerca.

![Modulo del content part Search](/img/manual/it/search/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout per il modulo e l'elenco dei risultati. **Standard** usa il template del set di template attivo. |
| Per page (if empty show max. 25) | Numero di risultati in una pagina. Lascia il campo vuoto per 25 risultati. |
| Open new window | Apre i link dei risultati in una nuova finestra del browser. |
| Max. words for summary | Lunghezza del riepilogo mostrato per ogni risultato. |
| Highlight | Evidenzia le parole cercate nel riepilogo del risultato e nella pagina di destinazione. |
| Minimum number of chars of search input | Le parole più corte di questa lunghezza non sono usate per l'evidenziazione. Il valore predefinito è 3. |
| Hide search teaser text | Non mostrare la riga di riepilogo sotto ogni risultato. |
| Search start | Limita la ricerca ai livelli della struttura selezionati. |
| Search type | Scegli **O** per trovare qualsiasi parola cercata oppure **AND** per richiedere ogni parola cercata. |
| No search for | Esclude le corrispondenze nei dati **Nome del file**, **Autore**, **Titolo** o **Parole chiave**. |
| Search also | Include nella ricerca i risultati dei moduli abilitati. |
| News | Cerca anche nei record di news. |
| Language | Limita la ricerca delle news alle lingue selezionate. |
| Tags | Limita la ricerca delle news ai record con questi tag di news. |
| Not | Scegli come si combinano più tag di news: **O**, **AND** o **Non**. |
| Target | Articolo che apre la vista di dettaglio delle news. Inserisci un alias o usa il browser degli articoli. |
| Input | Testo dell'etichetta per il campo di ricerca. |
| CSS class | Classe CSS per il campo di ricerca. |
| Button text | Testo sul pulsante di invio. Predefinito alla parola per Search. |
| CSS class | Classe CSS per il pulsante di invio. |
| Result | Testo dell'etichetta per l'elenco dei risultati. |
| CSS class | Classe CSS per l'elenco dei risultati. |
| Search navi | Seleziona **Mostra sempre**, **Intestazione**, **Basso**, **Precedente (anche senza link)** o **Successivo (anche senza link)** per controllare i link di pagina. |
| Search navi text | Riga personalizzata per i link di pagina. Lascia il campo vuoto per usare la riga integrata. |
| Align | Allineamento del modulo di ricerca: **Sinistra (standard)**, **Destra** o **Centro**. |
| Text / HTML | Mostra i testi di introduzione, risultato e nessun risultato come HTML o come testo semplice. |
| Intro | Testo mostrato mentre il modulo è aperto e nessuna ricerca è stata eseguita. |
| Result | Testo mostrato sopra l'elenco dei risultati dopo una ricerca riuscita. |
| No result | Testo mostrato quando nessuna voce corrisponde alla ricerca. |

## Configurare la ricerca {/* #configure-the-search */}

1. Scegli il **Modello** per il modulo e l'elenco dei risultati. Lascia **Standard** per usare il template del set di template attivo.
2. Facoltativo: modifica **Per page (if empty show all)** e **N. max parole per il riassunto**.
3. Facoltativo: attiva **Apri nuova finestra** e **Evidenzia** e imposta il **Numero minimo di caratteri inseriti per la ricerca**.
4. Facoltativo: limita la ricerca con **Inizio ricerca**, scegli **Tipo di ricerca** ed escludi dati in **Nessuna ricerca per**.
5. Facoltativo: attiva **Notizie** e imposta i campi **Lingua**, **Tag**, **Non** e **Obiettivo** per i record di news.
6. Facoltativo: in **Cerca anche**, seleziona i moduli i cui risultati devono comparire nell'elenco.
7. Inserisci le etichette **Campo di inserimento** e **Bottone testo** con le loro classi CSS e i testi **Introduzione**, **Risultato** e **Nessun risultato**.
8. Configura gli interruttori **Navigazione ricerca** e l'eventuale riga di pagina personalizzata, poi fai clic su **Salva & chiudi**.

## Note {/* #notes */}

:::note
I risultati sono ordinati per frequenza delle parole cercate. Con **Tipo di ricerca** impostato su **AND**, compaiono solo i risultati che contengono ogni parola.
:::

:::note
I visitatori possono usare `?` e `*` come caratteri jolly in una parola cercata.
:::

:::tip
La riga di paginazione supporta i segnaposto `{PREV:Back}`, `{NEXT:Next}`, `#` per la pagina corrente, `##` per il conteggio totale delle pagine, `{NAVI:123}` per link numerati alle pagine e `{NAVI:1-3}` per intervalli di risultati, ad esempio `{PREV:Back} page #/##`.
:::

:::warning
Gli articoli contrassegnati con **Nessuna ricerca** e i livelli della struttura contrassegnati **Nessuna ricerca** non vengono mai trovati.
:::

## Vedi anche {/* #see-also */}

- [Sitemap](21-sitemap.md)
- [News](19-news.md)
- [Teaser/link articolo](17-teaser-link-article.md)
