---
title: Centrum plików
description: Przeglądaj, organizuj i zarządzaj przesłanymi plikami w backendowym centrum plików.
sidebar_position: 1
---

# Centrum plików

Centrum plików zawiera wszystkie pliki i foldery przesyłane przez Twoją witrynę. Otwórz **Files** w menu głównym i wybierz **File center**, aby pracować z plikami prywatnymi, publiczną listą plików, wyszukiwaniem plików i koszem.

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany do backendu i masz dostęp do **Files** w menu głównym. Zobacz [Logowanie do backendu](../../getting-started/02-login.md).

![Centrum plików z kartami Private files, Public files, Search i Trash can](/img/manual/pl/file-center/01-file-center.webp)

## Karty {/* #tabs */}
| Karta | Przeznaczenie |
| --- | --- |
| Pliki prywatne | Twoje drzewo folderów i pliki. Użytkownik z pełnymi prawami administratora widzi pliki wszystkich użytkowników. |
| Pliki publiczne | Lista tylko do odczytu plików oznaczonych jako publiczne. Pliki są pogrupowane według użytkownika. |
| Wyszukiwanie | Wyszukaj nazwy plików, informacje **Additional**, **Description** i predefiniowane **Keywords**. Wybierz **AND** lub **Or**, wybierz **All files**, **Private** lub **Public**, wpisz szukany termin w **Search for** i kliknij **Start search**. |
| Kosz | Pliki przeniesione do kosza. Przywróć plik przyciskiem **Restore (undo trash)** lub usuń go przyciskiem **Final deletion**. |

Pasek narzędzi po prawej stronie wiersza kart zależy od otwartej karty. W **Private files** oferuje przycisk przesyłania pliku do katalogu głównego i przycisk tworzenia nowego folderu w katalogu głównym. Obie karty oferują **Open all directories** i **Close all open directories**, przełącznik miniatur oraz okno pomocy plików, które objaśnia każdą ikonę.

## Wiersze folderów i plików {/* #folder-and-file-rows */}
- Wiersz folderu zaczyna się ikoną folderu. Kliknij mały trójkąt lub folder, aby otworzyć albo zamknąć folder.
- Wiersz pliku pokazuje nazwę pliku i miniaturę, gdy miniatury na liście są włączone.
- Kliknij przycisk ołówka przy pliku, aby otworzyć jego metadane w oknie **Edit file info**. Przy folderze ten sam przycisk otwiera **Edit dir** dla nazwy i opisu folderu.
- Kliknij ikonę oka, aby przełączyć wiersz między stanem aktywnym i nieaktywnym.
- Kliknij ikonę zamka, aby przełączyć wiersz między stanem publicznym i prywatnym.
- Menu akcji pliku oferuje **Cut**, **Download file** i **Put into trash**. Pliku używanego nie można przenieść do kosza.
- Menu akcji folderu oferuje przesyłanie pliku do folderu, tworzenie podfolderu i **Delete dir**, gdy folder jest pusty.

## Kropka użycia {/* #usage-dot */}
Każdy wiersz pliku pokazuje kolorową kropkę, która informuje, czy plik jest używany:

| Kropka | Znaczenie |
| --- | --- |
| Czerwona | Część treści lub moduł obecnie używa pliku. Nie możesz go usunąć. |
| Żółta | Plik został przesłany mniej niż 24 godziny temu i nie jest jeszcze używany. |
| Zielona | Plik nie jest używany i ma więcej niż 24 godziny. |
| Czarna | Plik był kiedyś używany, ale nie jest już przywoływany. |

## Wycinanie i wklejanie {/* #cut-and-paste */}
1. Otwórz menu akcji pliku i wybierz **Cut**, aby umieścić plik w schowku.
2. Znajdź wiersz folderu docelowego. W jego menu akcji **Paste clipboard file** zastępuje **Make new directory**.
3. Kliknij **Paste clipboard file**, aby przenieść plik do folderu.
4. Aby przenieść plik z powrotem na poziom podstawowy, kliknij przycisk paska narzędzi **Paste clipboard file into root directory**. Zastępuje on przycisk nowego folderu na pasku narzędzi, gdy plik znajduje się w schowku.

## Kosz {/* #trash-can */}
Pliki w koszu pozostają na serwerze, dopóki użytkownik z uprawnieniem usuwania plików nie uruchomi końcowego czyszczenia. Otwórz **Trash can**, aby przywrócić plik przyciskiem **Restore (undo trash)** lub usunąć go przyciskiem **Final deletion**. **Delete all files in trash** usuwa każdy plik z listy kosza, a **Show private files** wraca do karty prywatnej.

:::note
Tylko właściciel pliku lub użytkownik z pełnymi prawami administratora może przenieść plik do kosza.
:::

:::note
Nie można usunąć folderu, dopóki zawiera pliki lub podfoldery.
:::

:::note
Pliki zastąpione przez nowe przesłanie o tej samej nazwie są zachowywane jako pliki zastąpione i usuwane przez to samo końcowe czyszczenie.
:::

## Następne kroki {/* #next-steps */}
- Prześlij pojedynczy plik: [Przesyłanie plików](02-upload-files.md).
- Prześlij wiele plików naraz: [Przesyłanie wielu plików](03-multiple-upload.md).
- Użyj obrazów w artykule: [Obrazy](../content-parts/09-images.md).
