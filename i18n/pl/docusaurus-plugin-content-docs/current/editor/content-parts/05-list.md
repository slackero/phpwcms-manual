---
title: "Lista"
description: "Zamień wpis na linię na prostą punktowaną listę bez łączy sterowaną szablonem."
sidebar_position: 5
---

# Lista

Użyj części treści **Lista (jako tabela)**, aby dodać płaską listę punktowaną. Wpisujesz jeden wpis na linię, a phpwcms renderuje każdą linię jako element listy przez wybrany szablon; lista nie ma poziomów zagnieżdżenia i nie zawiera łączy.

![Formularz części treści List z polem tekstowym List](/img/manual/pl/list/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| List (table) | Wpisz jeden wpis listy na linię. |

## Przykład {/* #example */}
Wpisz jeden wpis na linię w polu **Lista (jako tablica)**:

```text
First entry
Second entry
Third entry
```

Każda linia staje się jednym punktem listy.

## Uwagi {/* #notes */}
:::note
Puste linie są ignorowane, a każda linia jest przycinana przed wyświetleniem. Linia zawierająca tylko spacje jest traktowana jako pusta i ignorowana.
:::

:::note
Wpisy są przechowywane i wyświetlane jako tekst escapowany HTML. Znaczniki HTML i tagi zastępcze we wpisie są pokazywane dosłownie, nieprzetwarzane.
:::

:::note
Szablon kontroluje opakowanie listy i znaczniki każdego elementu listy. Dostarczone szablony opakowują wpisy w listę nieuporządkowaną.
:::

:::note
Backend opisuje zarówno tę część treści, jak i **Lista** jako **Lista (jako tabela)**. Sprawdź pola formularza, aby je odróżnić.
:::

:::note
Tytuł i podtytuł części treści pojawiają się nad listą, gdy szablon je wyświetla.
:::

:::note
Kolejność linii w polu jest kolejnością elementów na liście.
:::

:::warning
Bez wpisów blok listy w ogóle nie jest wyświetlany.
:::

:::tip
Po zapisie sprawdź listę na stronie, ponieważ szablon kontroluje końcowe znaczniki.
:::

## Zobacz także {/* #see-also */}
- [Lista (lista HTML)](06-list-ul.md) dla list zagnieżdżonych, numerowanych lub definicji
- [Lista linków](08-linklist.md) dla listy łączy
- [Zwykły tekst](00-plaintext.md)
