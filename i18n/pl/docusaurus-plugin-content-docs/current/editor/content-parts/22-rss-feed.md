---
title: Kanał RSS
description: Importuj zewnętrzny kanał RSS lub Atom i wyświetlaj jego elementy na stronie artykułu.
sidebar_position: 22
---

# Kanał RSS

Użyj części treści **RSS feed**, aby wczytać zewnętrzny kanał RSS lub Atom i wyświetlić tytuł kanału, opis oraz jego elementy. Część treści pozostaje pusta, gdy kanału nie można odczytać.

![Formularz części treści RSS feed](/img/manual/pl/rss-feed/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout informacji o kanale i listy elementów. **Default** używa szablonu aktywnego zestawu szablonów. |
| RSS url | Adres internetowy kanału do importu. Bez adresu URL część treści nic nie wyświetla. |
| Items | Maksymalna liczba elementów kanału do wyświetlenia. Pozostaw pole puste, aby wyświetlić wszystkie elementy, albo ustaw wartość **Max.**. |
| Source Content-type | Zestaw znaków kanału, używany, gdy kanał nie deklaruje żadnego. Domyślnie **Automatic**. |
| Cache | Pozostaw **Off** niezaznaczone, aby zapisać pobrany kanał do ponownego użycia. Zaznacz **Off**, aby pobierać kanał przy każdym żądaniu. |
| Timeout | Jak długo buforowany kanał pozostaje ważny, od **Minute** do **Month**. Domyślnie jedna godzina. Wybranie wartości ponownie włącza buforowanie. |

## Konfiguracja kanału {/* #configure-the-feed */}
1. Wybierz **Template** dla informacji o kanale i listy elementów. Pozostaw **Default**, aby użyć szablonu aktywnego zestawu szablonów.
2. Wpisz **RSS url** kanału, na przykład `https://example.com/feed.xml`.
3. Opcjonalnie: wpisz maksymalną liczbę **Items**. Pozostaw pole puste, aby wyświetlić wszystkie elementy.
4. Opcjonalnie: wybierz zestaw znaków **Source Content-type**, gdy kanał nie deklaruje żadnego. Pozostaw **Automatic**, gdy nie masz pewności.
5. Pozostaw pole wyboru **Cache** niezaznaczone, aby ponownie używać pobranych elementów. Wpisz **Timeout** dla pamięci podręcznej albo zaznacz **Off**, aby pobierać kanał przy każdym żądaniu.
6. Kliknij **Save & close**.

## Uwagi {/* #notes */}
:::note
Kanał jest pobierany ze zdalnego serwera podczas wyświetlania strony, chyba że buforowana kopia jest nadal ważna.
:::

:::note
Tagi HTML w tytułach, opisach i treści elementów kanału są usuwane przed wyświetleniem. Tekst kanału jest wyświetlany jako zwykły tekst.
:::

:::note
Wybranie limitu czasu pamięci podręcznej automatycznie wyłącza pole wyboru **Off**; nie musisz zmieniać obu pól.
:::

:::note
Loga kanału i miniatury elementów są wyświetlane tylko wtedy, gdy kanał udostępnia obrazy w formacie JPG, JPEG, PNG lub GIF.
:::

:::note
Część treści wyświetla elementy w kolejności, w jakiej dostarcza je kanał. Nie sortuje, nie filtruje ani nie zapisuje elementów.
:::

:::note
Daty elementów są wyświetlane w języku strony, gdy szablon je wyświetla.
:::

:::note
Tekst kanału jest konwertowany na zestaw znaków strony przed wyświetleniem.
:::

:::note
Część treści wyświetla tytuł kanału, opis i obraz kanału na górze, gdy szablon je zawiera.
:::

:::warning
Kanał, którego nie można osiągnąć lub przetworzyć, nic nie wyświetla na stronie. Sprawdź **RSS url** w przeglądarce, gdy część treści pozostaje pusta.
:::

## Zobacz także {/* #see-also */}
- [Aktualności](19-news.md) — wpisy tworzone w backendzie
- [Kanał do artykułu](../../administrator/modules/01-feedimport.md)
- [Wyszukiwanie](20-search.md)
