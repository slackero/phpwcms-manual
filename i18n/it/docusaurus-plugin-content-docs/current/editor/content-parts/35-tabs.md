---
title: Schede
description: Mostra schede con titolo o sezioni a fisarmonica all'interno di un content part oppure raggruppa più content part.
sidebar_position: 35
---

# Schede

Usa il content part **Schede (tab)** per mostrare più sezioni con titolo che cambiano senza ricaricare la pagina, per dettagli di prodotto, istruzioni o domande. Puoi anche raggruppare content part separati in un blocco a schede o a fisarmonica.

![Impostazioni del content part Tabs nell'editor degli articoli](/img/manual/it/tabs/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout del blocco a schede, come schede o una fisarmonica. |
| Disable WYSIWYG editor | Usa un campo di testo semplice per i corpi delle schede invece dell'editor di testo formattato. |
| Add tab | Aggiunge una nuova scheda all'elenco. Trascina la maniglia per riordinare le schede. Usa il pulsante cestino per eliminare una scheda. |
| Tab | Titolo mostrato sulla scheda o sull'intestazione della fisarmonica. |
| Headline | Titolo facoltativo sopra il corpo della scheda. |
| Link | Link facoltativo di approfondimento per la scheda. |
| Text (multi-line) | Corpo della scheda. L'etichetta è **WYSIWYG HTML** quando **Disabilita l’editor WYSIWYG** è selezionato, e **Testo (multi-riga)** quando l'editor è abilitato. |
| Pulsante occhio | Mostra o nasconde la scheda nel frontend. Una scheda nascosta conserva il proprio contenuto. |
| Custom fields | Campi aggiuntivi definiti dal template selezionato compaiono per ogni scheda. |

## Note {/* #notes */}

:::note
Il testo delle schede è incluso nella ricerca dell'articolo.
:::

:::note
Il pulsante occhio attivo mostra la scheda. Un occhio barrato nasconde la scheda senza eliminarne il contenuto.
:::

:::note
Aggiungi una **Titolo** quando il corpo della scheda necessita di un proprio titolo. Questo titolo è separato dal titolo della scheda.
:::

:::note
Un **Link** aggiunge un link di approfondimento alla scheda. Non sostituisce il corpo della scheda.
:::

:::note
I campi personalizzati compaiono solo quando il template selezionato li definisce. Le etichette dei campi provengono dalla definizione del template.
:::

:::note
Titoli delle schede e testo personalizzato accettano i tag di lingua `@@...@@`. phpwcms li sostituisce con la traduzione per la lingua del visitatore.
:::

## Raggruppare i content part con Subsection {/* #group-content-parts-with-subsection */}

Usa l'impostazione **Sottosezione** nelle impostazioni comuni del content part per combinare più content part in un blocco a schede o a fisarmonica.

1. Imposta **Visualizzazione** di ogni content part sulla stessa area, di solito **Colonna principale**.
2. Imposta **Sottosezione** su **Schede (tab)** o **Gruppo (accordion)**.
3. Inserisci lo stesso **Numero** per tutti i content part che appartengono insieme.
4. Inserisci un **Titolo sottosezione** quando il blocco necessita di un titolo.
5. Salva i content part. Compaiono insieme in un blocco nell'ordine dell'articolo.

I content part con valori **Numero** diversi formano blocchi a schede o a fisarmonica separati.

## Vedi anche {/* #see-also */}

- [FAQ](33-faq.md)
- [Lingue](../languages/01-languages.md)
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
