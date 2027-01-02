---
title: Contenuto esterno
description: Includi il contenuto di un file di pagina locale o di un indirizzo web remoto in un articolo.
sidebar_position: 23
---

# Contenuto esterno

Usa il content part **Ext. content** per richiamare il contenuto di un file o di un indirizzo web nell'articolo. Puoi scegliere un file dai file di pagina oppure inserire un percorso o un URL personalizzato.

![Modulo del content part Ext. content](/img/manual/it/ext-content/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| File from structure | Usa il file selezionato nell'elenco dei file sotto. |
| Custom path/file or URL | Usa il percorso o l'indirizzo web digitato nel campo di testo accanto ai pulsanti di opzione. |
| File/URL | Campo di testo per il percorso o l'indirizzo web personalizzato. Inserisci un percorso di file o un URL completo, ad esempio `https://example.com/page.html`. |
| Select file | Elenco dei file di pagina disponibili. Fai clic su un pulsante di opzione per scegliere un file. I file accettati sono file HTML, di testo, template e PHP. |

## Configurare la sorgente {/* #configure-the-source */}

1. Scegli **File from structure** per usare un file dall'elenco dei file di pagina.
2. Fai clic sul pulsante di opzione accanto a un file in **Select file**. Il file selezionato viene memorizzato direttamente; il campo **File/URL** non viene usato in questa modalità.
3. Oppure scegli **Custom path/file or URL** e digita un percorso o un indirizzo web nel campo **File/URL**.
4. Fai clic su **Save & close**.

## Note {/* #notes */}

:::note
Il testo da un indirizzo web remoto viene ripulito prima dell'output. Script, stili, gestori di eventi ed elementi sconosciuti vengono rimossi. Link e immagini continuano a funzionare perché gli indirizzi relativi diventano assoluti.
:::

:::note
L'HTML da una pagina remota mostra solo il contenuto tra i tag body, non la pagina circostante.
:::

:::note
Il content part non ha un template. Il testo incluso viene mostrato così com'è dopo la pulizia.
:::

:::note
I file di testo semplice vengono codificati in HTML quando mostrati come testo. Le interruzioni di riga non vengono convertite, quindi collassano in una sola riga.
:::

:::note
I file HTML mostrano il contenuto tra i tag body. Il markup senza tag body viene mostrato così com'è.
:::

:::note
Titolo e sottotitolo del content part compaiono sopra il contenuto incluso come negli altri content part.
:::

:::note
Modifica o sostituisci un file di pagina alla sorgente. Il content part non copia il file nell'articolo.
:::

:::tip
Aggiungi `CACHE=seconds` come seconda parola separata da spazio dopo un indirizzo web per memorizzare il contenuto recuperato per quel numero di secondi, ad esempio `https://example.com/page.html CACHE=3600`.
:::

:::tip
Il content part mostra lo stesso file a ogni richiesta della pagina. Usa l'opzione di cache in modalità URL manuale per ridurre le richieste remote.
:::

:::warning
In modalità **Custom path/file or URL**, l'indirizzo viene controllato al salvataggio. Un indirizzo malformato o che non usa HTTP o HTTPS viene rifiutato e il campo viene svuotato. Un indirizzo valido che non può essere raggiunto viene conservato.
:::

:::warning
Sono accettati solo i file all'interno della cartella dei file di pagina. Un percorso che esce da questa cartella viene svuotato al salvataggio.
:::

:::warning
Quando l'installazione non consente PHP inline, i file PHP locali vengono mostrati come testo semplice invece di essere eseguiti. Un avviso sotto l'elenco dei file te lo ricorda.
:::

:::warning
Contatta l'amministratore quando un indirizzo web remoto viene rifiutato. L'installazione può bloccare i contenuti remoti.
:::

## Vedi anche {/* #see-also */}

- [HTML](02-html.md)
- [Codice](04-code.md)
- [Testo semplice](00-plaintext.md)
