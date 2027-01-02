---
title: Funkcje logowania
description: Dokumentuje sekcje szablonu i tagi dla stanu logowania frontendu i kontroli dostępu.
sidebar_position: 9
---

# Funkcje logowania

phpwcms odróżnia sesję backendu (redaktorzy, administratorzy) od sesji frontendu. Warstwa szablonu reaguje na obie za pomocą znaczników sekcji oraz, przy włączonym opcjonalnym skrypcie felogin, za pomocą tagów zastępczych logowania.

## Składnia {/* #syntax */}
```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## Sekcje LOGGED_IN i LOGGED_OUT {/* #logged_in-and-logged_out-sections */}
Zapisz dwie sekcje komentarza gdziekolwiek w szablonie układu, szablonie części treści albo kodzie nagłówka/stopki administracji. Podczas renderowania strony phpwcms sprawdza status użytkownika frontendu:

- Użytkownik jest zalogowany: treść sekcji `LOGGED_IN` jest zachowywana (znaczniki komentarza usuwane), cała sekcja `LOGGED_OUT` jest usuwana.
- Użytkownik nie jest zalogowany: treść `LOGGED_OUT` jest zachowywana, sekcja `LOGGED_IN` jest usuwana.

Sprawdzenie zwraca prawdę tylko wtedy, gdy istnieje sesja, a sesja zawiera nazwę logowania aktywowanego użytkownika, z zabezpieczeniami przed wstrzykiwaniem GET/POST w klucz sesji. Bez sesji zwraca fałsz.

Obie sekcje komentarza rozwiązują się w podstawowym przebiegu zastępowania. Forma nawiasowa `[LOGGED_IN]…[/LOGGED_IN]` — zachowuje treść po zalogowaniu, w przeciwnym razie standardowa semantyka ochrony — jest dostarczana jako opcjonalny skrypt renderowania frontendu w folderze wyłączonych skryptów i wymaga włączenia tego skryptu.

Udane wylogowanie frontendu odbywa się przez wartość GET lub POST `feLogout`; łącza wylogowania wskazują więc bieżącą stronę rozszerzoną o `feLogout`.

## PERMIT_ACCESS i chronione poziomy {/* #permit_access-and-protected-levels */}
Poziom struktury z flagą „tylko zarejestrowani” blokuje każdy poziom poniżej niego. Flaga przechodzi ścieżkę poziomów bieżącego żądania; jedno dopasowanie ustawia `PERMIT_ACCESS` na fałsz. Gdy jest fałsz, a żaden użytkownik frontendu nie jest zalogowany:

1. Bieżący adres URL jest przechowywany w sesji na drogę powrotną.
2. Żądanie przekierowuje z HTTP 401 do adresu URL formularza logowania — pola fe-login URL szablonu, gdy ustawione (początkowe `{SITE}` się rozwija), inaczej domyślnej wartości szablonu adresu URL formularza logowania.

Części treści mają własną flagę dostępu; przy zalogowanym użytkowniku frontendu części z poziomem uprawnień 2 stają się widoczne, bez logowania są pomijane. Wybór artykułów respektuje tę samą flagę.

Plik cookie remember-me jest czytany przed złożeniem strony, więc zapamiętane logowanie działa bez nowego POST.

## Część treści Logowanie frontendu {/* #frontend-login-content-part */}
Wbudowana część treści „Frontend login” renderuje standardowy formularz logowania z jego szablonu. Używa sekcji szablonu `LOGIN_FORM` (formularz po wylogowaniu) i `LOGIN_IS` (stan po zalogowaniu) oraz sekcji profilu i przypomnienia, a wypełnia:

| Pole | Wartość |
| ----- | ----- |
| `{LOGIN_URL}` i `{FORM_TARGET}` | adres URL akcji formularza; po zalogowaniu czytelnik wraca do zapisanego adresu URL przekierowania albo bieżącej strony |
| `{LOGIN}` | bieżąca nazwa logowania w sekcji po zalogowaniu |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | łącza, gdy część treści włącza rejestrację, zarządzanie profilem albo przypomnienie hasła |

Powiązany przykładowy skrypt w folderze wyłączonych skryptów dodaje znaczniki `{FE_USER_REGISTER}` i `{FE_USER_MANAGE}` dla dostosowanego formularza rejestracji.

## Tagi skryptu felogin {/* #felogin-script-tags */}
Dostarczone przykładowe logowanie działa z dwoma skryptami wyłączonymi domyślnie — skopiuj skrypty inicjalizacji i renderowania z folderów wyłączonych skryptów do aktywnych folderów. Użytkownicy i hasła znajdują się w pliku INI logowania; poziomy logowania mapują się na identyfikatory poziomów struktury.

| Tag | Wartość |
| --- | ----- |
| `{FELOGIN}` | Pełny formularz logowania lub wylogowania z szablonu logowania albo wylogowania. |
| `{FELOGIN_USER}` | Nazwa logowania obecnie zalogowanego użytkownika, escapowana HTML. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML wokół nazwy użytkownika w łączu wylogowania, z ustawień prefiksu i sufiksu łącza wylogowania. |
| `{FELOGIN_ERROR}` | Lista błędów opakowana ustawieniami prefiksu i sufiksu błędu, pusta, gdy nie ma błędu. |
| `{FELOGIN_ACTION}` | W szablonie logowania: akcja formularza wskazująca poziom logowania. |
| `{FELOGIN_LOGOUT_URL}` | W szablonie wylogowania: adres URL wylogowania ze skonfigurowaną wartością GET `logout`. |

Tagi na poziomie strony (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) renderują się tylko wtedy, gdy aktywny jest skrypt inicjalizacji felogin. Znaczniki `@@Text@@` w dostarczonych szablonach rozwiązują się przez przebieg języka.

Łącze wylogowania felogin pojawia się jako wirtualny ostatni poziom w nawigacji, gdy w pliku INI ustawiono ustawienie łącza wylogowania; renderery nawigacji odbierają je jako zwykły wpis.

## Logowanie do backendu {/* #backend-login */}
Formularz logowania do backendu obsługuje redaktorów i administratorów. Zapisany adres URL przekierowania dotyczy zamiast tego części treści logowania frontendu: po udanym logowaniu wysyła czytelnika do zapisanego adresu URL (ustawionego przez przekierowanie `PERMIT_ACCESS`) albo z powrotem na bieżącą stronę.

## Przykłady {/* #examples */}
Pokaż łącze wylogowania tylko po zalogowaniu:

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Umieść formularz felogin w szablonie układu:

```
{FELOGIN}
```

:::note
- Tagi `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` i `{PERMIT_ACCESS…}` ze starszej dokumentacji nie mają handlera w phpwcms 2.x. Użyj powyższych znaczników sekcji i zachowania `PERMIT_ACCESS` albo skryptu renderowania frontendu.
- Przekierowanie logowania używa HTTP 401; przekierowanie idzie do adresu fe-login URL szablonu albo domyślnego adresu URL formularza logowania.
:::

## Zobacz także {/* #see-also */}
- [Tagi witryny i serwera](03-site.md)
- [Tagi meta i nagłówka](07-meta.md)
- [Tagi funkcji i pozostałe](11-functions-misc.md)
