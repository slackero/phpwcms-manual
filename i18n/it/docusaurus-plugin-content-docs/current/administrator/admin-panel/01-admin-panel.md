---
title: Pannello di amministrazione
description: Usa i menu Admin e System per gestire utenti, configurazione e attività di manutenzione nel backend di phpwcms.
sidebar_position: 1
---

# Pannello di amministrazione

Il pannello di amministrazione è l'area di amministrazione del backend di phpwcms. È suddiviso in menu. Il menu **Amministrazione** contiene le pagine di amministrazione di utenti e contenuti. Il menu **Design** contiene le pagine di layout e template. Il menu **Sistema** contiene le azioni di manutenzione e l'editor della configurazione.

Ogni voce di menu appare solo se il tuo account dispone del permesso corrispondente. Il menu **Sistema** è visibile solo ai super amministratori.

![La pagina Configuration in System con i gruppi di impostazioni e i parametri mancanti](/img/manual/it/admin-panel/01-configuration.webp)

## Menu Admin {/* #admin-menu */}

| Voce | Scopo |
| --- | --- |
| Email Templates | Modifica gli oggetti, i testi e i segnaposto delle email transazionali. |
| User administration | Crea, modifica, attiva e rimuove gli account utente del backend e del frontend. |
| User groups | Gestisce i gruppi e i relativi membri o permessi. |
| Pictures Alias | Genera alias di file per le immagini. |
| File categories | Gestisce le categorie di file e le chiavi di categoria. |
| Alias | Ricostruisce gli alias di struttura e articolo. |
| Link & Redirect | Gestisce le voci di collegamento e reindirizzamento e i reindirizzamenti 404. |

Il menu **Design** offre Page layout, Templates, Template Translations e Custom Content Parts.

## Menu System {/* #system-menu */}

Il menu **Sistema** contiene queste voci:

| Voce | Azione |
| --- | --- |
| Flush image cache | Elimina ogni dimensione di immagine generata nella cache delle immagini. Le immagini di origine restano invariate. |
| Remove delete files | Sposta i file contrassegnati come eliminati nella cartella di eliminazione o li elimina, in base all'impostazione di archiviazione. |
| System Update | Verifica la disponibilità di una nuova versione ed esegue l'aggiornamento. Vedi [Aggiornamenti](../updates/01-updates.md). |
| Security Check | Analizza le directory di archiviazione, i file deny e le regole del server e elenca i risultati come OK, Warning o Problem. |
| Configuration | Confronta la configurazione con il valore predefinito fornito e modifica i valori. |
| phpinfo() | Mostra la versione di PHP, le estensioni caricate e i valori dell'ambiente in sola lettura. |

Usa **Ripara le risultanze sicure** nella pagina Security Check per creare directory private e file deny mancanti. Non elimina né sposta mai i dati utente.

## Configuration {/* #configuration */}

**Sistema → Configurazione** mostra la configurazione attuale accanto al valore predefinito fornito. La pagina segnala le modifiche prima di scrivere, controlla la sintassi e conserva un backup di ogni scrittura.

### Modificare un valore {/* #edit-a-value */}

1. Apri **Sistema → Configurazione**.
2. Espandi il gruppo di impostazioni che contiene il valore.
3. Modifica il campo o attiva/disattiva l'interruttore.
4. Fai clic su **Salva valori**.

La pagina rifiuta il salvataggio se la configurazione è stata modificata da qualcun altro dopo l'apertura. Ricarica la pagina, controlla di nuovo il confronto e invia una seconda volta.

### Confronto delle impostazioni {/* #settings-comparison */}

| Sezione | Azione |
| --- | --- |
| Missing parameters | Elenca le impostazioni presenti nella configurazione predefinita ma non nella tua. Fai clic su **Aggiungi a conf.inc.php** per inserirle. |
| No longer in the default file | Elenca le impostazioni presenti solo nella tua configurazione. Seleziona le voci e fai clic su **Rimuovi selezionati**. |
| Values | Mostra tutte le impostazioni modificabili in gruppi comprimibili. Fai clic su **Salva valori** per scrivere le modifiche. |

### Gruppi di impostazioni {/* #setting-groups */}

| Gruppo | Impostazioni tipiche |
| --- | --- |
| Database | Valori di connessione al database. Protetti dalla modifica. |
| Site | Nome del sito, dominio e interruttori a livello di sito. |
| Paths | Document root, archiviazione file, directory dei template e percorso di archiviazione. |
| Content | Valori predefiniti dei contenuti e interruttori di gestione dei contenuti. |
| URLs & aliases | Riscrittura URL, regole di alias e reindirizzamenti. Vedi [Impostazioni SEO](../seo-settings/01-seo-settings.md). |
| Language & charset | Lingua del frontend e set di caratteri. |
| Images & media | Motore grafico, qualità, WebP, caricamento differito ed estensioni multimediali. Vedi [Elaborazione immagini](../image-processing/01-image-processing.md). |
| Editor | Editor WYSIWYG e opzioni dell'editor. |
| Cache | Timeout della cache e interruttori della cache legacy. Vedi [Cache e prestazioni](../cache-performance/01-cache-performance.md). |
| Security & sessions | Opzioni di sessione e sicurezza. |
| Content defaults | Template e impostazioni dei contenuti predefiniti. |
| Output & rendering | Modalità di output e interruttori di rendering. |
| Backend | Opzioni di visualizzazione e lingua del backend. |
| Email | Trasporto della posta e indirizzi email. |
| Backend dashboard support/contact | Dati di supporto e contatto per la dashboard del backend. |
| Other settings | Altre impostazioni di primo livello. |
| White Label Branding | Chiave di licenza e impostazioni del marchio. Vedi [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Le impostazioni del database, il login dell'amministratore e le chiavi protette non possono essere modificati, attivati/disattivati o rimossi in questa pagina.
- Una directory di backup mancante o non scrivibile blocca il salvataggio. Controlla il messaggio sopra la pagina.
:::

:::note
- I campi segreti sono vuoti al caricamento della pagina. Lascia vuoto un campo segreto per mantenere il valore memorizzato.
- Seleziona **Rimuovi licenza** e salva per eliminare la chiave di licenza whitelabel memorizzata.
- La sezione **Invia email di prova** invia un messaggio di prova tramite le impostazioni email salvate. Tra un invio di prova e l'altro si applica una breve attesa.
- **Svuota cache immagini** e **Rimuovi i file eliminati** chiedono conferma prima di essere eseguiti.
:::

:::tip
Dopo aver modificato le impostazioni delle immagini, svuota la cache delle immagini in modo che le immagini generate vengano ricreate con i nuovi valori.
:::

## Vedi anche {/* #see-also */}

- [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md)
- [Aggiornamenti](../updates/01-updates.md)
- [Cache e prestazioni](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
