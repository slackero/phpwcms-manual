---
title: Wyszukiwanie
description: Wyświetlaj formularz wyszukiwania i posortowaną listę wyników dla artykułów, wpisów aktualności i modułów.
sidebar_position: 20
---

# Wyszukiwanie

Użyj części treści **Wyszukiwarka**, aby wyświetlić formularz wyszukiwania i pasującą listę wyników. Ta sama część treści obsługuje oba stany: najpierw pokazuje formularz, a po wysłaniu wyszukiwania przez odwiedzającego — wyniki.

![Formularz części treści Search](/img/manual/pl/search/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout formularza i listy wyników. **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Per page (if empty show max. 25) | Liczba wyników na jednej stronie. Pozostaw pole puste, aby wyświetlić 25 wyników. |
| Open new window | Otwieraj łącza wyników w nowym oknie przeglądarki. |
| Max. words for summary | Długość podsumowania wyświetlanego dla każdego wyniku. |
| Highlight | Podświetlaj wyszukane słowa w podsumowaniu wyniku i na stronie docelowej. |
| Minimum number of chars of search input | Słowa krótsze niż ta długość nie są używane do podświetlania. Domyślnie 3. |
| Hide search teaser text | Nie wyświetlaj wiersza podsumowania pod każdym wynikiem. |
| Search start | Ogranicz wyszukiwanie do wybranych poziomów struktury. |
| Search type | Wybierz **Lub**, aby dopasować dowolne słowo wyszukiwania, lub **I**, aby wymagać każdego słowa. |
| No search for | Pomiń dopasowania w danych **Nazwa pliku**, **Autor**, **Podpis** lub **Słowa kluczowe**. |
| Search also | Uwzględnij w wyszukiwaniu wyniki z włączonych modułów. |
| News | Wyszukuj także wpisy aktualności. |
| Language | Ogranicz wyszukiwanie aktualności do wybranych języków. |
| Tags | Ogranicz wyszukiwanie aktualności do wpisów z tymi tagami aktualności. |
| Not | Wybierz sposób łączenia kilku tagów aktualności: **Lub**, **I** lub **Nie**. |
| Target | Artykuł, który otwiera widok szczegółów aktualności. Podaj alias lub użyj przeglądarki artykułów. |
| Input | Tekst etykiety pola wyszukiwania. |
| CSS class | Klasa CSS pola wyszukiwania. |
| Button text | Tekst przycisku wysyłania. Domyślnie słowo oznaczające wyszukiwanie. |
| CSS class | Klasa CSS przycisku wysyłania. |
| Result | Tekst etykiety listy wyników. |
| CSS class | Klasa CSS listy wyników. |
| Search navi | Zaznacz **Pokaż zawsze**, **Góra**, **Dół**, **Poprzedni (także jeżeli nie link)** lub **Następny (także jeżeli nie link)**, aby sterować łączami stron. |
| Search navi text | Własny wiersz łączy stron. Pozostaw pole puste, aby użyć wbudowanego wiersza. |
| Align | Wyrównanie formularza wyszukiwania: **Po lewej (domyślnie)**, **Prawo** lub **śRodek**. |
| Text / HTML | Wyświetlaj teksty wstępu, wyników i braku wyników jako HTML albo jako zwykły tekst. |
| Intro | Tekst wyświetlany, gdy formularz jest otwarty i wyszukiwanie nie zostało jeszcze uruchomione. |
| Result | Tekst wyświetlany nad listą wyników po udanym wyszukiwaniu. |
| No result | Tekst wyświetlany, gdy żaden wpis nie pasuje do wyszukiwania. |

## Konfiguracja wyszukiwania {/* #configure-the-search */}
1. Wybierz **Szablon** dla formularza i listy wyników. Pozostaw **Domyślny**, aby użyć szablonu aktywnego zestawu szablonów.
2. Opcjonalnie: zmień **Na stronę (jeśli puste, pokazuje wszystkie)** i **Maks. Słów dla podsumowania**.
3. Opcjonalnie: włącz **W nowym oknie** i **Podświetlenie** oraz ustaw **Minimalna liczba znaków w zapytaniu**.
4. Opcjonalnie: ogranicz wyszukiwanie za pomocą **Zacznij szukać**, wybierz **Domyślny typ wyszukiwania** i wyklucz dane w **Nie szukaj**.
5. Opcjonalnie: włącz **Aktualności** i ustaw pola **Język**, **Tag/Hasło**, **Nie** oraz **Cel** dla wpisów aktualności.
6. Opcjonalnie: w **Szukaj również** wybierz moduły, których wyniki mają pojawić się na liście.
7. Wpisz etykiety **Wybierz** i **Tekst przycisku** oraz ich klasy CSS, a także teksty **Nagłówek**, **Rezultat** i **Brak rezultatów**.
8. Skonfiguruj przełączniki **Nawig. wyszukiwania** i opcjonalny własny wiersz stron, a następnie kliknij **Zapisz i zamknij**.

## Uwagi {/* #notes */}
:::note
Wyniki są sortowane według częstotliwości występowania słów wyszukiwania. Gdy **Domyślny typ wyszukiwania** ma wartość **I**, wyświetlane są tylko wyniki zawierające każde słowo.
:::

:::note
Odwiedzający mogą używać `?` i `*` jako symboli wieloznacznych w słowie wyszukiwania.
:::

:::tip
Wiersz paginacji obsługuje symbole zastępcze `{PREV:Back}`, `{NEXT:Next}`, `#` dla bieżącej strony, `##` dla łącznej liczby stron, `{NAVI:123}` dla numerowanych łączy stron oraz `{NAVI:1-3}` dla zakresów wyników, na przykład `{PREV:Back} page #/##`.
:::

:::warning
Artykuły oznaczone **Nie szukaj** i poziomy struktury oznaczone **Nie szukaj** nigdy nie są znajdowane.
:::

## Zobacz także {/* #see-also */}
- [Mapa strony](21-sitemap.md)
- [Aktualności](19-news.md)
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
