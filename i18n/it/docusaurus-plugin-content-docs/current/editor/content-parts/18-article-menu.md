---
title: Menu articoli
description: Elenca gli articoli di un livello della struttura come menu semplice con riepiloghi facoltativi.
sidebar_position: 18
---

# Menu articoli

Usa il content part **Menu articoli** per elencare gli articoli di un livello della struttura come menu semplice. Puoi mostrare un testo di riepilogo facoltativo sotto ogni voce e contrassegnare l'articolo attualmente aperto.

![Modulo del content part Article menu](/img/manual/it/article-menu/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Site level | Scegli **Livello corrente del sito** per elencare gli articoli del livello in cui si trova questo content part oppure seleziona un altro livello dall'elenco della struttura. |
| Display | Scegli il formato di output dell'elenco: `ul`, `div`, `dl`, `span` o **Tabella**. |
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

1. Scegli il **Livello del sito**. **Livello corrente del sito** elenca gli articoli del livello che contiene questo content part.
2. Scegli il formato **Visualizzazione**. Seleziona `ul` o `div` per un menu semplice, `dl` per elenchi di definizioni, `span` per un menu in linea oppure **Tabella** per un layout a tabella.
3. Facoltativo: inserisci una **Classe CSS** per applicare stili all'elenco e alla voce attiva.
4. Facoltativo: attiva **Testo**, poi imposta **N. max caratteri** e il testo **[More…] link** per accorciare i riepiloghi lunghi.
5. Facoltativo: inserisci una **Etichetta** e un testo **Interruzione** per separare le voci.
6. Facoltativo: attiva **Nascondi articolo attivo nel menu degli articoli** per tenere l'articolo aperto fuori dall'elenco.
7. Fai clic su **Salva & chiudi**.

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
