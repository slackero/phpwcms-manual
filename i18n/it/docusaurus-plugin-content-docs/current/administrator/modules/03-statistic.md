---
title: "Statistiche"
description: "Visualizza report su stato degli articoli, download, iscrizioni alla newsletter, SEO log, sondaggi, voci del guestbook e accessi."
sidebar_position: 3
---

# Statistiche

Il modulo Statistiche riporta dati già memorizzati da altre parti di phpwcms. Usalo per controllare lo stato degli articoli, il traffico di download, le iscrizioni alla newsletter, i referrer dei motori di ricerca, i voti dei sondaggi, le voci del guestbook e gli accessi al backend. Il modulo non registra statistiche proprie.

![Panoramica del modulo Statistiche con schede e conteggi dello stato degli articoli](/img/manual/it/statistic/01-statistics.webp)

## Aprire un report {/* #open-a-report */}

1. Apri **Moduli** nel menu principale e scegli **Statistiche**.
2. Si apre la scheda **Panoramica**.
3. Scegli una scheda nella parte superiore della pagina.
4. Alcune schede compaiono solo quando esistono dati corrispondenti. La scheda **Utente** è visibile solo agli amministratori.
5. Nelle schede **Download** e **Log SEO**, usa il campo **Ricerca** e il pulsante di filtro per cercare.
6. Seleziona un valore nell'elenco delle righe per pagina oppure usa il campo pagina e le frecce per scorrere elenchi lunghi.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Overview | Conteggi dello stato degli articoli, alias di immagini, content part usati e articoli scaduti. |
| Downloads | File del file center con traffico di download. Mostra nome file, inizio download, download completati e data di caricamento. |
| Newsletter | Iscrizioni alla newsletter con conteggi degli abbonati, conteggi delle attivazioni e log delle modifiche degli abbonati. |
| SEO Log | Ogni accesso da motore di ricerca con data, dominio, posizione e termine di ricerca, più l'elenco **Top 20** delle query. |
| Polls | Content part dei sondaggi con conteggi dei partecipanti. |
| Guestbook | Content part dei guestbook con conteggi delle voci. |
| User | Ultimi 100 accessi al backend con nome utente e data di accesso. Solo amministratori. |

## Scheda Overview {/* #overview-tab */}

- La scheda **Panoramica** mostra gli articoli attivi e i conteggi dello stato degli articoli: data di inizio non raggiunta, data di fine raggiunta, alias mancante e descrizione mancante.
- Fai clic su **Completa alias o descrizioni mancanti** per aprire la pagina di manutenzione per alias e descrizioni mancanti.
- La scheda **Alias immagini** mostra le immagini nel file center e le immagini senza alias.
- La scheda **Contenuti utilizzati** conta i content part attivi per tipo. Fai clic su un nome di content part per elencare gli articoli che lo usano.
- La scheda **Articoli scaduti** elenca gli articoli la cui data di fine è passata e gli articoli attivi senza data di fine. Fai clic su una riga o sul pulsante matita per aprire l'articolo.

## Scheda Newsletter {/* #newsletter-tab */}

- La scheda **Invio newsletter** elenca gli elenchi di iscrizione con i conteggi degli abbonati.
- La scheda **Attivazioni** mostra gli abbonati attivati e disattivati.
- La scheda **Mutazioni iscritti** elenca le modifiche recenti degli abbonati. La legenda spiega i numeri delle azioni: 1 = Iscrizione ripetuta, 2 = Prima iscrizione, 3 = Iscrizione confermata, 4 = Disiscrizione.
- Fai clic sul pulsante cestino per eliminare una voce del log.
- Fai clic sul pulsante di blocco per aggiungere l'indirizzo dell'abbonato alla blacklist.
- Fai clic sul pulsante di stato per passare un indirizzo tra verificato e non verificato.

:::note
- La scheda **Download** compare solo quando i file hanno traffico di download.
- La scheda **Invio newsletter** compare solo quando esistono indirizzi della newsletter.
- La scheda **Sondaggi** compare solo quando esistono content part attivi dei sondaggi.
- La scheda **Libro ospiti** compare solo quando esistono content part attivi dei guestbook.
- La scheda **Log SEO** usa un proprio filtro, separato dal modulo SEO Log.
- L'elenco **Download** può essere ordinato per nome file, inizio download, download completati o data di caricamento.
- Le viste dei report non modificano i dati dei contenuti. Le azioni nella scheda **Invio newsletter** modificano i dati degli indirizzi della newsletter.
- L'accesso al modulo segue le impostazioni del gruppo di moduli nell'editor dei gruppi di utenti.
:::

## Vedi anche {/* #see-also */}

- [Log SEO](02-seolog.md)
- [Da feed ad articolo](01-feedimport.md)
- [Impostazioni SEO](../seo-settings/01-seo-settings.md)
