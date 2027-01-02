---
title: Przesyłanie wielu plików
description: Prześlij wiele plików naraz za pomocą strefy upuszczania lub przejmij pliki przesłane na serwer przez FTP.
sidebar_position: 3
---

# Przesyłanie wielu plików

Strona przesyłania wielu plików trafia wiele plików do centrum plików naraz. Przeciągnij pliki do strefy upuszczania lub skopiuj pliki na serwer przez FTP. Następnie zaznacz pliki na liście i przejmij je do centrum plików.

![Strona przesyłania wielu plików ze strefą upuszczania i listą przejmowania plików z FTP](/img/manual/pl/multiple-upload/01-multiple-upload.webp)

Otwórz **Files** w menu głównym i wybierz **Multiple file upload**. Strona zawiera dwie karty: **Multiple file upload** i **Select previously uploaded files**.

:::note
Strona jest dostępna tylko dla użytkowników backendu z uprawnieniem przesyłania wielu plików.
:::

## Przesyłanie przez strefę upuszczania {/* #dropzone-upload */}
1. Przeciągnij jeden lub więcej plików z komputera do strefy upuszczania albo kliknij strefę, aby wybrać pliki.
2. Przesyłanie każdego wybranego pliku zaczyna się natychmiast. Użyj **Cancel** przy pliku, aby zatrzymać jego przesyłanie.
3. Przesłane pliki są przechowywane w folderze FTP. Po każdym przesłaniu karta **Select previously uploaded files** odświeża się i wyświetla nowe pliki. Pliki nie są jeszcze wierszami plików w centrum plików.
4. Sprawdź komunikaty pod strefą upuszczania, gdy plik został odrzucony. Plik, który już istnieje w folderze FTP, jest zgłaszany komunikatem, który podaje jego nazwę.

## Przejmowanie z FTP {/* #ftp-takeover */}
1. Skopiuj pliki do folderu FTP skonfigurowanego dla Twojej witryny na serwerze.
2. Otwórz **Multiple file upload**. Karta **Select previously uploaded files** wyświetla wszystkie pliki znalezione w folderze FTP z kolumnami **Mark**, **Available files** i **Size**.
3. Zaznacz pliki, które chcesz przejąć. Użyj pola wyboru w wierszu nagłówka, aby zaznaczyć **All** pliki.
4. Aby usunąć zaznaczone pliki z folderu FTP, kliknij **Delete selected files** i potwierdź pytanie.
5. Wypełnij formularz pod listą. Wartości dotyczą każdego zaznaczonego pliku.
6. Kliknij **Take over selected files**. Komunikat **Every selected file was taken over!** potwierdza import.

:::note
Gdy folder FTP nie zawiera plików, lista pokazuje **There are no files available – you have to upload one by ftp or the the multiple file upload.**
:::

:::note
Przycisk **Take over selected files** pozostaje nieaktywny, dopóki nie zostanie zaznaczony co najmniej jeden plik.
:::

## Pola przejmowania {/* #takeover-fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Directory | Folder docelowy w centrum plików. **Root directory** to poziom podstawowy. |
| Create folder | Tworzy nowy folder o tej nazwie w katalogu głównym i importuje do niego. |
| IPTC data | Pole wyboru **Use for caption, copyright etc. as long yet unset** wypełnia puste pola metadanych z danych IPTC obrazów. |
| Title (attribute), Description, Copyright, Alternative text | Metadane dla przejętych plików. Jeden zestaw na każdy włączony język; **Default** to karta języka domyślnego. |
| Keywords | Predefiniowane kategorie słów kluczowych. Wymagana kategoria wymaga wybranej wartości. |
| Additional | Krótka dodatkowa linia informacji o plikach. |
| Tags | Swobodne tagi. Wpisz termin i potwierdź klawiszem tabulatora. |
| Status | Przełączniki **Active**, **Public** i **Replace eponymous files** dla wszystkich zaznaczonych plików. |

:::note
**Replace eponymous files** zastępuje aktywne pliki o tej samej nazwie w folderze docelowym i zachowuje ich ID oraz link, tak jak formularz przesyłania pojedynczego pliku.
:::

:::note
Strefa upuszczania odrzuca plik, który już istnieje w folderze FTP, komunikatem, który podaje jego nazwę.
:::

:::warning
Pliki przesłane przez FTP lub za pomocą strefy upuszczania nie są widoczne w centrum plików, dopóki ich nie przejmiesz. Po przejęciu stają się zwykłymi wierszami plików ze statusem ustawionym w formularzu przejmowania.
:::

## Następne kroki {/* #next-steps */}
- Przeglądaj i organizuj pliki: [Centrum plików](01-file-center.md).
- Prześlij pojedynczy plik: [Przesyłanie plików](02-upload-files.md).
- Użyj obrazów w artykule: [Obrazy](../content-parts/09-images.md).
