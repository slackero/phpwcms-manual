---
title: Księga gości/komentarze
description: Zbieraj wpisy odwiedzających w księdze gości lub liście komentarzy z opcjonalną captcha, logowaniem i przesyłaniem obrazów.
sidebar_position: 28
---

# Księga gości/komentarze

Użyj części treści **Guestbook/comment**, aby dodać formularz wpisu i listę wpisów odwiedzających do strony księgi gości lub do komentarzy pod artykułem. Wpisy są zapisywane osobno od tekstu artykułu, więc edycja artykułu ich nie usuwa.

![Ustawienia księgi gości i komentarzy w edytorze artykułu](/img/manual/pl/guestbook/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout formularza, listy wpisów i komunikatów. |
| Alias ID | Identyfikator innej części treści Guestbook/comment, której wpisy ta część wyświetla i zbiera. Pozostaw puste dla osobnego wątku. |
| Listing | **List all entries** wyświetla wszystkie wpisy na jednej stronie. **List** dzieli wpisy na strony i używa **Per page** jako liczby wpisów na stronie. |
| Show for users logged in only | Odwiedzający, którzy nie są zalogowani, widzą wskazówkę logowania zamiast formularza i listy. |
| Post for users logged in only | Lista pozostaje publiczna. Odwiedzający, którzy nie są zalogowani, widzą wskazówkę logowania zamiast formularza. |
| Image upload | Zezwala na dodanie obrazu do każdego wpisu. Ustaw limit **Filesize** dla przesyłanych plików. |
| Sorting | **Date/time Descending** wyświetla najnowsze wpisy najpierw. **Date/time Ascending** wyświetla najstarsze wpisy najpierw. |
| Verification | Włącza captcha. **Captcha code length** ustawia liczbę znaków w kodzie. |
| URL | **Enable remote URL validation** sprawdza podany adres witryny przed przyjęciem wpisu. |
| Banned words | Słowa filtrowane z wpisów, oddzielone spacjami. |
| Flooding | Minimalny czas w sekundach między dwoma wpisami. **Set cookie** ustawia także plik cookie na potrzeby sprawdzenia. |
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
Wartość **Per page** ma zastosowanie tylko wtedy, gdy **Listing** ma wartość **List**.
:::

:::note
Wpisy są sortowane według daty i godziny utworzenia.
:::

:::note
Lista **Banned words** filtruje nowe i istniejące wpisy.
:::

:::note
Przy włączonym **Image upload** odwiedzający mogą załączyć jeden obraz w formacie JPG, GIF lub PNG.
:::

:::tip
Użyj tego samego **Alias ID** w kilku częściach treści, aby współdzielić jeden wątek wpisów.
:::

:::warning
Oznacz wpis jako kosz w obszarze **Edit**, aby ukryć go na liście.
:::

:::warning
Wiadomości zawierające znaczniki łączy są traktowane jako spam i ukrywane na liście.
:::

## Zobacz także {/* #see-also */}
- [Logowanie frontendu](34-frontend-login.md)
- [Formularz](25-form.md)
- [Newsletter](27-newsletter-cp.md)
