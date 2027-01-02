---
title: Proteggere i contenuti con il login del frontend
description: Limita livelli della struttura, singoli content part e download di file ai visitatori connessi come utenti del frontend.
sidebar_position: 1
---

# Proteggere i contenuti con il login del frontend

phpwcms può nascondere parti del sito web ai visitatori anonimi. La protezione usa gli account **frontend user** descritti in [Utenti e gruppi di utenti](../../administrator/users-usergroups/01-users-and-usergroups.md) e il content part **Login frontend** descritto in [Login frontend](../content-parts/34-frontend-login.md). Questa pagina spiega i tre interruttori che decidono cosa è protetto e come i visitatori raggiungono il modulo di accesso.

## Prima di iniziare {/* #before-you-start */}

- Un livello della struttura contiene il content part **Login frontend**, così i visitatori possono accedere e registrarsi.
- Sai quali livelli, content part o file devono essere protetti. La protezione si applica solo in base allo stato di connessione di un utente del frontend; gli account del backend sono separati a meno che il content part di login non li accetti.

## I tre interruttori di protezione {/* #the-three-protection-switches */}

| Interruttore | Dove | Protegge |
| --- | --- | --- |
| **Visibile solo agli utenti autenticati** | Modulo del livello della struttura, **Stato del menu frontend** | Il livello e ogni livello sotto di esso |
| **Visibile solo per gli utenti frontend registrati** | Modulo del content part, riga **Stato** | Questo singolo content part |
| **Solo download frontend protetto** | Modulo di caricamento e modifica file, riga **Stato** | Download e ricerche di questo file |

Tutti e tre gli interruttori sono disattivati per impostazione predefinita. I visitatori anonimi saltano i contenuti protetti; gli utenti del frontend connessi li vedono.

![Modulo del content part con l'interruttore Only visible for logged-in frontend users](/img/manual/it/protect-content/01-content-part-switch.webp)

## Proteggere un livello della struttura e i suoi figli {/* #protect-a-structure-level-and-its-children */}

1. Apri **Articoli** nel menu principale e scegli il livello della struttura.
2. Modifica il livello nel modulo della struttura.
3. Attiva **Visibile solo agli utenti autenticati** nella sezione **Stato del menu frontend**.
4. Fai clic su **Aggiorna contenuto** (nuovo livello: **Crea contenuto**) per restare nel modulo oppure su **Salva & chiudi** per tornare all'albero della struttura.

Il flag blocca il livello e ogni livello sotto di esso. Quando un visitatore anonimo richiede una pagina protetta:

1. phpwcms memorizza nella sessione l'URL richiesto.
2. Il visitatore viene reindirizzato con HTTP 401 all'URL del modulo di accesso.
3. Dopo un accesso riuscito al frontend il visitatore torna all'URL memorizzato.

L'URL del modulo di accesso proviene dal campo **URL login FE** del template di layout. Quando quel campo è vuoto viene usato il valore predefinito del template per l'URL del modulo di accesso.

:::warning
La protezione è ereditaria: un livello protetto protegge tutti i suoi figli. Rimuovi il flag dal livello protetto per riaprire l'intero sottoalbero.
:::

:::note
I livelli protetti vengono saltati nella sitemap. Vedi [Content part Sitemap](../content-parts/21-sitemap.md).
:::

## Proteggere un singolo content part {/* #protect-a-single-content-part */}

1. Apri l'articolo nell'editor degli articoli (vedi [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md)).
2. Fai clic sul content part per modificarlo.
3. Nella riga **Stato**, attiva **Visibile solo per gli utenti frontend registrati**.
4. Fai clic su **Salva & chiudi**.

Il content part resta nel backend e nell'articolo, ma i visitatori anonimi non lo vedono nella pagina. Gli utenti del frontend connessi lo vedono normalmente. Usa questo interruttore per un blocco riservato ai membri all'interno di un articolo altrimenti pubblico, ad esempio un link di download o un avviso per i membri.

:::note
Gli elenchi di content part e il content part show-content rispettano lo stesso flag per i content part. Un content part protetto non viene mostrato nemmeno lì ai visitatori anonimi.
:::

## Proteggere il download di file {/* #protect-file-downloads */}

1. Carica il file o apri il suo modulo **Edita le informazioni del file** nel file center. Vedi [Caricare file](../files-images/02-upload-files.md).
2. Nella riga **Stato**, attiva **Solo download frontend protetto**.
3. Mantieni attivi **Attivo** e **Pubblico** quando il file deve essere offerto sul sito web.
4. Salva.

I file contrassegnati **Solo download frontend protetto** vengono esclusi dalle ricerche file del frontend per i visitatori anonimi. Gli utenti del frontend connessi ricevono il file normalmente. I content part che incorporano il file, ad esempio elenchi di download e gallerie, non ricevono dati del file per i visitatori anonimi. Ciò che un visitatore vede in quel caso dipende dal template del content part.

:::note
L'interruttore funziona solo insieme al content part **Login frontend**. Quando nessun utente del frontend può accedere, nessuno può raggiungere il file protetto.
:::

## Accesso, disconnessione e ritorno {/* #login-logout-and-the-way-back */}

- I visitatori accedono tramite il content part **Login frontend**. **Remember** mantiene attivo l'accesso per la durata del cookie configurata.
- Nel content part compaiono i link di promemoria password e registrazione quando li abiliti nelle sue impostazioni.
- La disconnessione passa attraverso un URL di pagina con il parametro `feLogout`. La disconnessione termina la sessione del frontend per tutto il sito e cancella un accesso Remember salvato per quel browser.
- Sezioni del template come `LOGGED_IN` e `LOGGED_OUT` mostrano markup diverso ai visitatori connessi e anonimi. Vedi [Funzioni di login](../../integrator/replacement-tags/09-login-functions.md).

## Accesso per gruppo (sperimentale) {/* #group-access-experimental */}

Il file di configurazione contiene l'interruttore sperimentale `usergroup_support`. È disattivato per impostazione predefinita. Quando è abilitato, il modulo del livello della struttura mostra un selettore aggiuntivo **Accesso (Gruppi utenti)** in cui sposti i gruppi di membri nell'elenco di accesso del livello.

:::warning
In phpwcms 2.x il selettore memorizza i gruppi scelti con il livello, ma il frontend non valuta ancora l'appartenenza ai gruppi. Usa **Visibile solo agli utenti autenticati** per una protezione effettiva. Considera l'accesso per gruppo come preparazione a una funzionalità futura, non come confine di sicurezza.
:::

## Vedi anche {/* #see-also */}

- [Content part Frontend login](../content-parts/34-frontend-login.md)
- [Funzioni di login](../../integrator/replacement-tags/09-login-functions.md)
- [Utenti e gruppi di utenti](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Albero della struttura](../structure/01-structure-tree.md)
