---
title: Przepis
description: Wyświetlaj uporządkowany przepis ze składnikami, czasem przygotowania, wartościami odżywczymi i poziomem trudności.
sidebar_position: 32
---

# Przepis

Użyj części treści **Przepis**, aby zapisać jeden przepis ze składnikami, czasami, wartościami odżywczymi, poziomem trudności i krokami przygotowania. Użyj słów kluczowych i pól do filtrowania lub listowania przepisów.

![Ustawienia przepisu w edytorze artykułu](/img/manual/pl/recipe/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Keywords | Słowa kluczowe oddzielone przecinkami do kategorii i filtrów. Używaj ponownie słów kluczowych z wcześniejszych przepisów za pomocą selektora słów kluczowych. |
| Template | Layout przepisu. |
| Zutaten (Ingredients) | Wiersze składników. Wiersz zaczynający się od `*` rozpoczyna nagłówek grupy. `\|` oddziela ilość od składnika. |
| Zuber.Zeit (Preparation time) | Czas przygotowania w minutach oraz opcjonalny tekst **Dodatkowe**. |
| Nährwert (Nutritional value) | Wartość energetyczna w kJ oraz opcjonalny tekst **Dodatkowe**. |
| Schwierigkeit (Difficulty) | Poziom trudności od 1 do 5. |
| Zubereitung (Preparation) | Instrukcje krok po kroku w edytorze tekstu sformatowanego. |

Przykładowe wiersze składników:

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Uwagi {/* #notes */}
:::note
Wiersz bez `|` wyświetla cały wiersz bez ilości.
:::

:::note
Wpisz jeden składnik na wiersz. Ilość i składnik są rozdzielane przy pierwszym `|`.
:::

:::note
Rozpocznij nową grupę składników znakiem `*`, po którym w tym samym wierszu następuje tekst nagłówka, na przykład `* Dough`. Samotny `*` tworzy pusty nagłówek.
:::

:::note
Wartość trudności jest przekazywana do layoutu jako liczba od 1 do 5.
:::

:::note
Tytuł i podtytuł części treści pojawiają się tylko wtedy, gdy wybrany layout je wyświetla.
:::

:::note
Energia jest przechowywana w kJ. Layout może także wyświetlić wartość w kcal.
:::

:::note
Słowa kluczowe pomagają filtrom i listom znajdować przepisy. Oddzielaj wiele słów kluczowych przecinkami.
:::

:::note
Niektóre pola przepisu używają w formularzu niemieckich etykiet. Etykiety w tabeli powyżej odpowiadają tekstowi formularza.
:::

## Zobacz także {/* #see-also */}
- [FAQ](33-faq.md)
- [Własna część treści](36-custom-cp.md)
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
