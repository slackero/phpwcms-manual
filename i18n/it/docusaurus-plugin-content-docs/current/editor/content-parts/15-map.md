---
title: Mappa
description: Mostra una mappa di località su un'immagine grafica caricata con marcatori cliccabili e voci informative.
sidebar_position: 15
---

# Mappa

Usa il content part **Mappa** per mostrare una mappa di località su un'immagine mappa statica fornita dal template, con ogni località inserita come punto su quell'immagine. I visitatori vedono i marcatori e possono farne clic su uno per leggere titolo, CAP, città e testo informativo della località; il content part è basato su file e non si collega a Google Maps o OpenStreetMap.

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

![Modulo del content part Map con selettore dell'immagine mappa ed elenco delle località](/img/manual/it/map/01-editor.webp)

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un file template di mappa dall'elenco, ad esempio `default_map.html`. L'elenco mostra i file template di mappa disponibili nel set di template e non offre un'opzione predefinita. |
| Map | Seleziona l'immagine mappa dalle immagini JPG, GIF e PNG disponibili. Le località possono essere aggiunte solo dopo aver selezionato un'immagine. |
| X | Imposta la posizione orizzontale in pixel della nuova località sull'immagine mappa. |
| Y | Imposta la posizione verticale in pixel della nuova località sull'immagine mappa. |
| Location title | Inserisci il nome della località. Questo campo è obbligatorio. |
| Zip, postal code | Inserisci il CAP o codice postale della località. |
| City | Inserisci la città della località. |
| Entry/info | Aggiungi la descrizione della località. |
| Location list | Mostra le località esistenti con le loro posizioni X e Y e il titolo. Usa il pulsante di modifica o di eliminazione per cambiare una località. |
| Text | Aggiungi un testo introduttivo che compare con la mappa. |

## Note {/* #notes */}

:::note
Fai clic su **open map** accanto ai campi **X** e **Y** per scegliere la posizione con un clic sull'immagine mappa. Questo compila entrambi i campi.
:::

:::note
La **Elenco posizioni** viene salvata con il pulsante **Salva** del content part. Fai clic su **Salva & chiudi** dopo aver aggiunto o modificato località.
:::

:::note
Ogni marcatore di località sulla mappa è cliccabile. Apre la voce informativa di quella località.
:::

:::note
L'elenco delle località è ordinato per codice postale e città.
:::

:::note
Usa il campo **Testo** per un'introduzione sopra o accanto alla mappa, a seconda del template.
:::

:::note
I valori **X** e **Y** sono posizioni in pixel sull'immagine mappa. La posizione 0 è l'angolo in alto a sinistra dell'immagine.
:::

:::note
La mappa e i suoi marcatori sono disegnati dall'immagine selezionata e dalle coordinate memorizzate. Il marcatore è disegnato come un piccolo rettangolo centrato sulla posizione impostata. L'immagine mappa stessa resta invariata.
:::

:::note
Un marcatore apre la voce informativa della sua località nella stessa pagina. La pagina mostra titolo, CAP, città e testo **Voce/info** di quella località.
:::

:::note
Fai di nuovo clic su un marcatore per mostrare un'altra località. La mappa conserva la località selezionata nell'indirizzo della pagina.
:::

:::note
L'impostazione **Modello** controlla la cornice e la casella informativa attorno alla mappa. L'elenco mostra i file template di mappa disponibili nel set di template.
:::

:::note
Se il set di template non ha un template di mappa, il content part usa il proprio layout integrato.
:::

:::tip
Le immagini mappa risiedono nella cartella map del template. Chiedi all'amministratore di aggiungere l'immagine mappa al template prima di creare il content part.
:::

:::warning
Devi selezionare un'immagine **Mappa** prima di poter aggiungere località.
:::

:::warning
Inserisci una **Titolo posizione**. Il salvataggio di una località senza titolo fallisce con un errore.
:::

:::warning
**Elimina** nell'elenco delle località rimuove una località dalla mappa. La località non viene più mostrata sul sito web in seguito.
:::

## Vedi anche {/* #see-also */}

- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
- [Creare un articolo](../articles/01-create-article.md)
- [Content part](index.md)
