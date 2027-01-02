---
title: Tagi layoutu
description: Opis tagów szablonu layoutu, sekcji, parametrów i praktycznych przykładów dla nagłówka, treści głównej, lewej i prawej kolumny, stopki, nawigacji, dat i wyboru treści.
sidebar_position: 1
---

# Tagi layoutu

Tagi layoutu to symbole zastępcze w tekstach bloków szablonu layoutu i znacznikach strony. Tag albo wstawia wartość, albo obejmuje sekcję warunkową.

Istnieją dwie notacje: `{TAG}` wstawia wartość, opcjonalnie z parametrami jako `{TAG:parameter}`. `[TAG]…[/TAG]` zachowuje swoją treść, gdy wartość istnieje, a `[TAG_ELSE]…[/TAG_ELSE]` renderuje się, gdy wartość jest pusta.

Tagi działają zarówno w blokach szablonu layoutu, jak i w szablonach części treści. Większość tagów rozróżnia wielkość liter i musi być zapisana wielkimi literami; tylko kilka procedur obsługujących je akceptuje mieszaną wielkość liter, na przykład `{URL:…}`.

## Bloki treści {/* #content-blocks */}
| Tag | Opis |
| --- | --- |
| `{CONTENT}` | Wyrenderowany stos artykułów, w trybie listy lub trybie szczegółów artykułu |
| `{HEADER}` | Części treści przypisane do bloku nagłówka |
| `{LEFT}` | Części treści przypisane do lewego bloku |
| `{RIGHT}` | Części treści przypisane do prawego bloku |
| `{FOOTER}` | Części treści przypisane do bloku stopki |
| `{<CUSTOMBLOCK>}` | Części treści przypisane do własnego bloku, z użyciem wielkiej nazwy bloku |

Każdy blok rozumie też `[BLOCK]…[/BLOCK]` i `[BLOCK_ELSE]…[/BLOCK_ELSE]` dla bloków pustych lub wypełnionych. Gdy tekst bloku jest pusty, surowe części treści wstawiają się w komórkę layoutu strony. Tagi takie jak `{CONTENT_LEFT}` lub `{CONTENT_TOP}` nie istnieją.

```html
<header>{HEADER}</header>
<main>{CONTENT}</main>
<footer>{FOOTER}</footer>
```

## Kontekst strony {/* #page-context */}
| Tag | Opis |
| --- | --- |
| `{CURRENT_ARTICLEID}`, `{CURRENT_CATEGORYID}` | Bieżące ID artykułu (`0` w trybie listy) i bieżące ID poziomu struktury |
| `{LEVEL<n>_ID}` | ID poziomu struktury na głębokości `<n>` okruszków nawigacji; głębokość `0` to korzeń; `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` zachowuje treść, gdy poziom istnieje |
| `[IF_CAT:id,id,…]…[/IF_CAT]`, `{IF_CAT_ID}` | Zachowuje treść, gdy bieżący poziom pasuje do jednego z ID; tag zawiera pasujące ID |
| `[IF_NOTCAT:id,id,…]…[/IF_NOTCAT]`, `{IF_NOTCAT_ID}` | Zachowuje treść, gdy bieżący poziom nie pasuje do żadnego z ID; tag zawiera pasujące ID |

## Ścieżki witryny {/* #site-paths */}
| Tag | Opis |
| --- | --- |
| `{SITE}` | Bezwzględny adres URL witryny z katalogiem instalacji. `{PHPWCMS_URL}` jest aliasem tylko w kontekstach `replaceGlobalRT()`, takich jak newsletter i e-mail weryfikacyjny. |
| `{TEMPLATE}` | Względna ścieżka katalogu szablonu. `{PHPWCMS_TEMPLATE}` jest aliasem tylko w kontekstach `replaceGlobalRT()`, takich jak newsletter i e-mail weryfikacyjny. |
| `{SITE_URL}` | Nazwa hosta w kontekstach poczty i systemu |
| `{LAZY_LOADING}` | `loading="lazy"`, `loading="eager"` lub `loading="auto"` z `decoding="async"`; puste tylko wtedy, gdy ustawienie jest nieprawidłowe lub puste |
| `{PHPWCMS_RESIZE_IMAGE}` | Ścieżka skalowania obrazów lub `im`, gdy przepisywanie adresów URL jest włączone |

## Nawigacja i struktura {/* #navigation-and-structure */}
| Tag | Opis |
| --- | --- |
| `{NAV_LIST_UL:…}` | Główna nawigacja listowa; akceptuje parametry `NAV_LIST_UL` |
| `{BREADCRUMB}` | Ścieżka okruszków nawigacji z drzewa poziomów |
| `{BREADCRUMB:<depth>}` | Okruszki nawigacji ograniczone do podanej głębokości |
| `{BREADCRUMB:<depth>,<flag>}` | Okruszki nawigacji z `<flag>` `1` pokazującym bieżącą stronę jako zwykły tekst |
| `[PRINT]…[/PRINT]` | Link do widoku do druku bieżącej strony |
| `[PRINT_PDF]…[/PRINT_PDF]` | Link do widoku PDF, gdy wyjście PDF jest włączone |
| `{SOCIAL_SHARE}` | Linki udostępniania w mediach społecznościowych |
| `{SOCIAL_SHARE:options}` | Linki udostępniania w mediach społecznościowych z opcjami |
| `{RSSIMG}` | Domyślna ikona RSS |

## Daty i informacje o artykule {/* #dates-and-article-information */}
| Tag | Opis |
| --- | --- |
| `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}` | Bieżąca data w skonfigurowanych formatach |
| `{DATE_ARTICLE}` | Data artykułu w formacie krótkim |
| `{TIME_LONG}`, `{TIME_SHORT}` | Bieżąca godzina |
| `{TIME_ARTICLE}` | Godzina artykułu |
| `{DATE:<format>}` | Bieżąca data w dowolnym formacie daty PHP |
| `{NOW:<format>}` | Bieżąca data; akceptuje `set=<timestamp>` małymi literami |
| `{LIVEDATE:<format>}` | Data rozpoczęcia artykułu |
| `{KILLDATE:<format>}` | Data zakończenia artykułu |
| `{AUTHOR}` | Nazwa autora artykułu lub wartość zastępcza poziomu |
| `{CATEGORY}` | Nazwa bieżącego poziomu |

W szablonach stron tagi dat akceptują sufiks `set=<timestamp>` małymi literami, na przykład `{DATE:d.m.Y set=1700000000}`. Forma `SET:<timestamp>` wielkimi literami jest obsługiwana tylko przez `replaceGlobalRT()` dla `{DATE:…}` i `{GMDATE:…}` w kontekstach poczty.

## Wybór treści {/* #content-selection */}
| Tag | Opis |
| --- | --- |
| `{SHOW_CONTENT:MODE,parameter}` | Wciąga artykuły lub części treści do dowolnego bloku |
| `{RELATED:<count>}` | Artykuły współdzielące słowa kluczowe z bieżącym artykułem |
| `{RELATED:<count>:<opts>}` | Powiązane artykuły z opcjami |
| `{NEW:<count>[:<category-id>]}` | Najnowsze artykuły; opcjonalne ID kategorii poziomu struktury ogranicza listę |
| `{KEYWORD:<keywords>}` | Zamienia listę słów kluczowych w linki do pasujących artykułów |
| `{URL:<url>}` | Dołącza treść zewnętrznej strony HTML. Wyłączone, chyba że `enable_url_rptag = true`. Składowanie z spacją: `{URL:<url> CACHE=<seconds>}`. |
| `{BROWSE:UP:<text>}` | Link do poziomu nadrzędnego; `{BROWSE:NEXT:<text>:<catdown>}` i `{BROWSE:PREV:<text>:<catup>}` linkują do następnego i poprzedniego artykułu; flaga `0` lub `1` kontroluje schodzenie do podpoziomów |

Tryby `SHOW_CONTENT` obejmują `AS`, warianty sortowania takie jak `ASL`, `AST`, `ASC` i `ASR` (losowo), opcjonalne `D` przy wariantach sortowania dla porządku malejącego, `CP` dla ID części treści, `CPS`, `CPC`, `CPAD`, `CPAS` i `CPASD`. Do trybu `AS` dołącz opcje oddzielone pionowymi kreskami: `{SHOW_CONTENT:AS|5,new}` ogranicza liczbę, a `{SHOW_CONTENT:AS|5|template.tmpl,…}` dodatkowo wybiera szablon listy.

```text
{SHOW_CONTENT:CP,12,15}
{NEW:5}
{RELATED:3}
```

## Znaczniki formularza wyszukiwania {/* #search-form-markers */}
Ręcznie budowane formularze wyszukiwania używają `###search_input_field###`, `###search_input_value###` i `###search_input_action:<article-id>###`. Ostatni znacznik kieruje formularz do artykułu wyszukiwania.

## Sekcje drukowania {/* #print-sections */}
| Sekcja lub tag | Opis |
| --- | --- |
| `{CURRENT_URL}` | Adres URL bieżącej strony w wyjściu do druku i PDF |
| `[NO_PRINT]…[/NO_PRINT]` | Usuwane w wyjściu do druku i PDF |
| `[PDF_SETTINGS]…[/PDF_SETTINGS]` | Opcje INI dla wyjścia PDF: `PDF_file_prefix`, `PDF_font_size`, `PDF_page_format`, `PDF_orientation` |

Widoki do druku i PDF używają `print.tmpl` lub `pdf.tmpl` aktywnego zestawu szablonów.

## Stan logowania {/* #login-state */}
`[LOGGED_IN]…[/LOGGED_IN]` renderuje się dla zalogowanych użytkowników frontendu, `[LOGGED_OUT]…[/LOGGED_OUT]` dla anonimowych odwiedzających. Nie ma tagów layoutu `{LOGIN_*}`, formularz logowania to część treści.

## Tryb listy, paginacja i błędy {/* #list-mode-pagination-and-errors */}
| Sekcja lub tag | Opis |
| --- | --- |
| `[IF_LIST_MODE]…[/IF_LIST_MODE]` | Treść, gdy poziom renderuje listę artykułów; `[ELSE_LIST_MODE]…[/ELSE_LIST_MODE]` renderuje się w trybie szczegółów artykułu |
| `[404]…[/404]` | Treść bloku błędu, gdy wykryto błąd 404; `[404_ELSE]…[/404_ELSE]` renderuje się, gdy nie renderuje się żadna treść |
| `{CP_PAGINATE}` | Numery stron paginacji części treści |
| `[CP_PAGINATE_PREV]`, `[CP_PAGINATE_NEXT]` | Adresy URL poprzedniej i następnej strony |
| `[CP_PAGINATE_MENU]` | Menu tytułowe stronicowanych części treści |
| `[CP_PAGINATE]…[/CP_PAGINATE]` | Obejmuje listę paginacji |

## Komentarze, wstrzykiwanie nagłówka i bloki językowe {/* #comments-head-injection-and-language-blocks */}
`[comment]…[/comment]` usuwa swoją treść przy wczytywaniu szablonu. Używaj go do notatek w szablonie.

Komentarze wstrzykujące nagłówek umieszczają skrypty i arkusze stylów w nagłówku strony:

```html
<!-- JS: fancybox -->
<!-- JS: ready myInit(); -->
<!-- CSS: my-extension.css -->
<!-- CSS: body{margin:0} -->
```

Ścieżka `.js` lub `.css` jest emitowana zgodnie z zapisem. Do plików skryptów i arkuszy stylów używaj `{TEMPLATE}` lub ścieżki względnej wobec katalogu głównego; sama nazwa `.css` jest rozwiązywana w `template/inc_css/`. Wartość JS zawierająca `;`, `//` lub `/*` jest traktowana jako kod wbudowany i emitowana raz na unikalny kod; poprzedź ją słowem `ready`, `domready` lub `onload` (po którym następuje biały znak lub `:`), aby scalić ją z blokiem DOM-ready. Każda inna wartość JS jest traktowana jako nazwa wtyczki z `template/lib/jquery/plugin/`. CSS bez rozszerzenia `.css` staje się blokiem stylów wbudowanych.

Przy włączonej analizie języka frontendu `[LANG:de]…[/LANG:de]` i starsze `[de]…[/de]` zachowują treść dla aktywnego języka frontendu. Token `@@Text@@` jest rozwiązywany w tablicach tłumaczeń, gdy analiza tokenów tłumaczenia jest włączona.

## Przestarzałe tagi {/* #deprecated-tags */}
Tagi takie jak `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_TABLE_SIMPLE}`, `{RANDOM}` i `{GT:…}` renderują się tylko wtedy, gdy obsługa przestarzałych tagów jest włączona.

## Zobacz też {/* #see-also */}
- [Tagi zastępcze](../replacement-tags/01-overview.md)
- [System szablonów](../templates/01-template-system.md)
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Layout strony](../templates/02-layout-templates.md)
