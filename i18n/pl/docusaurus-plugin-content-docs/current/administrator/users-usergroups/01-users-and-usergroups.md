---
title: Użytkownicy i grupy użytkowników
description: Zarządzaj kontami użytkowników backendu i frontendu, grupami użytkowników i uprawnieniami administratora w phpwcms.
sidebar_position: 1
---

# Użytkownicy i grupy użytkowników

Konto użytkownika przechowuje dane logowania i należy do frontendu, backendu lub obu. Grupy użytkowników łączą użytkowników na potrzeby list członków i uprawnień administracyjnych.

Otwórz **Admin → User administration**, aby zarządzać kontami, oraz **Admin → User groups**, aby zarządzać grupami.

![Przegląd użytkowników z kontami backendu i frontendu](/img/manual/pl/users-and-usergroups/01-users.webp)

![Strona User groups z listą przeglądu grup](/img/manual/pl/users-and-usergroups/02-usergroups.webp)

## Użytkownicy backendu i frontendu {/* #backend-and-frontend-users */}
Użyj **Login section** w formularzu użytkownika, aby wybrać, gdzie konto może się logować:

| Opcja | Działanie |
| --- | --- |
| Frontend | Konto loguje się tylko do chronionych stron frontendu. |
| Backend | Konto loguje się tylko do backendu phpwcms. |
| Frontend and backend | Konto może logować się do obu obszarów. |

**Login section** decyduje, gdzie konto może się logować: tylko konta z **Backend** lub **Frontend and backend** mogą uzyskać dostęp do backendu. Przełącznik **User is admin** przyznaje prawa panelu administracyjnego; nie kontroluje dostępu do backendu. Konto z **Frontend and backend** i włączonym przełącznikiem administratora widzi backend i może też wchodzić na chronione poziomy frontendu.

## Tworzenie użytkownika {/* #create-a-user */}
1. Otwórz **Admin → User administration**.
2. Kliknij **Create new user**.
3. Wpisz **Username**, **Password**, **Email** i **Real name**.
4. Wybierz **Login section**. Wybierz **Backend** lub **Frontend and backend** dla dostępu do backendu.
5. Ustaw **Set user active**, aby konto mogło się zalogować.
6. Włącz **User is admin**, gdy konto potrzebuje praw panelu administracyjnego.
7. Opcjonalnie włącz **Send an email to new user with the account information**.
8. Kliknij **Send user data**.

## Edycja użytkownika {/* #edit-a-user */}
1. Otwórz **Admin → User administration**.
2. Użyj pola filtra, aby znaleźć konto.
3. Kliknij **Edit user** w wierszu użytkownika.
4. Zmień pola. Pozostaw pole hasła puste, aby zachować bieżące hasło.
5. Opcjonalnie otwórz zakładkę **Select content parts**, aby ograniczyć typy części treści, które ten użytkownik może wstawiać. Wszystkie typy są dozwolone, gdy wszystkie pola wyboru są zaznaczone.
6. Kliknij **Update user data**.

Na formularzu edycji możesz też zresetować lub wyłączyć uwierzytelnianie dwuskładnikowe dla konta.

### Zakładki formularza edycji {/* #edit-form-tabs */}
Formularz edycji istniejącego użytkownika ma cztery zakładki. Formularz tworzenia ma tylko zakładki **Send user data** i **Select content parts**.

| Zakładka | Zawartość |
| --- | --- |
| Send user data | Dane logowania, dane kontaktowe, sekcja logowania, stan aktywności, przełącznik administratora i reset 2FA |
| Select content parts | Siatka pól wyboru ograniczająca typy części treści, które ten użytkownik może wstawiać |
| User groups | Jedna plakietka na aktywną grupę. Zielona oznacza członkostwo użytkownika, czerwona brak. Kliknij zieloną plakietkę, aby otworzyć edytor grupy (gdy jesteś członkiem tej grupy) |
| Users online | Ostatnie 30 haseł logowania tego konta, najnowsze pierwsze |

![Formularz edycji użytkownika z zakładką User groups i zielonymi plakietkami członkostwa](/img/manual/pl/users-and-usergroups/03-edit-user-groups-tab.webp)

![Formularz edycji użytkownika z zakładką Users online i listą ostatnich logowań](/img/manual/pl/users-and-usergroups/04-edit-user-log-tab.webp)

Zakładka **User groups** to szybki przegląd; członków dodajesz i usuwasz w **Admin → User groups**, jak opisano poniżej.

## Pola użytkownika {/* #user-fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Username | Unikalna nazwa logowania. |
| Password | Hasło logowania. Na formularzu edycji puste pole zachowuje bieżące hasło. |
| Email | Adres dla e-maili o koncie i wiadomości o resecie hasła. |
| Real name | Wyświetlana nazwa użytkownika. |
| Login section | Frontend, Backend lub Frontend and backend. |
| Set user active | Nieaktywne konta nie mogą się logować, ale pozostają na liście. |
| User is admin | Przyznaje prawa panelu administracyjnego. Dostęp do backendu kontroluje sekcja logowania. |
| Verification | Wysyła dane konta nowemu użytkownikowi e-mailem. |
| Select content parts | Ogranicza typy części treści, które użytkownik może wstawiać. |

Usunięcie użytkownika wycofuje konto z użytku. Konto nie pojawia się już na listach logowania.

## Zarządzanie grupami {/* #manage-groups */}
1. Otwórz **Admin → User groups**.
2. Kliknij **Add group**.
3. Wpisz **Name** i **Description**.
4. Użyj list **Selection**, aby przenieść użytkowników do grupy.
5. Ustaw konto **Active**.
6. Kliknij **Update** lub **Create**.

Przegląd wyświetla każdą grupę z liczbą członków. Użyj **Edit permissions**, aby zmienić grupę, ikony oka, aby przełączyć stan aktywności, albo ikony kosza, aby usunąć grupę. Dezaktywacja lub usunięcie grupy nie narusza kont jej użytkowników.

## Uprawnienia {/* #permissions */}
Grupy kontrolują dostęp na dwa sposoby:

- **Member groups** zawierają listę użytkowników. Chronione poziomy struktury frontendu odwołują się do tych grup, aby decydować, kto może wyświetlać poziom.
- **Permission groups** przyznają dostęp do stron administracyjnych backendu. Nazwy grup są stałe i nie można ich edytować w edytorze grupy. Tylko superadministratorzy mogą modyfikować grupy systemowe i modułów.

Superadministratorzy dodatkowo otrzymują dostęp do System Update, Security Check, Configuration i phpinfo().

Uprawnienia redaktorów są przyznawane przez ten sam edytor grup. Klucze uprawnień to nazwy wewnętrzne; edytor grup pokazuje pasujące plakietki, takie jak **Articles - News** lub **Files - File center**:

| Funkcja | Klucz uprawnienia |
| --- | --- |
| Poziomy struktury | `artstruc` |
| Centrum artykułów | `artcent` |
| Tworzenie artykułów | `artnew` |
| Strona **News** w menu Articles | `artnews` |
| Centrum plików | `filecent` |
| Przesyłanie plików | `fileupload` |
| Działania na plikach | `fileaction` |
| Usuwanie plików i końcowe czyszczenie | `filedelete` |
| Menu Modules | Członkostwo w grupie modułu |

## Dokumentacja panelu administracyjnego {/* #admin-panel-reference */}
Widoczność stron administracyjnych zależy od tych uprawnień:

| Strona | Uprawnienie |
| --- | --- |
| Email Templates | Uprawnienie szablonów e-mail |
| User administration | Uprawnienie administracji użytkownikami |
| User groups | Uprawnienie grup użytkowników |
| Pictures Alias | Uprawnienie aliasów obrazów |
| File categories | Uprawnienie kategorii plików |
| Alias | Uprawnienie aliasów |
| Link & Redirect | Uprawnienie linków i przekierowań |
| Page layout | Uprawnienie układu strony |
| Templates | Uprawnienie szablonów |
| Template Translations | Uprawnienie szablonów |
| Custom Content Parts | Uprawnienie własnych części treści |
| phpinfo() | Tylko superadministratorzy |
| System Update | Tylko superadministratorzy |
| Security Check | Tylko superadministratorzy |
| Configuration | Tylko superadministratorzy |

Menu **System** jest renderowane tylko dla superadministratorów. Inni administratorzy nadal mogą bezpośrednio wykonywać dwa działania konserwacyjne, gdy mają pasujące uprawnienie: **Flush image cache** wymaga uprawnienia administratora (`adm`), a **Remove delete files** wymaga uprawnienia administratora (`adm`) lub usuwania plików (`filedelete`).

:::warning
Administratorzy omijają własność artykułów. Konta bez praw administratora mogą edytować tylko artykuły, których są właścicielami, chyba że należą do uprawnienia dostępu do wszystkich artykułów.
:::

:::note
- Każdy zainstalowany moduł dodaje własną grupę przy pierwszej wizycie na stronie grup. Widoczność menu modułu zależy od członkostwa w tej grupie.
- Uwierzytelnianie dwuskładnikowe konfiguruje każdy użytkownik we własnym profilu. Administratorzy mogą je zresetować na formularzu edycji użytkownika.
- Hasła muszą zawierać co najmniej pięć znaków.
:::

## Zobacz także {/* #see-also */}
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
- [Logowanie](../../getting-started/02-login.md)
- [Profil](../../editor/profile/01-profile.md)
