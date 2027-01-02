---
title: Konfiguracja i środowisko
description: "Poznaj, gdzie phpwcms przechowuje konfigurację, które pliki tworzy kreator instalacji i które ustawienia środowiska mają znaczenie dla stabilnej witryny."
sidebar_position: 3
---

# Konfiguracja i środowisko

Większość ustawień phpwcms edytuje się w backendzie w **System → Konfiguracja**. Kilka rzeczy znajduje się jednak w plikach: wygenerowany plik konfiguracji, ustawienia szablonów należące do instalacji, prywatny katalog przechowywania i reguły serwera WWW. Ta strona wyjaśnia, jak te elementy do siebie pasują.

## Co będziesz robić {/* #what-you-will-do */}
- Zrozumiesz, które pliki konfiguracji istnieją i które z nich należą do ciebie.
- Dowiesz się, co zawiera prywatny katalog przechowywania.
- Sprawdzisz środowisko serwera i reguły, które je chronią.
- Znajdziesz ustawienia istniejące tylko w `conf.inc.php`.

## Gdzie znajduje się konfiguracja {/* #where-configuration-lives */}
| Miejsce | Co się tam znajduje | Kto to zmienia |
| --- | --- | --- |
| **System → Konfiguracja** | Codzienne ustawienia: wartości witryny, ścieżki, pamięć podręczna, obrazy, e-mail, SEO i domyślne edytora | Administratorzy w backendzie |
| `include/config/conf.inc.php` | Kompletna konfiguracja wygenerowana przez kreator instalacji. Zawiera każdą wartość z backendu i dodatkowe przełączniki bez pola w backendzie | Kreator instalacji, potem ręczne edycje w razie potrzeby |
| `include/config/dist.conf.inc.php` | Dostarczony szablon konfiguracji; dokumentuje każdy klucz i wartość domyślną | Tylko wydania phpwcms |
| `include/config/conf.template_default.inc.php` | Klasy, znaczniki i formaty dat używane przez szablony | Kopia instalacji; edytuj przy zmianie znaczników w całej witrynie |
| `include/config/conf.indexpage.inc.php` | Czytelna kopia ustawień strony startowej | Przepisywany przez backend; nigdy nie edytuj ręcznie |
| `include/config/feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php`, `iptc.inc.php` | Nazwy kanałów, własne adresy URL mapy witryny i domyślne ustawienia IPTC | Edytuj na miejscu |
| Prywatne przechowywanie (`storage_path`) | Pliki tymczasowe, pamięć podręczna, logi, kopie zapasowe i przesłane pliki formularzy | phpwcms w czasie działania |

Kreator instalacji zapisuje `conf.inc.php` i zasiewa pliki instalacji z ich szablonów `dist.*`. Aktualizator nigdy nie nadpisuje `conf.inc.php` ani plików należących do instalacji w `include/config/`. Plik, który tam usuniesz, nie jest odtwarzany przez aktualizacje.

:::tip
Traktuj `include/config/conf.inc.php` jak dane witryny: rób jego kopię zapasową przy każdej aktualizacji i trzymaj go poza kontrolą wersji, gdy zawiera hasła do bazy danych.
:::

## Pliki konfiguracji należące do instalacji {/* #installation-owned-configuration-files */}
Te pliki są raz zasiewane przez kreator instalacji z szablonów `dist.*` dostarczonych obok nich. Istniejące kopie nigdy nie są nadpisywane, a aktualizacje ich nie ruszają.

- `conf.indexpage.inc.php` — lustro ustawień strony startowej. Gdy poziom indeksu istnieje w bazie danych, backend jest źródłem prawdy i przepisuje ten plik przy każdym zapisie.
- `conf.template_default.inc.php` — domyślne ustawienia szablonów, takie jak klasy body, znaczniki obrazów i formaty dat. Należy do instalacji i przetrwa aktualizacje.
- `feeds.ini.php` — konfiguracja kanałów.
- `sitemap.custom.ini` i `sitemap.custom.php` — własne adresy URL i wpisy dla mapy witryny XML.

`iptc.inc.php` jest opcjonalny i nie jest tworzony przez kreator. Skopiuj `include/config/dist.iptc.inc.php` do `include/config/iptc.inc.php` samodzielnie, gdy potrzebujesz domyślnych metadanych IPTC; środowisko uruchomieniowe wczytuje tylko dokładnie tę nazwę.

Aby zmienić domyślne ustawienia szablonów dla pojedynczego układu lub poziomu struktury, nie edytuj pliku globalnego. Użyj zamiast tego pliku nadpisującego. Katalog witryny `template/inc_settings/template_default/` jest przeszukiwany przed ustawieniami zestawu szablonów, a ustawienia poszczególnych poziomów wybiera się w polu **Ustawienia** poziomu. Zobacz [Domyślne ustawienia szablonów](../integrator/templates/04-template-defaults.md), aby poznać kolejność ładowania, klucze i tablicę `settings`.

## Prywatne przechowywanie {/* #private-storage */}
Prywatny katalog przechowywania znajduje się poza głównym katalogiem dokumentów. Jego domyślna lokalizacja to `../phpwcms-storage` obok katalogu web; kreator tworzy to drzewo z restrykcyjnymi uprawnieniami, a dostarczone reguły serwera blokują dostęp z sieci.

| Folder | Do czego służy |
| --- | --- |
| `tmp/` | Pliki tymczasowe, pliki tymczasowe mPDF i znaczniki rewizji, takie jak `r565.checked.tmp` |
| `cache/` | Buforowane dane, takie jak plik mapy witryny XML |
| `log/` | Pliki logów, w tym `phpwcms_db_error.log`, gdy włączone jest rejestrowanie bazy danych |
| `backup/` | Zrzuty bazy danych i kopie plików tworzone przez wbudowany aktualizator |
| `form/` | Pliki przesłane przez formularze, udostępniane tylko przez podpisane łącza |

Zmień lokalizację w **System → Konfiguracja** w grupie **Ścieżki** albo w `$phpwcms['storage_path']`. Katalog musi pozostać poza głównym katalogiem dokumentów i być zapisywalny przez użytkownika PHP. Nigdy nie wskazuj go do `content/`.

:::warning
Stare instrukcje phpwcms 1.x wspominają `content/tmp`, `content/log` i `content/cache`. Te ścieżki należą do układu 1.x. W 2.x wszystko to znajduje się w prywatnym katalogu przechowywania.
:::

## Podstawy środowiska serwera {/* #server-environment-basics */}
- **PHP 8.5 lub nowszy** jest wymagane. Starsze wersje nie są obsługiwane przez linię 2.x.
- **Baza danych:** MySQL 5.5+ lub MariaDB 10.4+ z bazą danych `utf8mb4`. Kreator tworzy brakującą bazę i ustawia porównywanie znaków na `utf8mb4_unicode_ci`.
- **Silnik obrazów:** Zalecany jest Imagick. ImageMagick, GraphicsMagick, GD2 i NetPBM działają jako alternatywy. Wybierz silnik w **System → Konfiguracja** w grupie **Obrazy i multimedia**; zmiana wymaga opróżnienia pamięci podręcznej obrazów.
- **Limit pamięci:** Zmiana rozmiaru w GD2 potrzebuje kilku bajtów na piksel. Dla dużych przesyłanych plików zwiększ `memory_limit` albo przełącz na Imagick. Przełącznik `gd_memcheck_off` pomija wstępne sprawdzanie pamięci; używaj go tylko wtedy, gdy wiesz, że serwer ma wystarczająco dużo pamięci.
- **Sesje:** Używana jest własna obsługa sesji PHP. Sesje frontendu są wyłączone, chyba że używane jest logowanie frontendu.
- **HTTPS:** Obsługuj backend przez HTTPS i utrzymuj spójny schemat adresu URL witryny. Mieszane schematy psują działania backendu błędem CSRF.

## Konfiguracja serwera WWW {/* #web-server-configuration */}
Pakiet zawiera pasujące zestawy reguł dla Apache (`_.htaccess`), Nginx (`nginx.conf`) i IIS (`web.config`). Spełniają trzy zadania:

1. Przepisują przyjazne adresy URL do phpwcms.
2. Blokują bezpośredni dostęp do wnętrza `include/`, plików konfiguracji, plików z kropką, prywatnych folderów szablonów (`tmpl/`, `custom/`, `module/`) i folderu prywatnego przechowywania.
3. Odmawiają wykonywania PHP w `content/`, `upload/`, `filearchive/`, `picture/` i `template/`, zachowując dostępność celowych punktów końcowych przeglądarki, takich jak skrypty działań backendu i usługa zmieniania rozmiaru obrazów.

Zachowaj wykluczenia prawdziwych katalogów (`include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/`) w swoich regułach przepisywania. Bez nich przepisane adresy URL psują działania backendu i zasoby.

Dla Nginx dostosuj blok serwera z `nginx.conf`; równoważne reguły Apache znajdują się w `.htaccess`.

## Ustawienia istniejące tylko w `conf.inc.php` {/* #settings-that-live-only-in-confincphp */}
Wiele przełączników nie ma pola w backendzie. Edytuj je w `include/config/conf.inc.php`; komentarze w `include/config/dist.conf.inc.php` opisują każdy klucz i wartość domyślną. Najbardziej przydatne:

| Ustawienie | Przeznaczenie |
| --- | --- |
| `site` | Adres URL witryny. Pozostaw puste, aby wykryć go z żądania; ustaw dla proxy lub kanonicznych adresów URL. |
| `root` | Nazwa podkatalogu, gdy phpwcms nie jest zainstalowany w głównym katalogu dokumentów. |
| `storage_path` | Lokalizacja prywatnego katalogu przechowywania. |
| `trusted_hosts`, `trusted_proxies` | Kanoniczne nazwy hostów i zakresy CIDR proxy lub CDN, których przekazywane nagłówki mogą być zaufane. |
| `login.php` | Nazwa skryptu logowania do backendu. Zmiana nazwy wymaga pasujących reguł serwera. |
| `set_article_active`, `set_category_active`, `set_news_active` | `0` tworzy nowe artykuły, poziomy lub wpisy aktualności najpierw jako ukryte, co zwiększa bezpieczeństwo tworzenia szkiców. |
| `frontend_edit` | `1` dodaje bezpośrednie łącza edycji backendu dla zalogowanych użytkowników. |
| `render_device` | `1` włącza warunki urządzenia, takie jak `<!--if:mobile-->…<!--/if-->` w szablonach. |
| `js_in_body` | `1` przenosi tagi script tuż przed `</body>`. |
| `preserve_image_name` | Zachowuje oryginalną nazwę pliku dla przeskalowanych plików obrazów. |
| `responsive` | `1` zachowuje obrazy w żądanej szerokości zamiast ograniczać je do szerokości kolumny treści. |
| `reserved_alias`, `force301_id2alias`, `force301_2struct`, `canonical_off` | Ochrona aliasów, przekierowania kanoniczne i zachowanie tagu kanonicznego. Zobacz [Ustawienia SEO](../administrator/seo-settings/01-seo-settings.md). |
| `log_404error`, `db_errorlog` | Rejestrują trafienia 404 dla edytora przekierowań oraz zapytania do bazy danych i błędy w prywatnym folderze logów. Wyłącz oba po diagnozie. |
| `parse_html_mode` | Kontroluje, kiedy uruchamia się warstwa znaczników tekstu i własne pary zastępujące: `before` (domyślnie), `after` lub `before+after`. |
| `enable_GDPR` | Anonimizuje zapisane adresy IP i obsługuje zarządzanie zgodami. Włączone domyślnie. |
| `SMTP_*` | Transport poczty, łącznie z OAuth2 dla Microsoft 365 i Google. Preferuj grupę **E-mail** w **System → Konfiguracja**; zobacz [Porady i rozwiązywanie problemów dla administratorów](../tips/administrator-tips.md). |

### Tryb edycji we frontendzie {/* #frontend-edit-mode */}
Przy `frontend_edit = 1` w `conf.inc.php` phpwcms dodaje małe łącza edycji we frontendzie, gdy użytkownik backendu jest zalogowany w tej samej przeglądarce. Łącze przenosi token CSRF i otwiera pasującą stronę backendu w nowym oknie (`target="backend"`).

- Administratorzy (tryb 2) otrzymują łącza do artykułu, jego podsumowania, poziomu struktury, każdej części treści, wpisów aktualności i części treści modułów.
- Redaktorzy (tryb 1) otrzymują te same typy łączy, ale łącza części treści i modułów pojawiają się tylko dla artykułów, których są właścicielami.
- Anonimowi odwiedzający i przeglądarki bez sesji backendu nie widzą łączy edycji, nawet gdy przełącznik jest włączony.

Łącza używają klas `fe-link fe-<type>` i wczytują do strony `frontend_edit.css` oraz arkusz stylów FontAwesome. Wyłącz przełącznik na stronach produkcyjnych, gdy redaktorzy nie potrzebują łączy.

:::caution
Nie włączaj `enable_deprecated`, `allow_cntPHP_rt` ani `enable_inline_php` lekkomyślnie. Przestarzałe tagi to usunięte funkcje, a wbudowany PHP przyznaje pełne wykonywanie PHP każdemu, kto może edytować treść. Zobacz [Przejście z phpwcms 1.x](../tips/migrating-from-1x.md).
:::

## Bezpieczna edycja `conf.inc.php` {/* #editing-confincphp-safely */}
1. Pobierz kopię pliku przed zmianą.
2. Zapisz jako zwykły UTF-8 bez znacznika kolejności bajtów (BOM). Plik musi zaczynać się od `<?php`; przed nim żadna pusta linia ani białe znaki.
3. Utrzymuj poprawną składnię PHP; błąd składni powoduje pustą stronę. Tymczasowo włącz wyświetlanie błędów tylko podczas diagnozowania: zobacz [Rozwiązywanie problemów](../tips/troubleshooting.md).
4. Prześlij plik i odśwież backend lub frontend.
5. Usuń później tymczasowe linie debugowania i trzymaj kopię zapasową z danymi witryny, a nie w katalogu głównym web.

:::note
Większość ustawień można zmienić w backendzie. Najpierw użyj **System → Konfiguracja** i edytuj plik tylko dla kluczy bez pola. Zmiany z backendu są też zapisywane w `conf.inc.php`, więc przed ręczną edycją pliku aktualizuj kopię zapasową.
:::

## Czego się nauczyłeś {/* #what-you-learned */}
- Które pliki konfiguracji istnieją, kto je zapisuje i które przetrwają aktualizacje.
- Co zawiera prywatny katalog przechowywania i gdzie się znajduje.
- Które wymagania serwera mają znaczenie i które reguły chronią instalację.
- Które ustawienia nadal wymagają edycji `conf.inc.php`.

## Następne kroki {/* #next-steps */}
- [Struktura katalogów](08-directory-structure.md) — pełny układ plików instalacji.
- [Panel administracyjny](../administrator/admin-panel/01-admin-panel.md) — grupy konfiguracji w backendzie.
- [Logowanie do backendu](02-login.md) — pierwsze logowanie po instalacji.
