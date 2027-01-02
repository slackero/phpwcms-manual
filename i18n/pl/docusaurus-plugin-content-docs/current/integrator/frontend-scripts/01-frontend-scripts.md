---
title: Skrypty frontendu
description: Uruchamiaj własny kod PHP przy każdym renderowaniu strony frontendu za pomocą skryptów inicjalizacji frontendu, skryptów renderowania frontendu i wyzwalaczy części treści.
sidebar_position: 1
---

# Skrypty frontendu

Skrypty frontendu pozwalają uruchamiać własny kod PHP przy każdym renderowaniu strony frontendu bez edycji plików rdzenia. Dwa katalogi hooków obejmują cykl życia strony: skrypty inicjalizacji działają wcześnie, a skrypty renderowania pod koniec.

## Katalogi skryptów {/* #script-directories */}
| Katalog | Kiedy działa | Brama konfiguracji |
| --- | --- | --- |
| `template/inc_script/frontend_init/` | Po wczytaniu szablonu i layoutu strony, przed renderowaniem artykułu | `allow_ext_init`, domyślnie włączone |
| `template/inc_script/frontend_render/` | Po kaskadzie tagów zastępczych, przed końcowym przebiegiem renderowania urządzeń | `allow_ext_render`, domyślnie włączone |

Umieść pliki skryptów bezpośrednio w jednym z katalogów. Oba katalogi zawierają plik `.htaccess`, który blokuje bezpośredni dostęp HTTP.

Dołączone przykłady znajdują się w podkatalogu `disabled/`. Przenieś plik przykładowy o poziom wyżej, aby go aktywować.

## Kolejność wykonywania {/* #execution-order */}
1. phpwcms wczytuje konfigurację, szablon i layout strony.
2. Wczytują się skrypty w `template/inc_script/frontend_init/`.
3. Aktywne moduły dodają skrypty inicjalizacji modułów.
4. Renderuje się artykuł i jego części treści.
5. Kaskada tagów zastępczych przetwarza stronę.
6. Wczytują się skrypty w `template/inc_script/frontend_render/`.
7. Aktywne moduły dodają skrypty renderowania modułów.
8. Uruchamia się końcowy przebieg renderowania urządzeń.

Pliki wczytują się raz na żądanie w porządku alfabetycznym według nazwy pliku. Podkatalogi są ignorowane. Wczytują się tylko pliki z rozszerzeniem `.php`. Pozostałe pliki w katalogu pozostają dostępne jako dane.

## Skrypty inicjalizacji {/* #init-scripts */}
Skrypty inicjalizacji uruchamiają się, zanim powstanie jakikolwiek znacznik strony. Kontekst strony jest gotowy: konfiguracja, dane struktury, poziomy okruszków nawigacji, ustawienia szablonu, layout strony i wartości domyślne szablonów.

Typowe zastosowania:

- Przekierowanie odwiedzającego na podstawie poziomu struktury lub domeny.
- Obsługa wyboru języka frontendu i przekierowań.
- Ustawienie identyfikatora body na podstawie pierwszego poziomu struktury.
- Przygotowanie kontekstu użytkownika frontendu dla części treści logowania.
- Rejestracja wywołań zwrotnych wyzwalaczy części treści.

Dołączone przykłady obejmują skrypt przekierowania języka, skrypt sprawdzania domeny, skrypt wstrzykiwania identyfikatora body i skrypt inicjalizacji logowania frontendu.

## Skrypty renderowania {/* #render-scripts */}
Skrypty renderowania otrzymują niemal gotowe znaczniki strony we wpisie treści `all` i modyfikują je w miejscu. Otrzymują także wyrenderowaną treść, konfigurację, ustawienia szablonu, layout strony i wartości domyślne szablonów.

Typowe zastosowania:

- Zastępowanie własnych symboli zastępczych `{MYTAG}` w znacznikach strony.
- Przepisywanie linków lub shortcode'ów po wyrenderowaniu wszystkich części treści.
- Dodawanie wygenerowanych znaczników do strony.
- Rejestracja własnych tagów zastępczych do późniejszego przebiegu analizy (wymaga `parse_html_mode` ustawionego na `after` lub `before+after`).
- Dodawanie skryptów lub stylów do nagłówka head strony.

Skrypty renderowania działają przed końcowym przebiegiem urządzeń i przed wstawieniem metadanych i OpenGraph. Znaczniki, które zapisują, nadal przechodzą przez pozostałe kroki analizy.

## Własne tagi zastępcze w skryptach renderowania {/* #custom-replacement-tags-in-render-scripts */}
Skrypt renderowania może zarejestrować własne globalne tagi zastępcze we wpisie treści `globalRT`. phpwcms zastępuje te tagi w przebiegu `html_parser()`, który przetwarza również `globalRT`. Przy domyślnej wartości `parse_html_mode` równej `before` ten przebieg działa przed skryptami renderowania, więc tagi zarejestrowane przez skrypt renderowania nie są zastępowane. Ustaw `parse_html_mode` na `after` lub `before+after`, aby uruchomić przebieg po skryptach renderowania, albo zastąp symbole zastępcze bezpośrednio w `$content['all']`.

## Wyzwalacze części treści {/* #content-part-triggers */}
Skrypty inicjalizacji i renderowania mogą zarejestrować wywołanie zwrotne wyzwalacza części treści za pomocą funkcji rejestracji wyzwalaczy. phpwcms wywołuje każde zarejestrowane wywołanie zwrotne dla każdej renderowanej części treści i przekazuje znaczniki części treści oraz jej rekord bazy danych.

Użyj wyzwalacza części treści, gdy symbol zastępczy potrzebuje wartości z rekordu części treści, na przykład daty utworzenia lub wartości własnego pola. Moduł słownika używa skryptu renderowania do zastępowania shortcode'ów słownika znacznikami skrótów.

## Skrypty modułów {/* #module-scripts */}
Moduły rejestrują skrypty hooków w swoim pliku domyślnym modułu. phpwcms zbiera skrypty wszystkich aktywnych modułów i dołącza je zaraz po skryptach katalogu szablonu.

| Flaga | Skrypt modułu |
| --- | --- |
| `$_module_fe_init` | `include/inc_module/<module>/frontend.init.php` |
| `$_module_fe_render` | `include/inc_module/<module>/frontend.render.php` |

Skrypty renderowania modułów podlegają tym samym zasadom i używają tych samych zmiennych globalnych co skrypty w `template/inc_script/frontend_render/`.

## Dostępne dane {/* #available-data */}
| Zmienna | Dostępna w | Typowe zastosowanie |
| --- | --- | --- |
| `$phpwcms` | Oba | Wartości konfiguracji i dane user agenta |
| `$content` | Oba | Dane struktury, treść główna, artykuły, bloki treści |
| `$content['all']` | Tylko renderowanie | Kompletne znaczniki strony |
| `$content['globalRT']` | Tylko renderowanie | Własne tagi zastępcze, zastępowane tylko gdy `parse_html_mode` obejmuje `after` |
| `$template_default` | Oba | Klasy, atrybuty i tablice ustawień |
| `$block` | Oba | Ustawienia szablonu layoutu i własne wpisy nagłówka head |
| `$pagelayout` | Oba | Wartości layoutu strony |

Funkcje pomocnicze budowania nagłówka head działają w obu warstwach: tagi meta, wbudowany JavaScript, skrypty DOM-ready, inicjalizacja bibliotek i bezpośrednie wpisy w tablicy własnego nagłówka. Własne wpisy nagłówka z kluczami poprzedzonymi `head_` pozostają w nagłówku strony nawet wtedy, gdy skrypty przenoszą się do ciała body.

## Bezpieczeństwo {/* #security */}
1. Każdy skrypt musi sprawdzić na początku, czy `PHPWCMS_ROOT` jest zdefiniowane, i w przeciwnym razie zakończyć działanie.
2. Traktuj oba katalogi jako wdrożony kod, a nie magazyn multimediów. Skrypty działają z pełnymi uprawnieniami żądania i mogą czytać sesje lub przekierowywać odpowiedzi.
3. Wyłącz warstwę, ustawiając jej bramę konfiguracji na `0`.

Obie warstwy są wyłączone, gdy ich brama jest wyłączona. Utwardzona instalacja publiczna może działać bez nich.

## Kiedy używać skryptów frontendu {/* #when-to-use-frontend-scripts */}
| Potrzeba | Użyj |
| --- | --- |
| Przekierowanie lub ustawienie kontekstu przed renderowaniem | `frontend_init` |
| Modyfikacja końcowych znaczników strony | `frontend_render` |
| Dodanie globalnego tagu zastępczego | `frontend_render` z `globalRT` (wymaga `parse_html_mode` `after` lub `before+after`) |
| Dodanie wartości części treści z rekordu bazy danych | Wyzwalacz części treści |
| Rozszerzenie zachowania modułu | Skrypt inicjalizacji lub renderowania modułu |

Najpierw użyj szablonu części treści lub tagu layoutu. Dodaj skrypt frontendu tylko wtedy, gdy system szablonów nie potrafi wyrazić zmiany.

## Powiązane strony {/* #related-pages */}
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
- [System szablonów](../templates/01-template-system.md)
