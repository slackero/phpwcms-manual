---
title: Obrazy rollover
description: Pokaż duży obraz, który zmienia się, gdy odwiedzający przesunie myszą nad rząd miniatur.
sidebar_position: 14
---

# Obrazy rollover

Użyj części treści **Przewijalna grafika**, aby wyświetlić duży obraz z rzędem małych miniatur. Pierwszy obraz na liście to duży widok; gdy odwiedzający przesunie myszą nad miniaturę, duży obraz zmienia się na ten obraz, a warstwa podpisu się aktualizuje.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści Rollover images z listą obrazów i rozmiarami obrazu referencyjnego](/img/manual/pl/rollover-images/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon wyjścia. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Plain text | Dodaj tekst, który pojawia się na prawo od obrazów. Znaki nowej linii są zachowywane. |
| Image | Wybierz obrazy z centrum plików. Użyj przycisków strzałek, aby zmienić kolejność. Pierwszy obraz to duży widok. |
| Caption | Wpisz jedną linię na obraz. Numer linii odpowiada numerowi obrazu. Linia jest używana jako tekst alternatywny, tytuł i tekst warstwy podpisu. |
| Zoom | Otwórz powiększony obraz w okienku popup po kliknięciu miniatury. |
| **Duże obrazki** |  |
| Max width | Ustaw maksymalną szerokość dużego obrazu w pikselach. |
| Max height | Ustaw maksymalną wysokość dużego obrazu w pikselach. |
| Border | Ustaw szerokość obramowania dużego obrazu w pikselach. |
| **Małe obrazki** |  |
| Alignment | Wybierz **Poziomo**, aby umieścić wszystkie miniatury w jednym rzędzie, albo **Pionowo**, aby umieścić jedną miniaturę na wiersz. |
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
Rozmiar miniatury jest wyliczany z wartości **Block w** i **Block h**, **Odstęp obrazka** oraz liczby miniatur. Wynik to co najmniej 10 pikseli.
:::

:::note
Szerokość dużego obrazu jest ograniczana do szerokości obszaru treści.
:::

:::note
**Powiększenie** otwiera okienko popup. Ta część treści nie używa lightboxa.
:::

:::note
Warstwa podpisu pokazuje tylko pierwszą linię podpisu.
:::

:::tip
Duży obraz jest zamieniany na miniaturę pokazaną w dużym rozmiarze. Dla najlepszej jakości używaj obrazów o podobnym rozmiarze.
:::

:::tip
Pole **Czysty Tekst** pojawia się na prawo od bloku obrazów. Trzymaj je krótkie, aby obrazy miały miejsce.
:::

:::tip
Zmień **Wyrównanie** na **Pionowo**, gdy masz wiele miniatur i nie mieszczą się w jednym rzędzie.
:::

:::warning
Potrzebujesz co najmniej dwóch obrazów. Przy jednym obrazie rząd miniatur się nie pojawia.
:::

## Zobacz także {/* #see-also */}
- [Obrazy](09-images.md) i [Obrazy `<div>`](10-images-div.md) dla galerii z lightboxem i większą liczbą opcji układu
- [Obrazy specjalne](11-images-special.md)
