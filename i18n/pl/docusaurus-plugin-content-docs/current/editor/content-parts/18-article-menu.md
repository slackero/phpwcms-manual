---
title: Menu artykułów
description: Wyświetl artykuły jednego poziomu struktury jako proste menu z opcjonalnymi podsumowaniami.
sidebar_position: 18
---

# Menu artykułów

Użyj części treści **Menu artykułów**, aby wyświetlić artykuły jednego poziomu struktury jako proste menu. Możesz pokazać opcjonalny tekst podsumowania pod każdym wpisem i oznaczyć aktualnie otwarty artykuł.

![Formularz części treści Article menu](/img/manual/pl/article-menu/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Site level | Wybierz **Obecny poziom struktury**, aby wyświetlić artykuły poziomu, na którym znajduje się ta część treści, albo wybierz inny poziom z listy struktury. |
| Display | Wybierz format wyjścia listy: `ul`, `div`, `dl`, `span` lub **Tabela**. |
| CSS class | Nazwa klasy CSS dla opakowania listy. Aktywny wpis otrzymuje nazwę klasy z dopisanym `-active`. |
| Numbered instead of article titles | Pokaż numer pozycji każdego wpisu zamiast jego tytułu. |
| Label | Opcjonalny tekst pokazywany raz wewnątrz listy przed wpisami. |
| Break | Opcjonalny tekst wstawiany między dwa wpisy. |
| Summary | Pokaż podsumowanie artykułu pod każdym wpisem menu. |
| Max. Chars | Ogranicz podsumowanie do tej liczby znaków. |
| [More…] link | Tekst łącza dołączany do skróconego podsumowania i wskazujący artykuł. |
| Wrap article title | Opakuj każde łącze w tag HTML, taki jak `p`, `div`, `span`, nagłówek, `pre`, `blockquote` lub `em`. |
| Hide active article in article menu | Pomiń na liście artykuł, który jest aktualnie wyświetlany. |

## Konfiguracja menu {/* #configure-the-menu */}
1. Wybierz **Poziom struktury**. **Obecny poziom struktury** wyświetla artykuły poziomu zawierającego tę część treści.
2. Wybierz format **Wyświetl**. Wybierz `ul` lub `div` dla zwykłego menu, `dl` dla list definicji, `span` dla menu w linii albo **Tabela** dla układu tabeli.
3. Opcjonalnie: wpisz **CSS Klasa**, aby ostylować listę i aktywny wpis.
4. Opcjonalnie: włącz **Podsumowanie**, potem ustaw **Max. znaków** i tekst **[More…] link**, aby skrócić długie podsumowania.
5. Opcjonalnie: wpisz **Etykieta** i tekst **Przerwa**, aby oddzielić wpisy.
6. Opcjonalnie: włącz **Ukryj aktywne artykuły w menu artykułów**, aby nie pokazywać otwartego artykułu na liście.
7. Kliknij **Zapisz i zamknij**.

## Uwagi {/* #notes */}
:::note
Wpisy podążają za kolejnością artykułów ustawioną dla poziomu struktury. Artykuły oznaczone priorytetem są wymieniane najpierw.
:::

:::note
Łącze otwartego artykułu otrzymuje nazwę klasy `-active`, na przykład `menu-active`, gdy twoja klasa CSS to `menu`. Bez klasy CSS sufiks to `alink-active`.
:::

:::warning
Pojawiają się tylko aktywne, widoczne artykuły. Ukryte wpisy i wpisy poza zakresem dat są pomijane.
:::

## Zobacz także {/* #see-also */}
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
- [Aktualności](19-news.md)
- [Mapa witryny](21-sitemap.md)
