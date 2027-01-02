---
title: Link ed email
description: "Produce un link diretto o un indirizzo mailto come singolo anchor."
sidebar_position: 7
---

# Link ed email

Usa il content part **Link & email** per produrre un link nella pagina. Il link può essere un URL esterno o un indirizzo email, e il testo del link e la destinazione del link sono lo stesso valore, quindi un URL esterno viene mostrato come il proprio indirizzo.

![Modulo del content part Link & email con i campi Direct link e Target](/img/manual/it/link-email/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. Questo content part usa un markup di output fisso, quindi la selezione non cambia il risultato. |
| Direct link | Inserisci l'URL o l'indirizzo email `mailto:`. |
| Target | Scegli dove si apre il link: in una nuova finestra, nel frame padre, nella stessa finestra senza frame o nello stesso frame o finestra. Lascialo vuoto per il valore predefinito. |

## Esempi {/* #examples */}

Inserisci un indirizzo email con il prefisso `mailto:`:

```text
mailto:name@example.com
```

La pagina mostra l'indirizzo senza il prefisso e il link apre un programma di posta.

Inserisci un URL esterno:

```text
https://www.phpwcms.org/
```

L'indirizzo completo viene mostrato come testo del link.

## Note {/* #notes */}

:::note
Per un indirizzo email, inserisci `mailto:` seguito dall'indirizzo. La pagina mostra l'indirizzo senza il prefisso `mailto:`.
:::

:::note
Per un URL esterno, l'indirizzo funge anche da testo visibile del link.
:::

:::note
L'attributo target viene aggiunto solo quando selezioni una destinazione.
:::

:::note
L'output è racchiuso dai valori predefiniti del layout del tuo template, quindi il link compare nel proprio blocco.
:::

:::note
La selezione **Modello** non ha alcun effetto su questo content part perché il suo markup è fisso.
:::

:::tip
Il link è memorizzato come lo inserisci. Controlla il risultato nella pagina dopo il salvataggio.
:::

## Vedi anche {/* #see-also */}

- [Elenco di link](08-linklist.md) per più link
- [Teaser/link articolo](17-teaser-link-article.md) per un teaser che collega a un articolo
- [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)
