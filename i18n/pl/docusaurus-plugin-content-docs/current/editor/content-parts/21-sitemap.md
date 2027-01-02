---
title: Mapa strony
description: Wyświetlaj poziomy struktury poniżej poziomu początkowego jako zagnieżdżoną listę z opcjonalnymi łączami do artykułów.
sidebar_position: 21
---

# Mapa strony

Użyj części treści **Sitemap**, aby przejść poziomy struktury poniżej poziomu początkowego i wyświetlić je jako zagnieżdżoną listę. Możesz dodać artykuły oznaczone flagą mapy strony z każdego poziomu.

![Formularz części treści Sitemap](/img/manual/pl/sitemap/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Before | Opcjonalny kod HTML wyświetlany przed mapą strony. |
| After | Opcjonalny kod HTML wyświetlany po mapie strony. |
| Level icon | Adres URL obrazu używanego jako ikona punktora każdego wpisu poziomu struktury. |
| Article icon | Adres URL obrazu używanego jako ikona punktora każdego wpisu artykułu. |
| Start at | Poziom struktury, od którego zaczyna się lista. **Index (website start)** zaczyna od najwyższego poziomu. |
| Display | Wybierz **Structure levels only** lub **Structure levels + articles**. |
| Without start level | Nie wyświetlaj poziomu początkowego jako pierwszego wpisu; wyświetl tylko jego poziomy podrzędne. |
| Level class | Klasa CSS listy poziomów. |
| Article class | Klasa CSS listy artykułów. |
| Counter | Wybierz **Add to class name**, aby dołączyć numer głębokości zagnieżdżenia do obu nazw klas. |

## Konfiguracja mapy strony {/* #configure-the-sitemap */}
1. Wybierz poziom **Start at**. **Index (website start)** zaczyna od najwyższego poziomu struktury.
2. Wybierz **Display**: **Structure levels only** lub **Structure levels + articles**.
3. Opcjonalnie: włącz **Without start level**, aby pominąć poziom początkowy i wyświetlić tylko jego poziomy podrzędne.
4. Opcjonalnie: wpisz kod HTML **Before** i **After** wyświetlany wokół mapy strony.
5. Opcjonalnie: wpisz adresy URL obrazów **Level icon** i **Article icon** używanych jako ikony punktorów.
6. Opcjonalnie: wpisz **Level class** i **Article class** oraz wybierz **Add to class name** w **Counter**.
7. Kliknij **Save & close**.

## Uwagi {/* #notes */}
:::note
Poziom z przekierowaniem łączy bezpośrednio do swojego celu przekierowania.
:::

:::note
Poziom wyświetla swoje artykuły tylko wtedy, gdy więcej niż jeden artykuł jest oznaczony flagą mapy strony.
:::

:::note
Artykuły są wyświetlane w kolejności artykułów danego poziomu struktury. Artykuły z priorytetem są wyświetlane jako pierwsze.
:::

:::warning
Wyświetlane są tylko poziomy widoczne dla odwiedzających. Ukryte poziomy, poziomy dostępne tylko dla zalogowanych użytkowników oraz poziomy oznaczone **No sitemap** są pomijane.
:::

:::warning
Artykuły pojawiają się tylko wtedy, gdy artykuł jest aktywny, widoczny i ma włączony przełącznik statusu **Sitemap**.
:::

## Zobacz także {/* #see-also */}
- [Menu artykułów](18-article-menu.md)
- [Drzewo struktury](../structure/01-structure-tree.md)
- [Przenoszenie i sortowanie](../articles/03-move-and-sort.md)
