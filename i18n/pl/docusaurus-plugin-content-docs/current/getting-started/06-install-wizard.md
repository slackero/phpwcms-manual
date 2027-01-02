---
title: Przewodnik po kreatorze instalacji
description: "Przejdź przez kreator instalacji phpwcms strona po stronie, od licencji i sprawdzenia systemu do gotowej konfiguracji."
sidebar_position: 2
---

# Przewodnik po kreatorze instalacji

Kreator instalacji instaluje phpwcms w przeglądarce. Sprawdza środowisko serwera, tworzy tabele bazy danych, zakłada konto administratora i zapisuje plik konfiguracji. Ta strona prowadzi przez wszystkie osiem stron ze zrzutami ekranu.

## Co będziesz robić {/* #what-you-will-do */}
1. Zaakceptuj licencję i przejrzyj sprawdzenie środowiska.
2. Wybierz edycję i wpisz połączenie z bazą danych.
3. Utwórz konto administratora i skonfiguruj adres URL witryny oraz e-mail.
4. Potwierdź ścieżki, ustawienia domyślne treści i zestawy szablonów.
5. Zakończ sprawdzeniem uprawnień i usuń katalog `setup`.

## Zanim zaczniesz {/* #before-you-start */}
- Pliki phpwcms są przesłane, a konfiguracja serwera WWW jest gotowa. Zobacz [Instalacja phpwcms](01-install.md).
- Masz host bazy danych, nazwę bazy, użytkownika i hasło.
- Użytkownik bazy danych może tworzyć tabele, a sama baza danych może zostać utworzona przez kreator, gdy jej brak.
- Strony są dostępne przez HTTPS. Pasek postępu na górze pokazuje osiem kroków i wyróżnia bieżący.

## 1. Licencja {/* #1-license */}
Otwórz `https://<your-site>/setup/index.php`. Pierwsza strona pokazuje GNU General Public License. Przewiń pole licencji do końca; dopiero wtedy pole wyboru staje się aktywne.

1. Przewiń tekst licencji do dołu.
2. Zaznacz **I have read and accept the GNU General Public License**.
3. Kliknij **I Agree & Continue**.

![Strona licencji z zaznaczonym polem GPL i przyciskiem kontynuacji](/img/manual/install/01-license.webp)

:::note
phpwcms odmawia uruchomienia kreatora, gdy istnieje `include/config/conf.inc.php`. Instalacja jest wtedy zgłaszana jako zablokowana na tej stronie. Usuń plik, aby ponownie uruchomić konfigurację, albo przejdź do strony logowania.
:::

## 2. Sprawdzenie systemu {/* #2-system-check */}
Kreator bada serwer i pokazuje zielone plakietki dla każdego znalezionego wymagania. Sprawdza serwer WWW, wersję PHP (8.5 lub nowsza), rozszerzenie i sterownik klienta MySQLi oraz bibliotekę sodium.

![Podstawowe sprawdzenia środowiska z zielonymi plakietkami statusu](/img/manual/install/02-system-check.webp)

Pod podstawowymi sprawdzeniami kreator wymienia narzędzia przetwarzania obrazów i ich obsługiwane formaty. Dla miniatur wymagany jest co najmniej jeden silnik. Imagick, wiersz poleceń ImageMagick, GraphicsMagick, GD i NetPBM są wykrywane osobno.

![Wykryte narzędzia obrazów i ich obsługiwane formaty](/img/manual/install/02b-system-check-tools.webp)

Przejrzyj pozostałe zalecenia: rozszerzenia PHP, takie jak curl, mbstring, intl, openssl, zip i fileinfo, oraz limit pamięci i rozmiary przesyłania. Ostrzeżenia nie blokują instalacji. Kreator zatrzymuje się tylko wtedy, gdy `setup/setup.conf.inc.php` nie jest zapisywalny; postępuj zgodnie ze wskazówką na stronie, aby naprawić uprawnienia.

Kliknij **Continue**.

## 3. Edycja {/* #3-edition */}
Wybierz edycję:

- **Standard Edition** — darmowa edycja GPL. Pozostaw klucz licencyjny pusty. To normalny wybór.
- **Whitelabel Edition** — wpisz otrzymany podpisany klucz licencyjny whitelabel. Kreator weryfikuje klucz i pokazuje licencjobiorcę, domenę i datę wygaśnięcia.

Kliknij **Start Setup**.

![Wybór edycji ze Standard Edition i opcjonalnym polem klucza whitelabel](/img/manual/install/03-edition.webp)

## 4. Baza danych {/* #4-database */}
Wpisz dane połączenia z bazą danych. Kreator zostawia stronę otwartą i odsłania następną sekcję po każdym **Save & Continue**.

| Pole | Co wpisać |
| --- | --- |
| **Host & Port** | Host i port serwera bazy danych; lokalne serwery zwykle używają `localhost` i `3306`. |
| **DB Username** | Użytkownik bazy danych. |
| **DB Password** | Hasło tego użytkownika. |
| **Database Name** | Nazwa bazy danych. Jest tworzona automatycznie, gdy nie istnieje. |
| **Table Prefix** | Prefiks wszystkich tabel phpwcms; domyślny `phpwcms` jest w porządku. |
| **Persistent Connection** | Pozostaw wyłączone, chyba że twój dostawca hostingu zaleca trwałe połączenia MySQL. |

![Wypełniony formularz połączenia z bazą danych](/img/manual/install/04-database.webp)

1. Wpisz dane połączenia i kliknij **Save & Continue**. Kreator łączy się i pokazuje wykrytą wersję MySQL lub MariaDB.
2. W **Language & Charset Settings** wybierz domyślny język frontendu i zaznacz wszystkie języki, które witryna ma obsługiwać. Porównywanie znaków jest ustawione na `utf8mb4_unicode_ci`; nowe instalacje zawsze używają UTF-8 z `utf8mb4`. Kliknij **Save & Continue**.

![Ustawienia języka i zestawu znaków z angielskim jako językiem domyślnym](/img/manual/install/05-database-language.webp)

3. W **Database Schema Initialization** pozostaw zaznaczone **Create initial phpwcms database tables** i kliknij **Save & Continue**. Kreator raportuje pomyślne utworzenie tabel.

Teraz pojawia się sekcja **Superuser Administrator Settings**. Utwórz konto administratora backendu:

| Pole | Co wpisać |
| --- | --- |
| **Admin Full Name** | Wyświetlana nazwa, na przykład `Webmaster`. |
| **Admin Username** | Nazwa logowania. |
| **Password**, **Repeat Password** | Silne hasło; oba muszą się zgadzać. |
| **Admin Email** | Adres, który otrzymuje pocztę systemową i łącza odzyskiwania hasła. |

![Utworzone tabele i formularz konta administratora](/img/manual/install/06-admin-account.webp)

4. Wypełnij konto i kliknij **Save & Continue**. Kreator potwierdza zapis administratora i zmienia przycisk na **Continue to Step 3**.
5. Kliknij **Continue to Step 3**.

:::tip
Zapamiętaj nazwę bazy danych i prefiks tabel. Oba są potrzebne tylko przy przywracaniu kopii zapasowej lub późniejszej edycji tabel.
:::

## 5. Adres URL witryny i e-mail {/* #5-site-url-and-email */}
Kreator wykrywa adres URL witryny i strefę czasową. Zaakceptuj wykryte wartości, chyba że witryna działa za proxy lub używa kanonicznego publicznego adresu URL; wtedy wpisz publiczny adres URL.

| Pole | Co wpisać |
| --- | --- |
| **Site Basis URL** | Publiczny adres witryny. Pozostaw puste, aby użyć wykrytego adresu URL. |
| **PHP Timezone** | Strefa czasowa serwera dla dat i czasów. |
| **From / Reply-To Email** | Adres nadawcy poczty systemowej; użyj adresu z twojej domeny. |
| **From / Reply-To Name** | Nazwa nadawcy. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** lub `UNIX sendmail`. SMTP to niezawodny wybór dla większości hostów. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Pokazywane, gdy wybrano SMTP. Włącz **Use SMTP Authentication**, gdy serwer wymaga logowania. |

Kliknij **Save & Continue**.

![Ustawienia adresu URL witryny, strefy czasowej i transportu poczty](/img/manual/install/07-site-email.webp)

:::note
Większość problemów z pocztą wynika z transportu poczty. Jeśli nie masz pewności, pozostaw wybrane `PHP mail()` i przełącz na SMTP później w **System → Konfiguracja** w grupie **E-mail**. Strona konfiguracji ma działanie **Wyślij testowy e-mail**.
:::

## 6. Ścieżki wewnętrzne i przechowywanie {/* #6-internal-paths-and-storage */}
Nazwy ścieżek są wstępnie wypełnione i wymagają zmiany tylko dla nietypowych serwerów lub instalacji w podkatalogu. Wartości ścieżek nie mogą zaczynać się ani kończyć ukośnikiem.

| Pole | Domyślne | Przeznaczenie |
| --- | --- | --- |
| **Document Root** | Wykryta ścieżka serwera | Ścieżka serwera głównego katalogu dokumentów. |
| **phpwcms Subdirectory** | puste | Nazwa folderu instalacji, gdy phpwcms nie jest w głównym katalogu dokumentów. |
| **File Archive Directory** | `filearchive` | Prywatne przechowywanie plików. |
| **Template Directory** | `template` | Szablony witryny. |
| **FTP Upload Directory** | `upload` | Obszar przesyłania przez FTP. |
| **Private Storage Directory** | `../phpwcms-storage` | Folder poza głównym katalogiem dokumentów dla plików tymczasowych, pamięci podręcznej, logów, kopii zapasowych i przesłanych plików formularzy. |
| **CDN Image URL** | puste | Opcjonalna domena CDN dla renderowanych obrazów. |

![Ścieżki wewnętrzne i ustawienia prywatnego przechowywania](/img/manual/install/08-paths.webp)

Kliknij **Save & Continue**. Kreator tworzy drzewo prywatnego przechowywania, gdy go brak, i zatrzymuje się, gdy katalogu nie można utworzyć albo nie jest zapisywalny.

## 7. Domyślne ustawienia treści i mediów {/* #7-content-and-media-defaults */}
Ustaw podstawowe limity i wybierz zestawy szablonów:

| Pole | Znaczenie |
| --- | --- |
| **Max File Upload Size** | Maksymalny rozmiar przesyłania w bajtach. |
| **Content Column Width** | Szerokość podstawowa kolumny treści w pikselach. |
| **Thumbnail Dimensions** | Rozmiar miniatur listy. |
| **Preview Dimensions** | Rozmiar obrazów podglądu i okienek popup. |
| **Session Timeout** | Czas życia sesji backendu w sekundach. |
| **Template Sets & Page Layouts** | Zaznaczone układy stron instalowane jako szablony układu; każdy nowoczesny zestaw oferuje **Full width**, **Left sidebar** i **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Opcjonalne; pobiera dodatek mPDF z pasującego wydania na GitHubie i włącza wyjście PDF. Nieudane pobieranie nie zatrzymuje instalacji. |
| **Graphics Engine** | Silnik obrazów używany do miniatur. Lista oznacza zainstalowane i zalecane silniki. |
| **CLI Library Path** | Katalog plików binarnych ImageMagick lub GraphicsMagick, gdy wybrano silnik wiersza poleceń. |
| **JPEG Quality**, **WebP Quality** | Jakość wyjścia od 25 do 100. |
| **Sharpen Level** | Siła wyostrzania dla silników ImageMagick i GraphicsMagick. |

![Limity treści i wybór zestawu szablonów](/img/manual/install/09-media-defaults.webp)

Wszystkie trzy układy **Bootstrap 5** są domyślnie zaznaczone. Pierwszy wybrany układ staje się szablonem domyślnym. Układy z innych zestawów szablonów możesz zainstalować później, wybierając zestaw w szablonie układu; wybór w instalatorze tylko zasiewa szablony układu.

![Pozostałe zestawy szablonów, opcja eksportu PDF i ustawienia silnika grafiki](/img/manual/install/09b-media-template-sets.webp)

Kliknij **Save & Continue**.

## 8. Finalizacja i sprawdzenie uprawnień {/* #8-finalization-and-permissions-check */}
Ostatnia strona sprawdza katalogi publiczne i drzewo prywatnego przechowywania i pokazuje zieloną plakietkę **Writable (OK)** dla każdego z nich. Kliknij dalej, aby sfinalizować. Kreator zapisuje `include/config/conf.inc.php`, zasiewa pliki konfiguracji instalacji z ich szablonów `dist.*` i instaluje wybrane szablony układu.

![Strona finalizacji z zapisywalnymi katalogami i statusem konfiguracji](/img/manual/install/10b-finalize-status.webp)

**Configuration Status** potwierdza, że `conf.inc.php` został zapisany w `include/config/`. Baner **ATTENTION** przypomina o usunięciu lub zabezpieczeniu katalogu `setup`. Użyj **Go to Login**, aby się zalogować.

## Co zapisuje kreator {/* #what-the-wizard-writes */}
| Cel | Zawartość |
| --- | --- |
| `include/config/conf.inc.php` | Kompletna konfiguracja na podstawie twoich danych. Jest zapisywana tylko wtedy, gdy nie istnieje. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Kopie instalacji zasiane z ich szablonów `dist.*`. Istniejące pliki nigdy nie są nadpisywane. |
| `.htaccess` | Tworzony z `_.htaccess`, gdy główny katalog dokumentów nie ma `.htaccess`. |
| `setup/setup.conf.inc.php` | Stan roboczy kreatora; usuwany po finalizacji. |
| `include/vendor-mpdf/` | Opcjonalny dodatek mPDF, gdy wybrany. |
| Baza danych | Początkowe tabele, konto administratora i wybrane szablony układu. |

## Ponowne uruchamianie kreatora {/* #re-running-the-wizard */}
- Stan kreatora znajduje się w `setup/setup.conf.inc.php`, więc możesz przerwać i wznowić kreatora.
- Aby zacząć od nowa na działającym serwerze, usuń `include/config/conf.inc.php`. Istniejące tabele bazy danych są wtedy wykrywane i używane ponownie; kreator ich nie usuwa.
- Gdy przeglądarka nie może zapisać pliku konfiguracji, strona finalizacji oferuje jego pobranie. Umieść go samodzielnie w `include/config/conf.inc.php`. Pobranie pliku blokuje kreatora; usuń linię `$NO_ACCESS = true;` z `setup/setup.conf.inc.php`, aby go ponownie włączyć.

## Czego się nauczyłeś {/* #what-you-learned */}
- Co sprawdza i zapisuje każda strona kreatora.
- Które pola kreatora mają znaczenie dla publicznej witryny: adres URL, strefa czasowa, transport poczty, ścieżka prywatnego przechowywania i zestawy szablonów.
- Które pliki zapisuje kreator i czego nie rusza.
- Jak bezpiecznie ponownie uruchomić kreatora.

## Następne kroki {/* #next-steps */}
- [Konfiguracja i środowisko](07-configuration.md) — pliki konfiguracji, prywatne przechowywanie i podstawy środowiska.
- [Logowanie do backendu](02-login.md) — zaloguj się na nowe konto administratora.
- [Struktura katalogów](08-directory-structure.md) — gdzie znajduje się każdy zainstalowany plik.
