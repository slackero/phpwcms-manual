---
title: Karty
description: Wyświetlaj zatytułowane karty lub sekcje akordeonu w jednej części treści albo grupuj kilka części treści.
sidebar_position: 35
---

# Karty

Użyj części treści **Karty**, aby wyświetlić kilka zatytułowanych sekcji przełączanych bez przeładowania strony, na przykład dla szczegółów produktu, instrukcji lub pytań. Możesz także zgrupować osobne części treści w bloku kart lub akordeonu.

![Ustawienia części treści Tabs w edytorze artykułu](/img/manual/pl/tabs/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout bloku kart, na przykład karty albo akordeon. |
| Disable WYSIWYG editor | Używaj pola zwykłego tekstu dla treści kart zamiast edytora tekstu sformatowanego. |
| Add tab | Dodaje nową kartę do listy. Przeciągnij uchwyt, aby zmienić kolejność kart. Użyj przycisku kosza, aby usunąć kartę. |
| Tab | Tytuł wyświetlany na karcie lub nagłówku akordeonu. |
| Headline | Opcjonalny nagłówek nad treścią karty. |
| Link | Opcjonalne łącze czytania dalej dla karty. |
| Text (multi-line) | Treść karty. Etykieta to **WYSIWYG HTML**, gdy zaznaczono **Wyłącz edytor WYSIWYG**, oraz **Tekst (wielo-liniowy)**, gdy edytor jest włączony. |
| Eye button | Pokazuje lub ukrywa kartę w frontendzie. Ukryta karta zachowuje swoją zawartość. |
| Custom fields | Dodatkowe pola zdefiniowane przez wybrany szablon pojawiają się dla każdej karty. |

## Uwagi {/* #notes */}
:::note
Tekst karty jest uwzględniany w wyszukiwaniu artykułów.
:::

:::note
Aktywny przycisk oka pokazuje kartę. Przekreślone oko ukrywa kartę bez usuwania jej zawartości.
:::

:::note
Dodaj **Nagłówek**, gdy treść karty potrzebuje własnego nagłówka. Ten nagłówek jest niezależny od tytułu karty.
:::

:::note
**Odnośn.** dodaje do karty łącze czytania dalej. Nie zastępuje treści karty.
:::

:::note
Pola własne pojawiają się tylko wtedy, gdy wybrany szablon je definiuje. Etykiety pól pochodzą z definicji szablonu.
:::

:::note
Tytuły kart i tekst własny akceptują tagi językowe `@@...@@`. phpwcms zastępuje je tłumaczeniem w języku odwiedzającego.
:::

## Grupowanie części treści za pomocą Subsection {/* #group-content-parts-with-subsection */}
Użyj ustawienia **Podrozdział** we wspólnych ustawieniach części treści, aby połączyć kilka części treści w jeden blok kart lub akordeonu.

1. Ustaw **Wyświetl** każdej części treści na ten sam obszar, zwykle **Główna kolumna**.
2. Ustaw **Podrozdział** na **Karty** lub **Grupa (accordion)**.
3. Wpisz ten sam **Numer** dla wszystkich części treści, które należą do siebie.
4. Wpisz **Tytuł podrozdziału**, gdy blok potrzebuje nagłówka.
5. Zapisz części treści. Pojawiają się razem w jednym bloku w kolejności artykułu.

Części treści z różnymi wartościami **Numer** tworzą osobne bloki kart lub akordeonu.

## Zobacz także {/* #see-also */}
- [FAQ](33-faq.md)
- [Języki](../languages/01-languages.md)
- [Edytowanie i publikowanie artykułu](../articles/02-edit-and-publish.md)
