---
title: SHOW_CONTENT
description: Osadza zajawki artykułów lub wyrenderowane części treści z innych artykułów na bieżącej stronie.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` pobiera wyrenderowaną treść na bieżącą stronę: całe zajawki podsumowań artykułów (tryby `AS*`) albo wyjście pojedynczych części treści (tryby `CP*`). Jest obliczany raz dla złożonej strony, więc osadzona treść nie może zawierać innego `{SHOW_CONTENT}`.

## Składnia {/* #syntax */}
```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` wybiera, co pobrać i jak posortować; pozostałe wartości rozdzielone przecinkami to identyfikatory artykułów (dla `AS*`) albo identyfikatory części treści (dla `CP*`).

## Parametry {/* #parameters */}
| # | Parametr | Domyślne | Opis |
| - | --------- | ------- | ----------- |
| 1 | tryb, opcjonalnie `\|count` lub `\|template` | — | Tryb z poniższych tabel; część przed pierwszym przecinkiem może przenosić `\|count` i/lub `\|template` w trybach `AS`. |
| 2…n | lista identyfikatorów | — | Identyfikatory artykułów (`AS*`) albo identyfikatory części treści (`CP*`). Wpisy nienumeryczne są odrzucane; ładują się tylko numeryczne identyfikatory większe od 0. |

Sufiksy `|count` i `|template` dotyczą trybów `AS`: `AS|10` ogranicza wyjście do 10 artykułów, `AS|10|custom.tmpl` wskazuje też szablon listy, `AS|custom.tmpl` wskazuje tylko szablon. Nazwa szablonu jest akceptowana, gdy szablon listy o tej nazwie istnieje w aktywnym zestawie szablonów lub we własnych szablonach albo gdy jest dosłownym `default`.

## Tryby AS — podsumowania artykułów {/* #as-modes--article-summaries */}
`AS` zwraca podsumowania artykułów renderowane przez szablon listy. Sufiksy sortowania (`L` = data publikacji, `K` = data wygaśnięcia, `C` = data zmiany, `R` = losowo, `T` = słowo kluczowe):

| Tryb | Sortowanie | Uwaga |
| ---- | ---- | ---- |
| `AS` | brak jawnego sortowania, kolejność podanych identyfikatorów | |
| `AS*P` (dopisz `P` do trybu podstawowego) | jak tryb podstawowy | dodaje priorytet artykułu przed kolumną sortowania |
| `ASL` / `ASLD` | data publikacji rosnąco / malejąco | data publikacji |
| `ASK` / `ASKD` | data wygaśnięcia rosnąco / malejąco | data wygaśnięcia |
| `ASC` / `ASCD` | data zmiany rosnąco / malejąco | data zmiany |
| `AST` / `ASTD` | słowo kluczowe rosnąco / malejąco | słowo kluczowe |
| `ASR` | losowo | losowo |

### Opcje wyboru AS {/* #as-selection-options */}
Zamiast listy identyfikatorów drugim parametrem może być słowo kluczowe:

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Słowo kluczowe | Zachowanie |
| ------- | -------- |
| `new` (domyślnie) | Najnowsze artykuły, data utworzenia malejąco; ogranicz liczbę sufiksem `\|count` w bloku trybu. |
| `random` | Losowy wybór z pasującego zestawu; tak samo obsługiwana jest liczba. |
| `related` | Dopasowuje pole słów kluczowych artykułu do każdego następującego słowa kluczowego; `\|AND` wymaga każdego słowa kluczowego, `\|OR` (domyślnie) dowolnego. Bieżący artykuł jest wykluczany automatycznie. |

Wszystkie żądania `AS` automatycznie wykluczają usunięte artykuły, respektują tryb widoczności i okno publikacji/wygaśnięcia oraz pomijają bieżący identyfikator artykułu.

## Tryby CP — części treści {/* #cp-modes--content-parts */}
| Tryb | Zachowanie |
| ---- | -------- |
| `CP` | Renderuje jedną część treści po jej identyfikatorze CP. Pomija części treści przypisane do bloków `CPSET` lub `SYSTEM`. |
| `CPA` | Renderuje własne części treści artykułu (identyfikatory = identyfikatory artykułów), z wyłączeniem `CPSET` i `SYSTEM`, w ręcznej kolejności sortowania. |
| `CPAD` | Jak `CPA`, malejąco. |
| `CPS` | Renderuje jedną część treści po identyfikatorze CP, tylko blok `SYSTEM`. |
| `CPAS` / `CPASD` | Jak `CPA`, ale tylko części treści bloku `SYSTEM`, rosnąco lub malejąco. |

Wyjście części treści ponownie uruchamia pełny renderer części treści z odstępami, łączem górnym i łączem edycji frontendu skonfigurowanymi dla każdej części treści. Części treści aliasu rozwiązują swój cel, a części treści modułów renderują się tylko wtedy, gdy moduł jest aktywny. W szablonach części treści możesz wypisać identyfikator części treści za pomocą `{CPID}` lub `[%CPID%]`.

Obowiązuje kontrola dostępu: części treści, których ustawienie dostępu odmawia bieżącemu stanowi logowania frontendu, są pomijane.

## Wyjście {/* #output */}
Wyjście `AS` pochodzi z renderera listy podsumowań artykułów. Domyślny szablon czyta szablon zastępczy aktywnego zestawu szablonów, potem szablon zastępczy starszego zestawu; blok trybu może wskazać inny szablon. Pola szablonu:

| Pole | Zawartość |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | tytuł i podtytuł artykułu, chronione przez `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | tekst podsumowania, ograniczony do `n` słów (wartość ujemna: znaki) |
| `{CATEGORYID}` | identyfikator poziomu artykułu |
| `{CLASS}` | klasa artykułu ze słów kluczowych `*CSS-class*` i metadanych artykułu |
| `{IMAGE}` | element `img` obrazu listy |
| `{ZOOMIMAGE}` | znaczniki powiększenia lub okna popup łącza, gdy skonfigurowane |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | wartości wygenerowanej miniatury |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | wartości obrazu powiększonego |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | wartości oryginalnego pliku |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | części podpisu obrazu z informacji o pliku |
| `{ARTICLELINK}` / `{TARGET}` | cel łącza artykułu, atrybut target |
| `{EDITOR}` / `{ARTICLEID}` | nazwa autora, identyfikator artykułu |
| `{MORE}` | znaczniki czytania dalej z domyślnego szablonu łącza czytania dalej |
| `{SPACE}` | ustawiane dla każdego wpisu po pierwszym |
| `[SYSTEM]…[/SYSTEM]` | renderuje części treści bloku `SYSTEM` artykułu (zakres szczegółów lub listy) |
| pola dat | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, zobacz [tagi daty](08-date-time.md) |

Stronicowanie: renderer listy artykułów renderuje też nawigację listy artykułów, gdy poziom stronicuje. Umieszczenie góra/dół listy i globalna nazwa tagu są konfigurowane w domyślnym szablonie stronicowania artykułów; przy wartości `rt{RT}` nawigacja jest udostępniana stronie jako globalny tag `{RT}`.

## Przykłady {/* #examples */}
```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
Nie zagnieżdżaj `{SHOW_CONTENT}` w treści, którą osadza; tag jest rozwiązywany raz na stronę.
:::

:::tip
Dla widoku szczegółów pojedynczego artykułu użyj zamiast tego [tagów artykułu](05-article.md) i pól szablonu podsumowania.
:::

## Zobacz także {/* #see-also */}
- [Tagi artykułu](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Data i czas](08-date-time.md)
- [Przegląd tagów zastępczych](01-overview.md)
