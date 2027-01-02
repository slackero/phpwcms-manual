---
title: Zajawka/łącze artykułu
description: Wyświetl wybrane lub automatycznie zebrane artykuły jako zajawki z podsumowaniem, obrazem i opcjami sortowania.
sidebar_position: 17
---

# Zajawka/łącze artykułu

Użyj części treści **Teaser/link article**, aby wyświetlić artykuły jako zajawki. Możesz wybrać artykuły pojedynczo albo zbierać je automatycznie według poziomu struktury, reguły sortowania i tagów słów kluczowych; każda zajawka pokazuje tytuł, podsumowanie i obraz artykułu w formacie kontrolowanym przez wybrany szablon.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

![Formularz części treści Teaser/link article z listami wyboru i opcjami sortowania](/img/manual/pl/teaser-link-article/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon listy zajawk. Opcja **default** używa szablonu aktywnego zestawu szablonów. |
| Show teaser/link article only once per page | Pomiń artykuły, które inna część treści zajawki na tej samej stronie już pokazała. |
| Column | Ustaw, ile zajawk pojawia się w wierszu. |
| Link single article inside structure level with structure level | Gdy artykuł jest jedynym artykułem na swoim poziomie struktury, linkuj do poziomu struktury zamiast do artykułu. Opcja znajduje się obok etykiety wiersza **[More…] link**. |
| Summary | Wpisz limit słów pokazywany w tekście jako **Max. words for summary**. Skróć podsumowanie po tylu słowach. Wartość ujemna liczy znaki zamiast słów. |
| Hide summary text | Nie pokazuj podsumowania dla żadnej zajawki. |
| Allowed tags | Ustaw tagi HTML, które pozostają w podsumowaniu. Pozostaw puste, aby usunąć wszystkie tagi. |
| Max width | Ustaw szerokość obrazu listy w pikselach. |
| Max height | Ustaw wysokość obrazu listy w pikselach. |
| Crop thumbnail | Przytnij obraz listy do podanego rozmiaru zamiast skalować go proporcjonalnie. |
| Selector | Wybierz sposób uporządkowania artykułów. **Manual (arrow up/down)** używa kolejności listy wyboru. Inne wartości sortują według daty, tytułu, słów kluczowych, kolejności sortowania artykułów lub losowo. |
| Use prio | Sortuj artykuły o wyższym priorytecie najpierw. |
| Selection | Przenoś artykuły między listą dostępnych i listą wybranych. Użyj przycisków strzałek, aby zmienić kolejność wybranych artykułów. |
| Filter | Ogranicz listę dostępnych do poziomu struktury i opcjonalnie do artykułów z pasującymi tagami. |
| Max articles | Ustaw, ile artykułów zwraca automatyczne zbieranie. |
| Site level | Wybierz poziomy struktury czytane przez automatyczne zbieranie. |
| Tags | Wybierz tagi słów kluczowych dla automatycznego zbierania. |
| And/or | Wybierz sposób łączenia tagów: **Or** zostawia artykuły z co najmniej jednym tagiem, **AND** zostawia artykuły ze wszystkimi tagami, **Not** wyklucza artykuły ze wszystkimi tagami, **None** zostawia artykuły bez żadnego tagu. |

## Uwagi {/* #notes */}
:::note
**Selection** i **Filter** pojawiają się, gdy **Selector** jest ustawiony na **Manual (arrow up/down)**. **Max articles** i **Site level** pojawiają się w trybie automatycznym.
:::

:::note
Wybierz **Manual (arrow up/down)** w **Selector**, aby użyć artykułów z listy **Selection** w ich kolejności. Każda inna wartość zbiera artykuły automatycznie i ignoruje listę ręczną.
:::

:::note
Obraz listy pochodzi z opcji obrazu podsumowania artykułu. Ustaw obraz w ustawieniach artykułu, aby go pokazać.
:::

:::note
Limit słów **Summary** oraz **Max width** / **Max height** nadpisują ustawienia artykułu dla zajawk w tej części treści.
:::

:::warning
Automatyczne zbieranie pokazuje tylko opublikowane artykuły, które nie są ustawione jako bez zajawki. Zaplanowane daty rozpoczęcia i zakończenia mają zastosowanie poza trybem podglądu.
:::

:::warning
Zajawka pokazuje łącze do artykułu tylko wtedy, gdy artykuł ma włączoną opcję łącza więcej.
:::

:::warning
Gdy żaden artykuł nie pasuje do wyboru lub filtra, część treści nic nie pokazuje.
:::

## Zobacz także {/* #see-also */}
- [Menu artykułów](18-article-menu.md)
- [Aktualności](19-news.md)
- [Edycja i publikacja artykułu](../articles/02-edit-and-publish.md)
