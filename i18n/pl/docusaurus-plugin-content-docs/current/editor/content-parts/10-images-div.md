---
title: "Obrazy <div>"
description: "Pokaż galerię obrazów w układzie siatki lub suwaka z opcjonalnym tekstem wstępu i polami własnymi."
sidebar_position: 10
---

# Obrazy &lt;div&gt;

Użyj części treści **Images `<div>`**, aby wyświetlić galerię obrazów zbudowaną ze strukturalnych sekcji szablonu. Możesz wybrać szablon siatki lub suwaka, dodać tekst wstępu nad galerią i wypełnić pola własne zdefiniowane przez szablon; część treści nie ma selektora położenia, więc umiejscowienie kontroluje szablon.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

![Formularz części treści Images div z opcjami galerii i listą obrazów](/img/manual/pl/images-div/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon galerii, na przykład szablon siatki, siatki kart lub suwaka. Opcja **default** używa szablonu aktywnego zestawu szablonów. |
| Image alignment | Wyśrodkuj obrazy w poziomie, w pionie lub obu kierunkach. Opcja jest dostępna tylko wtedy, gdy **Max width** i **Max height** są oba ustawione. |
| Max width | Ustaw maksymalną szerokość miniatury w pikselach. |
| Max height | Ustaw maksymalną wysokość miniatury w pikselach. |
| Crop thumbnail | Przytnij miniatury do podanego rozmiaru zamiast skalować je proporcjonalnie. Opcja jest dostępna tylko wtedy, gdy oba rozmiary są ustawione. |
| Images max. | Ogranicz liczbę wyświetlanych obrazów. Pozostaw pole puste, aby pokazać każdy obraz. |
| Select images randomly | Losowo przemieszaj obrazy przed wyświetleniem. |
| Column | Ustaw, ile obrazów pojawia się w wierszu. |
| Image space | Ustaw wartość odstępu, której szablon używa między obrazami. |
| Click enlarge | Połącz każdy obraz z większą wersją. |
| Gallery image | Grupuj obrazy dla lightboxa. Ta opcja włącza też **Click enlarge**. |
| Hide caption for thumbnails | Nie pokazuj podpisów obrazów. |
| Images | Wybierz obrazy z centrum plików. Użyj przycisków strzałek, aby zmienić kolejność, i przycisku usuwania, aby usunąć obraz. |
| Caption | Wpisz jedną linię na obraz. Numer linii odpowiada numerowi obrazu. Oddziel części pionowym kreskowaniem: `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Wypełnij pola zdefiniowane przez szablon układu artykułu dla wybranego szablonu. |
| Text | Dodaj tekst wstępu. Pojawia się tam, gdzie umieści go szablon, zwykle nad galerią. |

## Uwagi {/* #notes */}
:::note
Linia podpisu może ustawić tekst alternatywny, cel łącza, tytuł i prawa autorskie. Puste części używają wartości zapisanych dla obrazu w centrum plików.
:::

:::note
Gdy obraz nie ma tekstu podpisu, szablon może zamiast tego pokazać blok zastępczy.
:::

:::note
Szablony suwaka używają wartości **Column** i **Image space** do budowy slajdów i wskaźników.
:::

:::note
Pola własne należą do wybranego szablonu. Przełącz szablon, aby zobaczyć pola, które udostępnia.
:::

:::note
Pole **Text** pojawia się tam, gdzie umieści je wybrany szablon. Szablony siatki pokazują je nad galerią.
:::

:::warning
Galeria nie renderuje się, gdy nie znaleziono szablonu. Upewnij się, że szablon jest dostępny dla wybranego zestawu szablonów.
:::

:::tip
**Image alignment** i **Crop thumbnail** wymagają obu pól rozmiaru. Najpierw wypełnij **Max width** i **Max height**.
:::

## Zobacz także {/* #see-also */}
- [Obrazy](09-images.md) dla prostej galerii opartej na tabeli
- [Obrazy specjalne](11-images-special.md) dla zakładek informacji poszczególnych obrazów
- [Centrum plików](../files-images/01-file-center.md)
