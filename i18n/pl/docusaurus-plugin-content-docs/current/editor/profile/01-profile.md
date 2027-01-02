---
title: Profil
description: Zmień dane logowania, język backendu, motyw, wybór edytora, wybór części treści i uwierzytelnianie dwuskładnikowe.
sidebar_position: 1
---

# Profil

Twój profil zawiera własne ustawienia konta i dotyczy tylko Twojej sesji backendu. Otwórz go ikoną użytkownika w nagłówku backendu.

![Strona profilu z kartą informacji o logowaniu i wyborem części treści](/img/manual/pl/profile/01-profile.webp)

## Ustawienia konta {/* #account-settings */}
1. Otwórz **Profile** ikoną użytkownika w nagłówku.
2. Zmień pola w karcie **Your login information**.
3. Kliknij **Update**, aby zapisać zmiany.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Username | Twoja nazwa logowania. Nazwa musi być unikalna. |
| New password | Nowe hasło. Pozostaw pole puste, aby zachować bieżące hasło. Minimalna długość to 5 znaków. |
| Repeat new pwd | Powtarza nowe hasło. Oba pola haseł muszą się zgadzać. |
| Email | Twój adres e-mail. Zmiana adresu wysyła powiadomienie na stary adres. |
| Language | Język backendu interfejsu użytkownika. |
| Theme | Schemat kolorów backendu: **Automatic** podąża za ustawieniem systemu, **Bright** używa jasnego motywu, **Dark** używa ciemnego motywu. |
| WYSIWYG editor | Edytor używany w częściach treści z edytorem WYSIWYG: **Inactive**, **Default** ze skonfigurowanym edytorem domyślnym, **CKEditor (Legacy)** lub **TinyMCE 8**. |
| Select content parts | Typy części treści, które możesz dodać do artykułu. Odznacz typ, aby ukryć go na swojej liście części treści. |

Pola haseł mają przycisk **Show password**, który pokazuje wpisany tekst.

:::note
Zmiana hasła wysyła e-mail z potwierdzeniem na adres konta.
:::

## Języki backendu {/* #backend-languages */}
Lista rozwijana **Language** oferuje te same języki backendu co strona logowania: 47 języków z folderów w `include/inc_lang/backend/`, każdy pokazany pod swoją nazwą rodzimą. Pełną listę z kodami i polskimi nazwami znajdziesz w [Logowanie do backendu](../../getting-started/02-login.md#backend-languages).

| Kod | Etykieta listy | Nazwa polska | Kod | Etykieta listy | Nazwa polska | Kod | Etykieta listy | Nazwa polska |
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

## Wybór części treści {/* #select-content-parts */}
Siatka pól wyboru **Select content parts** wyświetla każdy typ części treści. Zaznaczony typ jest oferowany, gdy dodajesz część treści do artykułu. Typy, których Twoje konto nie może używać, są pokazywane jako nieaktywne i nie można ich zaznaczyć.

:::note
Profil nie zmienia przynależności do grup, praw administratora ani uprawnień poziomów struktury. Poproś administratora o takie zmiany.
:::

## Uwierzytelnianie dwuskładnikowe {/* #two-factor-authentication */}
Karta **Two-Factor Authentication (2FA)** chroni Twoje konto dodatkowym 6-cyfrowym kodem z aplikacji uwierzytelniającej, takiej jak Google Authenticator, 1Password lub Bitwarden, podczas logowania.

### Włącz 2FA {/* #enable-2fa */}
1. W karcie 2FA przejdź do kroku **1. Scan QR Code with Authenticator App**: zeskanuj kod QR aplikacją uwierzytelniającą lub wpisz klucz tajny ręcznie.
2. W kroku **2. Enter Verification Code** wpisz **6-digit code** z aplikacji uwierzytelniającej.
3. Kliknij **Confirm & Enable 2FA**.
4. Karta pokazuje **Backup Recovery Codes** z ośmioma jednorazowymi kodami. Zapisz kody w bezpiecznym miejscu lub użyj **Copy Codes**, aby je skopiować. Kody są pokazywane tylko ten jeden raz.

:::warning
Każdy zapasowy kod odzyskiwania działa jednorazowo. Jeśli stracisz dostęp do urządzenia uwierzytelniającego, zaloguj się jednym zapasowym kodem odzyskiwania.
:::

### Wyłącz 2FA {/* #disable-2fa */}
1. W karcie 2FA wpisz **Current password** w polu z placeholderem **Enter current password to disable**.
2. Kliknij **Disable 2FA**.
3. Komunikat o powodzeniu potwierdza wyłączenie uwierzytelniania dwuskładnikowego. Zapisane kody zapasowe są czyszczone i formularz konfiguracji wraca.

:::note
Gdy 2FA jest włączone, karta pokazuje zieloną odznakę **Enabled** oraz liczbę dostępnych jeszcze zapasowych kodów odzyskiwania.
:::

## Następne kroki {/* #next-steps */}
- Zaloguj się swoim kontem: [Logowanie do backendu](../../getting-started/02-login.md).
- Wybierz części treści, z którymi pracujesz: [Części treści](../content-parts/index.md).
- Dodaj część treści do artykułu: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Zmień edytor używany dla części treści: [WYSIWYG HTML](../content-parts/03-wysiwyg-html.md).
