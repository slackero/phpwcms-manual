---
title: Księga gości/komentarze
description: Zbieraj wpisy odwiedzających w księdze gości lub liście komentarzy z opcjonalną captcha, logowaniem i przesyłaniem obrazów.
sidebar_position: 28
---

# Księga gości/komentarze

Użyj części treści **Księga gości/komentarze**, aby dodać formularz wpisu i listę wpisów odwiedzających do strony księgi gości lub do komentarzy pod artykułem. Wpisy są zapisywane osobno od tekstu artykułu, więc edycja artykułu ich nie usuwa.

![Ustawienia księgi gości i komentarzy w edytorze artykułu](/img/manual/pl/guestbook/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout formularza, listy wpisów i komunikatów. |
| Alias ID | Identyfikator innej części treści Guestbook/comment, której wpisy ta część wyświetla i zbiera. Pozostaw puste dla osobnego wątku. |
| Listing | **Pokaż wszystkie wpisy** wyświetla wszystkie wpisy na jednej stronie. **Lista (jako tabela)** dzieli wpisy na strony i używa **Na stronę** jako liczby wpisów na stronie. |
| Show for users logged in only | Odwiedzający, którzy nie są zalogowani, widzą wskazówkę logowania zamiast formularza i listy. |
| Post for users logged in only | Lista pozostaje publiczna. Odwiedzający, którzy nie są zalogowani, widzą wskazówkę logowania zamiast formularza. |
| Image upload | Zezwala na dodanie obrazu do każdego wpisu. Ustaw limit **Rozmiar pliku** dla przesyłanych plików. |
| Sorting | **Date/time Descending** wyświetla najnowsze wpisy najpierw. **Date/time Ascending** wyświetla najstarsze wpisy najpierw. |
| Verification | Włącza captcha. **Długość kodu captcha** ustawia liczbę znaków w kodzie. |
| URL | **Włącz zdalną kontrolę poprawności URL** sprawdza podany adres witryny przed przyjęciem wpisu. |
| Banned words | Słowa filtrowane z wpisów, oddzielone spacjami. |
| Flooding | Minimalny czas w sekundach między dwoma wpisami. **Ustaw cookie** ustawia także plik cookie na potrzeby sprawdzenia. |
| Notify by email | Wysyła powiadomienie o każdym nowym wpisie na wpisany adres e-mail. |
| Edit | Otwiera listę istniejących wpisów, aby można je było edytować lub przenieść do kosza. |

## Uwagi {/* #notes */}
:::note
Wpisy są przechowywane osobno od artykułu. Edycje artykułu ich nie usuwają.
:::

:::note
Opcje tylko dla zalogowanych używają stanu logowania frontendu odwiedzającego. Witryna potrzebuje części treści Frontend login, aby odwiedzający mogli się zalogować.
:::

:::note
Powiadomienia e-mail używają domyślnej wiadomości, chyba że zainstalowano własną wiadomość powiadomienia.
:::

:::note
Formularz wpisu pozwala odwiedzającym pokazać adres e-mail, ukryć go albo pokazać z zaciemnionym adresem.
:::

:::note
Wartość **Na stronę** ma zastosowanie tylko wtedy, gdy **Pokazuj** ma wartość **Lista (jako tabela)**.
:::

:::note
Wpisy są sortowane według daty i godziny utworzenia.
:::

:::note
Lista **Zabronione słowa** filtruje nowe i istniejące wpisy.
:::

:::note
Przy włączonym **Prześlij obraz** odwiedzający mogą załączyć jeden obraz w formacie JPG, GIF lub PNG.
:::

:::tip
Użyj tego samego **ID aliasu** w kilku częściach treści, aby współdzielić jeden wątek wpisów.
:::

:::warning
Oznacz wpis jako kosz w obszarze **Edycja**, aby ukryć go na liście.
:::

:::warning
Wiadomości zawierające znaczniki łączy są traktowane jako spam i ukrywane na liście.
:::

## Zobacz także {/* #see-also */}
- [Logowanie frontendu](34-frontend-login.md)
- [Formularz](25-form.md)
- [Newsletter](27-newsletter-cp.md)
