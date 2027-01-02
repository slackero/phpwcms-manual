---
title: Categorie file
description: Definisci categorie di parole chiave e chiavi selezionabili per i file nel menu Admin e assegnale durante il caricamento o l'acquisizione dei file.
sidebar_position: 1
---

# Categorie file

**Admin → File categories** definisce le categorie di parole chiave e le chiavi che compaiono come elenchi **Keywords** nel modulo di caricamento file, nel modulo di modifica file e nel modulo di acquisizione FTP. Ogni categoria contiene un numero qualsiasi di chiavi; gli editori scelgono una chiave per categoria per ogni file.

![La pagina File categories con l'albero delle categorie e un modulo di categoria](/img/manual/it/file-categories/01-file-categories.webp)

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso con un account che dispone del permesso **File categories**. Vedi [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md).
- Non stai lavorando con i **Tags**. I tag liberi vengono digitati per ogni file e condividono il loro insieme con le parole chiave degli articoli. Vedi [Caricare file](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Creare una categoria {/* #create-a-category */}

1. Apri **Admin → File categories**.
2. Fai clic su **Create new file category**.
3. Compila i campi:

   | Campo | Scopo |
   | --- | --- |
   | Category name | Nome mostrato come etichetta dell'elenco **Keywords** nei moduli dei file. Obbligatorio |
   | Sorting | Valore di ordinamento della categoria nell'elenco |
   | Active | Categorie e chiavi inattive non vengono offerte per la selezione |
   | Needed | Rende la categoria obbligatoria: il modulo del file rifiuta il salvataggio finché non viene selezionata una chiave di questa categoria |

4. Fai clic su **Update** o **Create**.

## Aggiungere una chiave a una categoria {/* #add-a-key-to-a-category */}

1. Nella panoramica delle categorie, fai clic sul pulsante chiave nella riga della categoria. I pulsanti mostrano un suggerimento con l'azione.
2. Scegli **File category** quando si apre il modulo della chiave per una nuova chiave.
3. Inserisci il **File key name** e un valore **Sorting** facoltativo.
4. Mantieni attivo **Active** per offrire la chiave per la selezione.
5. Fai clic su **Update** o **Create**.

Le chiavi compaiono rientrate sotto la loro categoria con un'etichetta di ordinamento. Usa il pulsante occhio per attivare o disattivare lo stato di una categoria o di una chiave e il pulsante cestino per eliminarli dopo una conferma.

## Azioni sull'albero delle categorie {/* #category-tree-actions */}

| Azione | Effetto |
| --- | --- |
| Triangolo di espansione | Mostra o nasconde le chiavi di una categoria |
| Pulsante chiave | Aggiunge una chiave a questa categoria |
| Pulsante matita | Modifica il nome della categoria, il valore di ordinamento e gli interruttori |
| Pulsante occhio | Attiva o disattiva lo stato |
| Pulsante cestino | Elimina la categoria |
| **Create new file category** | Apre il modulo vuoto della categoria |

:::note
Eliminare una categoria o una chiave la rimuove dagli elenchi di selezione. I file che memorizzano già la chiave mantengono il valore memorizzato.
:::

:::warning
Un modulo di file con una categoria **Needed** rifiuta il caricamento o il salvataggio quando non viene selezionata alcuna chiave di quella categoria. Mantieni la categoria attiva con almeno una chiave attiva oppure disattiva **Needed** prima che gli editori carichino file.
:::

## Dove compaiono le parole chiave {/* #where-keywords-appear */}

Le categorie e le chiavi definite qui compaiono in questi moduli:

- **Upload file** e **Edit file info** nel file center (riga `Keywords`, un elenco per ogni categoria attiva). Vedi [Caricare file](../../editor/files-images/02-upload-files.md).
- **FTP takeover** in **Files → Multiple file upload**, dove la riga **Keywords** offre le stesse categorie per ogni file contrassegnato. Vedi [Caricamento di più file](../../editor/files-images/03-multiple-upload.md).

Gli editori scelgono una chiave per categoria. Il nome della categoria etichetta l'elenco e i nomi delle chiavi compaiono come etichette delle opzioni, quindi scegli nomi di chiavi autoesplicativi.

## Vedi anche {/* #see-also */}

- [Caricare file](../../editor/files-images/02-upload-files.md)
- [Caricamento di più file](../../editor/files-images/03-multiple-upload.md)
- [Centro file](../../editor/files-images/01-file-center.md)
- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
