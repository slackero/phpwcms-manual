---
title: Instalacja phpwcms
description: "Przygotuj serwer, prześlij pliki i uruchom kreator instalacji dla świeżej instalacji phpwcms 2.x."
sidebar_position: 1
---

# Instalacja phpwcms

Ta strona przygotowuje świeżą instalację phpwcms 2.x: wymagania serwera, pliki, uprawnienia i ustawienia serwera WWW. Gdy pliki są na miejscu, przejdź do [przewodnika po kreatorze instalacji ze zrzutami ekranu](06-install-wizard.md).

## Co będziesz robić {/* #what-you-will-do */}
1. Sprawdź środowisko serwera.
2. Pobierz i prześlij pliki phpwcms.
3. Skonfiguruj serwer WWW i uprawnienia katalogów.
4. Otwórz kreator instalacji i zakończ instalację.
5. Usuń katalog `setup`.

## Zanim zaczniesz {/* #before-you-start */}
phpwcms 2.x działa tylko na bieżącej infrastrukturze. Przed przesłaniem plików sprawdź to z dostawcą hostingu.

| Obszar | Wymaganie |
| --- | --- |
| Serwer WWW | Apache 2.4, Nginx lub IIS z obsługą PHP |
| PHP | 8.5 lub nowszy |
| Baza danych | MySQL 5.5+ lub MariaDB 10.4+, utworzona baza i użytkownik |
| Przetwarzanie obrazów | Co najmniej jedno z: Imagick, ImageMagick CLI, GraphicsMagick, GD2 lub NetPBM |
| Dysk | Wystarczająca przestrzeń na przesyłane pliki oraz prywatny katalog przechowywania poza katalogiem głównym witryny |
| HTTPS | Zalecane; uruchom kreator instalacji przez bezpośrednie HTTPS |

Wymagane rozszerzenia PHP to `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` i `ctype`; `curl` i `bcmath` są potrzebne dla zewnętrznych API i opcjonalnego eksportu PDF. Kreator instalacji sprawdza je wszystkie za ciebie na swojej drugiej stronie.

:::tip
Użytkownicy Dockera mogą pominąć konfigurację PHP i bazy danych i zamiast tego uruchomić dołączony stos. Zobacz [Uruchamianie dołączonego stosu Docker](#run-the-bundled-docker-stack).
:::

## Uruchamianie dołączonego stosu Docker {/* #run-the-bundled-docker-stack */}
Repozytorium źródłowe phpwcms dostarcza kompletny lokalny stos programistyczny w `docker-compose.yml`. To środowisko programistyczne: nie wystawiaj go w obecnej postaci na produkcję.

1. Sklonuj repozytorium i wejdź do katalogu.
2. Uruchom stos:

   ```bash
   docker compose up -d
   ```

3. Otwórz kreator instalacji pod adresem `http://localhost:8080/setup/index.php`.
4. W kroku bazy danych wpisz host `db`, port `3306`, bazę `phpwcms`, użytkownika `phpwcms`, hasło `phpwcmspassword`.
5. Ukończ kreator i zaloguj się pod adresem `http://localhost:8080/`.

| Usługa | Port na hoście | Przeznaczenie |
| --- | --- | --- |
| `web` | `8080` | phpwcms na Apache z repozytorium zamontowanym przez bind w `/var/www/html` |
| `nginx` | `8082` | Ten sam kod przez nginx i PHP-FPM, do weryfikacji dostarczonych reguł nginx |
| `db` | `3307` | MariaDB 10.11 z domyślnym zestawem znaków `utf8mb4` |
| `phpmyadmin` | `8081` | Interfejs bazy danych; host `db`, port `3306` |
| `mailpit` | `8026` web, `1026` SMTP | Przechwytuje każdy wychodzący e-mail; stos kieruje do niego `mail()` PHP |

Nazwane wolumeny `db_data` i `phpwcms_storage` zachowują bazę danych i prywatny katalog przechowywania. Katalog web to twoja kopia robocza, więc zmiany w kodzie są widoczne od razu. `docker compose down` zatrzymuje stos i zachowuje wolumeny; dodaj `-v`, aby je usunąć i zacząć od czystej instalacji.

:::note
Obrazy Docker dostarczają PHP 8.5 z potrzebnymi rozszerzeniami, Imagick z obsługą PDF/EPS/PS/XPS tylko do odczytu, narzędzia wiersza poleceń do obrazów oraz pocztę kierowaną do Mailpita. Wychodząca poczta trafia więc do interfejsu web Mailpita pod adresem `http://localhost:8026`, a nie do internetu.
:::

:::warning
Te wartości (`rootpassword`, `phpwcmspassword`, Mailpit bez uwierzytelniania) to domyślne wartości programistyczne. Nigdy nie używaj ich ponownie na serwerze dostępnym z internetu.
:::

## Pobieranie i przesyłanie plików {/* #download-and-upload-the-files */}
1. Pobierz archiwum wydania phpwcms 2.x z [wydań phpwcms](https://github.com/slackero/phpwcms/releases). Archiwa wydań dostarczają katalog vendor Composera, więc krok budowania nie jest potrzebny.
2. Rozpakuj archiwum i prześlij całe drzewo katalogów na swoją przestrzeń internetową, do głównego katalogu dokumentów albo do podkatalogu takiego jak `www.example.com/phpwcms/`.
3. Zachowaj nazwy katalogów bez zmian. Nazwy plików rozróżniają wielkość liter na serwerach Linux.

Instalacja z klonu Git zamiast archiwum wydania wymaga jednego dodatkowego kroku. Uruchom `composer install --no-dev --optimize-autoloader` z PHP 8.5 w katalogu klonu przed uruchomieniem kreatora.

Układ pakietu opisuje strona [Struktura katalogów](08-directory-structure.md).

## Konfiguracja serwera WWW {/* #configure-the-web-server */}
phpwcms dostarcza gotowe pliki konfiguracji serwera w katalogu głównym pakietu:

| Serwer | Plik w pakiecie | Użycie |
| --- | --- | --- |
| Apache | `_.htaccess` | Zmień nazwę lub skopiuj jako `.htaccess`. Kreator instalacji tworzy `.htaccess` z tego pliku, gdy żaden nie istnieje. |
| Nginx | `nginx.conf` | Dostosuj reguły dla swojego bloku serwera. |
| IIS | `web.config` | Użyj jako konfiguracji witryny. |

Reguły przepisywania dla przyjaznych adresów URL są częścią tych plików. Jeśli używasz własnego `.htaccess`, zachowaj wykluczenia katalogów dla `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` i `picture/`. Bez nich przepisane adresy URL psują działania backendu i zasoby.

Dostarczone reguły blokują też bezpośredni dostęp do plików konfiguracji, wnętrza `include/`, prywatnych katalogów szablonów i wykonywania PHP w folderach przesyłania. Nie usuwaj ich. Pozostaw reguły na miejscu i dostosuj tylko to, czego potrzebuje twój serwer.

## Ustawianie uprawnień katalogów {/* #set-directory-permissions */}
Użytkownik PHP musi móc zapisywać w tych lokalizacjach. Własność użytkownika serwera WWW jest lepsza niż szeroko otwarte uprawnienia; `chmod 777` nie jest potrzebny.

| Ścieżka | Przeznaczenie |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Publiczne zasoby frontendu i wygenerowane miniatury |
| `filearchive/` | Prywatne przechowywanie plików udostępniane przez pobieranie |
| `upload/` | Obszar przesyłania przez FTP |
| `template/` i `template/template_lang/` | Szablony witryny i tłumaczenia |
| `include/config/` | Kreator zapisuje `conf.inc.php` i pliki konfiguracji instalacji |
| `include/` | Tylko gdy podczas instalacji instalowany jest opcjonalny dodatek PDF |
| `setup/setup.conf.inc.php` | Plik stanu roboczego kreatora |
| Prywatny katalog przechowywania | Domyślnie `../phpwcms-storage` obok głównego katalogu dokumentów; kreator tworzy go z restrykcyjnymi uprawnieniami |

Prywatne przechowywanie znajduje się poza głównym katalogiem dokumentów, aby pliki tymczasowe, pamięci podręczne, logi, kopie zapasowe i przesłane pliki formularzy nigdy nie były udostępniane bezpośrednio. Jeśli katalog nadrzędny głównego katalogu dokumentów nie jest zapisywalny, wpisz bezwzględną ścieżkę prywatnego przechowywania w kroku ścieżek kreatora.

## Uruchamianie kreatora instalacji {/* #run-the-setup-wizard */}
1. Otwórz w przeglądarce `https://<your-site>/setup/index.php`.
2. Jeśli `/setup/` przekierowuje do katalogu głównego witryny, dostarczony `setup/index.html` ma pierwszeństwo przed `setup/index.php` w kolejności indeksu katalogu serwera; otwórz zamiast tego pełną ścieżkę `setup/index.php`.
3. Przejdź osiem stron kreatora. Każdy krok jest opisany ze zrzutami ekranu w [przewodniku po kreatorze instalacji](06-install-wizard.md).
4. Przygotuj dane logowania do bazy danych i hasło administratora. Kreator tworzy bazę danych, gdy nie istnieje, i tworzy początkowe tabele.

![Kreator instalacji phpwcms zaczyna się od kroku licencji](/img/manual/install/01-license.webp)

## Po instalacji {/* #after-installation */}
1. Usuń cały katalog `setup` z serwera albo zablokuj do niego dostęp na poziomie serwera WWW. Ostatnia strona kreatora ci o tym przypomina.
2. Potwierdź, że `include/config/conf.inc.php` nie jest czytelny z przeglądarki. Dostarczone reguły serwera go blokują; otwórz adres URL raz, aby to sprawdzić.
3. Otwórz `https://<your-site>/login.php` i zaloguj się na utworzone konto administratora.
4. Uruchom **System → Kontrola bezpieczeństwa** i napraw wszelkie bezpieczne ustalenia tam oferowane.
5. Przejdź do [Logowanie do backendu](02-login.md) i [Przeglądu backendu](03-backend-tour.md).

:::warning
Nigdy nie pozostawiaj osiągalnego katalogu `setup` na publicznym serwerze. Odwiedzający mógłby ponownie uruchomić instalator na działającej instalacji.
:::

## Czego się nauczyłeś {/* #what-you-learned */}
- Jakiego środowiska potrzebuje instalacja phpwcms 2.x.
- Które pliki i katalogi muszą być zapisywalne, a które części pakietu pozostają nietknięte.
- Gdzie znajduje się prywatny katalog przechowywania i dlaczego jest poza katalogiem głównym witryny.
- Jak uruchomić kreator instalacji i co później posprzątać.

## Następne kroki {/* #next-steps */}
- [Przewodnik po kreatorze instalacji](06-install-wizard.md) — każda strona kreatora ze zrzutami ekranu i wyjaśnieniami pól.
- [Konfiguracja i środowisko](07-configuration.md) — co zapisuje kreator i gdzie znajdują się ustawienia.
- [Aktualizacje](../administrator/updates/01-updates.md) — utrzymuj instalację w aktualnej wersji.
