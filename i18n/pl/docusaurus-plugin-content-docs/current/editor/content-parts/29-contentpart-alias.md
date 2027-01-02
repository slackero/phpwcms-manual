---
title: Alias części treści
description: Wyświetlaj inną część treści na tej stronie bez duplikowania jej zawartości.
sidebar_position: 29
---

# Alias części treści

Użyj części treści **Contentpart alias**, aby wyświetlić istniejącą część treści w innym artykule. Używa ona tej samej zawartości, więc zmiany w oryginalnej części treści pojawiają się wszędzie tam, gdzie użyto aliasu.

![Ustawienia Contentpart alias w edytorze artykułu](/img/manual/pl/contentpart-alias/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Alias ID | Numer części treści do wyświetlenia. Wpisz numer albo użyj przycisku mapy strony, aby wybrać część treści. |
| Display (block) setting of contentpart alias | Zaznaczone: oryginalna część treści zachowuje własny obszar wyświetlania. Niezaznaczone: obowiązuje obszar wyświetlania tej części treści aliasu. |
| Spaces of contentpart alias | Zaznaczone: oryginalna część treści zachowuje własne odstępy. Niezaznaczone: obowiązują odstępy tej części treści aliasu. |
| Titles of contentpart alias | Zaznaczone: oryginalna część treści zachowuje własny tytuł i podtytuł. Niezaznaczone: obowiązują tytuł i podtytuł tej części treści aliasu. |
| Top link setting of contentpart alias | Zaznaczone: oryginalna część treści zachowuje własne ustawienie górnego łącza. Niezaznaczone: obowiązuje ustawienie górnego łącza tej części treści aliasu. |
| Visibility of contentpart alias | Zaznaczone: oryginalna część treści musi być widoczna. Jeśli jest ukryta, ta część treści aliasu nic nie wyświetla. |

### Pola przejęcia {/* #take-over-checkboxes */}
Każde pole przejęcia używa tej samej reguły:

- Zaznaczone: oryginalna część treści zachowuje własną wartość.
- Niezaznaczone: obowiązuje wartość tej części treści aliasu.

Dla **Visibility of contentpart alias** zaznaczenie dodaje sprawdzenie: oryginalna część treści musi być widoczna, w przeciwnym razie alias nic nie wyświetla.

## Uwagi {/* #notes */}
:::note
Część treści aliasu nie tworzy własnej zawartości. Edytuj oryginalną część treści, aby zmienić jej tekst lub ustawienia.
:::

:::note
Gdy alias ma prawidłowy cel, przycisk edycji obok **Alias ID** otwiera oryginalną część treści.
:::

:::note
Typ oryginalnej części treści jest wyświetlany obok przycisku edycji.
:::

:::note
Alias używa layoutu i ustawień oryginalnej części treści, z wyjątkiem niezaznaczonych wartości przejęcia.
:::

:::note
Alias ID wybiera część treści, a nie cały artykuł. Aby wyświetlić artykuł, użyj Zajawki/łącza artykułu.
:::

:::note
Usunięcie lub zmiana aliasu nie zmienia oryginalnej części treści.
:::

:::warning
Brakujący, usunięty lub przeniesiony do kosza cel nic nie wyświetla. Zapisany identyfikator, który już nie istnieje, jest czyszczony przy zapisie aliasu.
:::

:::warning
Nie wskazuj aliasem innego aliasu. Łańcuch aliasów nie wyświetla żadnej zawartości.
:::

:::warning
Jeśli oryginalna część treści jest częścią modułu, a moduł nie jest zainstalowany, formularz wyświetla ostrzeżenie.
:::

## Zobacz także {/* #see-also */}
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
- [Edytowanie i publikowanie artykułu](../articles/02-edit-and-publish.md)
- [Części treści](index.md)
