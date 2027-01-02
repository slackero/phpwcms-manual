---
title: Feed RSS
description: Importa un feed RSS o Atom esterno e mostra le sue voci in una pagina di articolo.
sidebar_position: 22
---

# Feed RSS

Usa il content part **RSS feed** per caricare un feed RSS o Atom esterno e mostrare titolo, descrizione e voci del feed. Il content part resta vuoto quando il feed non può essere letto.

![Modulo del content part RSS feed](/img/manual/it/rss-feed/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout per le informazioni del feed e l'elenco delle voci. **Default** usa il template del set di template attivo. |
| RSS url | Indirizzo web del feed da importare. Senza un URL il content part non mostra nulla. |
| Items | Numero massimo di voci del feed da mostrare. Lascia il campo vuoto per mostrare tutte le voci oppure imposta un valore **Max.**. |
| Source Content-type | Set di caratteri del feed, usato quando il feed non ne dichiara uno. **Automatic** è il valore predefinito. |
| Cache | Lascia **Off** non selezionato per memorizzare il feed recuperato e riutilizzarlo. Seleziona **Off** per recuperare il feed a ogni richiesta. |
| Timeout | Per quanto tempo il feed in cache resta valido, da **Minute** a **Month**. Il valore predefinito è un'ora. Selezionare un valore riattiva la cache. |

## Configurare il feed {/* #configure-the-feed */}

1. Scegli il **Template** per le informazioni del feed e l'elenco delle voci. Lascia **Default** per usare il template del set di template attivo.
2. Inserisci l'**RSS url** del feed, ad esempio `https://example.com/feed.xml`.
3. Facoltativo: inserisci il numero massimo di **Items**. Lascia il campo vuoto per mostrare tutte le voci.
4. Facoltativo: scegli il set di caratteri **Source Content-type** quando il feed non ne dichiara uno. Lascia **Automatic** in caso di dubbio.
5. Lascia la casella **Cache** non selezionata per riutilizzare le voci recuperate. Inserisci un **Timeout** per la cache oppure seleziona **Off** per recuperare il feed a ogni richiesta.
6. Fai clic su **Save & close**.

## Note {/* #notes */}

:::note
Il feed viene recuperato dal server remoto quando la pagina viene mostrata, a meno che una copia in cache sia ancora valida.
:::

:::note
I tag HTML in titoli, descrizioni e contenuto delle voci del feed vengono rimossi prima dell'output. Il testo del feed viene mostrato come testo semplice.
:::

:::note
Selezionare un timeout della cache deseleziona automaticamente la casella **Off**; non devi modificare entrambi i campi.
:::

:::note
I loghi del feed e le anteprime delle voci compaiono solo quando il feed fornisce immagini in formato JPG, JPEG, PNG o GIF.
:::

:::note
Il content part mostra le voci nell'ordine in cui il feed le fornisce. Non ordina, filtra né memorizza le voci.
:::

:::note
Le date delle voci compaiono nella lingua del sito quando il template le mostra.
:::

:::note
Il testo del feed viene convertito nel set di caratteri del sito prima dell'output.
:::

:::note
Il content part mostra in alto titolo, descrizione e un'immagine del feed quando il template li contiene.
:::

:::warning
Un feed che non può essere raggiunto o analizzato non mostra nulla nella pagina. Controlla l'**RSS url** in un browser quando il content part resta vuoto.
:::

## Vedi anche {/* #see-also */}

- [News](19-news.md) per i record che scrivi nel backend
- [Da feed ad articolo](../../administrator/modules/01-feedimport.md)
- [Ricerca](20-search.md)
