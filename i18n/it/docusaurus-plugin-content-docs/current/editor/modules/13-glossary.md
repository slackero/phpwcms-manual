---
title: Glossario
description: Gestisci termini del glossario e mostrali come parole chiave evidenziate e un content part glossario nel frontend.
sidebar_position: 13
---

# Glossario

Il modulo Glossary memorizza definizioni di termini e trasforma tag di glossario espliciti nei contenuti del frontend in suggerimenti. Fornisce anche un content part **Plug-in** che elenca i termini del glossario con un filtro alfabetico. Apri **Moduli** nel menu principale e scegli **Glossario**.

![Backend Glossary con il pulsante Create glossary entry, ricerca e colonne Title, Keyword, Tag e Actions](/img/manual/it/glossary/01-glossary.webp)

## Creare una voce di glossario {/* #create-a-glossary-entry */}

1. Apri **Moduli** > **Glossario**.
2. Fai clic su **Crea voce di glossario**.
3. Inserisci il termine in **Titolo glossario**.
4. Inserisci le parole chiave separate da virgole in **Parola chiave glossario**.
5. Compila **Tag glossario** quando filtri le voci per tag.
6. Scrivi la definizione in **Descrizione glossario**.
7. Attiva **Evidenzia parola chiave glossario nel frontend** per rendere la voce disponibile per i tag di glossario nelle pagine.
8. Attiva **Attivato** e salva la voce.

## Vista di elenco {/* #list-view */}

L'elenco mostra **Titolo**, **Parola chiave**, **Tag** e **Azioni**.

- Digita nel campo di ricerca e fai clic sul pulsante di ricerca per filtrare le voci.
- Usa i pulsanti di stato per passare tra voci attive e inattive.
- Scegli il numero di righe per pagina nel selettore dell'elenco.
- Usa le azioni per modificare o eliminare una voce.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Glossary title | Nome del termine mostrato negli elenchi e nei suggerimenti. |
| Glossary keyword | Parole chiave separate da virgole che attivano il suggerimento. |
| Glossary tag | Tag per il filtro nel content part glossario. |
| Glossary description | Testo della definizione mostrato nel suggerimento e negli elenchi. |
| Tag glossary keyword in frontend | Obbligatorio per i tag di glossario: solo le voci con questo flag attivo si risolvono in suggerimenti. |
| Activated | Stato della voce. Le voci inattive non compaiono nel frontend. |

## Usare il content part Glossary {/* #use-the-glossary-content-part */}

1. Apri **Articoli** e modifica l'articolo che deve mostrare il glossario.
2. Aggiungi il content part **Plug-in** e seleziona il modulo **Glossario**.
3. Compila i campi.
4. Fai clic su **Salva & chiudi**.

| Impostazione | Scopo |
| --- | --- |
| Template | File template per l'elenco di parole chiave. Lascia vuoto per il template predefinito. |
| Glossary filter | Gruppi di navigazione alfabetica, ad esempio `A B C D E ... Z` o `A-D E-H ... W-Z`. |
| List view | **Numero max. di parole dalla descrizione** limita la lunghezza della definizione nell'elenco. |
| Glossary tag | Mostra solo le voci con questo tag. |
| No entry found text | Messaggio mostrato quando il filtro non restituisce voci. |

## Suggerimenti nel frontend {/* #frontend-tooltips */}

Contrassegna un termine nel contenuto con il tag di glossario:

```text
[glossary CMS]content management system[/glossary]
```

Il modulo trasforma questo markup in un suggerimento. La parola chiave tra `[glossary ` e `]` deve corrispondere a una parola chiave di una voce attiva che abbia **Evidenzia parola chiave glossario nel frontend** attivo. La voce corrispondente fornisce titolo e descrizione per il suggerimento. Il testo visibile tra i tag viene racchiuso in un elemento con la classe CSS `glossary`. Il modulo non analizza automaticamente il testo della pagina alla ricerca di parole chiave; solo i tag di glossario espliciti creano suggerimenti.

:::note
Un suggerimento richiede una voce attiva con **Evidenzia parola chiave glossario nel frontend** attivo.
:::

:::note
La corrispondenza delle parole chiave è esatta per ogni parola chiave separata da virgole. Il tag di glossario deve usare la forma esatta della parola chiave della voce.
:::

:::note
Il content part glossario elenca le voci e supporta il filtro alfabetico. Non aggiunge tag di glossario al testo delle pagine.
:::

:::note
Il testo del glossario partecipa anche alla ricerca del frontend.
:::

:::tip
Per il modulo del content part, aggiungi il content part **Plug-in** e scegli il modulo glossary. Vedi [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
:::

## Vedi anche {/* #see-also */}

- Aggiungi il content part glossario a una pagina: [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
- Esplora i tipi di content part: [Content part](../content-parts/index.md).
- Cerca i tag di sostituzione: [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md).
