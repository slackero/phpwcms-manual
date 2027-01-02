---
title: Mapa
description: Pokaż mapę lokalizacji na przesłanej grafice z klikalnymi znacznikami i wpisami informacyjnymi.
sidebar_position: 15
---

# Mapa

Użyj części treści **Mapa**, aby wyświetlić mapę lokalizacji na statycznym obrazie mapy dostarczonym przez szablon, z każdą lokalizacją umieszczoną jako punkt na tym obrazie. Odwiedzający widzą znaczniki i mogą kliknąć jeden, aby przeczytać tytuł, kod pocztowy, miasto i tekst informacyjny lokalizacji; część treści opiera się na plikach i nie łączy się z Google Maps ani OpenStreetMap.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści Map z wyborem obrazu mapy i listą lokalizacji](/img/manual/pl/map/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz plik szablonu mapy z listy, na przykład `default_map.html`. Lista pokazuje pliki szablonu mapy dostępne w zestawie szablonów i nie oferuje opcji domyślnej. |
| Map | Wybierz obraz mapy z dostępnych obrazów JPG, GIF i PNG. Lokalizacje można dodawać dopiero po wybraniu obrazu. |
| X | Ustaw poziomą pozycję w pikselach nowej lokalizacji na obrazie mapy. |
| Y | Ustaw pionową pozycję w pikselach nowej lokalizacji na obrazie mapy. |
| Location title | Wpisz nazwę lokalizacji. To pole jest wymagane. |
| Zip, postal code | Wpisz kod pocztowy lokalizacji. |
| City | Wpisz miasto lokalizacji. |
| Entry/info | Dodaj opis lokalizacji. |
| Location list | Pokazuje istniejące lokalizacje z ich pozycjami X i Y oraz tytułem. Użyj przycisku edycji lub usuwania, aby zmienić lokalizację. |
| Text | Dodaj tekst wstępu, który pojawia się z mapą. |

## Uwagi {/* #notes */}
:::note
Kliknij **open map** obok pól **X** i **Y**, aby wybrać pozycję przez kliknięcie na obrazie mapy. To wypełnia oba pola.
:::

:::note
**Lista lokalizacji** zapisuje się przyciskiem **Zapisz** części treści. Po dodaniu lub edycji lokalizacji kliknij **Zapisz i zamknij**.
:::

:::note
Każdy znacznik lokalizacji na mapie jest klikalny. Otwiera wpis informacyjny tej lokalizacji.
:::

:::note
Lista lokalizacji jest sortowana według kodu pocztowego i miasta.
:::

:::note
Użyj pola **Tekst** na wstęp nad mapą lub obok niej, zależnie od szablonu.
:::

:::note
Wartości **X** i **Y** to pozycje w pikselach na obrazie mapy. Pozycja 0 to lewy górny róg obrazu.
:::

:::note
Mapa i jej znaczniki są rysowane z wybranego obrazu i zapisanych współrzędnych. Znacznik jest rysowany jako mały prostokąt wyśrodkowany na ustawionej pozycji. Sam obraz mapy pozostaje niezmieniony.
:::

:::note
Znacznik otwiera wpis informacyjny swojej lokalizacji na tej samej stronie. Strona pokazuje tytuł, kod pocztowy, miasto i tekst **Wpis/informacja** tej lokalizacji.
:::

:::note
Kliknij znacznik ponownie, aby pokazać inną lokalizację. Mapa zachowuje wybraną lokalizację w adresie strony.
:::

:::note
Ustawienie **Szablon** kontroluje ramkę i okno informacyjne wokół mapy. Lista pokazuje pliki szablonu mapy dostępne w zestawie szablonów.
:::

:::note
Jeśli zestaw szablonów nie ma szablonu mapy, część treści używa swojego wbudowanego układu.
:::

:::tip
Obrazy mapy znajdują się w folderze mapy szablonu. Poproś administratora o dodanie obrazu mapy do szablonu przed utworzeniem części treści.
:::

:::warning
Musisz wybrać obraz **Mapa**, zanim będziesz mógł dodać lokalizacje.
:::

:::warning
Wpisz **Tytuł lokalizacji**. Zapis lokalizacji bez tytułu kończy się błędem.
:::

:::warning
**Usunięta** na liście lokalizacji usuwa lokalizację z mapy. Lokalizacja nie jest potem pokazywana na stronie.
:::

## Zobacz także {/* #see-also */}
- [Edycja i publikacja artykułu](../articles/02-edit-and-publish.md)
- [Utwórz artykuł](../articles/01-create-article.md)
- [Części treści](index.md)
