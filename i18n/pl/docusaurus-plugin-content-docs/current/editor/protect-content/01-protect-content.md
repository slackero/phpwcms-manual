---
title: Ochrona treści za pomocą logowania w frontendzie
description: Ogranicz poziomy struktury, pojedyncze części treści i pobieranie plików do odwiedzających zalogowanych jako użytkownicy frontendu.
sidebar_position: 1
---

# Ochrona treści za pomocą logowania w frontendzie

phpwcms może ukrywać części witryny przed anonimowymi odwiedzającymi. Ochrona używa kont **frontend user** opisanych w [Użytkownicy i grupy użytkowników](../../administrator/users-usergroups/01-users-and-usergroups.md) oraz części treści **Logowanie na stronie frontowej** opisanej w [Frontend login](../content-parts/34-frontend-login.md). Ta strona objaśnia trzy przełączniki, które decydują, co jest chronione, oraz jak odwiedzający trafiają do formularza logowania.

## Zanim zaczniesz {/* #before-you-start */}
- Poziom struktury zawiera część treści **Logowanie na stronie frontowej**, więc odwiedzający mogą się zalogować i zarejestrować.
- Wiesz, które poziomy, części treści lub pliki wymagają ochrony. Ochrona działa tylko wtedy, gdy użytkownik frontendu jest zalogowany lub wylogowany; konta backendu są oddzielne, chyba że część treści logowania je akceptuje.

## Trzy przełączniki ochrony {/* #the-three-protection-switches */}
| Przełącznik | Gdzie | Chroni |
| --- | --- | --- |
| **Widoczne tylko dla zalogowanych użytkowników** | Formularz poziomu struktury, **Status Dostępności w menu** | Poziom i każdy poziom poniżej niego |
| **Tylko dla zalogowanych użytkowników serwisu** | Formularz części treści, wiersz **Status** | Tę pojedynczą część treści |
| **Bezpieczne pobieranie tylko w witrynie** | Formularz przesyłania i edycji pliku, wiersz **Status** | Pobieranie i wyszukiwanie tego pliku |

Wszystkie trzy przełączniki są domyślnie wyłączone. Anonimowi odwiedzający pomijają chronioną treść; zalogowani użytkownicy frontendu ją widzą.

![Formularz części treści z przełącznikiem Only visible for logged-in frontend users](/img/manual/pl/protect-content/01-content-part-switch.webp)

## Chroń poziom struktury i jego dzieci {/* #protect-a-structure-level-and-its-children */}
1. Otwórz **Artykuły** w menu głównym i wybierz poziom struktury.
2. Edytuj poziom w formularzu struktury.
3. Włącz **Widoczne tylko dla zalogowanych użytkowników** w sekcji **Status Dostępności w menu**.
4. Kliknij **Zaktualizuj** (nowy poziom: **Utwórz**), aby pozostać w formularzu, lub **Zapisz i zamknij**, aby wrócić do drzewa struktury.

Flaga blokuje poziom i każdy poziom poniżej niego. Gdy anonimowy odwiedzający żąda chronionej strony:

1. phpwcms zapisuje żądany URL w sesji.
2. Odwiedzający jest przekierowywany z HTTP 401 na URL formularza logowania.
3. Po pomyślnym zalogowaniu w frontendzie odwiedzający wraca na zapisany URL.

URL formularza logowania pochodzi z pola **FE url logowania** szablonu layoutu. Gdy to pole jest puste, używana jest domyślna wartość szablonu dla URL formularza logowania.

:::warning
Ochrona jest dziedziczona: chroniony poziom chroni wszystkie swoje dzieci. Usuń flagę na chronionym poziomie, aby ponownie otworzyć całe poddrzewo.
:::

:::note
Chronione poziomy są pomijane w mapie witryny. Zobacz [Część treści Sitemap](../content-parts/21-sitemap.md).
:::

## Chroń pojedynczą część treści {/* #protect-a-single-content-part */}
1. Otwórz artykuł w edytorze artykułów (zobacz [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md)).
2. Kliknij część treści, aby ją edytować.
3. W wierszu **Status** włącz **Tylko dla zalogowanych użytkowników serwisu**.
4. Kliknij **Zapisz i zamknij**.

Część treści pozostaje w backendzie i w artykule, ale anonimowi odwiedzający nie widzą jej na stronie. Zalogowani użytkownicy frontendu widzą ją normalnie. Użyj tego przełącznika dla bloku tylko dla członków wewnątrz publicznego artykułu, na przykład linku do pobrania lub komunikatu dla członków.

:::note
Listy części treści i część treści show-content respektują tę samą flagę dla części treści. Chroniona część treści nie jest tam pokazywana anonimowym odwiedzającym.
:::

## Chroń pobieranie plików {/* #protect-file-downloads */}
1. Prześlij plik lub otwórz jego formularz **Edytuj informację o pliku** w centrum plików. Zobacz [Przesyłanie plików](../files-images/02-upload-files.md).
2. W wierszu **Status** włącz **Bezpieczne pobieranie tylko w witrynie**.
3. Pozostaw włączone **Aktywny** i **Publiczne**, gdy plik ma być oferowany w witrynie.
4. Zapisz.

Pliki oznaczone **Bezpieczne pobieranie tylko w witrynie** są pomijane w wyszukiwaniu plików w frontendzie dla anonimowych odwiedzających. Zalogowani użytkownicy frontendu otrzymują plik normalnie. Części treści, które osadzają plik, na przykład listy pobierania i galerie, nie otrzymują danych pliku dla anonimowych odwiedzających. To, co odwiedzający wtedy widzi, zależy od szablonu części treści.

:::note
Przełącznik działa tylko razem z częścią treści **Logowanie na stronie frontowej**. Gdy żaden użytkownik frontendu nie może się zalogować, nikt nie może dotrzeć do chronionego pliku.
:::

## Logowanie, wylogowanie i powrót {/* #login-logout-and-the-way-back */}
- Odwiedzający logują się przez część treści **Logowanie na stronie frontowej**. **Remember** utrzymuje logowanie przez skonfigurowany czas życia pliku cookie.
- Linki przypomnienia hasła i rejestracji pojawiają się w tej części treści, gdy włączysz je w jej ustawieniach.
- Wylogowanie działa przez URL strony z parametrem `feLogout`. Wylogowanie kończy sesję frontendu dla całej witryny i czyści zapisane logowanie Remember dla tej przeglądarki.
- Sekcje szablonu, takie jak `LOGGED_IN` i `LOGGED_OUT`, pokazują różne znaczniki zalogowanym i anonimowym odwiedzającym. Zobacz [Funkcje logowania](../../integrator/replacement-tags/09-login-functions.md).

## Dostęp grupowy (eksperymentalny) {/* #group-access-experimental */}
Plik konfiguracyjny zawiera eksperymentalny przełącznik `usergroup_support`. Jest domyślnie wyłączony. Po włączeniu formularz poziomu struktury pokazuje dodatkowy selektor **Dostęp (Użytkownicy i grupy)**, w którym przenosisz grupy członków na listę dostępu poziomu.

:::warning
W phpwcms 2.x selektor zapisuje wybrane grupy z poziomem, ale frontend nie ocenia jeszcze przynależności do grup. Użyj **Widoczne tylko dla zalogowanych użytkowników** do egzekwowanej ochrony. Traktuj dostęp grupowy jako przygotowanie do przyszłej funkcji, a nie granicę bezpieczeństwa.
:::

## Zobacz też {/* #see-also */}
- [Część treści Frontend login](../content-parts/34-frontend-login.md)
- [Funkcje logowania](../../integrator/replacement-tags/09-login-functions.md)
- [Użytkownicy i grupy użytkowników](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Drzewo struktury](../structure/01-structure-tree.md)
