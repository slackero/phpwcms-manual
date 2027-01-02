---
title: Treść zewnętrzna
description: Dołączaj do artykułu zawartość lokalnego pliku strony lub zdalnego adresu internetowego.
sidebar_position: 23
---

# Treść zewnętrzna

Użyj części treści **Zewnętrzna treść**, aby wciągnąć do artykułu zawartość pliku lub adresu internetowego. Możesz wybrać plik z plików strony albo wpisać własną ścieżkę lub adres URL.

![Formularz części treści Ext. content](/img/manual/pl/ext-content/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| File from structure | Użyj pliku wybranego na liście plików poniżej. |
| Custom path/file or URL | Użyj ścieżki lub adresu internetowego wpisanego w polu tekstowym obok przycisków opcji. |
| File/URL | Pole tekstowe na własną ścieżkę lub adres internetowy. Wpisz ścieżkę pliku lub pełny adres URL, na przykład `https://example.com/page.html`. |
| Select file | Lista dostępnych plików strony. Kliknij przycisk opcji, aby wybrać plik. Akceptowane są pliki HTML, tekstowe, szablonów i PHP. |

## Konfiguracja źródła {/* #configure-the-source */}
1. Wybierz **Plik ze struktury**, aby użyć pliku z listy plików strony.
2. Kliknij przycisk opcji obok pliku w **Wybierz plik**. Wybrany plik jest zapisywany bezpośrednio; w tym trybie pole **Plik/URL** nie jest używane.
3. Albo wybierz **Własna ścieżka/plik lub adres URL** i wpisz ścieżkę lub adres internetowy w polu **Plik/URL**.
4. Kliknij **Zapisz i zamknij**.

## Uwagi {/* #notes */}
:::note
Tekst ze zdalnego adresu internetowego jest czyszczony przed wyświetleniem. Skrypty, style, procedury obsługi zdarzeń i nieznane elementy są usuwane. Łącza i obrazy działają dalej, ponieważ względne adresy stają się bezwzględne.
:::

:::note
Kod HTML ze zdalnej strony wyświetla tylko zawartość między tagami body, a nie otaczającą stronę.
:::

:::note
Część treści nie ma szablonu. Dołączony tekst jest wyświetlany w niezmienionej postaci po oczyszczeniu.
:::

:::note
Pliki zwykłego tekstu są kodowane jako HTML, gdy są wyświetlane jako tekst. Znaki końca wiersza nie są konwertowane, więc wiersze łączą się w jeden.
:::

:::note
Pliki HTML wyświetlają zawartość między tagami body. Znaczniki bez tagu body są wyświetlane tak, jak są.
:::

:::note
Tytuł i podtytuł części treści są wyświetlane nad dołączoną zawartością, tak jak w innych częściach treści.
:::

:::note
Edytuj lub zastąp plik strony u źródła. Część treści nie kopiuje pliku do artykułu.
:::

:::tip
Dodaj `CACHE=seconds` jako drugie słowo oddzielone spacją po adresie internetowym, aby przechować pobraną zawartość przez podaną liczbę sekund, na przykład `https://example.com/page.html CACHE=3600`.
:::

:::tip
Część treści wyświetla ten sam plik przy każdym żądaniu strony. Użyj opcji pamięci podręcznej w trybie ręcznego adresu URL, aby ograniczyć zdalne żądania.
:::

:::warning
W trybie **Własna ścieżka/plik lub adres URL** adres jest sprawdzany przy zapisie. Błędny adres lub adres, który nie używa HTTP ani HTTPS, jest odrzucany, a pole jest czyszczone. Prawidłowy adres, którego nie można osiągnąć, zostaje zachowany.
:::

:::warning
Akceptowane są tylko pliki wewnątrz folderu plików strony. Ścieżka wychodząca z tego folderu jest czyszczona przy zapisie.
:::

:::warning
Gdy instalacja nie zezwala na wbudowany PHP, lokalne pliki PHP są wyświetlane jako zwykły tekst zamiast być uruchamiane. Ostrzeżenie pod listą plików przypomina o tym.
:::

:::warning
Skontaktuj się z administratorem, gdy zdalny adres internetowy zostanie odrzucony. Instalacja może blokować zdalną zawartość.
:::

## Zobacz także {/* #see-also */}
- [HTML](02-html.md)
- [Kod](04-code.md)
- [Zwykły tekst](00-plaintext.md)
