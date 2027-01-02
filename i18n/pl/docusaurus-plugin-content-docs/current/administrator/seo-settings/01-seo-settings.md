---
title: Ustawienia SEO
description: Konfiguruj przepisywanie adresów URL, aliasy, łącza kanoniczne, udostępnianie społecznościowe i ustawienia mapy witryny w phpwcms.
sidebar_position: 1
---

# Ustawienia SEO

Ustawienia wyszukiwarek łączą wartości konfiguracji całej witryny z polami poszczególnych stron na poziomach struktury i artykułach. Edytuj wartości całej witryny w **System → Konfiguracja** w grupie **URL-e i aliasy**. Edytuj wartości poszczególnych stron w formularzu poziomu struktury i formularzu artykułu.

![Grupa ustawień URLs & aliases na stronie Configuration](/img/manual/pl/seo-settings/01-urls-aliases.webp)

## Adresy URL i aliasy {/* #urls-and-aliases */}
Otwórz **System → Konfiguracja** i rozwiń **URL-e i aliasy**:

| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `rewrite_url` | `1` | Włącza przepisane adresy URL. Wymaga pasujących reguł przepisywania na serwerze WWW. |
| `rewrite_ext` | `.html` | Sufiks adresu URL. Wartość `/` tworzy adresy URL kończące się ukośnikiem. Używane tylko, gdy `rewrite_url` jest włączone. |
| `alias_allow_slash` | `1` | Zezwala na `/` w aliasach struktury i artykułów. |
| `alias_allow_utf8` | `1` | Zachowuje znaki specjalne UTF-8 w aliasach. Zestaw znaków musi być UTF-8. |
| `alias_auto_path` | `0` | Buduje aliasy ze ścieżki struktury, na przykład `folder/folder/article`. Wymaga `alias_allow_slash`. |
| `allow_empty_alias` | `false` | Gdy `true`, pozostawia alias pusty, gdy pole zostanie puste. |
| `force301_id2alias` | `false` | Przekierowuje żądania według identyfikatora artykułu lub struktury do aliasu. |
| `force301_2struct` | `false` | Przekierowuje do poziomu struktury, gdy poziom zawiera dokładnie jeden artykuł. |
| `remove_empty_get_vars` | `true` | Usuwa puste parametry GET z adresów URL. |
| `disable_next_prev` | `false` | Wstrzymuje tagi łącza poprzedni i następny ze stronicowania części treści. |

Zmień wartości i kliknij **Zapisz wartości**. Przepisywanie adresów URL wymaga reguł przepisywania na serwerze WWW. Skontaktuj się z dostawcą hostingu, gdy przepisane adresy URL nie rozwiązują się.

`log_404error` (domyślnie `false`) rejestruje trafienia 404, aby można było z nich tworzyć przekierowania. Znajduje się w grupie **Domyślne wartości treści**, a nie w **URL-e i aliasy**. `reserved_alias` (domyślnie puste) wymienia nazwy aliasów, których nigdy nie można użyć, i należy do grupy **Inne ustawienia**.

## Jak działa przepisywanie adresów URL {/* #how-url-rewriting-works */}
Przy `rewrite_url = 1` phpwcms buduje łącza frontendu z aliasu poziomu struktury lub artykułu zamiast `index.php?alias`:

| `rewrite_ext` | Wygenerowany adres URL dla aliasu `my/structure/article` |
| --- | --- |
| `.html` (domyślnie) | `/my/structure/article.html` |
| `/` | `/my/structure/article/` |
| inny sufiks, na przykład `.htm` | `/my/structure/article.htm`; dostarczone reguły serwera przepisują tylko `.html`/`.phtml`, więc dodaj pasującą regułę przepisywania dla tego sufiksu |
| puste | Ścieżka bez sufiksu `my/structure/article`; unikaj tej wartości i ustaw `rewrite_url = 0`, aby wyłączyć przepisywanie |

Przy `rewrite_url = 0` phpwcms generuje zwykłe łącza `index.php?my/structure/article`, a `rewrite_ext` nie ma efektu. Gdy klucza `rewrite_ext` brakuje w `conf.inc.php`, phpwcms wraca do `.html` (`default.inc.php:214`).

Tylko tożsamość strony (alias) staje się ścieżką. Dodatkowe parametry, takie jak wartości stronicowania lub filtra, pozostają za nią jako zwykły ciąg zapytania, na przykład `/my/structure/article/?page=2` lub `/my/structure/article.html?page=2`.

Serwer WWW przekazuje ścieżkę z powrotem do phpwcms: reguła ogólna `RewriteRule ^(.+)/?$ ./index.php?$1` (Apache), pasująca `rewrite ^/(.+)/?$ /index.php?$1` (Nginx) i ogólna `<rule>` w `web.config` (IIS) zamieniają `/my/structure/article/` na `index.php?my/structure/article`. phpwcms usuwa początkowe i końcowe ukośniki i szuka aliasu w tabelach struktury i artykułów. Dostarczone konfiguracje serwera już zawierają tę regułę, więc prawidłowy alias rozwiązuje się bez dalszych zmian serwera.

Ścieżka w adresie URL to alias. Pojedynczy alias `article` daje `/article/`; wielosegmentowy adres URL, taki jak `/my/structure/article/`, wymaga aliasu zawierającego ukośniki.

## Adresy URL w stylu katalogów bez .html {/* #directory-style-urls-without-html */}
Aby zamienić `/my/structure/article.html` na `/my/structure/article/`:

1. Otwórz **System → Konfiguracja** i rozwiń **URL-e i aliasy**.
2. Ustaw `rewrite_ext` na `/`.
3. Pozostaw włączone `alias_allow_slash`. Domyślnie jest to `1`.
4. Nadaj aliasom wygląd ścieżek, mając do wyboru dwie opcje:
   - Włącz `alias_auto_path`. phpwcms poprzedza każdy alias jego ścieżką struktury, więc poziom `my`, poziom podrzędny `structure` i artykuł `article` otrzymują alias `my/structure/article`. Uruchom potem **Administracja → Alias**, aby odbudować istniejące aliasy; pozostaw włączone **Zapisz przekierowania 301 ze starych aliasów**.
   - Albo wpisz pełną ścieżkę ręcznie w polach **Alias poziomu** i **Alias** artykułu, na przykład `my/structure/article`.
5. Zapisz konfigurację i odśwież stronę w frontendzie.

Frontend linkuje wtedy `/my/structure/article/`. Dostarczone reguły Apache, Nginx i IIS rozwiązują zarówno formę `.html`, jak i formę z ukośnikiem bez zmian. Dla końcowego ukośnika nie jest potrzebna żadna dodatkowa reguła serwera.

### Co zmienia się po przełączeniu {/* #what-changes-after-switching */}
- **Stare łącza `.html`:** ogólna reguła przepisywania `.html` usuwa sufiks i nadal znajduje alias, więc stare łącza działają, ale pokazują drugi adres URL tej samej strony. Aby przekierować je za pomocą 301, dodaj regułę serwera przed ogólną regułą `.html`. Przykład dla Apache:

  ```apache
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)\.html$ /$1/ [R=301,L,QSA]
  ```

  Nginx i IIS potrzebują pasującego przekierowania przed ogólną regułą przepisywania `.html`. **Administracja → Link & Przekierowanie** obsługuje tylko żądania, które nie rozwiązują się do strony, więc nie może przekierować wciąż rozwiązującego się adresu URL `.html`. Łącze kanoniczne w nagłówku strony już wskazuje adres URL z ukośnikiem.
- **Mieszane łącza:** strony, których alias nie został odbudowany, zachowują swój jednosegmentowy alias, więc ich łącza generują `/old-alias/` zamiast `/my/structure/article/`. Odbuduj aliasy w **Administracja → Alias** i sprawdź podgląd przed potwierdzeniem.
- **Alias z kropkami:** oddziel rozszerzenie od aliasu. Przy `rewrite_ext = '/'` końcowa kropka w aliasie jest częścią aliasu, a nie rozszerzeniem pliku.
- **Wymuszone adresy URL:** `force301_id2alias` i `force301_2struct` przekierowują do adresu URL aliasu w formie ustawionej przez `rewrite_ext`, więc podążają za przełączeniem.

:::tip
Najpierw przetestuj jedną stronę z nowym ustawieniem, potem uruchom **Administracja → Alias** i dodaj przekierowania 301 dla starych adresów URL `.html`.
:::

## Odbudowa aliasów {/* #rebuild-aliases */}
1. Otwórz **Administracja → Alias**.
2. Wybierz, czy zachować bieżący segment aliasu, czy wygenerować go ponownie z nazwy kategorii lub tytułu artykułu.
3. Pozostaw włączone **Zapisz przekierowania 301 ze starych aliasów**, aby stare adresy URL działały.
4. Wyślij formularz.
5. Przejrzyj okno podglądu.
6. Potwierdź podgląd w ciągu 15 minut.

Podgląd jest odnawiany, gdy aliasy zmieniły się w międzyczasie. Stare wpisy przekierowań nigdy nie są nadpisywane. Elementy w koszu i strona startowa są pomijane.

## Pola SEO poszczególnych stron {/* #per-page-seo-fields */}
Poziomy struktury i artykuły mają własne pola SEO. Otwórz formularz poziomu lub formularz artykułu w backendzie, aby je edytować.

| Strona | Pola | Wynik |
| --- | --- | --- |
| Poziom struktury | Category title, alternative title, info text, keywords, page title, alias, canonical URL | Meta opis, słowa kluczowe, tytuł strony, łącze kanoniczne i adres URL poziomu. |
| Artykuł | Article title, description, keywords, alias, canonical URL, OpenGraph switch | Meta opis, słowa kluczowe, łącze kanoniczne, dane społecznościowe i adres URL artykułu. |

Ustaw jawny kanoniczny adres URL na poziomie lub artykule, aby nadpisać wygenerowane łącze kanoniczne. Wartość na artykule nadpisuje wartość poziomu. Włącz przełącznik kanoniczny całej witryny w grupie **URL-e i aliasy**, aby wyłączyć tagi kanoniczne.

## Udostępnianie społecznościowe {/* #social-sharing */}
| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `set_sociallink` | według typu | Ustawia domyślny stan udostępniania społecznościowego dla artykułów, poziomów struktury, aktualności i wpisów sklepu. Przełącznik renderowania włącza lub wyłącza wyjście OpenGraph. |
| `opengraph_imagesize` | `1200x630x0` | Rozmiar generowanego obrazu do udostępniania. |
| `twitter_site` | puste | Identyfikator konta witryny dla tagu site Twittera. |

Przełącznik OpenGraph poszczególnych artykułów i poziomów nadpisuje ustawienia domyślne. Obraz do udostępniania używa pierwszego obrazu społecznościowego artykułu lub poziomu.

## Mapa witryny i pliki robotów {/* #sitemap-and-crawler-files */}
- Mapa witryny jest generowana w `sitemap.php` w głównym katalogu dokumentów. Dodaj jej adres URL do swojego robots.txt lub konsoli wyszukiwarek.
- Poziom lub artykuł jest wymieniony w mapie witryny tylko wtedy, gdy zaznaczono jego pole **Mapa witryny**.
- Wyjście mapy witryny jest buforowane przez 12 godzin w prywatnym folderze pamięci podręcznej. Usuń ten plik, aby wygenerować go od razu.
- Własne wpisy mapy witryny używają dostarczonych szablonów mapy witryny w katalogu konfiguracji.
- Dostarczone pliki robotów w głównym katalogu dokumentów są zwykłymi plikami. `example.robots.txt` to przykład do skopiowania jako `robots.txt`, a `ai.txt` i `llms.txt` to aktywne pliki. Dostosuj je do swojej domeny.

:::warning
`alias_auto_path` odbudowuje aliasy poddrzewa, gdy zmieniasz nazwę lub przenosisz poziom.
:::

:::note
- Użyj **Administracja → Link & Przekierowanie**, aby zarządzać wpisami przekierowań i przekierowaniami 404.
- Rejestrowanie polecających stron wyszukiwarek to osobny przełącznik konfiguracji. Agenci użytkowników botów nie rozpoczynają sesji.
:::

:::tip
Przetestuj zmianę przepisywania na jednym adresie URL, zanim odbudujesz wszystkie aliasy.
:::

## Zobacz także {/* #see-also */}
- [Dziennik SEO](../modules/02-seolog.md)
- [Tworzenie artykułu](../../editor/articles/01-create-article.md)
- [Drzewo struktury](../../editor/structure/01-structure-tree.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
