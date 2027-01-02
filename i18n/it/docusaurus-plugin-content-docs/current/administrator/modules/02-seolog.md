---
title: Log SEO
description: "Esamina i referrer dei motori di ricerca, i termini di ricerca e i conteggi di accessi raccolti nel frontend."
sidebar_position: 2
---

# Log SEO

Il modulo SEO Log elenca i visitatori arrivati dai risultati dei motori di ricerca. Ogni riga combina gli accessi ripetuti per uno stesso dominio e una stessa query, così puoi vedere quali motori di ricerca indirizzano visitatori e quali termini di ricerca usano. Il log viene compilato automaticamente quando i visitatori fanno clic su un risultato di ricerca.

![Elenco del modulo SEO Log con filtro di ricerca e tabella dei risultati vuota](/img/manual/it/seolog/01-seolog.webp)

## Visualizzare il log {/* #view-the-log */}

1. Apri **Modules** nel menu principale e scegli **SEO Log**.
2. Leggi la tabella. Le righe sono ordinate per numero di accessi, dal più alto.
3. Fai clic su un dominio per aprire l'URL completo del referrer in una nuova finestra.
4. Inserisci uno o più termini di ricerca nel campo **Search...** per filtrare l'elenco.
5. Fai clic sul pulsante di filtro per applicare il filtro.
6. Usa il campo pagina e i pulsanti freccia per passare tra le pagine.
7. Seleziona un valore nell'elenco delle righe per pagina per cambiare il numero di voci per pagina.

## Filtrare e paginare {/* #filter-and-paginate */}

1. Inserisci una parola o una frase, ad esempio un termine di ricerca o un nome di dominio, nel campo **Search...**.
2. Fai clic sul pulsante **Filter**. L'elenco mostra le righe il cui dominio o query contiene uno qualsiasi dei termini inseriti.
3. Inserisci più termini separati da spazi per trovare le righe che contengono uno qualsiasi dei termini.
4. Svuota il campo e fai clic di nuovo su **Filter** per mostrare tutte le righe.
5. Cambia il valore nell'elenco delle righe per pagina per regolare la dimensione della pagina.
6. Inserisci un numero di pagina nel campo pagina o fai clic sui pulsanti freccia per cambiare pagina.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Count | Numero di accessi per lo stesso dominio e la stessa query. |
| Domain / Referrer | Dominio del motore di ricerca. Il link apre l'URL completo del referrer. |
| Query | Termini di ricerca inseriti dal visitatore. |
| Search... | Campo di filtro. Separa più termini con spazi. L'elenco mostra le righe che corrispondono a qualsiasi termine. |
| Page | Numero di pagina corrente e numero totale di pagine. |
| Rows per page | Numero di righe per pagina: 10, 25, 50, 100, 250 o All. |

:::note
- Il log memorizza solo i referrer dei motori di ricerca. Le visite dirette e i referrer senza una query di ricerca riconoscibile non vengono registrati.
- Il filtro corrisponde insieme al dominio e alla query. Svuota il campo e applica il filtro per mostrare di nuovo tutte le righe.
- Il filtro resta attivo finché non lo svuoti o non termini la sessione.
- Il log non ha una pulizia automatica. Le voci restano finché non vengono rimosse dal database.
- Il modulo non dispone di un pulsante di eliminazione per le voci del log.
- Gli accessi ripetuti per lo stesso dominio e la stessa query sono raggruppati in una riga. La colonna **Count** mostra il numero totale di quegli accessi.
- La scheda **SEO Log** del modulo Statistiche mostra gli stessi dati con date e posizioni.
- L'accesso al modulo segue le impostazioni del gruppo di moduli nell'editor dei gruppi di utenti.
:::

:::tip
Se l'elenco resta vuoto, controlla che la registrazione dei referrer dei motori di ricerca sia abilitata nella configurazione del sito.
:::

## Vedi anche {/* #see-also */}

- [Statistiche](03-statistic.md)
- [Da feed ad articolo](01-feedimport.md)
- [Impostazioni SEO](../seo-settings/01-seo-settings.md)
