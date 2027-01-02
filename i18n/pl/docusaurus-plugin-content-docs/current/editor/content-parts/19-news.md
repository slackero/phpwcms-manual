---
title: Aktualności
description: Wyświetlaj wpisy aktualności jako zajawki i otwieraj pojedynczy wpis jako stronę szczegółów.
sidebar_position: 19
---

# Aktualności

Użyj części treści **Aktualności**, aby wyświetlać wpisy aktualności w frontendzie. Działa ona jednocześnie jako widok listy i widok szczegółów: odwiedzający domyślnie widzą listę, a po kliknięciu łącza szczegółów otwierają pojedynczy wpis.

Same wpisy tworzy się i edytuje na stronie backendu **Artykuły → Aktualności**. Pola wpisu, tagi, daty i przełączniki statusu opisuje strona [Zarządzanie wpisami aktualności](../news/01-manage-news.md).

![Formularz części treści News](/img/manual/pl/news/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout listy i widoku szczegółów. **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Sorting | Pole i kierunek kolejności wpisów, na przykład **Sortuj daty**, **Data utworzenia**, **Data zmiany**, **Data rozp.**, **Data zakoń.**, **Tytuł treści**, **Autor**, **Tytuł** lub **Miejsce**, rosnąco albo malejąco. |
| Apply priorization | Wyświetlaj najpierw wpisy o wyższym priorytecie, przed wybranym sortowaniem. |
| Tags | Ogranicz listę do wpisów z tymi tagami aktualności. |
| Or / AND / Not | Wybierz sposób łączenia kilku tagów: wpisy z dowolnym tagiem, ze wszystkimi tagami albo bez żadnego z tych tagów. |
| Language | Ogranicz listę do wpisów w wybranych językach. Wyświetlane tylko wtedy, gdy instalacja używa więcej niż jednego języka. |
| Archived items | Wybierz **Dołącz**, **Wyklucz** lub **Wyłącznie** dla zarchiwizowanych wpisów albo wyświetl wszystkie wpisy, których data rozpoczęcia już minęła. |
| Items | Maksymalna liczba wpisów na liście. Pozostaw pole puste, aby wyświetlić wszystkie wpisy. |
| Skip top items | Liczba pierwszych wpisów do pominięcia. |
| Pagination | Dodaj łącza stron pod listą. |
| Pagination basis | Wybierz sposób podziału na strony: według **Liczba**, **Dzień**, **Tydzień**, **Miesiąc** lub **Rok**. |
| Items (next to Pagination basis) | Liczba wpisów na stronę. Używane, gdy podstawą paginacji jest **Liczba**. |
| Archive | Artykuł docelowy łącza archiwum. Formularz zapisuje tę wartość, ale mechanizm renderowania aktualności jej nie interpretuje, więc ustawienie nie ma efektu. |
| News article | Artykuł docelowy, który otwiera widok szczegółów. Pozostaw pole puste, aby szczegóły otwierały się na artykule zawierającym tę część treści. |

## Konfiguracja listy {/* #configure-the-list */}
1. Wybierz **Szablon** dla listy i widoku szczegółów. Pozostaw **Domyślny**, aby użyć szablonu aktywnego zestawu szablonów.
2. Wybierz pole **Sortowanie** i kierunek. Włącz **Zastosuj priorytetyzację**, aby wpisy o wyższym priorytecie wyświetlały się najpierw.
3. Opcjonalnie: wpisz **Tag/Hasło** i wybierz **Lub**, **I** lub **Nie**, aby filtrować wpisy po tagu.
4. Opcjonalnie: wybierz **Język**, gdy wpisy istnieją w więcej niż jednym języku.
5. Wybierz zachowanie **Archiwizowane elementy**: **Dołącz**, **Wyklucz**, **Wyłącznie** albo wyświetl wszystkie wpisy, których data rozpoczęcia już minęła.
6. Opcjonalnie: ogranicz listę za pomocą **Elementy** i **Pomiń górne elementy**.
7. Opcjonalnie: włącz **Paginacja** i wybierz **Podstawa paginacji** oraz liczbę **Elementy** na stronę.
8. Opcjonalnie: wskaż artykuł docelowy **Artykuł nowości** za pomocą przeglądarki artykułów. Wartość **Archiwum** jest zapisywana, ale mechanizm renderowania aktualności jej nie interpretuje, więc nie ma wpływu na łącza.
9. Kliknij **Zapisz i zamknij**.

## Uwagi {/* #notes */}
:::note
W widoku szczegółów tytuł wpisu zastępuje tytuł strony, a tekst zajawki jest używany jako opis strony dla wyszukiwarek.
:::

:::note
W polu **Artykuł nowości** podaj alias artykułu lub identyfikator artykułu. Artykuł możesz wybrać za pomocą przeglądarki artykułów obok pola. Wartość **Archiwum** nie ma efektu.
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
