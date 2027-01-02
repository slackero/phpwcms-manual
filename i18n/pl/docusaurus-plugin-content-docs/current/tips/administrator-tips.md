---
title: Porady dla administratorów
description: "Praktyczne przepisy dla administratorów witryny: odzyskiwanie konta, przekierowania i strony 404, kontrola buforowania, poczta i SMTP, konserwacja obrazów, pliki indeksujące i bezpieczeństwo."
sidebar_position: 2
---

# Porady dla administratorów

Przepisy dotyczące prowadzenia witryny phpwcms 2.x: odzyskiwanie zablokowanego konta, czyszczenie trafień 404, kontrola buforowania w przeglądarce, zapewnienie dostarczania poczty, utrzymanie obrazów w dobrym stanie i ochrona instalacji.

## Zablokowany dostęp: resetowanie konta administratora {/* #locked-out-reset-the-administrator-account */}
Hasła backendu są przechowywane jako skróty `password_hash()` od wersji phpwcms 2.x. Nazwy logowania i hasła rozróżniają wielkość liter.

Jeśli nadal możesz zalogować się na inne konto administratora, otwórz **Users** i zresetuj tam hasło. Jeśli żaden administrator nie może się zalogować, zresetuj hasło w bazie danych:

1. Wygeneruj nowy skrót na serwerze za pomocą PHP 8.5:

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Otwórz tabelę użytkowników w narzędziu bazy danych; domyślnie jest to `phpwcms_user` (Twoja instalacja może używać innego prefiksu tabeli).
3. Znajdź wiersz administratora i zastąp `usr_pass` pełnym skrótem, włącznie z prefiksem `$2y$…`.
4. Zapisz i zaloguj się nowym hasłem.

:::warning
Nigdy nie wklejaj starej wartości MD5 ani hasła w postaci jawnej do `usr_pass`. Działa tylko wartość zahaszowana. Natychmiast po zalogowaniu zastąp hasło tymczasowe.
:::

Hasła użytkowników frontendu są oddzielne. Użytkownicy [części treści Frontend login](../editor/content-parts/34-frontend-login.md) resetują hasło za pomocą jej procesu przypomnienia hasła.

## Przekierowania i strony 404 {/* #redirects-and-404-pages */}
phpwcms 2.x ma menedżera przekierowań, więc stare skrypty przekierowań PHP nie są już potrzebne.

1. Ustaw `$phpwcms['log_404error'] = true;` w `include/config/conf.inc.php`, aby rejestrować brakujące adresy URL.
2. Pozwól odwiedzającym wejść na stare adresy, a następnie otwórz **Administracja → Link & Przekierowanie** w backendzie.
3. Utwórz wpisy przekierowań ze statusem `301` dla trwałych przenosin, `302` lub `307` dla tymczasowych. Celami mogą być poziom struktury, artykuł, alias lub dowolny adres URL.
4. Po zakończeniu ponownie wyłącz `log_404error`.

Aby utworzyć własną stronę błędu, utwórz artykuł na ukrytym poziomie i nadaj mu alias `r404`. Wskaż na niego serwer WWW:

```apache
ErrorDocument 404 /index.php?r404
```

Dostosuj ścieżkę dla instalacji w podkatalogu. Strona renderuje blok `[404]…[/404]` Twojego szablonu, więc może zawierać formularz wyszukiwania lub pomocne linki.

Aby phpwcms kanonizował zduplikowane adresy URL, użyj `force301_id2alias` (adresy URL oparte na ID przekierowują na adres URL aliasu) i `force301_2struct` (artykuły na poziomach jednoartykułowych przekierowują na adres URL poziomu). Oba są opisane w [Ustawieniach SEO](../administrator/seo-settings/01-seo-settings.md).

## Kontrola buforowania w przeglądarce {/* #control-browser-caching */}
phpwcms 2.x renderuje każdą stronę na żądanie. Nie ma tabeli bufora stron. Ustawienia bufora kontrolują tylko nagłówki buforowania HTTP, a przy ustawieniach domyślnych przeglądarki nic nie buforują.

- **Dla całej witryny:** `cache_timeout` w **System → Konfiguracja** w grupie **Pamięć podręczna**. `0` nie wysyła nagłówków buforowania; wartość w sekundach wysyła `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` i `Pragma`.
- **Dla poziomu struktury:** ustawienie bufora poziomu nadpisuje wartość globalną lub wyłącza buforowanie dla tego poziomu.
- **Dla artykułu:** ustawienie bufora artykułu nadpisuje ustawienie ponownie.

Strony z logowaniem frontendu, formularzami lub innymi danymi sesji automatycznie wysyłają nagłówki no-cache.

:::tip
Jeśli odwiedzający nadal widzą starą treść po edycji, przeglądarki lub proxy mają buforowaną kopię. Najpierw sprawdź nagłówki odpowiedzi; ustaw `cache_timeout` na `0`, chyba że celowo publikujesz strony przeznaczone do buforowania.
:::

Bufor obrazów działa inaczej: wygenerowane miniatury to pliki w `content/images/`. **System → Opróżnij pamięć podręczną grafik** usuwa je; odbudowują się przy następnym żądaniu. Zobacz [Pamięć podręczna i wydajność](../administrator/cache-performance/01-cache-performance.md).

## Dostarczanie poczty i SMTP {/* #mail-delivery-and-smtp */}
Otwórz **System → Konfiguracja**, grupę **E-mail**, i używaj **Wyślij testowy e-mail** po każdej zmianie.

1. **From / Reply-To Email** musi należeć do Twojej domeny, w przeciwnym razie dostawcy odrzucą lub przepiszą wiadomość. Skonfiguruj SPF i DKIM dla domeny.
2. **PHP mail()** działa tylko wtedy, gdy host na to pozwala. **SMTP Server** to niezawodny wybór.
3. W przypadku SMTP poproś dostawcę o dokładny host. Typowe kombinacje:
   - Port `25`, szyfrowanie **Brak** — wypróbuj to najpierw; działa na wielu hostach.
   - Port `587`, szyfrowanie **STARTTLS (TLS)**
   - Port `465`, szyfrowanie **SMTPS (SSL)**
4. Włącz **Use SMTP Authentication**, gdy serwer wymaga logowania, i wpisz użytkownika oraz hasło.
5. W przypadku kont Microsoft 365, Exchange Online lub Google wybierz OAuth2 jako typ uwierzytelniania i wybierz dostawcę. Wygeneruj token odświeżania na serwerze:

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

Dla Google użyj `--provider=google`; podaj identyfikator klienta i sekret z aplikacji OAuth2.

Jeśli poczta nadal nie działa, ustaw `SMTP_DEBUG` na `1`–`4` w `include/config/conf.inc.php`, aby uzyskać dane wyjściowe protokołu, odtwórz wysyłkę i usuń to ustawienie po zakończeniu. Sprawdź też, czy dostawca hostingu nie blokuje poczty wychodzącej.

:::note
Stary [Email form generator (old)](../editor/content-parts/26-email-form-old.md) jest przestarzały. Buduj nowe formularze za pomocą bieżącej [części treści Formularz](../editor/content-parts/25-form.md).
:::

## Ochrona przed spamem {/* #spam-protection */}
- **Formularze:** dodaj jedno pole ochrony do każdego formularza. **Ochrona spamowa** i dwa typy pól captcha są lokalne i nie wymagają usługi zewnętrznej; reCAPTCHA wymaga kluczy. Zobacz [Formularz](../editor/content-parts/25-form.md).
- **Form tracking:** przechowuje nadawcę, czas i czas trwania w osobnej tabeli i odrzuca podejrzane powtórzenia. Przechowuje dane osobowe; wyłącz go dla formularza, gdy nie jest potrzebny. `enable_GDPR` jest domyślnie włączone i anonimizuje przechowywane adresy IP.
- **Adresy e-mail w treści:** aktywuj dostarczony skrypt renderowania `makeEmailSpamSave.php`. Zaciemnia linki `mailto:` i zapisane adresy e-mail. Stary tag zastępczy `{NOSPAM_EMAIL}` nie istnieje w 2.x.
- **Księga gości:** kontrole zalewania i czasu są częścią ustawień części treści; zobacz [Księga gości](../editor/content-parts/28-guestbook.md).

## Konserwacja obrazów {/* #image-maintenance */}
**System → Opróżnij pamięć podręczną grafik** usuwa każdy wygenerowany plik obrazu w `content/images/` i podaje liczbę usuniętych plików. Oryginały w `filearchive/` pozostają nietknięte; obrazy regenerują się przy następnym żądaniu.

- Zmiana jakości JPEG lub WebP, rozmiarów podglądu lub silnika graficznego wymaga wyczyszczenia bufora. W przeciwnym razie stare pliki z poprzednimi ustawieniami są nadal serwowane.
- Ustawienia jakości dotyczą zarówno GD2, jak i Imagick oraz narzędzi wiersza poleceń.
- Bezpośredni adres URL testu izoluje proces zmiany rozmiaru: otwórz `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` w przeglądarce. Brak obrazu oznacza, że silnik jest niedostępny, uprawnienia są nieprawidłowe lub rozmiar nie jest dozwolony.
- Administratorzy mogą ograniczyć dynamiczne rozmiary za pomocą `cmsimage_settings`; rozmiar spoza listy wtedy nie działa. `cmsimage_redirect` przekierowuje na wygenerowany adres URL obrazu zamiast przesyłać go strumieniowo.

Jeśli lista centrum plików przestaje się ładować po przesłaniu obrazu, wyłącz miniatury listy dla swojej sesji, otwierając `include/inc_act/act_file.php?thumbnail=0` po zalogowaniu, usuń uszkodzony obraz, a następnie ponownie włącz za pomocą `?thumbnail=1`.

## Pliki indeksujące i mapa witryny {/* #crawler-files-and-sitemap */}
- Skopiuj `example.robots.txt` do `robots.txt` i dostosuj. Wyklucza backend i ścieżki wewnętrzne. Adresy URL pobierania w `download.php` celowo nie są indeksowane; aby pliki były indeksowane, musiałbyś udostępnić `filearchive/`, co nie jest zalecane.
- Mapa witryny XML jest generowana przez `sitemap.php`. Pojawiają się tylko poziomy i artykuły z włączonym przełącznikiem **Mapa witryny**. Prześlij `https://<your-site>/sitemap.php` do wyszukiwarek.
- Mapa witryny jest buforowana przez 12 godzin w folderze `cache/` prywatnego katalogu przechowywania. Aby wymusić odświeżenie po dużych zmianach, usuń tam plik bufora.
- Statyczne dodatkowe adresy URL trafiają do `include/config/sitemap.custom.ini` i `sitemap.custom.php`.

Szczegóły znajdują się w [Ustawieniach SEO](../administrator/seo-settings/01-seo-settings.md).

## Kolizje aliasów i nazwy zastrzeżone {/* #alias-collisions-and-reserved-names */}
Aliasy kolidujące z nazwami wewnętrznymi (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …) nie są odrzucane: phpwcms dodaje sufiks, taki jak `-view`, `_20261013` lub `-12`. Dodaj własne zablokowane nazwy za pomocą `$phpwcms['reserved_alias']`:

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Procedura bezpieczeństwa {/* #security-routine */}
1. Utrzymuj phpwcms i PHP w aktualnej wersji. Zobacz [Aktualizacje](../administrator/updates/01-updates.md).
2. Po każdej aktualizacji otwórz **System → Kontrola bezpieczeństwa** i uruchom *Repair safe findings*. Aktualizacje pomijają `content/`, `upload/`, `filearchive/` i `include/config/`, więc pliki ochronne w tych folderach nie są odświeżane automatycznie.
3. Usuń katalog `setup/` po instalacji; zobacz [Instalacja phpwcms](../getting-started/01-install.md).
4. Zgłaszaj podatności przez politykę bezpieczeństwa projektu: [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) i opublikowane biuletyny.

## Czego się nauczyłeś {/* #what-you-learned */}
- Jak odzyskać dostęp administratora.
- Jak działają przekierowania, strony 404 i nagłówki buforowania w 2.x.
- Które ustawienia SMTP i narzędzia testowe zapewniają dostarczanie poczty.
- Jak czyścić i diagnozować obrazy oraz które pliki indeksujące mają znaczenie.

## Następne kroki {/* #next-steps */}
- [Rozwiązywanie problemów](troubleshooting.md)
- [Porady dla integratorów](integrator-tips.md)
- [Aktualizacje](../administrator/updates/01-updates.md)
