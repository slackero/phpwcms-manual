---
title: "Dziennik SEO"
description: "Przeglądaj polecające strony wyszukiwarek, zapytania i liczbę trafień zebrane w frontendzie."
sidebar_position: 2
---

# Dziennik SEO

Moduł SEO Log wyświetla odwiedzających, którzy przyszli z wyników wyszukiwarek. Każdy wiersz łączy powtarzające się trafienia dla jednej domeny i zapytania, więc widać, które wyszukiwarki kierują odwiedzających i jakich terminów wyszukiwania używają. Dziennik wypełnia się automatycznie, gdy odwiedzający klikną wynik wyszukiwania.

![Lista modułu SEO Log z filtrem wyszukiwania i pustą tabelą wyników](/img/manual/pl/seolog/01-seolog.webp)

## Wyświetlanie dziennika {/* #view-the-log */}
1. Otwórz **Moduły** w menu głównym i wybierz **Dziennik SEO**.
2. Przeczytaj tabelę. Wiersze są sortowane według liczby trafień, malejąco.
3. Kliknij domenę, aby otworzyć pełny adres URL polecający w nowym oknie.
4. Wpisz jeden lub więcej terminów wyszukiwania w polu **Wyszukiwarka**, aby odfiltrować listę.
5. Kliknij przycisk filtra, aby zastosować filtr.
6. Użyj pola strony i przycisków strzałek, aby przechodzić między stronami.
7. Wybierz wartość na liście wierszy na stronę, aby zmienić liczbę wpisów na stronę.

## Filtrowanie i stronicowanie {/* #filter-and-paginate */}
1. Wpisz słowo lub frazę, na przykład termin wyszukiwania albo nazwę domeny, w polu **Wyszukiwarka**.
2. Kliknij przycisk **Filtr**. Lista pokazuje wiersze, w których domena lub zapytanie zawiera dowolny z wpisanych terminów.
3. Wpisz kilka terminów oddzielonych spacjami, aby dopasować wiersze z dowolnym z terminów.
4. Wyczyść pole i ponownie kliknij **Filtr**, aby pokazać wszystkie wiersze.
5. Zmień wartość na liście wierszy na stronę, aby dostosować rozmiar strony.
6. Wpisz numer strony w polu strony lub kliknij przyciski strzałek, aby zmienić stronę.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Count | Liczba trafień dla tej samej domeny i zapytania. |
| Domain / Referrer | Domena wyszukiwarki. Łącze otwiera pełny adres URL polecający. |
| Query | Terminy wyszukiwania wpisane przez odwiedzającego. |
| Search... | Pole filtra. Oddziel kilka terminów spacjami. Lista pokazuje wiersze pasujące do dowolnego terminu. |
| Page | Bieżący numer strony i łączna liczba stron. |
| Rows per page | Liczba wierszy na każdej stronie: 10, 25, 50, 100, 250 lub All. |

:::note
- Dziennik przechowuje tylko polecające strony wyszukiwarek. Bezpośrednie wizyty i polecające strony bez rozpoznawalnego zapytania wyszukiwania nie są rejestrowane.
- Filtrowanie dopasowuje domenę i zapytanie razem. Wyczyść pole i zastosuj filtr, aby ponownie pokazać wszystkie wiersze.
- Filtr pozostaje aktywny, dopóki go nie wyczyścisz albo nie zakończysz sesji.
- Dziennik nie jest czyszczony automatycznie. Wpisy pozostają do czasu usunięcia z bazy danych.
- Moduł nie ma przycisku usuwania wpisów dziennika.
- Powtarzające się trafienia dla tej samej domeny i zapytania są grupowane w jednym wierszu. Kolumna **Liczba** pokazuje łączną liczbę tych trafień.
- Zakładka **Dziennik SEO** modułu Statistics pokazuje te same dane z datami i pozycjami.
- Dostęp do modułu wynika z ustawień grupy modułów w edytorze grup użytkowników.
:::

:::tip
Jeśli lista pozostaje pusta, sprawdź, czy rejestrowanie polecających stron wyszukiwarek jest włączone w konfiguracji witryny.
:::

## Zobacz także {/* #see-also */}
- [Statystyki](03-statistic.md)
- [Kanał do artykułu](01-feedimport.md)
- [Ustawienia SEO](../seo-settings/01-seo-settings.md)
