---
title: Centrum plików
description: Przeglądaj, organizuj i zarządzaj przesłanymi plikami w backendowym centrum plików.
sidebar_position: 1
---

# Centrum plików

Centrum plików zawiera wszystkie pliki i foldery przesyłane przez Twoją witrynę. Otwórz **Pliki** w menu głównym i wybierz **Centrum plików**, aby pracować z plikami prywatnymi, publiczną listą plików, wyszukiwaniem plików i koszem.

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany do backendu i masz dostęp do **Pliki** w menu głównym. Zobacz [Logowanie do backendu](../../getting-started/02-login.md).

![Centrum plików z kartami Private files, Public files, Search i Trash can](/img/manual/pl/file-center/01-file-center.webp)

## Karty {/* #tabs */}
| Karta | Przeznaczenie |
| --- | --- |
| Pliki prywatne | Twoje drzewo folderów i pliki. Użytkownik z pełnymi prawami administratora widzi pliki wszystkich użytkowników. |
| Pliki publiczne | Lista tylko do odczytu plików oznaczonych jako publiczne. Pliki są pogrupowane według użytkownika. |
| Wyszukiwanie | Wyszukaj nazwy plików, informacje **Dodatkowe**, **Opis** i predefiniowane **Słowa kluczowe**. Wybierz **I** lub **Lub**, wybierz **Wszystkie pliki**, **Prywatne** lub **Publiczne**, wpisz szukany termin w **Szukaj** i kliknij **Rozpocznij wyszukiwanie**. |
| Kosz | Pliki przeniesione do kosza. Przywróć plik przyciskiem **Przywróć (odwróć usuwanie)** lub usuń go przyciskiem **Ostateczne usunięcie**. |

Pasek narzędzi po prawej stronie wiersza kart zależy od otwartej karty. W **Prywatne pliki** oferuje przycisk przesyłania pliku do katalogu głównego i przycisk tworzenia nowego folderu w katalogu głównym. Obie karty oferują **Otwórz wszystkie katalogi** i **Zamknij wszystkie katalogi**, przełącznik miniatur oraz okno pomocy plików, które objaśnia każdą ikonę.

## Wiersze folderów i plików {/* #folder-and-file-rows */}
- Wiersz folderu zaczyna się ikoną folderu. Kliknij mały trójkąt lub folder, aby otworzyć albo zamknąć folder.
- Wiersz pliku pokazuje nazwę pliku i miniaturę, gdy miniatury na liście są włączone.
- Kliknij przycisk ołówka przy pliku, aby otworzyć jego metadane w oknie **Edytuj informację o pliku**. Przy folderze ten sam przycisk otwiera **Edytuj katalog** dla nazwy i opisu folderu.
- Kliknij ikonę oka, aby przełączyć wiersz między stanem aktywnym i nieaktywnym.
- Kliknij ikonę zamka, aby przełączyć wiersz między stanem publicznym i prywatnym.
- Menu akcji pliku oferuje **Wytnij**, **ŚCiągnij plik** i **Przesuń do kosza**. Pliku używanego nie można przenieść do kosza.
- Menu akcji folderu oferuje przesyłanie pliku do folderu, tworzenie podfolderu i **Usuń katalog**, gdy folder jest pusty.

## Kropka użycia {/* #usage-dot */}
Każdy wiersz pliku pokazuje kolorową kropkę, która informuje, czy plik jest używany:

| Kropka | Znaczenie |
| --- | --- |
| Czerwona | Część treści lub moduł obecnie używa pliku. Nie możesz go usunąć. |
| Żółta | Plik został przesłany mniej niż 24 godziny temu i nie jest jeszcze używany. |
| Zielona | Plik nie jest używany i ma więcej niż 24 godziny. |
| Czarna | Plik był kiedyś używany, ale nie jest już przywoływany. |

## Wycinanie i wklejanie {/* #cut-and-paste */}
1. Otwórz menu akcji pliku i wybierz **Wytnij**, aby umieścić plik w schowku.
2. Znajdź wiersz folderu docelowego. W jego menu akcji **Wklej plik** zastępuje **Utwórz nowy katalog**.
3. Kliknij **Wklej plik**, aby przenieść plik do folderu.
4. Aby przenieść plik z powrotem na poziom podstawowy, kliknij przycisk paska narzędzi **Wklej pliki ze schowka do głównego katalogu**. Zastępuje on przycisk nowego folderu na pasku narzędzi, gdy plik znajduje się w schowku.

## Kosz {/* #trash-can */}
Pliki w koszu pozostają na serwerze, dopóki użytkownik z uprawnieniem usuwania plików nie uruchomi końcowego czyszczenia. Otwórz **Kosz**, aby przywrócić plik przyciskiem **Przywróć (odwróć usuwanie)** lub usunąć go przyciskiem **Ostateczne usunięcie**. **Usuń wszystkie pliki z kosza** usuwa każdy plik z listy kosza, a **Pokaż prywatne pliki** wraca do karty prywatnej.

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
