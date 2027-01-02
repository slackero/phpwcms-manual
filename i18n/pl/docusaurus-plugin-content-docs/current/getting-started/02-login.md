---
title: Logowanie do backendu
description: Zaloguj się do backendu phpwcms i wybierz język backendu.
sidebar_position: 2
---

# Logowanie do backendu

Użyj strony logowania, aby zalogować się do backendu phpwcms. Po zalogowaniu widzisz pulpit backendu.

![Strona logowania do backendu phpwcms](/img/manual/pl/login/01-login.webp)

1. Otwórz w przeglądarce `http://<your-site>/login.php`.
2. Wpisz **Nazwa użytkownika** i **Hasło**.
3. Wybierz **Wybierz język** na liście rozwijanej. Możesz ją później zmienić w swoim profilu. Lista **Motyw** obok przełącza backend między Automatic, Bright i Dark.
4. Kliknij **Zaloguj**.

Jeśli zapomnisz hasła, użyj **Nie pamiętasz hasła?** na stronie logowania i postępuj zgodnie z instrukcjami w e-mailu.

## Języki backendu {/* #backend-languages */}
phpwcms dostarcza 47 języków backendu. Lista na liście rozwijanej **Wybierz język** pochodzi z folderów w `include/inc_lang/backend/`; każdy plik języka zawiera własną nazwę ojczystą, więc lista rozwijana pokazuje nazwę w tym języku.

| Kod | Etykieta listy | Nazwa angielska | Kod | Etykieta listy | Nazwa angielska | Kod | Etykieta listy | Nazwa angielska |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabski | `BG` | Български | Bułgarski | `BN` | বাংলা | Bengalski |
| `BS` | Bosanski | Bośniacki | `CA` | Català | Kataloński | `CS` | Čeština | Czeski |
| `DA` | Dansk | Duński | `DE` | Deutsch | Niemiecki | `DE-AT` | Deutsch (AT) | Niemiecki (Austria) |
| `DE-CH` | Deutsch (CH) | Niemiecki (Szwajcaria) | `EN` | English | Angielski | `ES` | Español | Hiszpański |
| `ET` | Eesti | Estoński | `EU` | Euskara | Baskijski | `FI` | Suomi | Fiński |
| `FR` | Français | Francuski | `GL` | Galego | Galicyjski | `GR` | Ελληνικά | Grecki |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Chorwacki | `HU` | Magyar | Węgierski |
| `ID` | Bahasa Indonesia | Indonezyjski | `IS` | Íslenska | Islandzki | `IT` | Italiano | Włoski |
| `JA` | 日本語 | Japoński | `LT` | Lietuvių | Litewski | `LV` | Latviešu | Łotewski |
| `MK` | Македонски | Macedoński | `MS` | MS | Malajski | `NL` | Nederlands | Niderlandzki |
| `NO` | Norsk | Norweski | `PA` | ਪੰਜਾਬੀ | Pendżabski | `PL` | Polski | Polski |
| `PT` | Português | Portugalski | `RO` | Română | Rumuński | `RU` | Русский | Rosyjski |
| `SK` | Slovenčina | Słowacki | `SL` | Slovenščina | Słoweński | `SQ` | Shqip | Albański |
| `SR` | Srpski | Serbski | `SV` | Svenska | Szwedzki | `TA` | தமிழ் | Tamilski |
| `TR` | Türkçe | Turecki | `UA` | Українська | Ukraiński | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Wietnamski | `ZH-CN` | 简体中文 | Chiński (uproszczony) |  |  |  |

:::note
Strona logowania wymienia tylko języki backendu, które mają plik `lang.inc.php`. Język dodany z jego plikiem pojawia się na liście przy następnym wczytaniu strony.
:::

## Co widzisz po zalogowaniu {/* #what-you-see-after-login */}
Backend otwiera się na twoim pulpicie. Menu główne jest po lewej stronie, a górny pasek zawiera **Podgląd**, **Rozpocznij wyszukiwanie**, **Profil** i **Wyloguj**. Kontynuuj z [Przeglądem backendu](03-backend-tour.md).
