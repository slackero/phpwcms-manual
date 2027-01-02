---
title: Ricerca
description: Mostra un modulo di ricerca e un elenco di risultati ordinati per articoli, record di news e moduli.
sidebar_position: 20
---

# Ricerca

Usa il content part **Search** per mostrare un modulo di ricerca e l'elenco dei risultati corrispondenti. Lo stesso content part serve entrambi gli stati: mostra prima il modulo e poi i risultati dopo che un visitatore invia una ricerca.

![Modulo del content part Search](/img/manual/it/search/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout per il modulo e l'elenco dei risultati. **Default** usa il template del set di template attivo. |
| Per page (if empty show max. 25) | Numero di risultati in una pagina. Lascia il campo vuoto per 25 risultati. |
| Open new window | Apre i link dei risultati in una nuova finestra del browser. |
| Max. words for summary | Lunghezza del riepilogo mostrato per ogni risultato. |
| Highlight | Evidenzia le parole cercate nel riepilogo del risultato e nella pagina di destinazione. |
| Minimum number of chars of search input | Le parole più corte di questa lunghezza non sono usate per l'evidenziazione. Il valore predefinito è 3. |
| Hide search teaser text | Non mostrare la riga di riepilogo sotto ogni risultato. |
| Search start | Limita la ricerca ai livelli della struttura selezionati. |
| Search type | Scegli **Or** per trovare qualsiasi parola cercata oppure **AND** per richiedere ogni parola cercata. |
| No search for | Esclude le corrispondenze nei dati **Filename**, **Author**, **Caption** o **Keywords**. |
| Search also | Include nella ricerca i risultati dei moduli abilitati. |
| News | Cerca anche nei record di news. |
| Language | Limita la ricerca delle news alle lingue selezionate. |
| Tags | Limita la ricerca delle news ai record con questi tag di news. |
| Not | Scegli come si combinano più tag di news: **Or**, **AND** o **Not**. |
| Target | Articolo che apre la vista di dettaglio delle news. Inserisci un alias o usa il browser degli articoli. |
| Input | Testo dell'etichetta per il campo di ricerca. |
| CSS class | Classe CSS per il campo di ricerca. |
| Button text | Testo sul pulsante di invio. Predefinito alla parola per Search. |
| CSS class | Classe CSS per il pulsante di invio. |
| Result | Testo dell'etichetta per l'elenco dei risultati. |
| CSS class | Classe CSS per l'elenco dei risultati. |
| Search navi | Seleziona **Show always**, **Top**, **Bottom**, **Previous (also if no link)** o **Next (also if no link)** per controllare i link di pagina. |
| Search navi text | Riga personalizzata per i link di pagina. Lascia il campo vuoto per usare la riga integrata. |
| Align | Allineamento del modulo di ricerca: **Left (default)**, **Right** o **Center**. |
| Text / HTML | Mostra i testi di introduzione, risultato e nessun risultato come HTML o come testo semplice. |
| Intro | Testo mostrato mentre il modulo è aperto e nessuna ricerca è stata eseguita. |
| Result | Testo mostrato sopra l'elenco dei risultati dopo una ricerca riuscita. |
| No result | Testo mostrato quando nessuna voce corrisponde alla ricerca. |

## Configurare la ricerca {/* #configure-the-search */}

1. Scegli il **Template** per il modulo e l'elenco dei risultati. Lascia **Default** per usare il template del set di template attivo.
2. Facoltativo: modifica **Per page (if empty show max. 25)** e **Max. words for summary**.
3. Facoltativo: attiva **Open new window** e **Highlight** e imposta il **Minimum number of chars of search input**.
4. Facoltativo: limita la ricerca con **Search start**, scegli **Search type** ed escludi dati in **No search for**.
5. Facoltativo: attiva **News** e imposta i campi **Language**, **Tags**, **Not** e **Target** per i record di news.
6. Facoltativo: in **Search also**, seleziona i moduli i cui risultati devono comparire nell'elenco.
7. Inserisci le etichette **Input** e **Button text** con le loro classi CSS e i testi **Intro**, **Result** e **No result**.
8. Configura gli interruttori **Search navi** e l'eventuale riga di pagina personalizzata, poi fai clic su **Save & close**.

## Note {/* #notes */}

:::note
I risultati sono ordinati per frequenza delle parole cercate. Con **Search type** impostato su **AND**, compaiono solo i risultati che contengono ogni parola.
:::

:::note
I visitatori possono usare `?` e `*` come caratteri jolly in una parola cercata.
:::

:::tip
La riga di paginazione supporta i segnaposto `{PREV:Back}`, `{NEXT:Next}`, `#` per la pagina corrente, `##` per il conteggio totale delle pagine, `{NAVI:123}` per link numerati alle pagine e `{NAVI:1-3}` per intervalli di risultati, ad esempio `{PREV:Back} page #/##`.
:::

:::warning
Gli articoli contrassegnati con **No search** e i livelli della struttura contrassegnati **No search** non vengono mai trovati.
:::

## Vedi anche {/* #see-also */}

- [Sitemap](21-sitemap.md)
- [News](19-news.md)
- [Teaser/link articolo](17-teaser-link-article.md)
