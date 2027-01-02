---
title: Przechowywanie plików
description: Konfiguruj ścieżki przechowywania plików, limity przesyłania i obsługę plików na stronie Configuration w phpwcms.
sidebar_position: 1
---

# Przechowywanie plików

Wszystkie przesłane pliki są przechowywane w jednym katalogu przechowywania plików na serwerze. Baza danych mapuje każdy plik na jego zapisaną nazwę. Wartości przechowywania plików są ustawieniami konfiguracji. Edytuj je w **System → Konfiguracja** w grupach **Ścieżki**, **Treść**, **Domyślne wartości treści** i **Obrazy i multimedia**.

![Grupa ustawień Paths na stronie Configuration](/img/manual/pl/file-storage/01-paths.webp)

## Ustawienia przechowywania {/* #storage-settings */}
Otwórz **System → Konfiguracja** i rozwiń **Ścieżki**, aby wyświetlić te ustawienia:

| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `root` | puste | Podkatalog dokumentu głównego, gdy witryna działa w podfolderze. Pozostaw puste dla głównego katalogu witryny. |
| `file_path` | `filearchive` | Nazwa katalogu przechowywania plików poniżej głównego katalogu dokumentów. |
| `templates` | `template` | Nazwa katalogu szablonów poniżej głównego katalogu dokumentów. |
| `storage_path` | `../phpwcms-storage` | Prywatny katalog przechowywania poza głównym katalogiem dokumentów. Zawiera kopie zapasowe, pliki tymczasowe, pliki pamięci podręcznej i logi. |
| `ftp_path` | `upload` | Katalog czytany przez sekcję **Wybierz już przesłane pliki** w **Pliki → Przesyłanie wielu plików**. Nie zaczynaj ani nie kończ wartości ukośnikiem. |

Otwórz grupy **Treść**, **Domyślne wartości treści** i **Obrazy i multimedia**, aby zobaczyć ustawienia przesyłania i pobierania:

| Ustawienie | Domyślne | Grupa | Działanie |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Maksymalny rozmiar przesyłania na plik w bajtach (50 MB). |
| `allowed_upload_ext` | długa lista | Content defaults | Rozdzielana przecinkami lista dozwolonych rozszerzeń przesyłanych plików. Przesyłanie z innymi rozszerzeniami jest odrzucane. |
| `multimedia_ext` | lista rozszerzeń audio i wideo | Images & media | Rozszerzenia, które przeglądarka plików traktuje jako wpisy multimedialne. |
| `trash_delete_files` | `false` | Content defaults | Po włączeniu opróżnienie kosza plików usuwa zapisany plik. Po wyłączeniu plik jest przenoszony do folderu usuwania. |
| `sanitize_dlname` | `0` | Content defaults | Przepisuje znaki specjalne w nazwach pobieranych plików, gdy przeglądarka ma z nimi problem. |
| `inline_download` | `1` | Content defaults | Otwiera obsługiwane pliki w przeglądarce zamiast wymuszać pobieranie. Kwalifikują się obrazy, PDF, zwykły tekst, CSV, audio i wideo. Inne typy zawsze są pobierane. |

Zmień wartość i kliknij **Zapisz wartości**. Niektóre wartości znajdują się w `conf.inc.php` na serwerze. Edytuj je tam, gdy ustawienie nie jest pokazane na stronie Configuration.

## Wartości na poziomie serwera {/* #server-level-values */}
Administrator serwera ustawia te wartości bezpośrednio w `conf.inc.php`:

- Wartości połączenia z bazą danych.
- Konto administratora i hasło.
- Ustawienia oznaczone jako chronione w porównaniu konfiguracji.

Nie edytuj chronionych wartości na stronie Configuration. Strona blokuje ich zmiany.

Po zmianie wartości na poziomie serwera poproś swojego dostawcę hostingu lub administratora o potwierdzenie, że użytkownik serwera WWW może zapisywać w katalogach przechowywania.

## Sprawdzanie przesyłania {/* #upload-checks */}
Każde przesyłanie przechodzi po kolei te sprawdzenia:

1. Nazwa pliku jest czyszczona i wykrywane jest rozszerzenie.
2. Rozmiar pliku jest porównywany z `file_maxsize`.
3. Tworzony jest folder docelowy poniżej przechowywania plików.
4. Rozszerzenie jest porównywane z `allowed_upload_ext`.
5. Dla obrazów rzeczywiste dane obrazu muszą odpowiadać obsługiwanemu typowi obrazu.

Limity PHP `upload_max_filesize` i `post_max_size` również ograniczają każde przesyłanie. Efektywny limit to mniejsza z wartości `file_maxsize` i limitów PHP.

## Wybór wcześniej przesłanych plików {/* #select-previously-uploaded-files */}
1. Przesyłaj pliki przez FTP do katalogu `ftp_path`.
2. Otwórz **Pliki → Przesyłanie wielu plików** w backendzie i użyj sekcji **Wybierz już przesłane pliki**.
3. Wybierz pliki do zaimportowania.
4. Wybierz docelowy folder plików.
5. Wyślij formularz.

Każdy zaimportowany plik otrzymuje zapisaną nazwę i wpis w bazie danych. Każdy zaimportowany plik nadal przechodzi sprawdzanie przesyłania.

## Układ przechowywania plików {/* #file-storage-layout */}
| Wpis | Znaczenie |
| --- | --- |
| Zapisane pliki | Przesłane oryginały pod zapisanymi nazwami. |
| `can_be_deleted/` | Folder usuwania dla plików przeniesionych przez **Skasuj usunięte pliki**. Nigdy nie jest opróżniany automatycznie. Usuwaj jego zawartość ręcznie. |
| Obraz zastępczy | Pokazywany, gdy brakuje przywoływanego obrazu. |
| Obraz pamięci | Pokazywany, gdy pamięć PHP jest zbyt niska, aby zmienić rozmiar obrazu. |

Pobieranie odbywa się przez skrypt pobierania phpwcms z obsługą zakresów i nagłówków ETag. Bezpośrednie łącza do plików w katalogu przechowywania nie są zamierzoną ścieżką.

:::note
- Nie ma limitu przestrzeni przechowywania. Jedyne limity to `file_maxsize` na plik i miejsce na dysku hosta.
- Folder usuwania nie jest usuwany przez aktualizacje. Od czasu do czasu sprawdzaj jego zawartość i usuwaj stare pliki ręcznie.
:::

:::tip
- Po zmianie `trash_delete_files` uruchom **System → Skasuj usunięte pliki**, aby przetworzyć pliki już oznaczone jako usunięte.
- Opróżnij pamięć podręczną obrazów po zmianie ustawień obrazów. Zobacz [Przetwarzanie obrazów](../image-processing/01-image-processing.md).
:::

## Zobacz także {/* #see-also */}
- [Przetwarzanie obrazów](../image-processing/01-image-processing.md)
- [Pamięć podręczna i wydajność](../cache-performance/01-cache-performance.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
