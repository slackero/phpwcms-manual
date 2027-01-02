---
title: Accedere al backend
description: Accedi al backend di phpwcms e scegli la lingua del backend.
sidebar_position: 2
---

# Accedere al backend

Usa la pagina di accesso per entrare nel backend di phpwcms. Dopo il login visualizzi la dashboard del backend.

![Pagina di accesso al backend di phpwcms](/img/manual/it/login/01-login.webp)

1. Apri `http://<your-site>/login.php` in un browser.
2. Inserisci **Nome utente** e **Password**.
3. Scegli la **Lingua del back office** nell'elenco a discesa. Puoi cambiarla in seguito nel tuo profilo. L'elenco **Tema** accanto alterna il backend tra Automatic, Bright e Dark.
4. Fai clic su **Accedi**.

Se dimentichi la password, usa **Password dimenticata?** nella pagina di accesso e segui le istruzioni inviate via email.

## Lingue del backend {/* #backend-languages */}
phpwcms include 47 lingue del backend. L'elenco a discesa **Lingua del back office** proviene dalle cartelle in `include/inc_lang/backend/`; ogni file di lingua riporta il proprio nome nativo, quindi l'elenco mostra il nome in quella lingua.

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

:::note
La pagina di accesso elenca solo le lingue del backend che dispongono di un file `lang.inc.php`. Una lingua aggiunta con il suo file compare nell'elenco al caricamento successivo della pagina.
:::

## Cosa vedi dopo l'accesso {/* #what-you-see-after-login */}
Il backend si apre sulla tua dashboard. Il menu principale è a sinistra, la barra superiore contiene **Anteprima**, **Inizia la ricerca**, **Profilo** e **Disconnetti**. Prosegui con il [Tour del backend](03-backend-tour.md).
