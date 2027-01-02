---
title: FAQ
description: Wyświetlaj jedno pytanie ze sformatowaną odpowiedzią i opcjonalnym obrazem.
sidebar_position: 33
---

# FAQ

Użyj części treści **FAQ**, aby wyświetlić jedno pytanie z odpowiedzią, i dodaj po jednej części treści FAQ na pytanie, aby zbudować listę. Dostępne layouty mogą wyświetlać wpisy jako karty albo jako zwijane akordeony.

![Ustawienia FAQ w edytorze artykułu](/img/manual/pl/faq/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout pytania i odpowiedzi, na przykład karty albo zwijany akordeon. |
| Question | Pytanie jako zwykły tekst. Jest wyświetlane jako nagłówek. |
| Answer | Sformatowana odpowiedź w edytorze tekstu sformatowanego. |
| Image | Opcjonalny obraz wybrany z File center. Użyj przycisku usuwania, aby go usunąć. |
| Size | **Maks. Szer.** i **Maks. Wys.** ograniczają obraz w pikselach. **Włącz powiększanie** łączy obraz z powiększonym widokiem. |
| Caption | Tekst pod obrazem. Pierwszy wiersz jest wyświetlany jako tekst podpisu. Kolejne wiersze ustawiają dane łącza i tytułu podpisu. |

### Obraz i podpis {/* #image-and-caption */}
- Wybierz obraz z File center. Podgląd pojawia się obok pola podpisu.
- Pierwszy wiersz podpisu jest wyświetlany pod obrazem.
- Kolejne wiersze podpisu ustawiają łącze i tytuł obrazu.
- Łącze w podpisie zastępuje łącze **Włącz powiększanie**.

## Uwagi {/* #notes */}
:::note
Pole Question zawiera zwykły tekst. Użyj pola Answer do formatowania, list i łączy.
:::

:::note
Lista **Szablon** oferuje szablony aktywnego zestawu szablonów (na przykład `bootstrap-5:accordion.tmpl`) oraz `default.tmpl`. Gdy żaden szablon nie jest zapisany, phpwcms wraca do `faq.tmpl` z aktywnego zestawu szablonów, który wyświetla tytuł i podtytuł części treści, jeśli są wypełnione. Tylko wbudowany wariant zapasowy i `default.tmpl` je ukrywają.
:::

:::note
Jeśli pozostawisz pole obrazu puste, wpis FAQ wyświetla tylko pytanie i odpowiedź.
:::

:::note
Dostarczane layouty akordeonu pozwalają otwierać każdy wpis osobno. Karty wyświetlają całą zawartość naraz.
:::

:::note
Szablon kontroluje, czy pytanie pojawia się jako nagłówek, czy jako przycisk.
:::

:::note
**Maks. Szer.** i **Maks. Wys.** ograniczają obraz wyświetlany z odpowiedzią.
:::

:::note
Pole **Odpowiedź** akceptuje takie samo formatowanie tekstu sformatowanego jak inne pola tego typu.
:::

:::note
Łącze w podpisie ma pierwszeństwo przed **Włącz powiększanie**.
:::

:::tip
Dodaj po jednej części treści na każde pytanie. Użyj tego samego **Szablon** dla wszystkich wpisów jednej listy FAQ.
:::

:::tip
Użyj przycisku usuwania obok **Obraz**, aby usunąć obraz przed zapisem.
:::

:::tip
Sprawdź listę FAQ w frontendzie po zmianie **Szablon** jednego wpisu.
:::

:::tip
Trzymaj tekst pytania krótki, aby nagłówek albo przycisk akordeonu pozostał czytelny.
:::

## Zobacz także {/* #see-also */}
- [Przepis](32-recipe.md)
- [Własna część treści](36-custom-cp.md)
- [Karty](35-tabs.md)
