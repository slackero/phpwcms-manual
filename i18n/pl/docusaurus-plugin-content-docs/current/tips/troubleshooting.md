---
title: Rozwiązywanie problemów
description: "Diagnozuj najczęstsze problemy phpwcms 2.x: puste strony, błędy headers already sent, błędy pamięci, nieudane aktualizacje, brakujące obrazy, pętle logowania i znikające artykuły."
sidebar_position: 5
---

# Rozwiązywanie problemów

Większość problemów phpwcms ma niewielki zestaw przyczyn. Ta strona zbiera powtarzające się przypadki z forum pomocy i pokazuje, jak je zdiagnozować za pomocą ścieżek i narzędzi phpwcms 2.x.

## Pusta strona frontendu lub backendu {/* #blank-frontend-or-backend-page */}
Przejdź przez te kontrole w kolejności:

1. **Placeholder `index.html` w katalogu głównym dokumentów.** Serwery WWW ładują `index.html` przed `index.php`. Usuń `index.html` dostarczony przez hosta w katalogu głównym witryny i odśwież stronę.
2. **Wersja PHP.** phpwcms 2.x wymaga PHP 8.5 lub nowszego. Sprawdź wersję PHP serwowaną przez hosta.
3. **Wyświetlanie błędów PHP.** Błąd krytyczny PHP z ukrytym wyświetlaniem daje białą stronę. Włącz tymczasowo wyświetlanie błędów, dodając te linie na końcu `include/config/conf.inc.php`:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Odśwież stronę, zanotuj błąd i usuń linie po zakończeniu. Dziennik błędów PHP serwera działa w ten sam sposób i pozostaje aktywny.

4. **Błąd składni konfiguracji.** Brakujący średnik lub cudzysłów w `include/config/conf.inc.php` daje pustą stronę. Porównaj z kopią zapasową lub przywróć ją.
5. **Brakujące pliki.** Jeśli backend się ładuje, ale frontend jest pusty, sprawdź, czy szablon layoutu przypisany do strony startowej istnieje i czy katalog wybranego zestawu szablonów jest obecny.

## „Headers already sent” lub uszkodzone przekierowania {/* #headers-already-sent-or-broken-redirects */}
`Cannot modify header information – headers already sent` oznacza, że dane wyjściowe pojawiły się, zanim phpwcms mógł wysłać nagłówki.

- Sprawdź pliki, które ostatnio edytowałeś: `include/config/conf.inc.php`, pliki nadpisujące szablony, skrypty w `template/inc_script/frontend_init/` i `frontend_render/`.
- Zapisuj pliki PHP jako zwykły UTF-8 bez BOM. BOM przed `<?php` liczy się jako dane wyjściowe.
- Brak pustych linii ani spacji przed `<?php` lub po zamykającym `?>`.
- Własne skrypty nie mogą wypisywać ani używać `echo`; zamiast tego edytują `$content['all']`.

## Brak pamięci podczas zmiany rozmiaru obrazów {/* #out-of-memory-while-resizing-images */}
Komunikat zwykle pojawia się, gdy GD2 zmienia rozmiar dużego obrazu źródłowego.

1. Zwiększ `memory_limit` PHP na serwerze lub w panelu hostingu.
2. Preferuj silnik Imagick w **System → Konfiguracja** w grupie **Obrazy i multimedia**.
3. Wyczyść bufor obrazów po zmianie silnika.
4. Ustaw `gd_memcheck_off` tylko wtedy, gdy wiesz, że serwer ma wystarczająco pamięci; pomija on wstępną kontrolę pamięci phpwcms przed zmianą rozmiaru.

## Akcje backendu kończą się cicho niepowodzeniem, logowanie przekierowuje z powrotem na frontend {/* #backend-actions-fail-silently-login-redirects-back-to-the-frontend */}
Błędy bazy danych są domyślnie ukrywane przed frontendem.

1. Ustaw `$phpwcms['db_errorlog'] = true;` w `include/config/conf.inc.php`.
2. Odtwórz problem: zaloguj się, zapisz poziom struktury lub usuń użytkownika.
3. Odczytaj plik dziennika `phpwcms_db_error.log` w folderze `log/` prywatnego katalogu przechowywania.
4. Napraw zgłoszony błąd SQL, na przykład brakujący `AUTO_INCREMENT` lub tabelę z niewłaściwym silnikiem, a następnie ponownie wyłącz rejestrowanie.

Sprawdź też, czy prywatny katalog przechowywania jest zapisywalny i czy prefiks tabeli w `conf.inc.php` pasuje do istniejących tabel.

## Aktualizacja nie działa lub backend zwraca błąd 500 po aktualizacji {/* #update-fails-or-the-backend-returns-error-500-after-an-update */}
1. Sprawdź oczekujące rewizje bazy danych. Uruchamiają się przy następnym logowaniu do backendu; wyloguj się całkowicie i zaloguj ponownie.
2. Jeśli logowanie nadal nie działa, usuń nieaktualne pliki znaczników rewizji `r*.checked.tmp` w folderze `tmp/` prywatnego katalogu przechowywania, a następnie zaloguj się ponownie. Znajdują się one w `storage_path`, a nie w `content/tmp`.
3. Włącz `$phpwcms['db_errorlog'] = true;` i odczytaj dziennik w prywatnym folderze `log/`.
4. Nie importuj starego zrzutu bazy danych do nowszej instalacji; schemat już nie pasuje.
5. W przypadku większych problemów użyj przywracania poprzedniej wersji w **System → Aktualizacja systemu** lub przywróć własną kopię zapasową. Zobacz [Aktualizacje](../administrator/updates/01-updates.md).

## Wylogowanie z komunikatem „CSRF check failed” {/* #kicked-out-with-csrf-check-failed */}
Token bezpieczeństwa nie pasował, zwykle z powodu różnic w protokole lub hoście.

- Zaloguj się przez dokładny adres URL, który skonfigurowałeś, konsekwentnie z `https://`.
- Pozostaw `$phpwcms['site']` puste, aby phpwcms wykrywał adres URL witryny, lub wpisz prawdziwy adres URL HTTPS.
- Gdy kilka nazw hostów prowadzi do instalacji, wymień kanoniczne w `$phpwcms['trusted_hosts']`.
- Sprawdź pliki cookie: backend potrzebuje działających plików cookie sesji. Upewnij się, że przeglądarka akceptuje je dla domeny.
- Uszkodzone generowanie obrazów może przerwać stronę backendu, zanim pole tokenu zostanie wyrenderowane; napraw też błędy obrazów.

## Artykuł lub strona zniknęła albo zwraca 404 {/* #an-article-or-page-disappeared-or-returns-404 */}
1. **Daty artykułu:** otwórz artykuł i sprawdź jego pola daty rozpoczęcia i zakończenia. Artykuł poza oknem dat jest ukryty; miniona data zakończenia sprawia, że strona znika. Starsze wersje phpwcms 1.x ustawiały domyślną datę zakończenia dziesięć lat po utworzeniu, co powodowało dokładnie ten problem. Nowe artykuły 2.x domyślnie nie mają daty zakończenia.
2. **Widoczność:** sprawdź, czy poziom i artykuł są aktywne i publiczne w drzewie struktury.
3. **Wpisy przekierowań:** sprawdź w **Administracja → Link & Przekierowanie**, czy istnieje przekierowanie pasujące do adresu URL.
4. **Bufor przeglądarki:** jeśli zmieniłeś przekierowania lub adresy URL, przetestuj w innej przeglądarce lub wyczyść bufor; przeglądarki pamiętają przekierowania 301.
5. **Reguły przyjaznych adresów URL:** sprawdź, czy wykluczenia w `.htaccess` dla rzeczywistych katalogów są nienaruszone.

## Brakuje miniatur {/* #thumbnails-are-missing */}
1. Otwórz bezpośrednio testowy adres URL: `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. Brak danych wyjściowych obrazu oznacza, że silnik graficzny jest niedostępny, rozmiar nie jest dozwolony przez `cmsimage_settings` lub uprawnienia plików są nieprawidłowe.
3. Sprawdź, czy `content/images/` jest zapisywalny.
4. Wyczyść bufor obrazów po zmianie ustawień silnika, jakości lub rozmiaru.
5. Starsze adresy URL `image_resized.php` są przepisywane na wyjściu; dla nowej treści używaj linków `cmsimage.php`.

## Własny CSS lub zasoby zwracają 404 po przeniesieniu lub aktualizacji {/* #custom-css-or-assets-return-404-after-moving-or-updating */}
- Sprawdź uprawnienia i właściciela plików; pliki skopiowane bez prawa odczytu nie są serwowane.
- Sprawdź dokładną nazwę pliku w systemie Linux: nazwy plików rozróżniają wielkość liter.
- Arkusze stylów wybrane w szablonie layoutu są wyszukiwane w `template/inc_css/`. Zasoby zestawu szablonów znajdują się w `template/sets/<slug>/`.
- Wyczyść bufor przeglądarki; `cache_timeout` może wysyłać długotrwałe nagłówki buforowania.

## Pętla logowania frontendu lub „session not writable” {/* #frontend-login-loop-or-session-not-writable */}
- PHP musi móc zapisywać pliki sesji; sprawdź `session.save_path` PHP w panelu hostingu.
- Pozostaw nazwę sesji nieustawioną w `conf.inc.php`; phpwcms wylicza nazwę pliku cookie dla każdej instalacji.
- [Część treści Frontend login](../editor/content-parts/34-frontend-login.md) używa sesji PHP. Sprawdź, czy PHP może uruchamiać sesje i zapisywać pliki sesji.
- Udostępniaj witrynę pod jednym protokołem i hostem, aby plik cookie sesji pozostawał prawidłowy.

## Zmiany nie są widoczne w przeglądarce {/* #changes-are-not-visible-in-the-browser */}
phpwcms renderuje każdą stronę od nowa, więc widoczna stara treść zwykle pochodzi z buforowania przeglądarki lub proxy.

- Sprawdź nagłówki odpowiedzi: `cache_timeout` wysyła `Cache-Control: public, max-age=…`.
- Ustaw `cache_timeout` na `0` w **System → Konfiguracja** w grupie **Pamięć podręczna**, chyba że chcesz buforowanych stron.
- Stare rozmiary obrazów pozostają, dopóki nie uruchomisz **System → Opróżnij pamięć podręczną grafik**.

## Poczta nie dociera {/* #mail-does-not-arrive */}
Zobacz sekcję o poczcie na stronie [Porady dla administratorów](administrator-tips.md#mail-delivery-and-smtp): sprawdź adres nadawcy i SPF/DKIM, przetestuj za pomocą **Wyślij testowy e-mail**, najpierw wypróbuj port 25 bez szyfrowania, potem 587 z STARTTLS lub 465 z SSL, i włącz `SMTP_DEBUG` dla danych wyjściowych protokołu.

## Nadal utknąłeś {/* #still-stuck */}
- Tymczasowo włącz przełączniki debugowania: `db_errorlog`, `log_404error`, wyświetlanie błędów. Wyłącz je wszystkie po diagnozie.
- Porównaj z [stronami referencyjnymi](../index.md) dla danej funkcji.
- Zapytaj na [forum pomocy phpwcms](https://forum.phpwcms.org/), podając wersję phpwcms, wersję PHP, kroki do odtworzenia i dokładny komunikat błędu.

## Zobacz też {/* #see-also */}
- [Porady dla administratorów](administrator-tips.md)
- [Przejście z phpwcms 1.x](migrating-from-1x.md)
- [Pamięć podręczna i wydajność](../administrator/cache-performance/01-cache-performance.md)
- [Aktualizacje](../administrator/updates/01-updates.md)
