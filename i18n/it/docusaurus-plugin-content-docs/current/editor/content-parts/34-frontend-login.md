---
title: Login frontend
description: Mostra moduli di accesso, promemoria password, registrazione e profilo per gli utenti del frontend.
sidebar_position: 34
---

# Login frontend

Usa il content part **Login frontend** per aggiungere accesso, disconnessione, promemoria password, registrazione e gestione del profilo per i visitatori. Usalo per proteggere articoli e livelli della struttura per gli utenti registrati del frontend.

![Impostazioni Frontend login nell'editor degli articoli](/img/manual/it/frontend-login/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout del modulo di accesso, dei moduli del profilo e dei messaggi. |
| Cookie expire | Durata dell'accesso Remember in secondi. Questo valore si applica solo quando il visitatore seleziona Remember. |
| Date format | Formato della data usato nell'editor del profilo. |
| Locale | Lingua e regione per le date nell'editor del profilo, ad esempio `de` o `de_DE`. |
| Validate login against | **Database profili utente**: accetta profili utente del frontend. **Database utenti backend**: accetta utenti del backend. **Accetta email come login**: consente l'indirizzo email nel campo di accesso. |
| Frontend user profile | **Registrazione**: consente ai visitatori di creare un profilo. **Gestito dall’utente**: consente ai visitatori di modificare il proprio profilo. |
| Alias, aid=ID, id=ID | Pagina per il link di gestione del profilo. Inserisci un alias, `aid=ID` o `id=ID`, oppure usa il pulsante del browser degli articoli. |

### Moduli e stati {/* #forms-and-states */}

- Un visitatore non connesso vede il modulo di accesso.
- Un visitatore connesso vede la casella connesso e il link di disconnessione.
- Il modulo di promemoria password invia il nome di accesso o una nuova password.
- I link di registrazione e gestione del profilo compaiono quando abilitati.

## Note {/* #notes */}

:::note
Il campo di accesso accetta un nome di accesso. Abilita **Accetta email come login** per accettare anche indirizzi email.
:::

:::note
Il link di gestione del profilo apre la pagina di reindirizzamento configurata quando **Gestito dall’utente** è abilitato.
:::

:::note
Un promemoria password con un indirizzo email noto invia il nome di accesso. Con un nome di accesso noto reimposta la password e invia la nuova password via email.
:::

:::note
Il cookie Remember viene impostato solo quando il visitatore seleziona Remember e la durata del cookie è maggiore di zero.
:::

:::note
Registrazione e modifica del profilo richiedono una configurazione corrispondente del modulo del profilo sul sito. Il content part aggiunge link e stati.
:::

:::tip
Disabilita **Registrazione** o **Gestito dall’utente** per nascondere il link corrispondente dal blocco del profilo.
:::

:::warning
Articoli e livelli protetti reindirizzano i visitatori alla pagina di accesso impostata nel template del sito. Dopo l'accesso, i visitatori tornano alla pagina protetta.
:::

:::warning
Per disconnettersi, collega a una pagina con il parametro `feLogout`. La disconnessione termina la sessione del frontend per tutto il sito e cancella anche un accesso Remember salvato per quel browser.
:::

:::warning
Se entrambi i database di accesso sono disabilitati, nessun visitatore può accedere tramite questo content part.
:::

## Vedi anche {/* #see-also */}

- [Proteggere i contenuti con il login del frontend](../protect-content/01-protect-content.md)
- [Libro degli ospiti/commenti](28-guestbook.md)
- [Modulo](25-form.md)
- [Lingue](../languages/01-languages.md)
