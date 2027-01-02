---
title: Elenco di link
description: "Renderizza una voce per riga come elenco di link gestito da template con destinazioni e titoli."
sidebar_position: 8
---

# Elenco di link

Usa il content part **Link lista** per aggiungere un elenco di link. Inserisci una voce per riga in testo semplice, con un nome, un URL e un titolo di suggerimento facoltativo; il template scelto definisce come viene renderizzato ogni link.

![Modulo del content part Link list con l'area di testo Link list](/img/manual/it/linklist/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Seleziona un template di content part dall'elenco oppure lascialo vuoto per usare quello predefinito. |
| Link list | Inserisci una voce per riga nella forma `name \| link \| title`. Il titolo è facoltativo. |

## Sintassi delle righe {/* #line-syntax */}

Separa i campi con una barra verticale `|`. Il terzo campo, il titolo, è facoltativo.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- Una riga con nome, link e titolo mostra il nome come testo del link e il titolo come suggerimento.
- Una riga con solo un URL usa l'URL sia come destinazione del link sia come testo del link.
- Per aggiungere una destinazione frame, scrivila come seconda parola del campo link, ad esempio `https://example.org/ _blank`.

## Note {/* #notes */}

:::note
Se il titolo è vuoto, il link non ha un suggerimento.
:::

:::note
Gli spazi multipli in una riga vengono compressi in uno prima del salvataggio.
:::

:::note
La destinazione frame viene presa dalla seconda parola separata da spazi del campo link.
:::

:::note
Il template controlla il contenitore dell'elenco e il markup di ogni voce. I template forniti renderizzano un elenco non ordinato di link.
:::

:::note
Titolo e sottotitolo del content part compaiono sopra l'elenco quando il template li mostra.
:::

:::warning
Senza voci, il blocco dell'elenco non viene prodotto affatto.
:::

## Vedi anche {/* #see-also */}

- [Link ed email](07-link-email.md) per un link diretto o un indirizzo email
- [Elenco file](16-filelist.md) per un elenco di download
- [Teaser/link articolo](17-teaser-link-article.md)
