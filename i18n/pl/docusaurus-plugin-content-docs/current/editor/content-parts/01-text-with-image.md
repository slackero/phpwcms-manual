---
title: "Tekst z obrazem"
description: "Wstaw sformatowany tekst z jednym obrazem i wybierz jego położenie, rozmiar, podpis i zachowanie powiększania."
sidebar_position: 1
---

# Tekst z obrazem

Użyj części treści **Tekst z Grafiką**, aby połączyć blok sformatowanego tekstu z jednym obrazem z centrum plików. Wybierasz, gdzie obraz znajduje się względem tekstu, jego rozmiar i zachowanie podpisu; bez obrazu część treści pokazuje sam tekst.

![Formularz części treści Text w/image z edytorem tekstu, wyborem obrazu i opcjami położenia](/img/manual/pl/text-with-image/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| HTML text | Wpisz główny tekst. Pole używa edytora sformatowanego tekstu skonfigurowanego dla twojego konta albo jego trybu źródłowego. |
| Image | Wybierz obraz z centrum plików za pomocą przeglądarki obrazów albo usuń bieżący obraz. |
| Position | Wybierz jedno z dziesięciu umieszczeń: góra lewo, góra środek, góra prawo, dół lewo, dół środek, dół prawo, pływanie lewo, pływanie prawo, kolumna lewo lub kolumna prawo. |
| Max width | Wpisz maksymalną szerokość obrazu w pikselach. Pozostaw puste, aby użyć domyślnej szerokości treści. |
| Max height | Wpisz maksymalną wysokość obrazu w pikselach. Pozostaw oba pola rozmiaru na 0, aby skalować proporcjonalnie. |
| Crop thumbnail | Włącz, aby przyciąć obraz do podanego rozmiaru zamiast skalować go proporcjonalnie. |
| Click enlarge | Włącz, aby połączyć obraz z oryginalnym plikiem. Wymaga lightboxa na stronie. |
| Gallery image | Włącz, aby wymusić skrypt lightboxa dla tego obrazu. Ta opcja włącza też **Włącz powiększanie**. |
| Hide caption for thumbnails | Włącz, aby ukryć podpis tego obrazu. |
| Title | Wpisz pierwszą linię podpisu w sekcji **Podpis**. |
| Description | Wpisz tekst alternatywny obrazu. Jest on też wyświetlany jako druga linia podpisu. |
| Link | Wpisz adres URL, który ma otaczać podpis. |
| Target | Wybierz, gdzie otwiera się łącze podpisu: w nowym oknie, w ramce nadrzędnej, w tym samym oknie bez ramek albo w tej samej ramce lub oknie. Pozostaw puste dla wartości domyślnej. |

## Położenia obrazu {/* #image-positions */}
- Położenia **Góra** umieszczają obraz nad tekstem.
- Położenia **Dół** umieszczają obraz pod tekstem.
- Położenia **Float** sprawiają, że tekst opływa obraz po lewej lub prawej stronie.
- Położenia **Kolumna(y)** umieszczają obraz i tekst obok siebie w dwóch kolumnach.

## Uwagi {/* #notes */}
:::note
Dziesięć położeń odpowiada klasom CSS zdefiniowanym przez twój szablon. Wyświetlany jest tylko blok wybranego położenia.
:::

:::note
Bez wybranego obrazu część treści renderuje sam tekst sformatowany.
:::

:::note
Położenia Float używają mniejszej maksymalnej szerokości, aby opływający tekst pozostał czytelny.
:::

:::note
Wartość **Opis** służy też jako tekst alternatywny obrazu dla dostępności.
:::

:::note
**Cel** dotyczy wartości **Odnośn.** wokół podpisu, a nie samego obrazu.
:::

:::tip
**Galeria obrazów** implikuje **Włącz powiększanie**, więc nie musisz włączać obu opcji.
:::

:::tip
Jeśli ustawisz maksymalną szerokość i wysokość na 0, obraz skaluje się proporcjonalnie, aby się zmieścić.
:::

:::warning
Powiększony obraz otwiera się w lightboxie tylko wtedy, gdy strona ma włączony skrypt lightboxa.
:::

:::warning
**Ukryj nagłówek dla miniatur** tłumi całe wyjście podpisu, w tym tekst **Opis**.
:::

## Zobacz także {/* #see-also */}
- [Obrazy](09-images.md), [Obrazy `<div>`](10-images-div.md) i [Obrazy specjalne](11-images-special.md) dla części treści zawierających tylko obrazy
- [Link i e-mail](07-link-email.md) dla zwykłego tekstu z pojedynczym łączem
- [Centrum plików](../files-images/01-file-center.md)
