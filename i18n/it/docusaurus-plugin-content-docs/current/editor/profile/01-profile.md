---
title: Profilo
description: Modifica i dati di accesso, la lingua del backend, il tema, la scelta dell'editor, la selezione dei content part e l'autenticazione a due fattori.
sidebar_position: 1
---

# Profilo

Il tuo profilo contiene le impostazioni del tuo account e si applica solo alla tua sessione del backend. Aprilo dall'icona utente nell'intestazione del backend.

![Pagina Profilo con la scheda delle informazioni di accesso e la selezione dei content part](/img/manual/it/profile/01-profile.webp)

## Impostazioni dell'account {/* #account-settings */}

1. Apri **Profilo** dall'icona utente nell'intestazione.
2. Modifica i campi nella scheda **Informazioni di accesso**.
3. Fai clic su **Aggiorna contenuto** per salvare le modifiche.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Username | Il tuo nome di accesso. Il nome deve essere univoco. |
| New password | Una nuova password. Lascia vuoto il campo per mantenere la password attuale. La lunghezza minima è di 5 caratteri. |
| Repeat new pwd | Ripete la nuova password. Entrambi i campi password devono corrispondere. |
| Email | Il tuo indirizzo email. Un indirizzo modificato invia una notifica al vecchio indirizzo. |
| Language | Lingua del backend dell'interfaccia utente. |
| Theme | Schema di colori del backend: **Automatico (Sistema)** segue l'impostazione di sistema, **Chiaro** usa il tema chiaro, **Scuro** usa il tema scuro. |
| WYSIWYG editor | Editor usato nei content part con editor WYSIWYG: **Inattivo**, **Standard** con l'editor predefinito configurato, **CKEditor (legacy)** o **TinyMCE 8**. |
| Select content parts | Tipi di content part che puoi aggiungere a un articolo. Deseleziona un tipo per nasconderlo dal tuo elenco di content part. |

I campi password hanno un pulsante **Mostra password** che mostra il testo inserito.

:::note
Cambiare la password invia un'email di conferma all'indirizzo dell'account.
:::

## Lingue del backend {/* #backend-languages */}

L'elenco a discesa **Lingua** offre le stesse lingue del backend della pagina di accesso: 47 lingue dalle cartelle sotto `include/inc_lang/backend/`, ciascuna mostrata con il proprio nome nativo. Vedi [Accedere al backend](../../getting-started/02-login.md#backend-languages) per l'elenco completo con codici e nomi inglesi.

| Codice | Etichetta menu | Nome italiano | Codice | Etichetta menu | Nome italiano | Codice | Etichetta menu | Nome italiano |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabo | `BG` | Български | Bulgaro | `BN` | বাংলা | Bengalese |
| `BS` | Bosanski | Bosniaco | `CA` | Català | Catalano | `CS` | Čeština | Ceco |
| `DA` | Dansk | Danese | `DE` | Deutsch | Tedesco | `DE-AT` | Deutsch (AT) | Tedesco (Austria) |
| `DE-CH` | Deutsch (CH) | Tedesco (Svizzera) | `EN` | English | Inglese | `ES` | Español | Spagnolo |
| `ET` | Eesti | Estone | `EU` | Euskara | Basco | `FI` | Suomi | Finlandese |
| `FR` | Français | Francese | `GL` | Galego | Gallego | `GR` | Ελληνικά | Greco |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Croato | `HU` | Magyar | Ungherese |
| `ID` | Bahasa Indonesia | Indonesiano | `IS` | Íslenska | Islandese | `IT` | Italiano | Italiano |
| `JA` | 日本語 | Giapponese | `LT` | Lietuvių | Lituano | `LV` | Latviešu | Lettone |
| `MK` | Македонски | Macedone | `MS` | MS | Malese | `NL` | Nederlands | Olandese |
| `NO` | Norsk | Norvegese | `PA` | ਪੰਜਾਬੀ | Punjabi | `PL` | Polski | Polacco |
| `PT` | Português | Portoghese | `RO` | Română | Rumeno | `RU` | Русский | Russo |
| `SK` | Slovenčina | Slovacco | `SL` | Slovenščina | Sloveno | `SQ` | Shqip | Albanese |
| `SR` | Srpski | Serbo | `SV` | Svenska | Svedese | `TA` | தமிழ் | Tamil |
| `TR` | Türkçe | Turco | `UA` | Українська | Ucraino | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Vietnamita | `ZH-CN` | 简体中文 | Cinese (semplificato) |  |  |  |

## Selezionare i content part {/* #select-content-parts */}

La griglia di caselle di controllo **Seleziona parti di contenuto** elenca ogni tipo di content part. Un tipo selezionato viene offerto quando aggiungi un content part a un articolo. I tipi che il tuo account non è autorizzato a usare sono mostrati disabilitati e non possono essere selezionati.

:::note
Il profilo non modifica l'appartenenza ai gruppi, i diritti di amministrazione o i permessi sui livelli della struttura. Chiedi a un amministratore per queste modifiche.
:::

## Autenticazione a due fattori {/* #two-factor-authentication */}

La scheda **Autenticazione a due fattori (2FA)** protegge il tuo account con un codice aggiuntivo a 6 cifre di un'app di autenticazione come Google Authenticator, 1Password o Bitwarden durante l'accesso.

### Abilitare la 2FA {/* #enable-2fa */}

1. Nella scheda 2FA, vai al passaggio **1. Scan QR Code with Authenticator App**: scansiona il codice QR con la tua app di autenticazione oppure inserisci manualmente la chiave segreta.
2. Nel passaggio **2. Enter Verification Code**, inserisci il **Codice a 6 cifre** della tua app di autenticazione.
3. Fai clic su **Conferma e abilita 2FA**.
4. La scheda mostra **Codici di recupero (Backup)** con otto codici monouso. Conserva i codici in un luogo sicuro oppure usa **Copy Codes** per copiarli. I codici vengono mostrati solo questa volta.

:::warning
Ogni codice di recupero di backup funziona una sola volta. Se perdi l'accesso al dispositivo di autenticazione, accedi con un codice di recupero di backup.
:::

### Disabilitare la 2FA {/* #disable-2fa */}

1. Nella scheda 2FA, inserisci la tua **Password attuale** nel campo con il segnaposto **Inserisci la password attuale per disabilitare**.
2. Fai clic su **Disabilita 2FA**.
3. Un messaggio di successo conferma che l'autenticazione a due fattori è stata disabilitata. I codici di backup memorizzati vengono cancellati e ricompare il modulo di configurazione.

:::note
Quando la 2FA è abilitata, la scheda mostra un'etichetta verde **Abilitato** e quanti codici di recupero di backup sono ancora disponibili.
:::

## Passi successivi {/* #next-steps */}

- Accedi con il tuo account: [Accedere al backend](../../getting-started/02-login.md).
- Scegli i content part con cui lavori: [Content part](../content-parts/index.md).
- Aggiungi un content part a un articolo: [Modificare e pubblicare un articolo](../articles/02-edit-and-publish.md).
- Cambia l'editor usato per i content part: [HTML WYSIWYG](../content-parts/03-wysiwyg-html.md).
