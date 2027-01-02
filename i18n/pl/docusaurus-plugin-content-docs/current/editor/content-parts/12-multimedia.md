---
title: Multimedia
description: Osadź plik wideo, audio lub Flash z centrum plików albo zewnętrznego adresu URL.
sidebar_position: 12
---

# Multimedia

Użyj części treści **Multimedia**, aby wstawić do artykułu jeden plik wideo lub audio z centrum plików albo z zewnętrznego adresu URL. Możesz ustawić typ odtwarzacza, rozmiar i położenie oraz dodać obraz i tekst zastępczy.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści Multimedia z typem mediów, odtwarzaczem i opcjami źródła](/img/manual/pl/multimedia/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon wyjścia odtwarzacza. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Media type | Wybierz **Flash (przestarzałe)**, **Audio** lub **Flash**. Wybranie **Flash** przełącza odtwarzacz na **Flash Plugin**. Wybranie **Flash (przestarzałe)** lub **Audio** przełącza odtwarzacz z powrotem na odtwarzacz HTML5. |
| Player | Wybierz **Quicktime**, **RealPlayer**, **MediaPlayer** lub **Flash Plugin**. Pierwsze trzy pokazują media w odtwarzaczu HTML5. **Flash Plugin** używa obiektu Flash. |
| Show control bar | Pokaż elementy sterujące odtwarzacza. |
| Autoplay | Rozpocznij odtwarzanie zaraz po wczytaniu strony. |
| Flash transparent | Pokaż tło Flasha jako przezroczyste zamiast nieprzezroczystego. Ta opcja dotyczy tylko Flasha. |
| Source | Wybierz **Wewnętrzne** i wybierz plik z centrum plików albo wybierz **Zewnętrzne** i wpisz pełny adres URL. |
| Position | Umieść odtwarzacz w górnym lewym, górnym środkowym, górnym prawym roku, pływający po lewej lub pływający po prawej stronie przepływu artykułu. |
| Width | Ustaw szerokość odtwarzacza w pikselach. |
| Height | Ustaw wysokość odtwarzacza w pikselach. |
| Alt. image | Wybierz obraz, który pojawia się jako treść zastępcza wewnątrz odtwarzacza. |
| Alt. text | Dodaj tekst, który pojawia się pod obrazem zastępczym. |

## Uwagi {/* #notes */}
:::note
Plik multimedialny z centrum plików jest odtwarzany z archiwum plików. Sprawdź, czy plik jest tam dostępny.
:::

:::note
Wybranie **Flash** przełącza odtwarzacz na **Flash Plugin**. Aby ponownie użyć odtwarzacza HTML5, wybierz **Flash (przestarzałe)** lub **Audio**.
:::

:::note
**Pokaż pasek kontroli** dodaje przyciski odtwarzania i pauzy do odtwarzacza HTML5. Wyłącz je dla odtwarzacza bez elementów sterujących.
:::

:::note
Użyj przycisków presetów rozmiaru, aby wypełnić typowe rozmiary, albo wpisz **Szerokość** i **Wysokość** samodzielnie. Przycisk czyszczenia opróżnia oba pola.
:::

:::note
**Alt. image** i **Alt. text** są pokazywane podczas ładowania mediów oraz w przeglądarkach, które nie mogą odtworzyć pliku.
:::

:::note
**Flash przeźroczysty** pozwala prześwitywać tłu strony przez odtwarzacz Flash, na przykład za przezroczystym wideo.
:::

:::note
W tej części treści mieści się tylko jeden plik multimedialny. Dla odtwarzacza z kilkoma źródłami formatów użyj **HTML5/Flash odtwarzacz multimedialny**.
:::

:::tip
Dla jednego pliku MP3 lub wideo bez dodatkowych opcji ta część treści wystarczy.
:::

:::warning
Zewnętrzny adres URL jest używany przed plikiem wewnętrznym, gdy oba są ustawione.
:::

:::warning
Pliki wewnętrzne muszą być publiczne i aktywne w centrum plików. Pliki wymagające logowania frontendu odtwarzają się tylko dla zalogowanych odwiedzających.
:::

:::warning
**Autoodtwarzanie** uruchamia media przy wczytaniu strony. Wiele przeglądarek blokuje autoodtwarzanie z dźwiękiem, dopóki odwiedzający nie wejdzie w interakcję ze stroną.
:::

:::warning
Jeśli nie ustawiono żadnego źródła mediów, pokazywany jest tylko tytuł i podtytuł części treści.
:::

## Zobacz także {/* #see-also */}
- [Odtwarzacz multimedialny HTML5/Flash](13-flashplayer.md)
- [Centrum plików](../files-images/01-file-center.md)
- [Edycja i publikacja artykułu](../articles/02-edit-and-publish.md)
