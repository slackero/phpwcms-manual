---
title: E-card
description: Consenti ai visitatori di scegliere un'immagine e inviarla con un messaggio personale come e-card via email.
sidebar_position: 24
---

# E-card

Usa il content part **Cartolina elettronica** per mostrare un modulo per scegliere e inviare una cartolina di auguri. Un visitatore sceglie un'immagine, inserisce i dati di mittente e destinatario e un messaggio facoltativo, e il sito invia la cartolina al destinatario via email.

![Modulo del content part E-card](/img/manual/it/ecard/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Subject | Oggetto dell'email dell'e-card. Lascia vuoto per usare la didascalia dell'immagine. |
| Selector | Come il visitatore sceglie una cartolina: **Pulsante di opzione** mostra un pulsante di opzione sotto ogni immagine; **Funzionalità JavaScript** usa il tuo codice hover e clic sulla didascalia. |
| onMouseOver | Codice eseguito quando il visitatore punta sulla didascalia di una cartolina. Usato solo in modalità JavaScript. |
| onClick | Codice eseguito quando il visitatore fa clic sulla didascalia di una cartolina. Usato solo in modalità JavaScript. |
| onMouseOut | Codice eseguito quando il visitatore lascia la didascalia di una cartolina. Usato solo in modalità JavaScript. |
| Image | Immagini offerte come cartoline. Selezionale nel browser delle immagini, poi ordinale con **Muovi su** e **Muovi giù**. |
| Alignment | Allineamento del selettore di cartoline: **Sinistra (standard)**, **Centro** o **Destra**. |
| Size | Dimensione dell'immagine della cartolina. Imposta **Max. larghezza** e **Max. altezza** in pixel. Lascia un valore a 0 per mantenere l'immagine proporzionale. |
| Column | Numero di immagini di cartoline per riga, da 1 a 25. |
| Image space | Spazio orizzontale tra le immagini delle cartoline in pixel. |
| Click enlarge | Memorizzato con il content part, ma il renderer delle e-card non lo usa; l'opzione non ha effetto. |
| Title/e-card | Una riga di didascalia per immagine, nello stesso ordine delle immagini. Una riga che inizia con `~` è usata solo come didascalia e l'immagine non è offerta come cartolina. Aggiungi una seconda parte dopo `\|` per mantenere la prima riga per l'elenco di scelta. |
| Form tmpl | Layout HTML del modulo. |
| Sent tmpl | Layout HTML del messaggio mostrato dopo un invio riuscito. |
| Mail tmpl | Layout HTML dell'email che riceve il destinatario. Lascia vuoto per usare il layout integrato. |

## Configurare l'e-card {/* #configure-the-e-card */}

1. Facoltativo: inserisci l'**Argomento** dell'email. Lascialo vuoto per usare la didascalia dell'immagine come oggetto.
2. Scegli il **Selettore**: **Pulsante di opzione** o **Funzionalità JavaScript**. Compila **onMouseOver**, **onClick** e **onMouseOut** solo per la modalità JavaScript.
3. Seleziona le immagini delle cartoline con il browser delle immagini, poi ordinale con **Muovi su** e **Muovi giù**.
4. Imposta **Allineamento**, **Dimensione** (**Max. larghezza** e **Max. altezza**), **Colonna** e **Spazio immagine**.
5. **Clicca per fare allargare** non ha effetto sulle e-card; lascialo disattivato.
6. Inserisci una riga di didascalia per immagine in **Titolo/cartolina elettronica**. Una riga che inizia con `~` è mostrata solo come didascalia e non è offerta come cartolina.
7. Facoltativo: modifica i layout **Modello modulo**, **Modello inviato** e **Modello email**.
8. Fai clic su **Salva & chiudi**.

## Note {/* #notes */}

:::note
Un invio riuscito mostra il testo di conferma e invia subito la cartolina via email. Nulla viene memorizzato nel backend.
:::

:::note
I layout di modulo, conferma ed email usano segnaposto come `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###` e `###ECARD_SUBJECT###`. L'elenco di scelta sostituisce `###ECARD_CHOOSER###`; un tag form viene aggiunto automaticamente attorno al tuo layout, quindi ometti i tag `<form>`.
:::

:::note
La cartolina viene inviata con le impostazioni email del sito.
:::

:::warning
Il visitatore deve inserire indirizzi email validi di mittente e destinatario. Quando un indirizzo è mancante o non valido, il modulo mostra un errore e conserva i valori inseriti.
:::

## Vedi anche {/* #see-also */}

- [Modulo](25-form.md)
- [Immagini](09-images.md)
- [Centro file](../files-images/01-file-center.md)
