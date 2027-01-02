---
title: Azioni sul livello
description: Aggiungi, copia, sposta e modifica i livelli della struttura con il menu Actions e il modulo del livello.
sidebar_position: 2
---

# Azioni sul livello

Ogni riga di livello nell'albero della struttura ha un menu **Azioni**. Usalo per aggiungere livelli e articoli, riordinare o copiare livelli ed eliminarli.

![Menu Actions di un livello della struttura](/img/manual/it/level-actions/01-actions-menu.webp)

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Fai clic su **Azioni** nella riga del livello con cui vuoi lavorare.
3. Scegli un'azione:

   | Azione | Cosa fa |
   | ------ | ------------ |
   | **Inserisci livello di struttura** | Apre il modulo del livello. Il nuovo livello viene inserito all'interno del livello corrente. |
   | **Crea articolo nuovo** | Apre il modulo dell'articolo con questo livello già selezionato. |
   | **Copia livello di struttura** | Contrassegna il livello per la copia. Dopo di ciò, compare un pulsante di incolla sulle altre righe di livello. Fai clic sul pulsante di incolla nella riga del livello di destinazione. Il suo suggerimento è **Incolla nel livello**. Questo copia il livello lì insieme ai suoi articoli e ai livelli figli. |
   | **Taglia il livello** | Contrassegna il livello per lo spostamento. Dopo di ciò, compare un pulsante di incolla sulle altre righe di livello. Fai clic sul pulsante di incolla nella riga del livello di destinazione. Il suo suggerimento è **Incolla nel livello**. Questo sposta il livello lì. |
   | **Ordine ascendente** | Sposta il livello di una posizione verso l'alto tra i suoi vicini. |
   | **Ordine discendente** | Sposta il livello di una posizione verso il basso tra i suoi vicini. |
   | **Cancella il livello di struttura** | Contrassegna come eliminati il livello e tutto ciò che contiene. |

:::note
I comandi di ordinamento funzionano solo quando il livello ha un vicino in quella direzione. Un livello non può essere spostato all'interno di se stesso.
:::

## Modificare un livello della struttura {/* #edit-a-structure-level */}

Fai clic sul pulsante matita per aprire il modulo del livello.

![Modulo di un livello della struttura](/img/manual/it/level-actions/02-level-form.webp)

L'intestazione del modulo mostra il livello superiore, ad esempio **Site structure (Child of): Home**. I campi più comuni:

| Campo | Uso |
| ----- | --- |
| **Titolo della categoria** | Il nome mostrato nei menu e nell'albero della struttura. Obbligatorio. |
| **Titolo alternativo della categoria** | Un secondo nome per il livello, se ti serve. |
| **Dai un alias a questa categoria** | La parte dell'indirizzo web per questo livello. I pulsanti accanto compilano l'alias dal titolo e dal livello superiore. |
| **Titolo della pagina** | Sovrascrive il titolo della pagina nella scheda del browser. |
| **Parole chiave** | Parole chiave per i motori di ricerca. |
| **Testo di informazione della categoria** | Testo di descrizione libero per il livello. |
| **Modello** | Il template di layout usato per le pagine di questo livello. |
| **Impostazioni** | File di impostazioni facoltativo che sovrascrive le impostazioni predefinite per questo livello. |
| **Valore ordinamento** | Posizione manuale tra i livelli fratelli. |
| **Ordinamento degli articoli assegnati** | Come sono elencati gli articoli di questo livello: manualmente, per data o per titolo, in ordine crescente o decrescente. |

Altri interruttori per visibilità, cache, ricerca e condivisione social compaiono più sotto nel modulo. Usa **Aggiorna contenuto** per salvare e restare nel modulo, **Salva & chiudi** per salvare e tornare all'albero della struttura oppure **Cancella** per uscire senza salvare.

La sezione **Stato del menu frontend** contiene gli interruttori di visibilità:

| Interruttore | Effetto |
| --- | --- |
| **Nascosto** | Il livello resta raggiungibile tramite URL ma viene escluso dai menu |
| **Visibile quando attivo** | Mostra il livello nei menu solo finché è attivo |
| **Visibile solo agli utenti autenticati** | Blocca il livello e ogni livello sotto di esso per i visitatori anonimi; vengono inviati al modulo di accesso del frontend |

Vedi [Proteggere i contenuti con il login del frontend](../protect-content/01-protect-content.md) per la configurazione del modulo di accesso e i relativi interruttori di content part e file.

:::tip
Quando `usergroup_support` è abilitato in `include/config/conf.inc.php`, il modulo mostra un selettore aggiuntivo **Accesso (Gruppi utenti)**. L'impostazione è sperimentale e il frontend non valuta ancora i gruppi memorizzati.
:::

## Passi successivi {/* #next-steps */}

- Scopri come è organizzato l'albero: [Albero della struttura](01-structure-tree.md).
- Crea un articolo all'interno di un livello: [Creare un articolo](../articles/01-create-article.md).
- Riordina livelli e articoli: [Spostare e ordinare](../articles/03-move-and-sort.md).
