---
title: Obrazy rollover
description: Pokaż duży obraz, który zmienia się, gdy odwiedzający przesunie myszą nad rząd miniatur.
sidebar_position: 14
---

# Obrazy rollover

Użyj części treści **Rollover images**, aby wyświetlić duży obraz z rzędem małych miniatur. Pierwszy obraz na liście to duży widok; gdy odwiedzający przesunie myszą nad miniaturę, duży obraz zmienia się na ten obraz, a warstwa podpisu się aktualizuje.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Add new content part**.
4. Wypełnij formularz i kliknij **Save & close**.

![Formularz części treści Rollover images z listą obrazów i rozmiarami obrazu referencyjnego](/img/manual/pl/rollover-images/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon wyjścia. Opcja **default** używa szablonu aktywnego zestawu szablonów. |
| Plain text | Dodaj tekst, który pojawia się na prawo od obrazów. Znaki nowej linii są zachowywane. |
| Image | Wybierz obrazy z centrum plików. Użyj przycisków strzałek, aby zmienić kolejność. Pierwszy obraz to duży widok. |
| Caption | Wpisz jedną linię na obraz. Numer linii odpowiada numerowi obrazu. Linia jest używana jako tekst alternatywny, tytuł i tekst warstwy podpisu. |
| Zoom | Otwórz powiększony obraz w okienku popup po kliknięciu miniatury. |
| **Large reference image** |  |
| Max width | Ustaw maksymalną szerokość dużego obrazu w pikselach. |
| Max height | Ustaw maksymalną wysokość dużego obrazu w pikselach. |
| Border | Ustaw szerokość obramowania dużego obrazu w pikselach. |
| **Small reference images** |  |
| Alignment | Wybierz **Horizontal**, aby umieścić wszystkie miniatury w jednym rzędzie, albo **Vertical**, aby umieścić jedną miniaturę na wiersz. |
| Cell position | Ustaw wyrównanie każdej komórki miniatury. Wybierz kombinację lewo, środek lub prawo oraz góra, środek lub dół. |
| Block w | Ustaw dostępną szerokość rzędu miniatur w pikselach. |
| Block h | Ustaw dostępną wysokość rzędu miniatur w pikselach. |
| Image space | Ustaw odstęp w pikselach między miniaturami. |
| Border | Ustaw szerokość obramowania miniatur w pikselach. |

## Uwagi {/* #notes */}
:::note
Każdy obraz, łącznie z pierwszym, pojawia się jako miniatura. Przesunięcie myszą nad miniaturę zastępuje duży obraz.
:::

:::note
Rozmiar miniatury jest wyliczany z wartości **Block w** i **Block h**, **Image space** oraz liczby miniatur. Wynik to co najmniej 10 pikseli.
:::

:::note
Szerokość dużego obrazu jest ograniczana do szerokości obszaru treści.
:::

:::note
**Zoom** otwiera okienko popup. Ta część treści nie używa lightboxa.
:::

:::note
Warstwa podpisu pokazuje tylko pierwszą linię podpisu.
:::

:::tip
Duży obraz jest zamieniany na miniaturę pokazaną w dużym rozmiarze. Dla najlepszej jakości używaj obrazów o podobnym rozmiarze.
:::

:::tip
Pole **Plain text** pojawia się na prawo od bloku obrazów. Trzymaj je krótkie, aby obrazy miały miejsce.
:::

:::tip
Zmień **Alignment** na **Vertical**, gdy masz wiele miniatur i nie mieszczą się w jednym rzędzie.
:::

:::warning
Potrzebujesz co najmniej dwóch obrazów. Przy jednym obrazie rząd miniatur się nie pojawia.
:::

## Zobacz także {/* #see-also */}
- [Obrazy](09-images.md) i [Obrazy `<div>`](10-images-div.md) dla galerii z lightboxem i większą liczbą opcji układu
- [Obrazy specjalne](11-images-special.md)
