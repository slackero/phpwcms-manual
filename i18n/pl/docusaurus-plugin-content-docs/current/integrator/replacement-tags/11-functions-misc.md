---
title: Tagi funkcji i pozostałe
description: Zbiera listę artykułów, łącza powiązane i słów kluczowych, dołączanie zewnętrznego adresu URL, okruszki nawigacji, przeglądanie, wyszukiwanie, bloki językowe i inne tagi na poziomie strony.
sidebar_position: 11
---

# Tagi funkcji i pozostałe

Ta strona zbiera tagi zastępcze spoza grup z osobnymi stronami. Wszystkie działają w późnej kaskadzie, po [SHOW_CONTENT](04-show-content.md) i nawigacji.

## NEW i RELATED {/* #new-and-related */}
### `{NEW:max[:category]}` {/* #newmaxcategory */}
Wyświetla najnowsze artykuły instalacji lub jednej kategorii.

| # | Parametr | Domyślne | Opis |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maksymalna liczba łączy; `0` wyświetla bez ograniczenia. |
| 2 | `category` | *(puste)* | Identyfikator poziomu struktury, do którego ograniczyć listę. |

Wyjście pochodzi z domyślnych ustawień szablonu `news`: opakowanie `before` (`<div class="news">`) i `after`, dla każdego łącza `link_before` (`<p>`) i `link_after` (`</p>`), opcjonalnie `link_symbol`, `link_target`, tytuł przycięty do `link_length` z `cut_title_add`, oraz — gdy ustawiono `date_format` — prefiks daty opakowany przez `date_before` i `date_after` (`<span class="datelink">…</span>`, separator ` - `). Sortowanie podąża za ustawieniem `sort_by` `news`: `cdate` (utworzenie), `ldate` (data publikacji), `kdate` (data wygaśnięcia), w przeciwnym razie data zmiany. Artykuły bez łącza czytania dalej są pomijane; przekierowane artykuły linkują do celu przekierowania.

### `{RELATED:max}` i `{RELATED:max:keywords}` {/* #relatedmax-and-relatedmaxkeywords */}
Wyświetla artykuły, których pole słów kluczowych pasuje.

| # | Parametr | Domyślne | Opis |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Maksymalna liczba łączy; `0` bez ograniczenia. |
| 2 | `keywords` | słowa kluczowe bieżącego artykułu | Lista rozdzielana przecinkami; `ALLKEYWORDS` rozwija się do zbioru słów kluczowych strony; początkowe `-` wyklucza słowo kluczowe; słowa krótsze niż 3 znaki wypadają. |

Dopasowanie to `LIKE %KEY%` dla każdego słowa kluczowego; obowiązuje tryb widoczności, usunięcie i okno publikacji/wygaśnięcia, bieżący artykuł jest wykluczany. Wyjście używa domyślnych ustawień szablonu `related`: opakowanie, prefiks i sufiks łącza, symbol, cel, przycięcie tytułu — analogicznie do `{NEW}`. Sortowanie podąża za ustawieniem `sort_by` `related`: `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, domyślnie data zmiany malejąco.

## `{KEYWORD:keyword[,keyword]}` {/* #keywordkeywordkeyword */}
Dopasowuje artykuły, których pole słów kluczowych zawiera znaczniki `*keyword*`, i zwraca łącze. Jeden pasujący artykuł renderuje się jako pojedyncze łącze z listą słów kluczowych jako tekstem łącza. Kilka dopasowań renderuje słowo kluczowe jako zwykły tekst, po którym następuje jedna para nawiasów z numerowanymi łączami rozdzielonymi pionowym kreskowaniem: `Keyword [1|2]`. Brak dopasowania renderuje słowa kluczowe jako tekst. Wyjście opakowuje domyślne ustawienia szablonu `article` `keyword_before` i `keyword_after`.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` i `{BROWSE:PREV:text:flag}` {/* #browseuptext-browsenexttextflag-and-browseprevtextflag */}
| Tag | Zachowanie | Flaga |
| --- | -------- | ---- |
| `{BROWSE:UP:text}` | Łącze do nadrzędnego poziomu struktury. | — |
| `{BROWSE:NEXT:text:flag}` | Łącze do następnego artykułu bieżącego poziomu. | `1` kontynuuje w poziomach podrzędnych i potem do następnego poziomu tej samej głębokości nadrzędnej. |
| `{BROWSE:PREV:text:flag}` | Łącze do poprzedniego artykułu bieżącego poziomu. | Takie samo zachowanie kontynuacji. |

Parametr `text` to tekst łącza (`UP`, `NEXT`, `PREV`, gdy pusty). Gdy nie ma celu, tekst renderuje się jako zwykły tekst; z celem staje się elementem `a`. Ukryte poziomy bez aliasu używają adresów URL identyfikatora poziomu.

## `{URL:address [CACHE=seconds]}` {/* #urladdress-cacheseconds */}
Części `address` i `CACHE=seconds` są rozdzielone spacją. Dołącza zewnętrzną stronę HTML — ale tylko część między tagami `body` i końcowym `body`. Względne atrybuty `href`, `src` i `action` stają się bezwzględne. Znaczniki są filtrowane przez listę dozwolonych elementów, która usuwa skrypty, style, obsługę zdarzeń, nieznane elementy i niebezpieczne adresy URL, poprzedza wszystkie wartości `id` prefiksem `ext-`, aby nie mogły nadpisać własnych identyfikatorów układu, i zezwala na `target` (`_blank`, `_self`, `_parent`, `_top`). Inne atrybuty, takie jak `data-*`, są usuwane, zestaw znaków jest konwertowany do zestawu znaków instalacji, a znaczniki PHP są escapowane HTML przed wstawieniem.

```
{URL:https://example.com/news.html CACHE=3600}
```

Przy `CACHE=seconds` treść jest przechowywana w folderze tymczasowego przechowywania i używana ponownie do wygaśnięcia limitu czasu. Pobieranie zdalne nic nie zapisuje, gdy żądanie się nie powiedzie. Nie myl tego ze zwykłym polem URL w szablonach części treści pobierania.

## `{BREADCRUMB}` {/* #breadcrumb */}
Renderuje ścieżkę poziomów struktury od bieżącego poziomu do korzenia.

| # | Parametr | Domyślne | Opis |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | Identyfikator poziomu, na którym ścieżka się zatrzymuje (włącznie). Wartość ujemna nigdy nie zatrzymuje się wcześniej i idzie do korzenia. |
| 2 | `category only` | `0` | `1` pomija tytuł artykułu — bez tego strony artykułów wymieniają artykuł po ścieżce. |

Wyjście: nazwy poziomów w kolejności ścieżki. Bieżąca pozycja też jest linkowana, z klasą `breadcrumb-active`, chyba że ustawienie okruszków poziomu wyłącza łącza; reguły ukrytych poziomów i ustawienie okruszków każdego poziomu decydują, czy poziom się pojawia i czy linkuje. Aktywna część przenosi prefiks i sufiks aktywnego okruszka (domyślnie `<strong aria-current="page">`), wpisy bez łącza opakowują prefiks i sufiks braku łącza okruszka, a części oddziela domyślne ustawienie szablonu odstępu okruszków (domyślnie ` <span class="breadcrumb-spacer">&gt;</span> `).

## Symbole zastępcze formularza wyszukiwania {/* #search-form-placeholders */}
Formularz części treści wyszukiwania używa zaciemnionych symboli zastępczych, które kaskada przepisuje późno:

| Symbol zastępczy | Zastępowany przez |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — rzeczywista nazwa pola. |
| `###search_input_value###` | Bieżące słowa wyszukiwania z żądania, atrybut value pola. |
| `###search_input_action:<article id>###` | Adres URL artykułu zawierającego część treści wyszukiwania; rozwiązuje się tylko wtedy, gdy ten artykuł istnieje i jest aktywny. |

Podświetlanie wyników wyszukiwania działa ze znacznikami `<!--SEARCH_HIGHLIGHT_START//-->` i `<!--SEARCH_HIGHLIGHT_END//-->` — z parametrem GET `highlight` tekst między nimi jest opakowany skonfigurowanymi znacznikami podświetlania, w przeciwnym razie znaczniki są usuwane.

## Bloki języka i @@Text@@ {/* #language-blocks-and-text */}
| Tag | Opis |
| --- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Znaczniki podziału języka, zachowywane dla aktywnego języka frontendu przy włączonym `lang_parse`; starsza forma `[xx]…[/xx]` też działa. |
| `@@Text@@` | Podstawienie i18n, stosowane przy włączonym `i18n_parse`; tokeny są przechowywane dla każdego języka frontendu w folderze języka szablonów. |

:::note
Od 2.0 token `@@Text@@` dłuższy niż `i18n_token_max_length` znaków lub zawierający znaki sterujące renderuje się jako zwykły tekst i nie jest zapisywany w pliku języka. Plik języka większy niż `i18n_lang_file_max_size` przestaje przyjmować nowe wpisy.
:::

Przykład bloku języka:

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` i śródliniowe komentarze HTML {/* #comment-and-inline-html-comments */}
`[comment]…[/comment]` usuwa wszystko między tagami przy wczytywaniu szablonu i jako pierwszy krok parsowania szablonu, przed uruchomieniem globalnych tagów zastępczych, więc może zawierać wyjaśnienia albo ukrywać znaczniki i tagi bez ich renderowania i parsowania czegokolwiek wewnątrz. Tagi nie rozróżniają wielkości liter, a bloki zagnieżdżone są obsługiwane; niezamknięty `[comment]` pozostaje bez zmian.

```
[comment]Draft section kept out of the rendered page[/comment]
```

Dostarczone szablony zestawów i części treści używają `[comment]<!-- … -->[/comment]` dla komentarzy wyjaśniających, podczas gdy komentarze strukturalne i ustawień pozostają komentarzami HTML; wewnętrzne delimitatory komentarza utrzymują surowe wyjście szablonu w komentarzu, gdy jest renderowane poza phpwcms. Zwykłe śródliniowe komentarze HTML (`<!-- … -->`) są usuwane z wyrenderowanej treści na końcu kaskady zastępowania. Komentarze używane do struktury lub ustawień szablonu są zachowywane: znaczniki sekcji (`<!--NAME_START//-->` / `<!--NAME_END//-->`), komentarze wstrzykiwania nagłówka (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, warunki urządzeń (`<!--if:…-->`, `<!--!if:…-->`), warunkowe komentarze IE i dyrektywy SSI (`<!--#…-->`).

## Inne tagi na poziomie strony {/* #other-page-wide-tags */}
| Tag | Opis |
| --- | ----------- |
| `{CURRENT_URL}` | Bezwzględny adres URL strony; stosuje go tylko szablon układu do druku/PDF. |
| `[PRINT]…[/PRINT]` | Łącze drukowania, `print=1`, klasa `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | Łącze PDF, `print=2`, klasa `link-print-pdf`; wymaga włączonego wyjścia PDF i opcjonalnego dodatku mPDF albo starszego ustawienia zewnętrznego konwertera. |
| `[BACK]…[/BACK]` | Łącze wstecz w historii przeglądarki, klasa `link-back`; treść to tekst łącza. |
| `[HTML]…[/HTML]` | Wewnętrzny tekst przez kodowanie encjami HTML. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Wewnętrzny tekst przez escapowanie HTML. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Zachowuje wewnętrzną treść, gdy bieżący identyfikator poziomu pasuje; `{IF_CAT_ID}` wypisuje dopasowany identyfikator. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Wariant zanegowany; `{IF_NOTCAT_ID}` wypisuje bieżący identyfikator poziomu. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Tag ochrony poziomu; `{LEVEL<n>_ID}` rozwiązuje się do identyfikatora poziomu na głębokości `n` (korzeń = 0). |
| `{LAZY_LOADING}` | Atrybut lazy loading, zobacz [tagi witryny](03-site.md). |
| `{RSSIMG}` | Ikona RSS, zobacz [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Ścieżka zmiany rozmiaru obrazu, zobacz [tagi witryny](03-site.md). |
| `{GT:style}text{/GT}` | Przestarzałe: opakowuje tekst w element z klasą `gt-style`; renderuje się tylko przy włączonej opcji modułu tłumaczenia Google. |

## Przykłady {/* #examples */}
```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- Starsza dokumentacja wymienia w tej grupie więcej tagów, które nie mają handlera w phpwcms 2.x: `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` i `{EMAIL_*}`. Tagi obrazów `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` i `{RANDOM_PNG}` istnieją tylko przy włączonym trybie przestarzałych funkcji.
- Pola stronicowania listy artykułów `{PREV}`, `{NEXT}` i `{NAVI}` są opisane w [tagach artykułu](05-article.md).
:::

## Zobacz także {/* #see-also */}
- [Przegląd tagów zastępczych](01-overview.md)
- [Tagi witryny i serwera](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Data i czas](08-date-time.md)
