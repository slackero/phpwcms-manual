---
title: FAQ
description: Mostra una domanda con una risposta formattata e un'immagine facoltativa.
sidebar_position: 33
---

# FAQ

Usa il content part **FAQ** per mostrare una domanda con la sua risposta e aggiungi un content part FAQ per domanda per costruire un elenco. I layout forniti possono mostrare le voci come schede o come fisarmoniche comprimibili.

![Impostazioni FAQ nell'editor degli articoli](/img/manual/it/faq/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout di domanda e risposta, come schede o una fisarmonica comprimibile. |
| Question | Domanda in testo semplice. È mostrata come titolo. |
| Answer | Risposta formattata nell'editor di testo formattato. |
| Image | Immagine facoltativa selezionata dal file center. Usa il pulsante di eliminazione per rimuoverla. |
| Size | **Max. larghezza** e **Max. altezza** limitano l'immagine in pixel. **Clicca per fare allargare** collega l'immagine a una vista più grande. |
| Caption | Testo sotto l'immagine. La prima riga è mostrata come testo della didascalia. Le righe successive impostano link e titolo della didascalia. |

### Immagine e didascalia {/* #image-and-caption */}

- Seleziona un'immagine dal file center. L'anteprima compare accanto al campo della didascalia.
- La prima riga della didascalia viene stampata sotto l'immagine.
- Le righe successive della didascalia impostano link e titolo dell'immagine.
- Un link della didascalia sostituisce il link **Clicca per fare allargare**.

## Note {/* #notes */}

:::note
Il campo Question è testo semplice. Usa il campo Answer per formattazione, elenchi e link.
:::

:::note
L'elenco **Modello** offre i template del set di template attivo (ad esempio `bootstrap-5:accordion.tmpl`) più `default.tmpl`. Quando non è memorizzato alcun template, phpwcms ripiega su `faq.tmpl` del set di template attivo, che stampa titolo e sottotitolo del content part quando sono compilati. Solo il ripiego integrato e `default.tmpl` li nascondono.
:::

:::note
Se lasci vuoto il campo immagine, la voce FAQ mostra solo domanda e risposta.
:::

:::note
I layout a fisarmonica forniti consentono di aprire ogni voce singolarmente. Le schede mostrano tutto il contenuto contemporaneamente.
:::

:::note
Il template controlla se la domanda compare come titolo o come pulsante.
:::

:::note
**Max. larghezza** e **Max. altezza** limitano l'immagine mostrata con la risposta.
:::

:::note
Il campo **Risposta** accetta la stessa formattazione di testo formattato degli altri campi di testo formattato.
:::

:::note
Un link nella didascalia ha priorità su **Clicca per fare allargare**.
:::

:::tip
Aggiungi un content part per ogni domanda. Usa lo stesso **Modello** per tutte le voci di un elenco FAQ.
:::

:::tip
Usa il pulsante di eliminazione accanto a **Immagine** per rimuovere un'immagine prima di salvare.
:::

:::tip
Controlla l'elenco FAQ nel frontend dopo aver cambiato il **Modello** di una voce.
:::

:::tip
Mantieni breve il testo della domanda in modo che il titolo o il pulsante della fisarmonica resti leggibile.
:::

## Vedi anche {/* #see-also */}

- [Ricetta](32-recipe.md)
- [CP personalizzato](36-custom-cp.md)
- [Schede](35-tabs.md)
