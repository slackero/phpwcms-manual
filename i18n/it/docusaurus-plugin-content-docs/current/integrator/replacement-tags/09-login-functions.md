---
title: Funzioni di login
description: Documenta le sezioni e i tag dei template per lo stato di login del frontend e il controllo degli accessi.
sidebar_position: 9
---

# Funzioni di login

phpwcms distingue la sessione del backend (editori, amministratori) da una sessione del frontend. Il livello dei template reagisce a entrambe con markup a sezione e, con lo script felogin facoltativo abilitato, con tag di sostituzione del login.

## Sintassi {/* #syntax */}

```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## Sezioni LOGGED_IN e LOGGED_OUT {/* #logged_in-and-logged_out-sections */}

Scrivi le due sezioni di commento ovunque nel template di layout, nel template dei content part o nel codice di header/footer di amministrazione. Durante il rendering della pagina, phpwcms controlla lo stato dell'utente del frontend:

- Utente connesso: il contenuto della sezione `LOGGED_IN` viene conservato (marcatori di commento rimossi), l'intera sezione `LOGGED_OUT` viene rimossa.
- Utente non connesso: il contenuto `LOGGED_OUT` viene conservato, la sezione `LOGGED_IN` viene rimossa.

Il controllo risponde vero solo quando esiste una sessione e la sessione contiene il nome di login di un utente attivato, con protezioni contro l'iniezione GET/POST sulla chiave di sessione. Senza sessione risponde falso.

Entrambe le sezioni di commento si risolvono nel passaggio di sostituzione core. La forma tra parentesi quadre `[LOGGED_IN]…[/LOGGED_IN]` — mantiene il contenuto mentre sei connesso, altrimenti semantica di guardia standard — viene fornita come script render facoltativo del frontend nella cartella degli script disabilitati e necessita che quello script sia abilitato.

Una disconnessione riuscita dal frontend passa attraverso il valore GET o POST `feLogout`; i link di disconnessione puntano quindi alla pagina corrente estesa con `feLogout`.

## PERMIT_ACCESS e livelli protetti {/* #permit_access-and-protected-levels */}

Un livello della struttura con il flag "solo registrati" blocca ogni livello sotto di esso. Il flag percorre il percorso dei livelli della richiesta corrente; una corrispondenza imposta `PERMIT_ACCESS` a falso. Quando è falso e nessun utente del frontend è connesso:

1. L'URL corrente viene memorizzato nella sessione per il ritorno.
2. La richiesta reindirizza con HTTP 401 all'URL del modulo di accesso — il campo fe-login URL del template quando impostato (un `{SITE}` iniziale viene espanso), altrimenti il valore predefinito del template dell'URL del modulo di accesso.

I content part portano il proprio flag di autorizzazione; con un utente del frontend connesso, le parti con livello di permesso 2 diventano visibili, senza login vengono saltate. La selezione degli articoli rispetta lo stesso flag.

Il cookie remember-me viene letto prima dell'assemblaggio della pagina, quindi un login ricordato si applica senza un nuovo POST.

## Content part Frontend login {/* #frontend-login-content-part */}

Il content part integrato "Frontend login" renderizza il modulo di accesso standard dal proprio template. Usa le sezioni del template `LOGIN_FORM` (modulo mentre sei disconnesso) e `LOGIN_IS` (stato mentre sei connesso) più le sezioni di profilo e promemoria, e compila:

| Campo | Valore |
| ----- | ----- |
| `{LOGIN_URL}` e `{FORM_TARGET}` | l'URL di azione del modulo; dopo l'accesso il lettore torna all'URL di reindirizzamento memorizzato o alla pagina corrente |
| `{LOGIN}` | nome di login corrente all'interno della sezione connesso |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | link quando il content part abilita registrazione, gestione del profilo o promemoria password |

Lo script di esempio correlato nella cartella degli script disabilitati aggiunge il markup `{FE_USER_REGISTER}` e `{FE_USER_MANAGE}` per un modulo di registrazione personalizzato.

## Tag dello script felogin {/* #felogin-script-tags */}

Il login di esempio fornito funziona con due script disabilitati per impostazione predefinita — copia gli script init e render dalle cartelle degli script disabilitati nelle cartelle attive. Utenti e password risiedono nel file INI del login; i livelli di login corrispondono agli ID dei livelli della struttura.

| Tag | Valore |
| --- | ----- |
| `{FELOGIN}` | Modulo completo di accesso o disconnessione dal template di accesso o disconnessione. |
| `{FELOGIN_USER}` | Nome di login dell'utente attualmente connesso, con escaping HTML. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML attorno al nome utente nel link di disconnessione, dalle impostazioni prefisso e suffisso del link di disconnessione. |
| `{FELOGIN_ERROR}` | Elenco di errori racchiuso dalle impostazioni di prefisso e suffisso degli errori, vuoto quando non ci sono errori. |
| `{FELOGIN_ACTION}` | All'interno del template di accesso: azione del modulo che punta al livello di login. |
| `{FELOGIN_LOGOUT_URL}` | All'interno del template di disconnessione: URL di disconnessione con il valore GET `logout` configurato. |

I tag a livello di pagina (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) vengono renderizzati solo mentre lo script init di felogin è attivo. I marcatori `@@Text@@` nei template forniti si risolvono tramite il passaggio della lingua.

Il link di disconnessione di felogin compare come ultimo livello virtuale nella navigazione quando l'impostazione del link di disconnessione è impostata nel file INI; i renderer della navigazione lo rilevano come voce normale.

## Accesso al backend {/* #backend-login */}

Il modulo di accesso al backend gestisce editori e amministratori. L'URL di reindirizzamento memorizzato si applica invece al content part di login del frontend: dopo un accesso riuscito invia il lettore all'URL memorizzato (impostato dal reindirizzamento `PERMIT_ACCESS`) oppure alla pagina corrente.

## Esempi {/* #examples */}

Mostra un link di disconnessione solo mentre sei connesso:

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Inserisci il modulo felogin in un template di layout:

```
{FELOGIN}
```

:::note
- I tag `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` e `{PERMIT_ACCESS…}` della documentazione precedente non hanno un handler in phpwcms 2.x. Usa il markup a sezione sopra e il comportamento di `PERMIT_ACCESS`, oppure uno script render del frontend.
- Il reindirizzamento del login usa HTTP 401; il reindirizzamento va all'URL fe-login del template o al valore predefinito dell'URL del modulo di accesso.
:::

## Vedi anche {/* #see-also */}

- [Tag di sito e server](03-site.md)
- [Tag meta e head](07-meta.md)
- [Tag di funzioni e varie](11-functions-misc.md)
