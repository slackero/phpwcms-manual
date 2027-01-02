---
title: "Come funziona phpwcms"
description: "Scopri i componenti base di un sito web phpwcms: livelli della struttura, articoli, content part, template, file, lingue e utenti."
sidebar_position: 4
---

# Come funziona phpwcms

Un sito web phpwcms è costruito con pochi elementi semplici. Una volta conosciuti, ogni pagina e ogni voce di menu del backend acquistano senso. Questa pagina spiega gli elementi e come si integrano.

## I componenti di base {/* #the-building-blocks */}
| Elemento | Cos'è | Dove lo gestisci |
| ---- | ---------- | -------------------- |
| **Livello della struttura** | Una pagina o una sezione della navigazione. I livelli formano un albero; la home page è il livello superiore. | [Struttura ad albero](../editor/structure/01-structure-tree.md) |
| **Articolo** | Il contenuto di una pagina. Ogni articolo appartiene esattamente a un livello della struttura. Un livello può contenere più articoli. | [Articoli](../editor/articles/01-create-article.md) |
| **Content part** | Un blocco all'interno di un articolo: testo con immagine, blocco di testo formattato, galleria, modulo, elenco prodotti dello shop e così via. Gli articoli impilano i content part dall'alto verso il basso. | [Content part](../editor/content-parts/index.md) |
| **File** | Un'immagine, un documento o altro file caricato. I content part fanno riferimento ai file del centro file. | [File e immagini](../editor/files-images/01-file-center.md) |
| **Modello** | Il layout della pagina e il markup dei content part. I template decidono dove compaiono i content part nella pagina. | [Template](../integrator/templates/01-template-system.md) |
| **Utente e gruppo utente** | Account del backend e relativi permessi. I gruppi di permessi decidono quali menu e azioni vede un utente. | [Utenti e gruppi utente](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Modulo** | Funzionalità opzionali come shop, calendario, newsletter, glossario, banner pubblicitari o statistiche. | [Moduli](../editor/modules/01-shop.md) |

## Dal livello alla pagina {/* #from-level-to-page */}
1. Un visitatore apre un indirizzo web, per esempio l'indirizzo del livello **Notizie**.
2. phpwcms cerca il livello della struttura e mostra i suoi articoli. Quali articoli compaiono e in quale ordine dipende dalle impostazioni del livello o dalla [struttura ad albero](../editor/structure/01-structure-tree.md).
3. Per un articolo, phpwcms raccoglie i dettagli (titolo, sottotitolo, alias, date, stato) e i suoi [content part](../editor/content-parts/index.md) in ordine.
4. Un layout di pagina e un set di template danno alla pagina la sua cornice: intestazione, navigazione, colonna principale, colonne laterali e piè di pagina. La colonna principale di solito mostra i content part principali dell'articolo.
5. I replacement tag e il markup delle lingue vengono risolti e la pagina finita viene inviata al browser.

:::tip
Non devi capire i template per creare contenuti. Come redattore lavori con livelli della struttura, articoli e content part; il template decide l'aspetto del risultato.
:::

## Ruoli e backend {/* #roles-and-the-backend */}
Il menu del backend è uguale per tutti gli utenti, ma ciò che vedi dipende dal tuo gruppo utente:

- I **redattori** creano e modificano livelli della struttura, articoli, content part, file e voci dei moduli.
- Gli **amministratori** gestiscono utenti, gruppi utente, archiviazione file, elaborazione immagini, SEO, impostazioni cache, whitelabel, aggiornamenti e i moduli del backend.
- Gli **integratori** creano e personalizzano template, layout, replacement tag e script frontend.

## Dove andare ora {/* #where-next */}
- Segui il tutorial pratico: [Creare la prima pagina](05-first-page.md).
- Familiarizza con l'interfaccia: [Tour del backend](03-backend-tour.md).
- Vai al tuo ruolo: [Redattore](../editor/index.md), [Amministratore](../administrator/index.md), [Integratore](../integrator/index.md).
