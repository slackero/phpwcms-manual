---
title: Indirizzi
description: Gestisci record di indirizzi e contatti nel backend e mostrali in un localizzatore di indirizzi nel frontend.
sidebar_position: 8
---

# Indirizzi

Il modulo Addresses gestisce record di aziende e contatti nel backend. I record pubblici e attivi compaiono in un localizzatore di indirizzi filtrabile nel frontend. Apri **Modules** nel menu principale e scegli **phpwcms Addresses**.

![Gestione indirizzi di phpwcms con il pulsante Add entry, il filtro per paese e l'elenco degli indirizzi](/img/manual/it/addresses/01-addresses.webp)

## Aggiungere un indirizzo {/* #add-an-address */}

1. Apri **Modules** > **phpwcms Addresses**.
2. Fai clic su **Add entry**.
3. Compila **Company** o **Name**. Azienda o cognome è obbligatorio.
4. Inserisci l'indirizzo postale e i dettagli di contatto.
5. Seleziona **Country** e, quando necessario, i paesi in **Also for**.
6. Attiva **Public** per mostrare la voce nel localizzatore del frontend.
7. Mantieni attivo **Active** e salva la voce.

## Vista di elenco {/* #list-view */}

Il titolo della pagina è **phpwcms address management**. L'elenco mostra **Company/Name**, **City**, **C**, **S** e **Actions**.

- Digita nel campo di ricerca per filtrare per nome, cognome, azienda, città, codice postale, via, aggiunta o email.
- Seleziona un paese nel filtro **- Country -** per limitare l'elenco.
- Usa i pulsanti di stato per passare tra voci attive e inattive.
- Scegli il numero di righe per pagina nel selettore dell'elenco.
- Usa le azioni per modificare, verificare o eliminare una voce.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Representation office | Contrassegna la voce come ufficio di rappresentanza. |
| Company | Nome dell'azienda. Azienda o **Name** è obbligatorio. |
| Location | Nome della sede per la voce. |
| Title / Forename / Name | Campi della persona. |
| Street / Addition / City / Zip code / Region | Indirizzo postale. |
| Country | Paese principale della voce. |
| Also for | Paesi aggiuntivi in cui la voce compare nel localizzatore. |
| Phone / Fax / Mobile / Website / Email | Campi di contatto. Il formato dell'email viene convalidato. |
| Language | Lingua della voce. |
| Files | File allegati con descrizioni. |
| Annotation | Nota di testo libero. |
| Zip code area | Valore di raggruppamento per il localizzatore. |
| Geo latitude / Geo longitude | Coordinate per l'output della mappa. |
| Get coordinates | Compila latitudine e longitudine dall'indirizzo postale. |
| Show map | Apre un link a Google Maps alle coordinate. |
| Sort | Ordine di ordinamento nel localizzatore del frontend. |
| Public | Solo le voci pubbliche compaiono nel localizzatore del frontend. |
| Active | Stato del record. |

## Localizzatore del frontend {/* #frontend-locator */}

1. Crea o modifica l'articolo che deve mostrare l'elenco degli indirizzi.
2. Aggiungi il segnaposto `{PHPWCMS-ADDRESS-LOCATOR}` al testo dell'articolo o al template.
3. Salva e pubblica l'articolo.

Il localizzatore mostra solo i record con **Public** e **Active** attivi. I visitatori possono filtrare per continente, paese, città, codice postale e testo libero. Ogni scheda mostra i dati di contatto e, facoltativamente, persone di contatto e file allegati si espandono all'interno della scheda.

:::note
Il layout del localizzatore è fisso e segue gli stili Bootstrap del sito. Non ha una selezione di template.
:::

:::note
Le voci sono ordinate per **Sort**, codice postale e azienda.
:::

:::tip
**Get coordinates** richiede via, codice postale e città.
:::

:::note
Eliminare una voce la nasconde. Non rimuove il record dal database.
:::

:::note
Non esiste un'importazione o esportazione CSV per i record di indirizzi.
:::

:::note
Gli iscritti alla newsletter sono separati da questo modulo. Si trovano in **Communication**, vedi [Iscritti alla newsletter](../messaging/02-subscribers.md).
:::

## Vedi anche {/* #see-also */}

- Aggiungi il segnaposto a una pagina: [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
- Cerca i tag di sostituzione: [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
