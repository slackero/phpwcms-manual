---
title: Logowanie frontendu
description: Wyświetlaj formularze logowania, przypomnienia hasła, rejestracji i profilu dla użytkowników frontendu.
sidebar_position: 34
---

# Logowanie frontendu

Użyj części treści **Frontend login**, aby dodać logowanie, wylogowywanie, przypomnienie hasła, rejestrację i zarządzanie profilem dla odwiedzających. Użyj jej do ochrony artykułów i poziomów struktury dla zarejestrowanych użytkowników frontendu.

![Ustawienia logowania frontendu w edytorze artykułu](/img/manual/pl/frontend-login/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout formularza logowania, formularzy profilu i komunikatów. |
| Cookie expire | Czas życia opcji Remember login w sekundach. Ta wartość ma zastosowanie tylko wtedy, gdy odwiedzający wybierze Remember. |
| Date format | Format daty używany w edytorze profilu. |
| Locale | Język i region dla dat w edytorze profilu, na przykład `de` lub `de_DE`. |
| Validate login against | **User profile database**: akceptuj profile użytkowników frontendu. **Backend user database**: akceptuj użytkowników backendu. **Accept email as login**: zezwalaj na adres e-mail w polu logowania. |
| Frontend user profile | **Registration**: pozwól odwiedzającym utworzyć profil. **Managed by user**: pozwól odwiedzającym edytować swój profil. |
| Alias, aid=ID, id=ID | Strona dla łącza zarządzania profilem. Wpisz alias, `aid=ID` lub `id=ID` albo użyj przycisku przeglądarki artykułów. |

### Formularze i stany {/* #forms-and-states */}
- Odwiedzający, który nie jest zalogowany, widzi formularz logowania.
- Zalogowany odwiedzający widzi ramkę zalogowanego użytkownika i łącze wylogowania.
- Formularz przypomnienia hasła wysyła nazwę logowania lub nowe hasło.
- Łącza rejestracji i zarządzania profilem pojawiają się, gdy są włączone.

## Uwagi {/* #notes */}
:::note
Pole logowania akceptuje nazwę logowania. Włącz **Accept email as login**, aby akceptowało także adresy e-mail.
:::

:::note
Łącze zarządzania profilem otwiera skonfigurowaną stronę przekierowania, gdy włączono **Managed by user**.
:::

:::note
Przypomnienie hasła ze znanym adresem e-mail wysyła nazwę logowania. Ze znaną nazwą logowania resetuje hasło i wysyła nowe hasło e-mailem.
:::

:::note
Plik cookie Remember jest ustawiany tylko wtedy, gdy odwiedzający wybierze Remember i czas życia pliku cookie jest większy od zera.
:::

:::note
Rejestracja i edycja profilu wymagają odpowiedniej konfiguracji formularza profilu w witrynie. Część treści dodaje łącza i stany.
:::

:::tip
Wyłącz **Registration** lub **Managed by user**, aby ukryć odpowiednie łącze w bloku profilu.
:::

:::warning
Chronione artykuły i poziomy przekierowują odwiedzających na stronę logowania ustawioną w szablonie witryny. Po zalogowaniu odwiedzający wracają na chronioną stronę.
:::

:::warning
Aby się wylogować, utwórz łącze do strony z parametrem `feLogout`. Wylogowanie kończy sesję frontendu dla całej witryny i usuwa również zapisane logowanie Remember w danej przeglądarce.
:::

:::warning
Jeśli obie bazy logowania są wyłączone, żaden odwiedzający nie może zalogować się przez tę część treści.
:::

## Zobacz także {/* #see-also */}
- [Ochrona treści logowaniem frontendu](../protect-content/01-protect-content.md)
- [Księga gości/komentarze](28-guestbook.md)
- [Formularz](25-form.md)
- [Języki](../languages/01-languages.md)
