---
title: Przesyłanie plików
description: Prześlij pojedynczy plik z tytułem, opisem, prawami autorskimi, tekstem alternatywnym, tagami i ustawieniami statusu.
sidebar_position: 2
---

# Przesyłanie plików

Użyj formularza przesyłania, aby dodać pojedynczy plik do folderu centrum plików i od razu go opisać. Zapisany plik otrzymuje wpis na liście plików z wszystkimi metadanymi wprowadzonymi w tym formularzu.

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany do backendu i masz dostęp do **Files** w menu głównym. Zobacz [Logowanie do backendu](../../getting-started/02-login.md).

![Formularz przesyłania z katalogiem, wyborem pliku, polami metadanych i przełącznikami statusu](/img/manual/pl/upload-files/01-upload-form.webp)

1. Otwórz **Files** w menu głównym i wybierz **File center**.
2. Kliknij przycisk przesyłania na pasku narzędzi **Private files**, aby przesłać plik do katalogu głównego, albo otwórz menu akcji folderu i wybierz **Upload file**.
3. Wybierz miejsce docelowe w polu **Directory** i wybierz plik w polu **Upload**.
4. Wypełnij metadane, sprawdź przełączniki statusu i kliknij **Upload files**.
5. Kliknij **Close**, aby wrócić do listy plików bez przesyłania.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Directory | Folder docelowy przesyłania. **Root directory** to poziom podstawowy Twoich plików prywatnych. |
| Upload | Plik do przesłania. Przy jednym zatwierdzeniu przesyłasz jeden plik. |
| IPTC data | Pole wyboru **Use for caption, copyright etc. as long yet unset** wypełnia tytuł, opis, prawa autorskie i tekst alternatywny z danych IPTC obrazu, ale tylko dla pól, które są jeszcze puste. |
| Title (attribute) | Tytuł pliku i atrybut title dla plików pokazywanych w częściach treści. |
| Description | Dłuższy opis pliku. |
| Copyright | Nota o prawach autorskich pliku. |
| Alternative text | Tekst alternatywny dla obrazów. |
| Keywords | Predefiniowane kategorie słów kluczowych. Kategoria oznaczona **Required (select at least one file)** wymaga wybranej wartości. |
| Additional | Krótka dodatkowa linia informacji o pliku. |
| Tags | Swobodne tagi pliku. Wpisz termin i potwierdź klawiszem tabulatora; istniejące tagi są podpowiadane. |
| Sorting | Wartość sortowania wewnątrz folderu. Pliki o tej samej wartości sortują się według nazwy. |
| Status | Przełączniki **Active**, **Secured frontend download only**, **Public** i **Allow download in gallery**. |
| Replace eponymous files | Gdy w folderze docelowym istnieje aktywny plik o tej samej nazwie, przesłanie zastępuje jego treść i zachowuje ID oraz link pliku. |

Przełączniki działają następująco:

- **Active** sprawia, że plik jest widoczny na listach. Nieaktywne pliki pozostają w centrum plików, ale nie są udostępniane.
- **Public** pokazuje plik na publicznej liście plików i udostępnia go innym użytkownikom backendu.
- **Secured frontend download only** ogranicza pobieranie w frontendzie do zalogowanych odwiedzających.
- **Allow download in gallery** oznacza plik do obsługi pobierania w galeriach.
- **Replace eponymous files** zastępuje treść pliku o tej samej nazwie zamiast dodawać drugi plik. Stare przesłanie jest oznaczane jako plik zastąpiony i nie pojawia się w koszu. Superadministrator usuwa zastąpione pliki przez **System** → **Remove delete files**. Wyczytywane są buforowane miniatury zastąpionego pliku.

## Słowa kluczowe a tagi {/* #keywords-versus-tags */}
Formularz ma dwa pola, które wyglądają podobnie, ale działają inaczej:

| Pole | Rodzaj | Źródło |
| --- | --- | --- |
| **Keywords** | Predefiniowane kategorie, po jednym wyborze na kategorię ze stałymi kluczami | Definiowane przez administratora w **Admin → File categories** |
| **Tags** | Swobodne terminy rozdzielane przecinkami | Wpisywane dla pliku, z podpowiedziami istniejących tagów |

**Tags** oferują podpowiedzi ze wspólnej puli kategorii: wszystkie zapisane nazwy tagów z wyjątkiem wpisów `module_shop`, więc jako podpowiedzi mogą pojawić się słowa kluczowe artykułów, tagi plików, tagi aktualności i tagi kalendarza. Każdy element nadal zapisuje własną listę: tagi plików są zapisywane jako kategorie typu `file`, a słowa kluczowe artykułów jako typu `article`. Wyszukiwanie w centrum plików (**Search**) dopasowuje nazwy plików, **Additional**, **Description** i **Keywords**. Swobodne **Tags** nie są wyszukiwane.

**Keywords** to ustrukturyzowane metadane: kategoria oznaczona **Required** odrzuca zapis, dopóki nie zostanie wybrany klucz. Są definiowane w **Admin → File categories**. Zobacz [Kategorie plików](../../administrator/file-categories/01-file-categories.md).

Przełącznik **Secured frontend download only** ukrywa pliki przed anonimowymi odwiedzającymi; zobacz [Ochrona treści za pomocą logowania w frontendzie](../protect-content/01-protect-content.md).

Gdy witryna obsługuje więcej niż jeden język, pola metadanych pokazują po jednej karcie na język. Karta **Default** zawiera język domyślny, a pozostałe karty zawierają tłumaczenia tytułu, opisu, praw autorskich i tekstu alternatywnego.

## Ograniczenia przesyłania {/* #upload-restrictions */}
:::note
Pliki o nazwach `.htaccess`, `web.config`, `lighttpd.conf` lub `nginx.conf` oraz nazwy zaczynające się kropką są odrzucane ze względów bezpieczeństwa.
:::

:::note
Pliki bez rozszerzenia i pliki z rozszerzeniem spoza listy dozwolonych rozszerzeń są odrzucane z komunikatem, który podaje dozwolone rozszerzenia.
:::

:::note
Rozmiar przesyłania jest ograniczony limitem przesyłania serwera i skonfigurowanym maksymalnym rozmiarem pliku. Większy plik jest odrzucany z komunikatem, który podaje maksymalny dozwolony rozmiar.
:::

:::warning
Jeśli w folderze docelowym istnieje plik o tej samej nazwie, a **Replace eponymous files** jest wyłączone, przesłanie jest odrzucane z komunikatem, który podaje istniejący plik.
:::

## Następne kroki {/* #next-steps */}
- Organizuj pliki i foldery: [Centrum plików](01-file-center.md).
- Prześlij wiele plików naraz: [Przesyłanie wielu plików](03-multiple-upload.md).
- Użyj obrazów w artykule: [Obrazy](../content-parts/09-images.md).
- Zdefiniuj kategorie słów kluczowych: [Kategorie plików](../../administrator/file-categories/01-file-categories.md).
- Ukryj pliki przed anonimowymi odwiedzającymi: [Ochrona treści za pomocą logowania w frontendzie](../protect-content/01-protect-content.md).
