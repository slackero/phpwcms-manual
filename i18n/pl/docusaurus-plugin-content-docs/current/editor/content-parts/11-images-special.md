---
title: Obrazy specjalne
description: Pokaż galerię, w której każdy obraz ma własną miniaturę, obraz powiększony, podpis, tekst informacyjny i adres URL.
sidebar_position: 11
---

# Obrazy specjalne

Użyj części treści **Obrazy specjalne**, aby wyświetlić galerię, w której każdy obraz jest wpisem z własnymi ustawieniami. Każdy wpis może mieć osobny obraz miniatury i obraz powiększony, podpis, tekst informacyjny, adres URL i pola własne, więc możesz pokazać jeden plik jako mały podgląd, a inny plik jako widok powiększony.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści Images special z opcjami globalnymi i wpisami obrazów](/img/manual/pl/images-special/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon galerii. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Image alignment | Wyśrodkuj obrazy w poziomie, w pionie lub obu kierunkach. Opcja jest dostępna tylko wtedy, gdy ustawiony jest rozmiar miniatury. |
| Column | Ustaw, ile obrazów pojawia się w wierszu. |
| Image space | Ustaw wartość odstępu, której szablon używa między obrazami. |
| Thumbnail Width | Ustaw szerokość małego widoku w pikselach. |
| Thumbnail Height | Ustaw wysokość małego widoku w pikselach. |
| Thumbnail Crop | Przytnij miniaturę do podanego rozmiaru zamiast skalować ją proporcjonalnie. |
| Zoom Width | Ustaw szerokość powiększonego widoku w pikselach. |
| Zoom Height | Ustaw wysokość powiększonego widoku w pikselach. |
| Zoom Crop image | Przytnij powiększony widok do podanego rozmiaru zamiast skalować go proporcjonalnie. |
| Click enlarge | Połącz każdą miniaturę z jej powiększonym widokiem. |
| Gallery image | Grupuj obrazy dla lightboxa. Ta opcja włącza też **Włącz powiększanie**. |
| Hide caption for thumbnails | Nie pokazuj podpisów miniatur. |
| Effect 1 | Włącz pierwszy opcjonalny blok efektu szablonu. |
| Effect 2 | Włącz drugi opcjonalny blok efektu szablonu. |
| Effect 3 | Włącz trzeci opcjonalny blok efektu szablonu. |
| Thumbnail | Wybierz obraz pokazywany jako mały widok. Wpis bez miniatury nie jest wyświetlany. |
| Zoomed view | Wybierz obraz pokazywany jako powiększony widok. Jeśli pozostawisz puste, używany jest plik miniatury. |
| Caption | Wpisz linię podpisu z częściami rozdzielonymi pionowym kreskowaniem: `caption \| alt \| link target \| title \| copyright`. Puste części używają wartości pliku z centrum plików dla obrazu miniatury. |
| Info text | Dodaj tekst dla tego obrazu. Pojawia się pod obrazem lub obok niego tam, gdzie umieści go szablon. |
| URL | Wpisz adres strony dla tego obrazu. Dodaj cel jako drugie słowo, aby ustawić, gdzie otwiera się łącze. |
| Custom fields | Wypełnij pola zdefiniowane przez szablon układu artykułu dla wybranego szablonu. |
| Active | Wyłącz wpis, aby go ukryć bez usuwania. |
| HTML editor | Dodaj tekst, który wypełnia główny obszar tekstowy szablonu. |

## Uwagi {/* #notes */}
:::note
Miniatura i powiększony widok to niezależne pliki. Możesz pokazać mały podgląd i inny, większy plik po kliknięciu.
:::

:::note
Trzy przełączniki efektów działają tylko wtedy, gdy wybrany szablon zawiera pasujący blok efektu.
:::

:::tip
Aby obraz był klikalny, ustaw cel łącza w linii **Podpis**. Pole **URL** jest dostępne dla szablonu jako łącze i nie opakowuje samego obrazu.
:::

:::warning
Wpis z wyłączonym **Aktywny** pozostaje w backendzie, ale nie jest pokazywany na stronie.
:::

:::warning
Galeria nie renderuje się, gdy nie znaleziono szablonu.
:::

## Zobacz także {/* #see-also */}
- [Obrazy `<div>`](10-images-div.md) dla standardowej galerii
- [Obrazy](09-images.md) dla klasycznej galerii w tabeli
- [Centrum plików](../files-images/01-file-center.md)
