---
title: Teaser/link articolo
description: Elenca articoli selezionati o raccolti automaticamente come teaser con riepilogo, immagine e opzioni di ordinamento.
sidebar_position: 17
---

# Teaser/link articolo

Usa il content part **Link articolo** per elencare articoli come teaser. Puoi scegliere gli articoli uno per uno oppure raccoglierli automaticamente per livello della struttura, regola di ordinamento e tag di parole chiave; ogni teaser mostra titolo, riepilogo e immagine dell'articolo in un formato controllato dal template selezionato.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part Teaser/link article con elenchi di selezione e opzioni di ordinamento](/img/manual/it/teaser-link-article/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona il template per l'elenco dei teaser. L'opzione **Standard** usa il template del set di template attivo. |
| Show teaser/link article only once per page | Salta gli articoli che un altro content part di teaser nella stessa pagina ha già mostrato. |
| Column | Imposta quanti teaser compaiono per riga. |
| Link single article inside structure level with structure level | Quando un articolo è l'unico articolo del suo livello della struttura, collega al livello della struttura invece che all'articolo. L'opzione si trova accanto all'etichetta di riga **[More…] link**. |
| Summary | Inserisci il limite di parole mostrato in linea come **N. max parole per il riassunto**. Tronca il riepilogo dopo questo numero di parole. Un valore negativo conta i caratteri invece delle parole. |
| Hide summary text | Non mostrare il riepilogo per nessun teaser. |
| Allowed tags | Imposta i tag HTML che restano nel riepilogo. Lascialo vuoto per rimuovere tutti i tag. |
| Max width | Imposta la larghezza dell'immagine dell'elenco in pixel. |
| Max height | Imposta l'altezza dell'immagine dell'elenco in pixel. |
| Crop thumbnail | Ritaglia l'immagine dell'elenco alla dimensione indicata invece di scalarla proporzionalmente. |
| Selector | Scegli come sono ordinati gli articoli. **Manuale (freccia su/giù)** usa l'ordine dell'elenco di selezione. Altri valori ordinano per data, titolo, parole chiave, ordine di ordinamento dell'articolo o casualmente. |
| Use prio | Ordina prima gli articoli con priorità più alta. |
| Selection | Sposta gli articoli tra l'elenco disponibile e l'elenco selezionato. Usa i pulsanti freccia per cambiare l'ordine degli articoli selezionati. |
| Filter | Limita l'elenco disponibile a un livello della struttura e, facoltativamente, agli articoli con tag corrispondenti. |
| Max articles | Imposta quanti articoli restituisce la raccolta automatica. |
| Site level | Seleziona i livelli della struttura che la raccolta automatica legge. |
| Tags | Seleziona i tag di parole chiave per la raccolta automatica. |
| And/or | Scegli come si combinano i tag: **O** mantiene gli articoli con almeno un tag, **AND** mantiene gli articoli con tutti i tag, **Non** esclude gli articoli con tutti i tag, **Nessuno** mantiene gli articoli senza tag. |

## Note {/* #notes */}

:::note
**Selezione** e **Filtro** compaiono quando **Selettore** è impostato su **Manuale (freccia su/giù)**. **Max articles** e **Livello del sito** compaiono in modalità automatica.
:::

:::note
Scegli **Manuale (freccia su/giù)** in **Selettore** per usare gli articoli dell'elenco **Selezione** nell'ordine elencato. Qualsiasi altro valore raccoglie gli articoli automaticamente e ignora l'elenco manuale.
:::

:::note
L'immagine dell'elenco proviene dalle opzioni dell'immagine di riepilogo dell'articolo. Imposta un'immagine nelle impostazioni dell'articolo per mostrarne una.
:::

:::note
Il limite di parole **Testo** e **Max. larghezza** / **Max. altezza** sovrascrivono le impostazioni dell'articolo per i teaser in questo content part.
:::

:::warning
La raccolta automatica mostra solo gli articoli pubblicati che non sono impostati come no teaser. Le date di inizio e fine pianificate si applicano fuori dalla modalità di anteprima.
:::

:::warning
Un teaser mostra il link all'articolo solo quando l'articolo ha l'opzione more-link abilitata.
:::

:::warning
Quando nessun articolo corrisponde alla selezione o al filtro, il content part non mostra nulla.
:::

## Vedi anche {/* #see-also */}

- [Menu articoli](18-article-menu.md)
- [News](19-news.md)
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
