---
title: Obrazy
description: Umieść galerię obrazów z centrum plików w kolumnach z podpisami, powiększaniem i lightboxem.
sidebar_position: 9
---

# Obrazy

Użyj części treści **Grafika**, aby wyświetlić galerię obrazów z centrum plików. Wybierasz obrazy, układasz je w kolumnach, dodajesz jedną linię podpisu na obraz i możesz powiększać obrazy po kliknięciu w okienku popup lub lightboxie oraz przycinać miniatury do stałego rozmiaru.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści Images z listą obrazów i opcjami galerii](/img/manual/pl/images/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon galerii. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Images | Wybierz obrazy z centrum plików. Użyj przycisków strzałek, aby zmienić kolejność, i przycisku usuwania, aby usunąć obraz. Kolejność listy to kolejność wyświetlania. |
| Position | Umieść galerię w górnym lewym, górnym środkowym, górnym prawym, dolnym lewym, dolnym środkowym, dolnym prawym roku, pływającą po lewej lub pływającą po prawej stronie przepływu artykułu. |
| Table | Wyświetl obrazy w tabeli HTML zamiast opakowań `div`. Włącz to, gdy potrzebujesz układu tabeli. |
| Max width | Ustaw maksymalną szerokość miniatury w pikselach. |
| Max height | Ustaw maksymalną wysokość miniatury w pikselach. |
| Crop thumbnail | Przytnij miniatury do podanego rozmiaru zamiast skalować je proporcjonalnie. |
| Images max. | Pokaż tylko pierwsze obrazy z listy. Wybierz **Wszystkie**, aby pokazać każdy obraz. |
| Select images randomly | Losowo przemieszaj obrazy przed wyświetleniem. Połącz z **Obrazów max.**, aby uzyskać losową zajawkę. |
| Column | Ustaw, ile obrazów pojawia się w wierszu. |
| Image space | Ustaw odstęp w pikselach między kolumnami obrazów w trybie tabeli. |
| Click enlarge | Połącz każdą miniaturę z większą wersją obrazu. |
| Gallery image | Grupuj obrazy dla lightboxa. Ta opcja włącza też **Włącz powiększanie**. |
| Hide caption for thumbnails | Nie pokazuj podpisów pod miniaturami. |
| Caption | Wpisz jedną linię na obraz. Numer linii odpowiada numerowi obrazu. Oddziel części pionowym kreskowaniem: `caption \| alt \| link target \| title \| copyright`. |

## Uwagi {/* #notes */}
:::note
Obrazy pojawiają się w tej samej kolejności co na liście **Grafika**.
:::

:::note
Gdy **Galeria obrazów** jest włączone, wszystkie obrazy części treści otwierają się w jednej grupie lightboxa.
:::

:::note
**Maks. Szer.** i **Maks. Wys.** ustawiają rozmiar miniatury. Oryginalny obraz pozostaje niezmieniony w centrum plików.
:::

:::note
**Włącz powiększanie** bez **Galeria obrazów** otwiera powiększony obraz w okienku popup.
:::

:::note
**Galeria obrazów** otwiera powiększony obraz w lightboxie i pozwala odwiedzającym przechodzić między wszystkimi obrazami galerii.
:::

:::tip
**Obrazów max.** i **Losowy obraz** działają razem. Na przykład wybierz 20 obrazów, włącz **Losowy obraz** i ustaw **Obrazów max.** na 3, aby pokazać 3 losowe obrazy.
:::

:::tip
**Odstęp obrazka** wpływa tylko na odstępy, gdy włączone jest **Tabela**. Bez **Tabela** odstępy kontroluje szablon.
:::

:::warning
Jeśli linia podpisu zawiera cel łącza, kliknięcie obrazu otwiera to łącze zamiast powiększonego obrazu.
:::

:::warning
**Losowy obraz** uruchamia się przy każdym wczytaniu strony. Kolejność może się zmieniać między wizytami.
:::

## Zobacz także {/* #see-also */}
- [Obrazy `<div>`](10-images-div.md) i [Obrazy specjalne](11-images-special.md) dla galerii z większą liczbą opcji układu
- [Obrazy rollover](14-rollover-images.md)
- [Centrum plików](../files-images/01-file-center.md)
