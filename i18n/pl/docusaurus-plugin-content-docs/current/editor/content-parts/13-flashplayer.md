---
title: Odtwarzacz multimedialny HTML5/Flash
description: Odtwarzaj wideo lub audio za pomocą odtwarzacza obsługującego kilka źródeł formatów i opcjonalne rozwiązanie zastępcze Flash.
sidebar_position: 13
---

# Odtwarzacz multimedialny HTML5/Flash

Użyj części treści **HTML5/Flash odtwarzacz multimedialny**, aby dodać odtwarzacz multimedialny dla wideo lub audio. Możesz dodać plik źródłowy dla każdego formatu, aby odtwarzacz działał w większej liczbie przeglądarek, oraz ustawić obraz plakatu, podpisy, znaczniki i zachowanie odtwarzacza.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści HTML5/Flash media player ze źródłami formatów i ustawieniami odtwarzacza](/img/manual/pl/flashplayer/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon wyjścia odtwarzacza. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Player size | Wybierz rozmiar presetu albo wpisz **Szerokość** i **Wysokość** w pikselach. Presety obejmują od 240p do 4k oraz formaty 21:9. |
| HTML5 H.264 | Dodaj plik źródłowy lub adres URL dla formatów wideo i audio H.264, takich jak MP4, MOV, M4A lub MP3. |
| HTML5 WebM | Dodaj plik źródłowy lub adres URL w formacie WebM. |
| HTML5 Ogg | Dodaj plik źródłowy lub adres URL w formacie Ogg, takim jak OGV lub OGA. |
| Flash | Dodaj zastępczy plik źródłowy lub adres URL. Akceptuje formaty mediów i obrazów, takie jak MP4, MP3, FLV, SWF, JPG lub PNG. |
| Caption | Dodaj tekst, który pojawia się z odtwarzaczem tam, gdzie umieści go szablon. |
| Link | Dodaj adres URL i, jako drugie słowo, cel łącza podpisu. |
| Thumbnail | Wybierz obraz plakatu, który pojawia się przed odtwarzaniem. |
| Markers | Dodaj jedną linię na znacznik. Części są rozdzielone pionowym kreskowaniem: `time \| text \| overlay text \| css class`. Czas jest w sekundach, na przykład `10.5`. |
| HTML5 only | Pokaż zwykły odtwarzacz HTML5 bez skryptu Video.js i bez rozwiązania zastępczego Flash. |
| Audio only | Pokaż odtwarzacz audio i traktuj źródła jako pliki audio. |
| Autostart | Rozpocznij odtwarzanie zaraz po wczytaniu strony. |
| Loop | Powtarzaj media po ich zakończeniu. |
| Hide HTML5 download button | Ukryj przycisk pobierania w elementach sterujących odtwarzacza. |
| Preload | Ustaw, jak przeglądarka wczytuje media: **Automatyczny (Systemowy)**, **Metadata** lub **Wył**. |
| Skin HTML5 | Wybierz styl elementów sterujących odtwarzacza HTML5. |
| Controlbar | Wybierz **Domyślny**, **Ukryj** lub **Powyżej** dla paska sterowania. **Ukryj** ukrywa pasek. |
| Volume | Ustaw początkową głośność od 0 do 100. Wartość 0 uruchamia odtwarzacz wyciszony. |
| Background color (HEX) | Ustaw kolor tła paska sterowania Flash. |
| Foreground color (HEX) | Ustaw kolor tekstu i ikon paska sterowania Flash. |
| Watermark (URL) | Dodaj obraz logo dla odtwarzacza Flash jako nakładkę. |

## Uwagi {/* #notes */}
:::note
Dodaj tyle źródeł formatów, ile potrzebują twoje przeglądarki. Odtwarzacz wybiera źródło, które przeglądarka odwiedzającego może odtworzyć.
:::

:::note
Użyj **Miniaturka**, aby pokazać obraz podglądu przed odtwarzaniem. Źródło z rozszerzeniem obrazu anuluje obraz plakatu.
:::

:::note
Opcje **Flash**, **Kolor tła**, **Kolor pierwszego planu** i **Znak wodny** wpływają tylko na rozwiązanie zastępcze Flash. Przy włączonym **Tylko HTML5** są ignorowane.
:::

:::note
Znaczniki przechodzą do czasu w sekundach. Łącze może przeskoczyć do pozycji odtwarzacza za pomocą parametru URL `?fmp=<content part ID>-<seconds>`.
:::

:::note
Ustaw **Tylko audio** dla plików MP3 i innych plików audio, aby przeglądarka traktowała źródło jako audio.
:::

:::tip
Dla jednego prostego pliku multimedialnego użyj **Multimedia**.
:::

:::warning
Pliki z centrum plików odtwarzają się przez łącze pobierania pliku. Upewnij się, że plik jest publiczny i aktywny.
:::

## Zobacz także {/* #see-also */}
- [Multimedia](12-multimedia.md)
- [Centrum plików](../files-images/01-file-center.md)
- [Edycja i publikacja artykułu](../articles/02-edit-and-publish.md)
