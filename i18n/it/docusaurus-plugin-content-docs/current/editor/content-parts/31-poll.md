---
title: Sondaggio
description: Esegui un sondaggio a scelta singola e mostra i risultati come barre percentuali dopo il voto.
sidebar_position: 31
---

# Sondaggio

Usa il content part **Sondaggio** per aggiungere un voto a scelta singola. I visitatori selezionano una scelta e la inviano, poi vedono i risultati come barre percentuali; ogni visitatore può votare una volta per indirizzo IP.

![Impostazioni Poll nell'editor degli articoli](/img/manual/it/poll/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| CSS [class] | Classe CSS facoltativa per il contenitore del sondaggio. |
| Button text | Testo sul pulsante di voto. |
| Choices | Scelte di risposta, una per riga. Ogni riga corrisponde all'immagine nella stessa posizione. |
| Image | Immagine facoltativa per ogni scelta. Seleziona le immagini dal file center e usa i pulsanti freccia per impostarne l'ordine. |
| Size | **Max. larghezza** e **Max. altezza** limitano le immagini delle scelte in pixel. **Clicca per fare allargare** imposta l'opzione di ingrandimento per le immagini selezionate. |

### Scelte di esempio {/* #example-choices */}

```text
Yes
No
Not sure
```

## Note {/* #notes */}

:::note
Le scelte sono testo semplice. Le interruzioni di riga definiscono l'ordine delle risposte.
:::

:::note
L'ordine delle immagini corrisponde all'ordine delle scelte. La prima immagine appartiene alla prima riga di scelta.
:::

:::note
Lascia vuoto il campo immagine per mostrare scelte solo testuali.
:::

:::note
Il risultato mostra ogni scelta, la sua immagine, una percentuale e una barra.
:::

:::note
**Max. larghezza** limita le immagini delle scelte. Lascia **Max. altezza** a 0 per mantenere le proporzioni dell'immagine.
:::

:::note
Il modulo di voto e il risultato usano gli stessi limiti di dimensione delle immagini.
:::

:::note
**Clicca per fare allargare** è memorizzato con le immagini ma non cambia le immagini del sondaggio in questa versione.
:::

:::note
I visitatori vedono il risultato subito dopo aver votato. Le visite successive dallo stesso indirizzo IP mostrano la tabella dei risultati.
:::

:::note
Il sondaggio memorizza solo i totali dei voti. Non conserva record dei singoli voti.
:::

:::warning
Ogni visitatore vota una volta per indirizzo IP. Dopo il voto, il modulo viene sostituito dalla tabella dei risultati.
:::

:::warning
Cambiare l'ordine delle righe di scelta cambia anche a quale testo appartiene ogni totale memorizzato.
:::

## Vedi anche {/* #see-also */}

- [Modulo](25-form.md)
- [Libro degli ospiti/commenti](28-guestbook.md)
- [Login frontend](34-frontend-login.md)
