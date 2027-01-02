---
title: Utenti e gruppi di utenti
description: Gestisci gli account utente del backend e del frontend, i gruppi di utenti e i permessi di amministrazione in phpwcms.
sidebar_position: 1
---

# Utenti e gruppi di utenti

Un account utente contiene le credenziali di accesso e appartiene al frontend, al backend o a entrambi. I gruppi di utenti raggruppano gli utenti per elenchi di appartenenza e per i permessi di amministrazione.

Apri **Amministrazione → Amministrazione utenti** per gestire gli account e **Amministrazione → Gruppi utenti** per gestire i gruppi.

![Panoramica utenti con gli account del backend e del frontend](/img/manual/it/users-and-usergroups/01-users.webp)

![Pagina User groups con l'elenco dei gruppi](/img/manual/it/users-and-usergroups/02-usergroups.webp)

## Utenti del backend e del frontend {/* #backend-and-frontend-users */}

Usa **Sezione di login** nel modulo utente per scegliere dove l'account può accedere:

| Opzione | Effetto |
| --- | --- |
| Frontend | L'account accede solo alle pagine protette del frontend. |
| Backend | L'account accede solo al backend di phpwcms. |
| Frontend and backend | L'account può accedere a entrambe le aree. |

**Sezione di login** decide dove un account può accedere: solo gli account con **Backend** o **Frontend e backend** possono accedere al backend. L'interruttore **L’utente è amministratore** concede i diritti del pannello di amministrazione; non controlla l'accesso al backend. Un account con **Frontend e backend** e l'interruttore amministratore vede il backend e può anche entrare nei livelli protetti del frontend.

## Creare un utente {/* #create-a-user */}

1. Apri **Amministrazione → Amministrazione utenti**.
2. Fai clic su **Crea nuovo utente**.
3. Inserisci **Nome utente**, **Password**, **Email** e **Nome vero**.
4. Seleziona la **Sezione di login**. Scegli **Backend** o **Frontend e backend** per l'accesso al backend.
5. Imposta **Attiva utente** in modo che l'account possa accedere.
6. Abilita **L’utente è amministratore** quando l'account necessita dei diritti del pannello di amministrazione.
7. Facoltativamente abilita **Manda un e-mail al nuovo utente con le informazioni dell’account**.
8. Fai clic su **Invia i dati dell’utente**.

## Modificare un utente {/* #edit-a-user */}

1. Apri **Amministrazione → Amministrazione utenti**.
2. Usa il campo di filtro per trovare l'account.
3. Fai clic su **Edita utente** nella riga dell'utente.
4. Modifica i campi. Lascia vuoto il campo della password per mantenere la password attuale.
5. Facoltativamente apri la scheda **Seleziona parti di contenuto** per limitare i tipi di content part che questo utente può inserire. Tutti i tipi sono consentiti quando tutte le caselle sono selezionate.
6. Fai clic su **Aggiorna dati utente**.

Nel modulo di modifica puoi anche reimpostare o disabilitare l'autenticazione a due fattori per l'account.

### Schede del modulo di modifica {/* #edit-form-tabs */}

Il modulo di modifica di un utente esistente ha quattro schede. Il modulo di creazione ha solo le schede **Invia i dati dell’utente** e **Seleziona parti di contenuto**.

| Scheda | Contenuto |
| --- | --- |
| Send user data | Dati di accesso, dati di contatto, sezione di accesso, stato attivo, interruttore amministratore e reimpostazione 2FA |
| Select content parts | Griglia di caselle di controllo che limita i tipi di content part che questo utente può inserire |
| User groups | Un'etichetta per ogni gruppo attivo. Verde significa che l'utente è membro, rosso significa che non lo è. Fai clic su un'etichetta verde per aprire l'editor del gruppo (quando sei membro di quel gruppo) |
| Users online | Ultimi 30 orari di accesso di questo account, dal più recente |

![Modulo di modifica utente con la scheda User groups e le etichette verdi di appartenenza](/img/manual/it/users-and-usergroups/03-edit-user-groups-tab.webp)

![Modulo di modifica utente con la scheda Users online che elenca gli accessi recenti](/img/manual/it/users-and-usergroups/04-edit-user-log-tab.webp)

La scheda **Gruppi utenti** è una panoramica rapida; aggiungi o rimuovi membri in **Amministrazione → Gruppi utenti** come descritto di seguito.

## Campi utente {/* #user-fields */}

| Campo | Scopo |
| --- | --- |
| Username | Nome di accesso univoco. |
| Password | Password di accesso. Nel modulo di modifica, un campo vuoto mantiene la password attuale. |
| Email | Indirizzo per le email dell'account e i messaggi di reimpostazione della password. |
| Real name | Nome visualizzato dell'utente. |
| Login section | Frontend, Backend o Frontend and backend. |
| Set user active | Gli account inattivi non possono accedere ma restano nell'elenco. |
| User is admin | Concede i diritti del pannello di amministrazione. L'accesso al backend è controllato dalla Login section. |
| Verification | Invia i dati dell'account al nuovo utente via email. |
| Select content parts | Limita i tipi di content part che l'utente può inserire. |

Eliminare un utente rimuove l'account dalla circolazione. L'account non compare più negli elenchi di accesso.

## Gestire i gruppi {/* #manage-groups */}

1. Apri **Amministrazione → Gruppi utenti**.
2. Fai clic su **Aggiungi gruppo**.
3. Inserisci **Nome** e **Descrizione**.
4. Usa gli elenchi **Selezione** per spostare gli utenti nel gruppo.
5. Imposta l'account **Attivo**.
6. Fai clic su **Aggiorna contenuto** o **Crea contenuto**.

La panoramica elenca ogni gruppo con il numero di membri. Usa **Modifica permessi** per modificare un gruppo, l'icona occhio per attivare o disattivare lo stato o l'icona cestino per eliminare il gruppo. Disattivare o eliminare un gruppo non modifica i suoi account utente.

## Permessi {/* #permissions */}

I gruppi controllano l'accesso in due modi:

- I **gruppi di membri** contengono un elenco di utenti. I livelli protetti della struttura del frontend fanno riferimento a questi gruppi per decidere chi può visualizzare il livello.
- I **gruppi di permessi** concedono l'accesso alle pagine di amministrazione del backend. I nomi dei gruppi sono fissi e non possono essere modificati nell'editor dei gruppi. Solo i super amministratori possono modificare i gruppi di sistema o dei moduli.

I super amministratori ottengono inoltre l'accesso a System Update, Security Check, Configuration e phpinfo().

I permessi degli editori vengono concessi tramite lo stesso editor dei gruppi. Le chiavi dei permessi sono nomi interni; l'editor dei gruppi mostra le etichette corrispondenti come **Articles - News** o **Files - File center**:

| Funzionalità | Chiave del permesso |
| --- | --- |
| Livelli della struttura | `artstruc` |
| Centro articoli | `artcent` |
| Creare articoli | `artnew` |
| Pagina **Notizie** nel menu Articles | `artnews` |
| Centro file | `filecent` |
| Caricamento file | `fileupload` |
| Azioni sui file | `fileaction` |
| Eliminazione file e pulizia finale | `filedelete` |
| Menu Modules | Appartenenza al gruppo del modulo |

## Riferimento del pannello di amministrazione {/* #admin-panel-reference */}

La visibilità delle pagine di amministrazione segue questi permessi:

| Pagina | Permesso |
| --- | --- |
| Email Templates | Permesso Email templates |
| User administration | Permesso User administration |
| User groups | Permesso Usergroup |
| Pictures Alias | Permesso Image alias |
| File categories | Permesso File category |
| Alias | Permesso Alias |
| Link & Redirect | Permesso Link and redirect |
| Page layout | Permesso Page layout |
| Templates | Permesso Template |
| Template Translations | Permesso Template |
| Custom Content Parts | Permesso Custom content part |
| phpinfo() | Solo super amministratori |
| System Update | Solo super amministratori |
| Security Check | Solo super amministratori |
| Configuration | Solo super amministratori |

Il menu **Sistema** viene renderizzato solo per i super amministratori. Gli altri amministratori possono comunque eseguire direttamente le due azioni di manutenzione quando dispongono del permesso corrispondente: **Svuota cache immagini** richiede il permesso admin (`adm`) e **Rimuovi i file eliminati** richiede il permesso admin (`adm`) o file delete (`filedelete`).

:::warning
Gli amministratori ignorano la proprietà degli articoli. Gli account senza diritti di amministrazione possono modificare solo gli articoli di cui sono proprietari, a meno che non appartengano al permesso article-all.
:::

:::note
- Ogni modulo installato aggiunge il proprio gruppo alla prima visita della pagina dei gruppi. La visibilità del menu dei moduli segue l'appartenenza a quel gruppo.
- L'autenticazione a due fattori è configurata da ciascun utente nel proprio profilo. Gli amministratori possono reimpostarla dal modulo di modifica dell'utente.
- Le password devono contenere almeno cinque caratteri.
:::

## Vedi anche {/* #see-also */}

- [Pannello di amministrazione](../admin-panel/01-admin-panel.md)
- [Accesso](../../getting-started/02-login.md)
- [Profilo](../../editor/profile/01-profile.md)
