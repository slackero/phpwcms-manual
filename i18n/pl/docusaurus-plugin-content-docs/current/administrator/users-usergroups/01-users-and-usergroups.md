---
title: Użytkownicy i grupy użytkowników
description: Zarządzaj kontami użytkowników backendu i frontendu, grupami użytkowników i uprawnieniami administratora w phpwcms.
sidebar_position: 1
---

# Użytkownicy i grupy użytkowników

Konto użytkownika przechowuje dane logowania i należy do frontendu, backendu lub obu. Grupy użytkowników łączą użytkowników na potrzeby list członków i uprawnień administracyjnych.

Otwórz **Administracja → Administracja użytkownikami**, aby zarządzać kontami, oraz **Administracja → Użytkownicy i grupy**, aby zarządzać grupami.

![Przegląd użytkowników z kontami backendu i frontendu](/img/manual/pl/users-and-usergroups/01-users.webp)

![Strona User groups z listą przeglądu grup](/img/manual/pl/users-and-usergroups/02-usergroups.webp)

## Użytkownicy backendu i frontendu {/* #backend-and-frontend-users */}
Użyj **Uprawnienia do logowania** w formularzu użytkownika, aby wybrać, gdzie konto może się logować:

| Opcja | Działanie |
| --- | --- |
| Frontend | Konto loguje się tylko do chronionych stron frontendu. |
| Backend | Konto loguje się tylko do backendu phpwcms. |
| Frontend and backend | Konto może logować się do obu obszarów. |

**Uprawnienia do logowania** decyduje, gdzie konto może się logować: tylko konta z **System wcms** lub **Witryna i system wcms** mogą uzyskać dostęp do backendu. Przełącznik **Użytkownik jest administratorem** przyznaje prawa panelu administracyjnego; nie kontroluje dostępu do backendu. Konto z **Witryna i system wcms** i włączonym przełącznikiem administratora widzi backend i może też wchodzić na chronione poziomy frontendu.

## Tworzenie użytkownika {/* #create-a-user */}
1. Otwórz **Administracja → Administracja użytkownikami**.
2. Kliknij **Utwórz nowego użytkownika**.
3. Wpisz **Nazwa użytkownika**, **Hasło**, **E-mail** i **Prawdziwe imię**.
4. Wybierz **Uprawnienia do logowania**. Wybierz **System wcms** lub **Witryna i system wcms** dla dostępu do backendu.
5. Ustaw **Ustaw konto jako aktywne**, aby konto mogło się zalogować.
6. Włącz **Użytkownik jest administratorem**, gdy konto potrzebuje praw panelu administracyjnego.
7. Opcjonalnie włącz **Wyślij email do nowego użytkownika z informacją o jego koncie**.
8. Kliknij **Zapisz dane użytkownika**.

## Edycja użytkownika {/* #edit-a-user */}
1. Otwórz **Administracja → Administracja użytkownikami**.
2. Użyj pola filtra, aby znaleźć konto.
3. Kliknij **Edytuj użytkownika** w wierszu użytkownika.
4. Zmień pola. Pozostaw pole hasła puste, aby zachować bieżące hasło.
5. Opcjonalnie otwórz zakładkę **Wybierz elementy treści**, aby ograniczyć typy części treści, które ten użytkownik może wstawiać. Wszystkie typy są dozwolone, gdy wszystkie pola wyboru są zaznaczone.
6. Kliknij **Uaktualnij dane użytkownika**.

Na formularzu edycji możesz też zresetować lub wyłączyć uwierzytelnianie dwuskładnikowe dla konta.

### Zakładki formularza edycji {/* #edit-form-tabs */}
Formularz edycji istniejącego użytkownika ma cztery zakładki. Formularz tworzenia ma tylko zakładki **Zapisz dane użytkownika** i **Wybierz elementy treści**.

| Zakładka | Zawartość |
| --- | --- |
| Send user data | Dane logowania, dane kontaktowe, sekcja logowania, stan aktywności, przełącznik administratora i reset 2FA |
| Select content parts | Siatka pól wyboru ograniczająca typy części treści, które ten użytkownik może wstawiać |
| User groups | Jedna plakietka na aktywną grupę. Zielona oznacza członkostwo użytkownika, czerwona brak. Kliknij zieloną plakietkę, aby otworzyć edytor grupy (gdy jesteś członkiem tej grupy) |
| Users online | Ostatnie 30 haseł logowania tego konta, najnowsze pierwsze |

![Formularz edycji użytkownika z zakładką User groups i zielonymi plakietkami członkostwa](/img/manual/pl/users-and-usergroups/03-edit-user-groups-tab.webp)

![Formularz edycji użytkownika z zakładką Users online i listą ostatnich logowań](/img/manual/pl/users-and-usergroups/04-edit-user-log-tab.webp)

Zakładka **Użytkownicy i grupy** to szybki przegląd; członków dodajesz i usuwasz w **Administracja → Użytkownicy i grupy**, jak opisano poniżej.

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
1. Otwórz **Administracja → Użytkownicy i grupy**.
2. Kliknij **Dodaj grupę**.
3. Wpisz **Nazwa** i **Opis**.
4. Użyj list **Zaznaczenie**, aby przenieść użytkowników do grupy.
5. Ustaw konto **Aktywny**.
6. Kliknij **Zaktualizuj** lub **Utwórz**.

Przegląd wyświetla każdą grupę z liczbą członków. Użyj **Edytuj uprawnienia**, aby zmienić grupę, ikony oka, aby przełączyć stan aktywności, albo ikony kosza, aby usunąć grupę. Dezaktywacja lub usunięcie grupy nie narusza kont jej użytkowników.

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
| Strona **Aktualności** w menu Articles | `artnews` |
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

Menu **System** jest renderowane tylko dla superadministratorów. Inni administratorzy nadal mogą bezpośrednio wykonywać dwa działania konserwacyjne, gdy mają pasujące uprawnienie: **Opróżnij pamięć podręczną grafik** wymaga uprawnienia administratora (`adm`), a **Skasuj usunięte pliki** wymaga uprawnienia administratora (`adm`) lub usuwania plików (`filedelete`).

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
