---
title: Alias content part
description: Mostra un altro content part in questa pagina senza duplicarne il contenuto.
sidebar_position: 29
---

# Alias content part

Usa il content part **Alias parte di contenuto** per mostrare un content part esistente su un altro articolo. Usa lo stesso contenuto, quindi le modifiche al content part originale compaiono ovunque venga usato l'alias.

![Impostazioni Contentpart alias nell'editor degli articoli](/img/manual/it/contentpart-alias/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Alias ID | Numero del content part da mostrare. Inserisci il numero o usa il pulsante della sitemap per selezionare il content part. |
| Display (block) setting of contentpart alias | Selezionato: il content part originale mantiene la propria area di visualizzazione. Non selezionato: si applica l'area di visualizzazione di questo content part alias. |
| Spaces of contentpart alias | Selezionato: il content part originale mantiene la propria spaziatura. Non selezionato: si applica la spaziatura di questo content part alias. |
| Titles of contentpart alias | Selezionato: il content part originale mantiene il proprio titolo e sottotitolo. Non selezionato: si applicano titolo e sottotitolo di questo content part alias. |
| Top link setting of contentpart alias | Selezionato: il content part originale mantiene la propria impostazione del link superiore. Non selezionato: si applica l'impostazione del link superiore di questo content part alias. |
| Visibility of contentpart alias | Selezionato: il content part originale deve essere visibile. Se è nascosto, questo content part alias non mostra nulla. |

### Caselle di controllo di acquisizione {/* #take-over-checkboxes */}

Ogni casella di controllo di acquisizione usa la stessa regola:

- Selezionata: il content part originale mantiene il proprio valore.
- Non selezionata: si applica il valore di questo content part alias.

Per **Visibilità dell’alias parte di contenuto**, la casella selezionata aggiunge un controllo: il content part originale deve essere visibile, altrimenti l'alias non mostra nulla.

## Note {/* #notes */}

:::note
Il content part alias non crea contenuto proprio. Modifica il content part originale per cambiarne testo o impostazioni.
:::

:::note
Quando l'alias ha una destinazione valida, un pulsante di modifica accanto a **ID alias** apre il content part originale.
:::

:::note
Il tipo del content part originale è mostrato accanto al pulsante di modifica.
:::

:::note
L'alias usa layout e impostazioni del content part originale, tranne i valori di acquisizione non selezionati.
:::

:::note
L'Alias ID seleziona un content part, non un intero articolo. Usa Teaser/link article per mostrare un articolo.
:::

:::note
Eliminare o modificare un alias non cambia il content part originale.
:::

:::warning
Una destinazione mancante, eliminata o nel cestino non mostra nulla. Un ID memorizzato che non esiste più viene svuotato quando salvi l'alias.
:::

:::warning
Non puntare un alias a un altro alias. Una catena di alias non mostra alcun contenuto.
:::

:::warning
Se il content part originale è una parte di modulo e il modulo non è installato, il modulo mostra un avviso.
:::

## Vedi anche {/* #see-also */}

- [Teaser/link articolo](17-teaser-link-article.md)
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
- [Content part](index.md)
