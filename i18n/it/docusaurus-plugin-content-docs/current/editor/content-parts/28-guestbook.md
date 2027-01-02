---
title: Libro degli ospiti/commenti
description: Raccogli voci dei visitatori in un guestbook o elenco di commenti con captcha, login e caricamento immagini facoltativi.
sidebar_position: 28
---

# Libro degli ospiti/commenti

Usa il content part **Guestbook/comment** per aggiungere un modulo di iscrizione e un elenco di voci dei visitatori per una pagina di guestbook o per commenti su un articolo. Le voci sono memorizzate separatamente dal testo dell'articolo, quindi modificare l'articolo non le elimina.

![Impostazioni guestbook e commenti nell'editor degli articoli](/img/manual/it/guestbook/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout del modulo, dell'elenco delle voci e dei messaggi. |
| Alias ID | ID di un altro content part Guestbook/comment di cui questa parte mostra e raccoglie le voci. Lascia vuoto per un thread separato. |
| Listing | **List all entries** mostra tutte le voci in una pagina. **List** pagina e usa **Per page** per il numero di voci in ogni pagina. |
| Show for users logged in only | I visitatori non connessi vedono un suggerimento di login invece del modulo e dell'elenco. |
| Post for users logged in only | L'elenco resta pubblico. I visitatori non connessi vedono un suggerimento di login invece del modulo. |
| Image upload | Consente un'immagine con ogni voce. Imposta il limite **Filesize** per i caricamenti. |
| Sorting | **Date/time Descending** mostra prima le voci più recenti. **Date/time Ascending** mostra prima le voci più vecchie. |
| Verification | Abilita il captcha. **Captcha code length** imposta il numero di caratteri nel codice. |
| URL | **Enable remote URL validation** controlla un indirizzo di sito web inviato prima di accettare la voce. |
| Banned words | Parole filtrate dalle voci, separate da spazi. |
| Flooding | Tempo minimo in secondi tra due invii. **Set cookie** imposta anche un cookie per il controllo. |
| Notify by email | Invia un avviso per ogni nuova voce all'indirizzo email che inserisci. |
| Edit | Apre l'elenco delle voci esistenti così puoi modificarle o spostarle nel cestino. |

## Note {/* #notes */}

:::note
Le voci sono memorizzate separatamente dall'articolo. Le modifiche all'articolo non le rimuovono.
:::

:::note
Le opzioni riservate agli utenti connessi usano lo stato di login del frontend del visitatore. Il sito necessita di un content part Frontend login perché i visitatori possano accedere.
:::

:::note
Le notifiche email usano un messaggio predefinito a meno che non sia installato un messaggio di notifica personalizzato.
:::

:::note
Il modulo delle voci consente ai visitatori di mostrare il proprio indirizzo email, nasconderlo o mostrare un indirizzo offuscato.
:::

:::note
Il valore **Per page** si applica solo quando **Listing** è impostato su **List**.
:::

:::note
Le voci sono ordinate per data e ora di creazione.
:::

:::note
L'elenco **Banned words** filtra sia le voci nuove sia quelle esistenti.
:::

:::note
Con **Image upload** attivo, i visitatori possono allegare un'immagine in formato JPG, GIF o PNG.
:::

:::tip
Usa lo stesso **Alias ID** in più content part per condividere un unico thread di voci.
:::

:::warning
Contrassegna una voce come cestinata nell'area **Edit** per nasconderla dall'elenco.
:::

:::warning
I messaggi che contengono markup di link sono trattati come spam e nascosti dall'elenco.
:::

## Vedi anche {/* #see-also */}

- [Login frontend](34-frontend-login.md)
- [Modulo](25-form.md)
- [Newsletter](27-newsletter-cp.md)
