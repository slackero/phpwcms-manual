---
title: Języki
description: Ustaw język poziomów struktury i artykułów, twórz wielojęzyczną treść i tłumacz tekst za pomocą bloków językowych oraz tokenów tłumaczeń.
sidebar_position: 1
---

# Języki

Witryna phpwcms może udostępniać treść w kilku językach. Przypisujesz język do poziomów struktury i artykułów, tworzysz treść dla konkretnego języka za pomocą bloków językowych i tłumaczysz powtarzający się tekst za pomocą tokenów tłumaczeń.

![Ustawienie języka w formularzu poziomu struktury](/img/manual/pl/languages/01-language-setting.webp)

## Język poziomów struktury i artykułów {/* #language-of-structure-levels-and-articles */}
1. Otwórz poziom struktury lub artykuł do edycji.
2. Znajdź pole **Język**. Pojawia się, gdy witryna włącza więcej niż jeden język.
3. Wybierz język poziomu lub artykułu.
4. Powiąż wpis z jego odpowiednikiem w języku domyślnym za pomocą selektora: wybierz poziom lub artykuł w języku domyślnym.
5. Przy artykule pokrewne tłumaczenia powiązanego wpisu są wymienione jako linki pod polem.

Strona indeksu jest zawsze w języku domyślnym i nie ma ustawienia języka.

## Język frontendu {/* #frontend-language */}
Aktywny język frontendu jest określany w tej kolejności:

1. Parametr URL `?lang=xx` przełącza odwiedzającego na ten język i zapisuje wybór w sesji oraz w pliku cookie.
2. Język poziomu struktury, gdy włączona jest obsługa języka treści.
3. Zapisany wybór sesji.
4. Zapisany wybór pliku cookie.
5. Język, który przeglądarka wysyła w nagłówku `Accept-Language`.
6. Język domyślny witryny.

Język spoza listy dozwolonych języków wraca do języka domyślnego. Forma dwuliterowa pasuje do formy pełnej: na przykład `en-gb` pasuje do `en`.

## Przekierowanie odwiedzających na ich język {/* #redirect-visitors-to-their-language */}
Dwa dostarczane skrypty inicjujące przekierowują odwiedzających na stronę główną języka: `lang.init.php` dla jednej domeny z jednym poziomem na język (`/de/`, `/en/`) oraz `lang_redirect.php`, gdy mapujesz domeny lub chcesz jawne adresy stron głównych. Oba są skryptami inicjującymi w `template/inc_script/frontend_init/disabled/`; przenieś potrzebny skrypt o jeden poziom wyżej, aby go aktywować. Podstawy aktywacji opisuje [Przepisy dotyczące skryptów frontendu](../../tips/frontend-scripts.md).

### Jedna domena, jeden poziom na język {/* #one-domain-one-level-per-language */}
Użyj `lang.init.php`, gdy każdy język jest poziomem struktury najwyższego poziomu:

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Utwórz jeden poziom najwyższego poziomu na język i ustaw jego alias, na przykład `de` i `en`.
2. Skopiuj `template/inc_script/frontend_init/disabled/lang.init.php` do `template/inc_script/frontend_init/lang.init.php`.
3. Edytuj mapę `$phpwcms['id_lang']` w skrypcie, aby każde ID struktury wskazywało swój język:

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Przeładuj katalog główny witryny.

Gdy odwiedzający otworzy katalog główny lub dowolną stronę poza poziomami językowymi, skrypt odczytuje nagłówek `Accept-Language` przeglądarki, bierze pierwsze dwie litery i przekierowuje z HTTP 301 na pasujący poziom językowy. Odwiedzający z `de-DE` trafia na poziom 1, a z `en-US` na poziom 2. Nieznany lub brakujący język wraca do języka domyślnego witryny.

Przekierowanie używa aliasu poziomu i formy przepisywania ustawionej w konfiguracji: przy `rewrite_ext = '/'` odwiedzający trafia na `/de/` lub `/en/`; przy domyślnym `.html` na `/de.html` lub `/en.html`; bez przepisywania URL na `index.php?de`. Poziom bez aliasu jest osiągany przez `id=<structure ID>`.

Na poziomie językowym skrypt ustawia też język dokumentu i język domyślny na język poziomu oraz przełącza katalog główny nawigacji na ten poziom. Inne poziomy zachowują język domyślny witryny.

:::note
Żądanie katalogu głównego zawsze przekierowuje; katalog główny witryny nie renderuje własnej treści, gdy `lang.init.php` jest aktywny. Połącz katalog główny witryny z poziomami językowymi i pozwól skryptowi wybrać wejście.
:::

:::tip
Włączaj tylko jedno przekierowanie według języka przeglądarki naraz. `lang.init.php` i wykrywanie przeglądarki w `lang_redirect.php` działają na żądanie katalogu głównego i oba ładują się w kolejności alfabetycznej.
:::

### Przekierowanie według domeny z jawnymi adresami stron głównych {/* #per-domain-redirect-with-explicit-home-urls */}
Użyj `lang_redirect.php`, gdy każdy język ma własną domenę lub gdy strona główna języka potrzebuje pełnych adresów URL, których nie może wyrazić alias poziomu:

1. Skopiuj `template/inc_script/frontend_init/disabled/lang_redirect.php` do `template/inc_script/frontend_init/lang_redirect.php`.
2. Edytuj `$_DOMAIN_REDIRECT` na początku skryptu. Każdy wpis mapuje nazwę hosta na ID struktury pierwszego poziomu, jego język i pełny adres URL strony głównej:

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Pozostaw `$_DOMAIN_DETECT_BROWSER_LANG = true`, aby przekierowywać żądania katalogu głównego według języka przeglądarki. Przy `false` skrypt nie ingeruje w żądania katalogu głównego.
4. Przeładuj witryny.

Skrypt wysyła przekierowania HTTP 301:

- Odwiedzający na poziomie językowym, którego host nie pasuje do wpisu poziomu, jest przekierowywany na `HOME_URL` tego wpisu.
- Odwiedzający na poziomie językowym, którego ID struktury nie ma w `$_DOMAIN_REDIRECT`, jest przekierowywany na `HOME_URL` pierwszego wpisu, który działa jako domyślny.
- W katalogu głównym, przy włączonym wykrywaniu przeglądarki, odwiedzający jest przekierowywany na `HOME_URL`, którego `LANG` pasuje do języka przeglądarki; nieznany język używa pierwszego wpisu. Przy wyłączonym wykrywaniu katalog główny renderuje się normalnie.

Wartości `HOME_URL` są dowolne: wskazuj je na `/de/`, `/en/`, subdomenę lub osobną domenę. Skrypt tylko przekierowuje. Aby ustawiać też język witryny z drzewa struktury, połącz go z `lang.init.php` (z `$_DOMAIN_DETECT_BROWSER_LANG = false`, aby tylko jeden skrypt decydował o przekierowaniu katalogu głównego).

### Różne domeny dla każdego języka {/* #different-domains-per-language */}
`domaincheck.php` to wariant minimalny: sprawdza host bieżącego poziomu pierwszego poziomu względem zakodowanej na stałe domeny i przekierowuje na tę domenę, zachowując bieżącą ścieżkę strony przez `rel_url()`. Skopiuj go do `template/inc_script/frontend_init/domaincheck.php` i dostosuj nazwy hostów oraz ID poziomów. Nie wykonuje wykrywania języka przeglądarki.

## Bloki językowe {/* #language-blocks */}
Zapisz tekst dla konkretnego języka wewnątrz bloku językowego:

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

Starsza składnia działa w ten sam sposób:

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

Znacznik zamykający powtarza kod języka, więc `[LANG:de]…[/LANG:de]` zamyka się przez `[/LANG:de]`, a `[de]…[/de]` przez `[/de]`. Znaczniki nie rozróżniają wielkości liter. Blok językowy zachowuje treść, gdy język bloku pasuje do aktywnego języka frontendu, i usuwa ją w przeciwnym razie. Blok dla `en` pozostaje widoczny także wtedy, gdy aktywnym językiem jest `en-gb`. Bloki językowe działają w treści strony i w tytule strony oraz tylko dla języków z listy dozwolonych języków.

## Tokeny tłumaczeń {/* #translation-tokens */}
Otocz tekst, który chcesz tłumaczyć dla każdego języka frontendu, zapisem `@@custom_text@@`. Gdy tłumaczenie jest włączone, phpwcms zastępuje token tłumaczeniem w aktywnym języku frontendu. Tekst tokena jest przycinany przed użyciem.

Tłumaczenia są przechowywane dla każdego języka frontendu i edytowane w **Wygląd** → **T\u0142umaczenia szablonów**. Pierwsze renderowanie nowego tokena tworzy wpis dla aktywnego języka z tekstem tokena jako domyślnym tłumaczeniem. Na liście:

- Lista pokazuje kolumny **Token / Tekst domy\u015blny** i **T\u0142umaczenie**.
- Użyj **Filtr**, aby pokazać wszystkie tokeny (**Wszystkie**), wpisy **Brakuj\u0105ce t\u0142umaczenie** lub **Przet\u0142umaczone**.
- Wpisz tłumaczenie i zapisz je albo kliknij **Dodaj token**, aby ręcznie utworzyć wpis tokena.
- Usuń token jego akcją usuwania.

Limity chronią generowane pliki językowe:

- Token dłuższy niż skonfigurowana maksymalna długość tokena jest renderowany jako zwykły tekst i nie jest zapisywany w pliku językowym. Domyślne maksimum to 1024 znaki.
- Token zawierający znaki sterujące jest renderowany jako zwykły tekst i nie jest zapisywany w pliku językowym.
- Plik językowy, który przekroczy skonfigurowany maksymalny rozmiar pliku, nie przyjmuje już nowych wpisów. Istniejące tłumaczenia nadal są renderowane, a nowe tokeny renderują się jako ich zwykły tekst. Domyślne maksimum to 1 MiB.
- Oba limity można ustawić na nielimitowane w konfiguracji.

:::warning
Token tłumaczenia zawiera tylko zwykły tekst. Nie umieszczaj kodu, HTML ani danych binarnych w tekście tokena.
:::

:::note
Parsowanie bloków językowych i parsowanie tokenów tłumaczeń jest domyślnie włączone. Administrator może je wyłączyć w **System** → **Konfiguracja**.
:::

:::note
Znaczniki bloków językowych i tokeny tłumaczeń są przetwarzane późno podczas renderowania strony, po wyrenderowaniu części treści.
:::

:::note
Gdy włączona jest obsługa języka treści, phpwcms używa języka poziomu struktury lub artykułu do rozstrzygnięcia treści.
:::

## Następne kroki {/* #next-steps */}
- Ustaw język poziomu: [Działania poziomu](../structure/02-level-actions.md).
- Ustaw język artykułu: [Utwórz artykuł](../articles/01-create-article.md).
- Tłumacz metadane plików: [Przesyłanie plików](../files-images/02-upload-files.md).
- Przejrzyj typy części treści: [Części treści](../content-parts/index.md).
