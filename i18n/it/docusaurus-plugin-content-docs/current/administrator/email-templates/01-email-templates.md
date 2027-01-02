---
title: Template email
description: Modifica gli oggetti e i contenuti HTML e testo semplice delle email transazionali di phpwcms, usa i segnaposto, ripristina i valori predefiniti e invia messaggi di prova.
sidebar_position: 1
---

# Template email

phpwcms invia email transazionali come reimpostazioni della password, notifiche dell'account e avvisi di sicurezza. **Amministrazione → Modelli di email** elenca ogni email di sistema per lingua e permette di sovrascrivere l'oggetto, il contenuto HTML e l'alternativa in testo semplice.

![L'elenco Email Templates con righe dei template, oggetto e stato](/img/manual/it/email-templates/01-list.webp)

## Prima di iniziare {/* #before-you-start */}

- Hai effettuato l'accesso con un account che dispone del permesso **Modelli di email**. Vedi [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md).
- Il trasporto della posta funziona. La scheda **Invia email di prova** invia tramite le impostazioni email salvate in **Sistema → Configurazione**, gruppo **Email**.

## Pagina dell'elenco {/* #list-page */}

Usa l'elenco a discesa **Lingua del back office** sopra l'elenco per scegliere la lingua di cui modificare i template. Ogni template compare con nome, chiave, oggetto e un'etichetta di stato:

| Stato | Significato |
| --- | --- |
| **Standard** | Non è memorizzata alcuna versione personalizzata. Viene usato il contenuto fornito |
| **Personalizzato** | È memorizzata una versione personalizzata ed è abilitata |
| **Inattivo** | È memorizzata una versione personalizzata ma è disabilitata. Viene usato il contenuto fornito |

## Template {/* #templates */}

| Template | Inviato quando |
| --- | --- |
| Password Reset Request | Un utente richiede un link di reimpostazione della password nella pagina di accesso |
| New User Account Welcome | Un amministratore crea un account utente e invia i dati dell'account |
| User Account Updated | Un amministratore aggiorna un account utente e invia i dati modificati |
| Account Deactivation Notification | Un amministratore disattiva un account utente |
| Password Changed Confirmation | Un utente modifica o reimposta la password |
| Email Address Changed Notification | Inviata all'indirizzo precedente quando cambia l'indirizzo email dell'account |
| Security Alert (Failed Login Attempts) | Vengono rilevati tentativi di accesso falliti ripetuti per un account |
| Master Email Layout (HTML Shell) | Racchiude ogni email transazionale; contiene il documento responsive, l'intestazione, il contenitore dei contenuti e il piè di pagina |
| Email Header Component | Renderizzato nel layout principale in `{HEADER}` |
| Email Footer Component | Renderizzato nel layout principale in `{FOOTER}` |

## Modificare un template {/* #edit-a-template */}

![Modifica del template Password Reset Request con segnaposto e scheda HTML](/img/manual/it/email-templates/02-edit.webp)

1. Fai clic sul pulsante a matita in una riga del template.
2. Modifica l'**Argomento**.
3. Modifica la scheda **HTML Content**. Il markup HTML viene racchiuso automaticamente nel layout principale, quindi il template contiene solo il corpo del messaggio.
4. Facoltativo: modifica la scheda **Plain Text Content**. Contiene l'alternativa in testo semplice per i client che non mostrano l'HTML.
5. Mantieni attivo **Attivo** (etichetta: **Usa questa versione personalizzata per l’invio delle email**) per usare la versione personalizzata. Disattivalo per mantenere memorizzata la personalizzazione ma inviare la versione fornita.
6. Fai clic su **Salva** per restare nel modulo o su **Salva & chiudi** per tornare all'elenco. **Torna alla panoramica** torna all'elenco senza salvare.

Parti dalla versione fornita: fai clic su **Ripristina ai valori predefiniti** nel modulo di modifica per eliminare la copia personalizzata per questa lingua e questo template. L'elenco mostra di nuovo quel template come **Standard**.

:::note
Il template **Master Email Layout** contiene l'intero documento HTML. Mantieni `{CONTENT}` per il messaggio interno, `{HEADER}` e `{FOOTER}` per i blocchi di branding e `{TITLE}` per il titolo. I template di intestazione e piè di pagina vengono renderizzati in quei due blocchi.
:::

:::warning
Un template personalizzato viene memorizzato per template e lingua. Cambiare la lingua nell'elenco a discesa passa ai template di quella lingua; le altre lingue mantengono le proprie personalizzazioni.
:::

## Segnaposto {/* #placeholders */}

La scheda **Segnaposto disponibili** elenca le variabili supportate da questo template. Fai clic su un'etichetta per inserirla nella posizione del cursore dell'editor attivo. phpwcms sostituisce i segnaposto durante il rendering dell'email.

| Segnaposto | Valore |
| --- | --- |
| `{NAME}` | Nome visualizzato o nome utente del destinatario |
| `{LOGIN}` | Nome utente |
| `{SITE}` | Nome host del sito web, ad esempio `example.com` |
| `{SITE_URL}` | URL completo del sito web |
| `{LOGIN_PAGE}` | URL diretto della pagina di accesso |
| `{ADMIN_EMAIL}` | Email di contatto dell'amministratore |
| `{RESET_LINK}` | URL di reimpostazione della password con token sicuro |
| `{EXPIRES}` | Ora di scadenza del link di reimpostazione |
| `{PASSWORD}` | Password iniziale o aggiornata |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | Nuovo indirizzo email e indirizzo precedente |
| `{IP}` | Indirizzo IP client del tentativo |
| `{DATE}` | Data e ora del tentativo |
| `{LOGO}` | Tag dell'immagine logo o nome del sito con stile |
| `{PREHEADER}` | Snippet di testo di anteprima nascosto |
| `{HEADER}`, `{FOOTER}` | Componenti di intestazione e piè di pagina renderizzati dell'email |
| `{TITLE}` | Oggetto o titolo dell'email |
| `{CONTENT}` | Contenuto del corpo dell'email specifica |
| `{BUTTON}` | Markup del pulsante di invito all'azione |
| `{SIGNATURE}` | Blocco firma di chiusura |
| `{CREDENTIALS_TABLE}` | Tabella a due righe con nome utente e password, creata quando sono impostati `{LOGIN}` e `{PASSWORD}` |

L'elenco copre i segnaposto mostrati nell'editor del template. `{CREDENTIALS_TABLE}`, `{BUTTON}` e `{SIGNATURE}` sono generati dai dati dell'email e non sono sempre elencati come etichette cliccabili.

phpwcms sostituisce solo i segnaposto per cui ha un valore in quel template. Un segnaposto senza valore resta come testo semplice.

:::tip
Mantieni un link `{RESET_LINK}` o `{LOGIN_PAGE}` nelle email dell'account che chiedono agli utenti di accedere. Entrambi usano l'URL del sito e il nome dello script di login dalla configurazione.
:::

## Inviare un'email di prova {/* #send-a-test-email */}

1. Apri il modulo di modifica del template.
2. Nella scheda **Invia email di prova**, inserisci un **Recipient Email**. Il campo è precompilato con l'indirizzo dell'account connesso.
3. Fai clic su **Invia email di prova**.

phpwcms renderizza il template con valori di esempio e lo invia come `[TEST] <subject>` tramite il trasporto email configurato. Per il layout principale e i componenti di intestazione e piè di pagina il test usa un contenuto di esempio. Controlla Mailpit o la tua casella di posta per verificare design e formattazione prima che gli editori ricevano il messaggio reale.

:::note
L'email di prova usa sempre le impostazioni salvate del template. Salva prima le modifiche, poi invia il test.
:::

## Vedi anche {/* #see-also */}

- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
- [Utenti e gruppi di utenti](../users-usergroups/01-users-and-usergroups.md)
- [Suggerimenti per l'amministratore e risoluzione dei problemi](../../tips/administrator-tips.md)
