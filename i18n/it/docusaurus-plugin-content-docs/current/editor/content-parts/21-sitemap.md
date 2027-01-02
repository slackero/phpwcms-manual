---
title: Sitemap
description: Mostra i livelli della struttura sotto un livello iniziale come elenco annidato con link facoltativi agli articoli.
sidebar_position: 21
---

# Sitemap

Usa il content part **Mappa del sito** per percorrere i livelli della struttura sotto un livello iniziale e stamparli come elenco annidato. Puoi aggiungere gli articoli contrassegnati per la sitemap di ogni livello.

![Modulo del content part Sitemap](/img/manual/it/sitemap/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Before | HTML facoltativo mostrato prima della sitemap. |
| After | HTML facoltativo mostrato dopo la sitemap. |
| Level icon | URL dell'immagine usata come icona elenco di ogni voce del livello della struttura. |
| Article icon | URL dell'immagine usata come icona elenco di ogni voce di articolo. |
| Start at | Livello della struttura in cui inizia l'elenco. **Indice (prima pagina del sito)** parte dal livello superiore. |
| Display | Scegli **Solo livelli di struttura** o **Livelli di struttura + articoli**. |
| Without start level | Non stampare il livello iniziale come prima voce; stampa solo i suoi livelli figli. |
| Level class | Classe CSS per l'elenco dei livelli. |
| Article class | Classe CSS per l'elenco degli articoli. |
| Counter | Scegli **Aggiungi al nome della classe** per aggiungere il numero di profondità di annidamento a entrambi i nomi di classe. |

## Configurare la sitemap {/* #configure-the-sitemap */}

1. Scegli il livello **Inizia da**. **Indice (prima pagina del sito)** parte dal livello superiore della struttura.
2. Scegli **Visualizzazione**: **Solo livelli di struttura** o **Livelli di struttura + articoli**.
3. Facoltativo: attiva **Senza livello iniziale** per omettere il livello iniziale e stampare solo i suoi livelli figli.
4. Facoltativo: inserisci l'HTML **Prima** e **Dopo** mostrato attorno alla sitemap.
5. Facoltativo: inserisci gli URL delle immagini **Icona livello** e **Icona articolo** usate come icone elenco.
6. Facoltativo: inserisci una **Classe livello** e una **Classe articolo** e scegli **Aggiungi al nome della classe** in **Contatore**.
7. Fai clic su **Salva & chiudi**.

## Note {/* #notes */}

:::note
Un livello con un reindirizzamento collega direttamente alla sua destinazione di reindirizzamento.
:::

:::note
Un livello elenca i suoi articoli solo quando più di un articolo è contrassegnato per la sitemap.
:::

:::note
Gli articoli seguono l'ordine degli articoli del livello della struttura. Gli articoli con una priorità sono elencati per primi.
:::

:::warning
Compaiono solo i livelli visibili ai visitatori. I livelli nascosti, i livelli che solo gli utenti registrati possono aprire e i livelli contrassegnati **No sitemap** vengono saltati.
:::

:::warning
Gli articoli compaiono solo quando l'articolo è attivo, visibile e ha l'interruttore di stato **Mappa del sito** abilitato.
:::

## Vedi anche {/* #see-also */}

- [Menu articoli](18-article-menu.md)
- [Albero della struttura](../structure/01-structure-tree.md)
- [Spostare e ordinare](../articles/03-move-and-sort.md)
