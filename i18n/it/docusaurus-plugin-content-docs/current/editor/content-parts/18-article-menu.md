---
title: Menu articoli
description: Elenca gli articoli di un livello della struttura come menu semplice con riepiloghi facoltativi.
sidebar_position: 18
---

# Menu articoli

Usa il content part **Article menu** per elencare gli articoli di un livello della struttura come menu semplice. Puoi mostrare un testo di riepilogo facoltativo sotto ogni voce e contrassegnare l'articolo attualmente aperto.

![Modulo del content part Article menu](/img/manual/it/article-menu/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articles** nel menu principale e scegli **Article center**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Add new content part**.
4. Compila il modulo e fai clic su **Save & close**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Site level | Scegli **Current site level** per elencare gli articoli del livello in cui si trova questo content part oppure seleziona un altro livello dall'elenco della struttura. |
| Display | Scegli il formato di output dell'elenco: `ul`, `div`, `dl`, `span` o **Table**. |
| CSS class | Nome di una classe CSS per il contenitore dell'elenco. La voce attiva riceve il nome della classe con `-active` aggiunto. |
| Numbered instead of article titles | Mostra il numero di posizione di ogni voce invece del titolo. |
| Label | Testo facoltativo mostrato una volta all'interno dell'elenco prima delle voci. |
| Break | Testo facoltativo inserito tra due voci. |
| Summary | Mostra il riepilogo dell'articolo sotto ogni voce del menu. |
| Max. Chars | Limita il riepilogo a questo numero di caratteri. |
| [More…] link | Testo del link aggiunto a un riepilogo accorciato e che punta all'articolo. |
| Wrap article title | Racchiude ogni link in un tag HTML come `p`, `div`, `span`, un titolo, `pre`, `blockquote` o `em`. |
| Hide active article in article menu | Esclude dall'elenco l'articolo attualmente mostrato. |

## Configurare il menu {/* #configure-the-menu */}

1. Scegli il **Site level**. **Current site level** elenca gli articoli del livello che contiene questo content part.
2. Scegli il formato **Display**. Seleziona `ul` o `div` per un menu semplice, `dl` per elenchi di definizioni, `span` per un menu in linea oppure **Table** per un layout a tabella.
3. Facoltativo: inserisci una **CSS class** per applicare stili all'elenco e alla voce attiva.
4. Facoltativo: attiva **Summary**, poi imposta **Max. Chars** e il testo **[More…] link** per accorciare i riepiloghi lunghi.
5. Facoltativo: inserisci una **Label** e un testo **Break** per separare le voci.
6. Facoltativo: attiva **Hide active article in article menu** per tenere l'articolo aperto fuori dall'elenco.
7. Fai clic su **Save & close**.

## Note {/* #notes */}

:::note
Le voci seguono l'ordine degli articoli impostato per il livello della struttura. Gli articoli contrassegnati con una priorità sono elencati per primi.
:::

:::note
Il link dell'articolo aperto riceve il nome della classe `-active`, ad esempio `menu-active` quando la tua classe CSS è `menu`. Senza una classe CSS il suffisso è `alink-active`.
:::

:::warning
Compaiono solo gli articoli attivi e visibili. Le voci nascoste e le voci fuori dal loro intervallo di date vengono saltate.
:::

## Vedi anche {/* #see-also */}

- [Teaser/link articolo](17-teaser-link-article.md)
- [News](19-news.md)
- [Sitemap](21-sitemap.md)
