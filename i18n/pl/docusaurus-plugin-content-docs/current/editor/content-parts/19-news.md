---
title: Aktualności
description: Wyświetlaj wpisy aktualności jako zajawki i otwieraj pojedynczy wpis jako stronę szczegółów.
sidebar_position: 19
---

# Aktualności

Użyj części treści **News**, aby wyświetlać wpisy aktualności w frontendzie. Działa ona jednocześnie jako widok listy i widok szczegółów: odwiedzający domyślnie widzą listę, a po kliknięciu łącza szczegółów otwierają pojedynczy wpis.

Same wpisy tworzy się i edytuje na stronie backendu **Articles → News**. Pola wpisu, tagi, daty i przełączniki statusu opisuje strona [Zarządzanie wpisami aktualności](../news/01-manage-news.md).

![Formularz części treści News](/img/manual/pl/news/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout listy i widoku szczegółów. **Default** używa szablonu aktywnego zestawu szablonów. |
| Sorting | Pole i kierunek kolejności wpisów, na przykład **Sort date**, **Creation date**, **Change date**, **Start date**, **End date**, **Content title**, **Author**, **Title** lub **Place**, rosnąco albo malejąco. |
| Apply priorization | Wyświetlaj najpierw wpisy o wyższym priorytecie, przed wybranym sortowaniem. |
| Tags | Ogranicz listę do wpisów z tymi tagami aktualności. |
| Or / AND / Not | Wybierz sposób łączenia kilku tagów: wpisy z dowolnym tagiem, ze wszystkimi tagami albo bez żadnego z tych tagów. |
| Language | Ogranicz listę do wpisów w wybranych językach. Wyświetlane tylko wtedy, gdy instalacja używa więcej niż jednego języka. |
| Archived items | Wybierz **Include**, **Exclude** lub **Solely** dla zarchiwizowanych wpisów albo wyświetl wszystkie wpisy, których data rozpoczęcia już minęła. |
| Items | Maksymalna liczba wpisów na liście. Pozostaw pole puste, aby wyświetlić wszystkie wpisy. |
| Skip top items | Liczba pierwszych wpisów do pominięcia. |
| Pagination | Dodaj łącza stron pod listą. |
| Pagination basis | Wybierz sposób podziału na strony: według **Count**, **Day**, **Week**, **Month** lub **Year**. |
| Items (next to Pagination basis) | Liczba wpisów na stronę. Używane, gdy podstawą paginacji jest **Count**. |
| Archive | Artykuł docelowy łącza archiwum. Formularz zapisuje tę wartość, ale mechanizm renderowania aktualności jej nie interpretuje, więc ustawienie nie ma efektu. |
| News article | Artykuł docelowy, który otwiera widok szczegółów. Pozostaw pole puste, aby szczegóły otwierały się na artykule zawierającym tę część treści. |

## Konfiguracja listy {/* #configure-the-list */}
1. Wybierz **Template** dla listy i widoku szczegółów. Pozostaw **Default**, aby użyć szablonu aktywnego zestawu szablonów.
2. Wybierz pole **Sorting** i kierunek. Włącz **Apply priorization**, aby wpisy o wyższym priorytecie wyświetlały się najpierw.
3. Opcjonalnie: wpisz **Tags** i wybierz **Or**, **AND** lub **Not**, aby filtrować wpisy po tagu.
4. Opcjonalnie: wybierz **Language**, gdy wpisy istnieją w więcej niż jednym języku.
5. Wybierz zachowanie **Archived items**: **Include**, **Exclude**, **Solely** albo wyświetl wszystkie wpisy, których data rozpoczęcia już minęła.
6. Opcjonalnie: ogranicz listę za pomocą **Items** i **Skip top items**.
7. Opcjonalnie: włącz **Pagination** i wybierz **Pagination basis** oraz liczbę **Items** na stronę.
8. Opcjonalnie: wskaż artykuł docelowy **News article** za pomocą przeglądarki artykułów. Wartość **Archive** jest zapisywana, ale mechanizm renderowania aktualności jej nie interpretuje, więc nie ma wpływu na łącza.
9. Kliknij **Save & close**.

## Uwagi {/* #notes */}
:::note
W widoku szczegółów tytuł wpisu zastępuje tytuł strony, a tekst zajawki jest używany jako opis strony dla wyszukiwarek.
:::

:::note
W polu **News article** podaj alias artykułu lub identyfikator artykułu. Artykuł możesz wybrać za pomocą przeglądarki artykułów obok pola. Wartość **Archive** nie ma efektu.
:::

:::warning
Wpis pojawia się tylko wtedy, gdy minęła jego data rozpoczęcia i ustawienie archiwum na to pozwala.
:::

:::warning
Łącza szczegółów działają tylko dla wpisów, które zezwalają na opcję czytania dalej.
:::

## Zobacz także {/* #see-also */}
- [Zarządzanie wpisami aktualności](../news/01-manage-news.md)
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
- [Menu artykułów](18-article-menu.md)
- [Kanał RSS](22-rss-feed.md)
