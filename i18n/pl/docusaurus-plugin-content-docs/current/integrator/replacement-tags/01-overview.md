---
title: Tagi zastępcze
description: Wyjaśnia, czym są tagi zastępcze, gdzie działają i jak zorganizowane są grupy tagów.
sidebar_position: 1
---

# Tagi zastępcze

Tagi zastępcze to znaczniki `{NAME}` lub `{NAME:parameter}`, które phpwcms zastępuje wygenerowanym HTML-em, tekstem lub wartościami. Stanowią warstwę twórcy szablonów między surową treścią a gotową stroną. phpwcms rozwiązuje je pod koniec obsługi żądania, po wyrenderowaniu wszystkich części treści, więc tag umieszczony w dowolnym miejscu szablonu — lub wklejony do pola treści — jest traktowany tak samo.

## Gdzie działają tagi zastępcze {/* #where-replacement-tags-work */}
Wszystko, co generuje renderer, trafia do jednego scalonego ciągu strony, a przebieg zastępowania działa na tym ciągu. Tagi działają więc wszędzie tam, gdzie można zapisać tekst szablonu:

- **Szablony layoutu** — szkielet strony zarządzany w panelu administracyjnym.
- **Szablony części treści** — szablony z aktywnego zestawu szablonów, szablony własne i domyślne dostarczane z systemem.
- **Kod nagłówka i stopki szablonu w panelu administracyjnym** — pola bloków `HEADER` i `FOOTER` zapisane w rekordzie szablonu.
- **Bloki własne** — dodatkowe bloki zdefiniowane w szablonie layoutu.
- **Pola poziomu struktury i artykułu** — na przykład słowa kluczowe poziomu albo własna wartość canonical.

Tagi bloków layoutu, takie jak `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` i `{FOOTER}`, są wypełniane bezpośrednio z wyrenderowanego stosu artykułów przed uruchomieniem przebiegu zastępowania. Opisano je w sekcji [tagi layoutu](../layout-tags/index.md).

## Składnia {/* #syntax */}
| Forma | Przeznaczenie |
| ---- | ------- |
| `{NAME}` | Zwykły tag bez parametrów. |
| `{NAME:parameter}` | Tag z jednym parametrem. |
| `{NAME:a,b,c}` | Tag z parametrami oddzielonymi przecinkami; pomijane parametry na końcu pozostaw puste (`,,`). |
| `[NAME]…[/NAME]` | Sekcja, która zachowuje treść, gdy wartość lub warunek istnieje. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Sekcja, która zachowuje treść, gdy wartość lub warunek nie istnieje. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Znaczniki sekcji komentarza; treść wewnątrz jest w całości zachowywana lub usuwana. |
| `[comment]…[/comment]` | Usuwane przed przebiegiem zastępowania; służy do wyjaśnień lub ukrywania znaczników. |

Parametry oddziela się przecinkami, o ile dokumentacja tagu nie podaje innego separatora. Nie ujmuj nazw klas ani wartości w nawiasy klamrowe. Nazwy tagów rozróżniają wielkość liter: zapisuj `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` i `{SHOW_CONTENT:…}` dokładnie tak, jak pokazano. Bloki szablonów renderowane przez silnik szablonów części treści, takie jak `[IMAGE]…[/IMAGE]`, oraz tag `{URL:…}` pasują niezależnie od wielkości liter; wszystkie pozostałe tagi i bloki, w tym `{SOCIAL_SHARE}` i `[PRINT]`, rozróżniają wielkość liter.

## Kolejność przetwarzania {/* #processing-order */}
phpwcms renderuje wszystkie części treści bieżącego artykułu (lub listę artykułów poziomu), składa layout, a następnie przetwarza stronę w tej kolejności:

1. Bloki `[404]…[/404]` i `[404_ELSE]…[/404_ELSE]`.
2. Renderowanie layoutu lub layoutu do druku; `{CONTENT}` jest zastępowane wyrenderowaną treścią, `{CURRENT_URL}` w trybie druku.
3. Bloki własne: `{KEY}` wypełniane wartością bloku, opakowane w `[KEY]…[/KEY]` i `[KEY_ELSE]…[/KEY_ELSE]`.
4. Usuwanie bloków `[comment]…[/comment]`.
5. Znaczniki kart części treści.
6. Sekcje `[IF_LIST_MODE]` i `[ELSE_LIST_MODE]`.
7. Warunki urządzeń `<!--if:…-->…<!--/if-->` (pierwszy przebieg).
8. `{CURRENT_ARTICLEID}` i `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` z `{LEVEL<n>_ID}`.
10. Sekcje `[IF_CAT:id,id]` i `[IF_NOTCAT:…]` z `{IF_CAT_ID}` i `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` i `{TEMPLATE}`; następnie wbudowane tagi PHP, gdy wbudowany PHP jest włączony.
13. `{BREADCRUMB…}`, następnie `{NAV_LIST_UL:…}`, a następnie przestarzałe tagi nawigacji, gdy włączony jest tryb przestarzały.
14. Stałe tagi daty i czasu: `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Placeholdery formularza wyszukiwania `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. Warstwa znaczników tekstu — BBCode, Markdown i podobne formatowanie danych wejściowych — oraz wszystkie zarejestrowane globalne pary zastępujące. Opcja konfiguracyjna `parse_html_mode` decyduje, czy działa tutaj (pusta lub `before`, domyślnie), później (`after`), czy dwukrotnie (`before+after`).
18. Skrypty renderowania frontendu i renderowanie frontendu modułów; skrypty mogą tutaj dodawać własne globalne pary zastępujące.
19. Warunki urządzeń (ostatni przebieg), ponownie wbudowany PHP, `{LAZY_LOADING}`.
20. Automatyczne meta `description` i `keywords`, Open Graph i Twitter Cards oraz meta `generator`.
21. Linki `[PRINT]` i `[PRINT_PDF]`, następnie `{AUTHOR}`, rodzina `{DATE:…}` i `{CATEGORY}`.
22. `{SOCIAL_SHARE…}` oraz komentarze wstrzykiwania do nagłówka dla JS i CSS.
23. Paginacja części treści: `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` i `[CP_PAGINATE_MENU]`.
24. Sekcje `LOGGED_IN` i `LOGGED_OUT`, konwersja `[HTML]` i `[HTML_SPECIAL]`.
25. Zgoda na pliki cookie, kody śledzące, przepisywanie adresów aliasów, bloki językowe `[LANG:xx]` i tokeny `@@Text@@`.
26. Późne czyszczenie `[comment]…[/comment]` i usuwanie zwykłych wbudowanych komentarzy HTML.
27. Składanie dokumentu: doctype z `{DOCTYPE_LANG}`, base href, `title`, pliki CSS, własny kod nagłówka, tag body i JS body.

Stałe tagi `{DATE_*}` i `{TIME_*}` oraz parametryczna rodzina `{DATE:…}` działają na całej stronie, więc tagi daty są rozwiązywane wszędzie — w layoucie, nagłówku i stopce oraz w wyniku części treści.

## Własne tagi zastępcze {/* #custom-replacement-tags */}
Skrypt renderowania frontendu rejestruje własne tagi, dodając pary klucz-wartość do globalnej listy zastępującej:

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

Pary są stosowane przez zwykłe podstawianie tekstu w warstwie znaczników tekstu i po skryptach, więc klucz pozostaje dosłownym ciągiem z nawiasami klamrowymi. Skrypt renderowania frontendu znajduje się w aktywnym folderze skryptów i uruchamia się przy każdym żądaniu frontendu.

## Przykłady {/* #examples */}
Tag w szablonie layoutu:

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Sekcja chroniąca opcjonalną wartość:

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Grupy tagów {/* #tag-groups */}
| Strona | Grupa |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | nawigacja ul/li z drzewa struktury |
| [Tagi witryny i serwera](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | osadzanie artykułów i części treści |
| [Tagi artykułu](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, pola szablonu podsumowania artykułu |
| [Paginacja części treści](06-cp-paginate.md) | `{CP_PAGINATE}` i powiązane tagi |
| [Tagi meta i nagłówka](07-meta.md) | tytuł strony, canonical, Open Graph, `{DOCTYPE_LANG}` |
| [Data i czas](08-date-time.md) | rodzina `{DATE_*}`, `{TIME_*}`, `{DATE:…}` |
| [Funkcje logowania](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, tagi logowania frontendu |
| [RSS](10-rss.md) | `{RSSIMG}`, linki kanałów |
| [Tagi funkcji i pozostałe](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, formularz wyszukiwania, bloki językowe, `@@Text@@` |

## Przestarzałe tagi zastępcze {/* #deprecated-replacement-tags */}
Poniższe tagi nadal istnieją, ale są renderowane tylko wtedy, gdy w pliku konfiguracyjnym włączono tryb przestarzały:

- Nawigacja: `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Obrazy: `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Dwa kolejne zachowania z poprzednich wersji nie zależą od tego przełącznika: `{GT:…}` jest renderowane tylko wtedy, gdy włączona jest opcja modułu tłumaczenia Google, a stare adresy URL przeskalowanych obrazów są przy wyjściu przepisywane na bieżącą ścieżkę skalowania. Nie używaj przestarzałych tagów w nowych szablonach.

## Zobacz także {/* #see-also */}
- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Tagi funkcji i pozostałe](11-functions-misc.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
