---
title: Generator formularza e-mail [stary]
description: Buduj prosty formularz kontaktowy z jednego bloku tekstowego kodów pól i wysyłaj wartości e-mailem.
sidebar_position: 26
---

# Generator formularza e-mail [stary]

Użyj części treści **Email form generator [old]**, aby zbudować prosty formularz z bloku tekstowego kodów pól i wysłać przesłane wartości e-mailem.

:::warning
Ta część treści jest przestarzała. Użyj [Formularza](25-form.md) dla nowych formularzy.
:::

![Formularz części treści Email form generator (old)](/img/manual/pl/email-form-old/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Subject | Temat e-maila. |
| Recipient | Zapisany adres odbiorcy. E-mail jest zawsze dostarczany do globalnego odbiorcy formularza ustawionego przez administratora. |
| Button text | Tekst przycisku wysyłania. Domyślnie **Send**. |
| Send as | Format e-maila: **Tekst** lub **HTML**. |
| Form fields | Definicje pól, jedno pole na wiersz, w formacie `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Kody pól {/* #field-codes */}
| Kod | Znaczenie |
| --- | --- |
| `IT` | Jednowierszowe pole tekstowe. |
| `IN` | Jednowierszowe pole tekstowe przyjmujące tylko liczby. |
| `IP` | Pole hasła. |
| `IH` | Pole ukryte. |
| `TA` | Wielowierszowe pole tekstowe. |
| `SM` | Menu wyboru. Oddzielaj opcje znakiem `#` jako pary `value%text`. |
| `SL` | Lista wyboru z wieloma opcjami. |
| `IC` | Grupa pól wyboru. |
| `IR` | Grupa przycisków opcji. |
| `SC` | Menu wyboru kraju. |
| `CA` | Kod captcha z obrazem. Zawsze wymagany. |

## Uwagi {/* #notes */}
:::note
Wartość `required` równa `1` oznacza pole jako wymagane. Pole captcha jest zawsze wymagane.
:::

:::note
Wiersze nierozpoczynające się od znanego kodu pola są ignorowane.
:::

:::note
Część treści używa stałego layoutu bez szablonów. Nie ma komunikatów błędów dla poszczególnych pól, nie zapisuje wyników i nie obsługuje podwójnej opt-in.
:::

:::note
E-mail formularza jest wysyłany jako tabela zwykłego tekstu do globalnego odbiorcy formularza skonfigurowanego przez administratora.
:::

:::note
Formularz sprawdza odsyłacz, ogranicza liczbę przesłań na minutę z tego samego adresu i odpowiada na nieudane sprawdzenia przetłumaczoną stroną błędu.
:::

:::note
Ręcznie dodane pola ukryte mogą ustawiać język formularza, zestaw znaków, nazwę odbiorcy, etykiety błędów i cele przekierowań.
:::

:::tip
Użyj zamiast tego bieżącej części treści [Formularz](25-form.md). Oferuje ona szablony, sprawdzanie pól, zapisywanie wyników, przesyłanie plików i zapis do newslettera.
:::

## Zobacz także {/* #see-also */}
- [Formularz](25-form.md)
- [Newsletter](27-newsletter-cp.md)
- [Księga gości/komentarze](28-guestbook.md)
