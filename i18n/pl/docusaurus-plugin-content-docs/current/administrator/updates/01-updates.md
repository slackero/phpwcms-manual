---
title: Aktualizacje
description: Sprawdzaj nowe wydania phpwcms, uruchamiaj wbudowaną aktualizację i przywracaj poprzednią wersję ze strony System Update.
sidebar_position: 1
---

# Aktualizacje

Użyj **System → Aktualizacja systemu**, aby sprawdzić nowe wydanie phpwcms i je zastosować. Strona pokazuje zainstalowaną wersję, najnowszą dostępną wersję, informacje o wydaniu, historię aktualizacji i działania przywracania.

![Strona System Update z zainstalowaną i dostępną wersją](/img/manual/pl/updates/01-system-update.webp)

## Przed aktualizacją {/* #before-you-update */}
Przed każdą aktualizacją wykonaj kopię zapasową bazy danych i plików. Obie kopie trzymaj poza serwerem WWW.

1. Wyeksportuj pełny zrzut bazy danych.
2. Skopiuj te pliki w bezpieczne miejsce poza serwerem WWW:
   - plik konfiguracyjny `conf.inc.php`
   - katalog szablonów
   - katalog przechowywania plików
   - katalog pamięci podręcznej obrazów
   - folder tymczasowy prywatnego przechowywania
3. Zapisz listę katalogów bieżącej instalacji, aby udowodnić, co było wcześniej.

Wbudowany aktualizator tworzy własną kopię zapasową w folderze kopii zapasowych prywatnego przechowywania na tym samym serwerze. Ta kopia pomaga w wycofaniu, ale nie chroni przed awarią serwera. Skopiuj ją też poza hosta.

## Sprawdzanie aktualizacji {/* #check-for-an-update */}
1. Otwórz **System → Aktualizacja systemu**.
2. Przeczytaj **Zainstalowana wersja** i **Dostępna wersja**.
3. Kliknij **Sprawdź aktualizacje**, aby ponownie pobrać dane najnowszego wydania.

Strona pobiera informacje o wydaniu z GitHuba przy pierwszej wizycie i zachowuje wynik w sesji. Jeśli pobieranie się nie powiedzie, sprawdź połączenie z internetem i dostępność API GitHuba albo spróbuj później.

## Stosowanie aktualizacji {/* #apply-an-update */}
1. Otwórz **System → Aktualizacja systemu** i potwierdź, że dostępna jest aktualizacja.
2. Przeczytaj informacje o wydaniu.
3. Kliknij **Wykonaj kopię zapasową & zaktualizuj teraz**.
4. Potwierdź okno dialogowe.

Aktualizator wykonuje te kroki:

1. Zrzuca bazę danych do folderu kopii zapasowych.
2. Pobiera pakiet wydania z GitHuba i weryfikuje jego listę plików.
3. Planuje dodane, zmodyfikowane i usunięte pliki. Pomija `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/` i wybrane pliki główne (`.htaccess`, `robots.txt`). Pliki szablonów są częścią wydania i są aktualizowane.
4. Stosuje zmiany plików w trybie konserwacji.
5. Aktualizuje schemat bazy danych.
6. Zapisuje uruchomienie w **Historia aktualizacji**.

Aktualizator wymaga:
- wersji phpwcms wyższej niż 2.0.0
- braku oczekujących lub nieudanych migracji bazy danych
- rozszerzenia PHP `zip`
- zapisywalnego katalogu kopii zapasowych

Gdy migracje oczekują, zaloguj się raz do backendu, aby je uruchomić przed aktualizacją. Instalacje w wersji 2.0.0 lub starszej używają zamiast tego samodzielnego skryptu aktualizacji albo ręcznej aktualizacji z archiwum.

Panel System Update nie ma pola ścieżki prywatnego przechowywania. Zmień `storage_path` w grupie konfiguracji **Ścieżki**, gdy skonfigurowany katalog główny przechowywania nie jest zapisywalny.

## Jak działa system aktualizacji {/* #how-the-update-system-works */}
Każde wydanie phpwcms dołącza dwa archiwa do wydania na GitHubie:

- **pełne archiwum wydania** ze wszystkimi plikami i zależnościami Composera oraz
- **archiwum przyrostowe** o nazwie `phpwcms-<version>-changes-from-<previous>.zip`, zawierające tylko zmienione pliki plus `DELETE-THESE.txt` z listą plików do usunięcia.

Wbudowany aktualizator pobiera pełny pakiet wydania dla wersji docelowej, weryfikuje jego listę plików z podpisanym manifestem i stosuje plan plików. Zmiany w bazie danych są dostarczane jako małe skrypty rewizji (`rNNN`). Oczekujące rewizje uruchamiają się automatycznie przy następnym logowaniu do backendu; dlatego świeża aktualizacja może poprosić o ponowne zalogowanie.

## Aktualizacja starszych instalacji {/* #update-older-installations */}
Instalacje w wersji phpwcms 2.0.0 lub starszej, w tym aktualizacje z gałęzi 1.x, nie mogą używać aktualizatora w aplikacji. Zaktualizuj je za pomocą samodzielnego aktualizatora:

1. Wykonaj kopię zapasową bazy danych i plików opisaną powyżej.
2. Pobierz `setup/upgrade.php` z [repozytorium phpwcms](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) i umieść go obok instalacji albo uruchom z wiersza poleceń.
3. Uruchom skrypt z PHP 8.5, w przeglądarce lub przez CLI. Tworzy własny zrzut bazy danych i kopię plików, stosuje zmiany plików i uruchamia oczekujące rewizje bazy danych.
4. Aktualizacje z phpwcms 1.x nie mają manifestu aktualizacji; skrypt wymaga dla nich opcji `--allow-unverified`.

:::tip
Przy przejściu z 1.x na 2.x najpierw zaktualizuj lokalną kopię, sprawdź wynik i dopiero potem zamień foldery. Szczegółowy przewodnik znajduje się w dokumentacji repozytorium o aktualizacji.
:::

## Ręczna aktualizacja z archiwów wydania {/* #manual-update-with-the-release-archives */}
Gdy serwer nie może połączyć się z GitHubem lub aktualizator jest niedostępny, zaktualizuj ręcznie:

1. Rozpakuj archiwum przyrostowe na instalację albo zastąp pliki instalacji pełnym archiwum wydania, zachowując `include/config/conf.inc.php`, własne foldery treści i własne szablony.
2. Usuń każdy plik wymieniony w `DELETE-THESE.txt`.
3. Zaloguj się do backendu, aby uruchomić oczekujące rewizje bazy danych.

Trzymaj własne szablony w `template/inc_cntpart/`, `template/inc_css/` i `template/inc_settings/` i nigdy nie edytuj na miejscu dostarczonych plików zestawów szablonów ani dostarczonych przykładów. Aktualizator i archiwum przyrostowe zastępują te dostarczone pliki.

## Po aktualizacji {/* #after-an-update */}
1. Zaloguj się ponownie, jeśli aktualizacja zmieniła ciasteczko sesji.
2. Otwórz **System → Kontrola bezpieczeństwa** i uruchom **Napraw bezpieczne ustalenia**. Aktualizacje pomijają `content/`, `upload/`, `filearchive/` i `include/config/`, więc pliki ochronne w tych katalogach nie są odświeżane automatycznie.
3. Sprawdź stronę startową frontendu, logowanie do backendu, centrum plików i przesyłanie obrazu.
4. Opróżnij pamięć podręczną obrazów, jeśli aktualizacja zmieniła obsługę obrazów.
5. Przeczytaj informacje o wydaniu, aby poznać ręczne kroki uzupełniające.

## Problemy z aktualizacją {/* #update-problems */}
- **Aktualizacja się zatrzymała lub błąd 500 po aktualizacji:** nieaktualne znaczniki rewizji w folderze `tmp/` prywatnego przechowywania mogą blokować aktualizację bazy danych. Usuń tam pliki `r*.checked.tmp`, wyloguj się i zaloguj ponownie. Zobacz [Rozwiązywanie problemów](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **Nadpisano plik, który dostosowałeś:** dostosowania należą do twoich własnych plików. Przywróć plik z kopii zapasowej i zapisz go pod nową nazwą; zobacz [Porady dla integratorów](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **Przestarzały tag przestał działać:** przestarzałe tagi to usunięte funkcje i domyślnie pozostają wyłączone. Zastąp je bieżącymi tagami; zobacz [Przejście z phpwcms 1.x](../../tips/migrating-from-1x.md).

## Która wersja PHP dla której linii wydań {/* #which-php-version-for-which-release-line */}
| Linia phpwcms | PHP |
| --- | --- |
| 2.0.x (bieżący rozwój) | 8.5 lub nowszy |
| 1.12.x (stabilna) | 8.2 lub nowszy |
| 1.9.x (starsza) | 7.4 lub nowszy |

Na hostach ze starszym PHP przejdź na linię wydań pasującą do dostępnej wersji PHP. Aktualizacja PHP wymaga wydania phpwcms, które ją obsługuje; nie łat w dostarczonych plikach rdzenia.

## Przywracanie poprzedniej wersji {/* #restore-a-previous-version */}
1. Otwórz **System → Aktualizacja systemu**.
2. Znajdź uruchomienie aktualizacji w **Historia aktualizacji**.
3. Kliknij **Przywróć poprzednią wersję**.
4. Potwierdź okno dialogowe.

Przywracanie jest oferowane dla wierszy z zapisaną kopią zapasową plików. Przywracanie kopiuje pliki z kopii zapasowej z powrotem i oznacza uruchomienie jako wycofane. Przywróć bazę danych z własnej kopii zapasowej, gdy schemat też musi wrócić do poprzedniego stanu.

## Tryb konserwacji {/* #maintenance-mode */}
Podczas zmian plików witryna działa w trybie konserwacji. Flaga wygasa automatycznie po 15 minutach. Po nieudanej aktualizacji flaga pozostaje aktywna, aby zepsuty stan nie był widoczny. Kliknij **Wyczyść tryb konserwacji** po naprawieniu przyczyny.

:::note
- Aktualizacje zachowują konfigurację i pliki należące do instalacji.
- Aktualizator zachowuje `robots.txt`.
- Folder kopii zapasowych zawiera spakowany gzipem zrzut bazy danych, lustro plików i listę zmienionych plików z hashami. Jest chroniony plikiem deny.
- Przed aktualizacją uruchamiane jest sprawdzenie wolnego miejsca na dysku. Uruchomienie zostaje przerwane, gdy wolne jest mniej niż 10 MB.
:::

:::warning
Jeśli aktualizacja zostanie odrzucona z powodu nieprawidłowego podpisu manifestu, nie omijaj sprawdzenia. Zweryfikuj źródło wydania.
:::

:::tip
Po aktualizacji opróżnij folder tymczasowy i folder pamięci podręcznej prywatnego przechowywania oraz opróżnij pamięć podręczną obrazów, gdy zmieniła się obsługa obrazów.
:::

## Zobacz także {/* #see-also */}
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
- [Pamięć podręczna i wydajność](../cache-performance/01-cache-performance.md)
- [Przechowywanie plików](../file-storage/01-file-storage.md)
- [Rozwiązywanie problemów](../../tips/troubleshooting.md)
- [Przejście z phpwcms 1.x](../../tips/migrating-from-1x.md)
