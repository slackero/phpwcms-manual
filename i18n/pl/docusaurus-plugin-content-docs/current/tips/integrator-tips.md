---
title: Porady dla integratorów
description: "Przepisy szablonów i layoutu dla phpwcms 2.x: warunkowe bloki layoutu, sekcje szablonów oparte na plikach, wpisy head, kontrola metadanych, własne tagi, nawigacja i języki."
sidebar_position: 3
---

# Porady dla integratorów

Przepisy dla twórców szablonów: ukrywanie pustych kolumn, przenoszenie znaczników layoutu do plików, wstrzykiwanie CSS i JavaScript, kontrola tytułów i metadanych, dodawanie własnych tagów oraz budowanie wielojęzycznej nawigacji.

## Pokazuj kolumnę tylko wtedy, gdy ma treść {/* #show-a-column-only-when-it-has-content */}
Każdy blok w szablonie layoutu jest sekcją warunkową. Treść między `[LEFT]` i `[/LEFT]` renderuje się tylko wtedy, gdy lewy blok zawiera treść; `[LEFT_ELSE]…[/LEFT_ELSE]` renderuje się, gdy blok jest pusty.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

To samo działa dla `{HEADER}`, `{RIGHT}`, `{FOOTER}` i każdego własnego bloku: użyj nazwy bloku pisanej wielkimi literami jako nazwy tagu i sekcji. Połącz to z `[IF_CAT:id,id]` lub `[LEVEL1_ID]`, aby ograniczyć znaczniki do określonych poziomów.

Pełny opis bloków i sekcji znajduje się w [Tagach layoutu](../integrator/layout-tags/01-layout-tags.md).

## Własne bloki i bloki zagnieżdżone {/* #custom-blocks-and-nested-blocks */}
Własny blok jest definiowany dla każdego layoutu strony i wypełniany przez przypisane do niego części treści.

1. Dodaj nazwę bloku w polu własnych bloków layoutu strony.
2. Użyj `{BLOCKNAME}` w sekcji szablonu layoutu dla tego bloku.
3. W każdej części treści wybierz blok w polu **Wyświetl**.

Części treści przypisane do własnego bloku renderują się tylko w layoucie strony, który definiuje ten blok. Nazwa bloku brakująca w layoucie strony nie daje więc żadnych danych wyjściowych i nie pojawia się na liście wyświetlania części treści.

W przypadku bloków zwijanych, takich jak FAQ lub akordeony, wybierz [część treści FAQ](../editor/content-parts/33-faq.md) lub [Karty](../editor/content-parts/35-tabs.md) z ich wariantami zestawów szablonów. Używają one natywnych elementów `<details>` lub własnego JavaScript frameworka i nie potrzebują MooTools ani własnych skryptów.

## Trzymaj znaczniki layoutu w plikach {/* #keep-layout-markup-in-files */}
Bloki szablonu layoutu mogą ładować treść z plików zamiast z bazy danych. To ułatwia wersjonowanie dużych layoutów.

1. Umieść znaczniki w pliku poniżej `template/inc_cntpart/template-sections/<section>/`, na przykład `template/inc_cntpart/template-sections/main/default.html`.
2. Otwórz **Wygląd → Szablony** i edytuj szablon layoutu.
3. Wybierz plik w selektorze plików obok pola tekstowego bloku, na przykład **Główny**.
4. Zapisz szablon.

Dostępne sekcje to `head`, `header`, `main`, `footer`, `left`, `right` i `error`. Pliki w `template-sections/` aktywnego zestawu szablonów są używane jako rozwiązanie zapasowe; pliki witryny mają pierwszeństwo. Blok z wybranym plikiem ignoruje tekst w polu bazy danych, więc pozostaw pole tekstowe puste, aby uniknąć nieporozumień.

## Sekcje szablonów i znaczniki komentarzy {/* #template-sections-and-comment-markers */}
Oprócz sekcji w nawiasach kwadratowych phpwcms rozpoznaje znaczniki komentarzy HTML dla zakresów szablonu:

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

Dane wyjściowe do druku przełączają się na `print_layout.css`; szablon layoutu do druku to ten z flagą drukowania. Sekcje `[LOGGED_IN]…[/LOGGED_IN]` i `[LOGGED_OUT]…[/LOGGED_OUT]` wyświetlają treść w zależności od stanu logowania na frontendzie.

Preferuj formy w nawiasach kwadratowych `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]`, gdzie istnieją; forma komentarza ma znaczenie głównie wtedy, gdy znacznik musi przetrwać edytor HTML.

## Dodawanie CSS i JavaScript z szablonu {/* #add-css-and-javascript-from-the-template */}
Komentarze w head umieszczają pliki i fragmenty w head strony:

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- Sama nazwa `.css` jest rozwiązywana w `template/inc_css/`.
- Ścieżki z `{TEMPLATE}` lub ścieżki względne wobec katalogu głównego są emitowane bez zmian.
- Każda inna wartość JS bez rozszerzenia pliku jest traktowana jako nazwa wtyczki z `template/lib/jquery/plugin/`.
- Wbudowany JS zawierający `;`, `//` lub `/*` jest emitowany raz; poprzedź go `ready`, `domready` lub `onload`, aby opakować go w procedurę obsługi gotowości DOM.
- Zdalne adresy URL są dozwolone z opcjonalnym skrótem integralności `|sha384-…`.

Szczegóły znajdują się w [dokumentacji tagów layoutu](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks).

## Metadane i tytuły stron {/* #meta-data-and-page-titles */}
phpwcms buduje automatycznie tytuł, opis, słowa kluczowe, kanoniczny adres URL, Open Graph i tagi Twitter Card.

- Wypełnij pola tytułu, opisu i słów kluczowych na poziomach struktury i artykułach. Wartości artykułu nadpisują wartości poziomu.
- Usuń zakodowane na stałe tagi `<title>`, `description` lub `keywords` z pola **Nagłówek html** szablonu layoutu. Automatyczne tagi są dodawane tylko wtedy, gdy szablon ich nie definiuje.
- Nadpisz lub dodaj tagi meta ze skryptu renderowania za pomocą `set_meta()`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

Aby zmienić format tytułu, aktywuj dostarczony przykład `customPageTitle.php`: składa on tytuł z nazwy poziomu, tytułu layoutu i tytułu artykułu.

Szczegóły: [Ustawienia SEO](../administrator/seo-settings/01-seo-settings.md) i [Tagi meta i head](../integrator/replacement-tags/07-meta.md).

## Klasa body artykułu ze słów kluczowych {/* #per-article-body-class-from-keywords */}
Artykuły mogą dodawać klasę CSS do elementu `<body>`, przechowując token `*CSS-…*` w słowach kluczowych artykułu. phpwcms automatycznie usuwa token z generowanych meta słów kluczowych.

1. Wpisz `*CSS-dark*` w polu słów kluczowych artykułu.
2. Aktywuj ten skrypt renderowania w `template/inc_script/frontend_render/`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

Tag body brzmi wtedy `<body class="theme-dark">`. Aby dodać też ID poziomu, aktywuj dostarczony skrypt inicjujący `inject_body_id.php`: wypełnia on `$content['body_id']` identyfikatorem struktury pierwszego poziomu, a tag body dołącza go do id i atrybutu class, gdy są ustawione. W takim przypadku zakończ wartość klasy spacją, na przykład `'theme-dark level-'`, aby otrzymać `<body class="theme-dark level-2">`. Do samego stylowania sekcji prostszy jest sam `inject_body_id.php` — ustawia ID poziomu jako body id.

## Własne tagi zastępcze {/* #custom-replacement-tags */}
Skrypt renderowania zastępuje własne placeholdery. Niezawodny sposób to bezpośrednia zamiana na gotowej stronie:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Rejestrowanie tagów w `$content['globalRT']` też działa, ale tylko wtedy, gdy `parse_html_mode` ma wartość `after` lub `before+after`. Przy domyślnej wartości `before` przebieg zamian uruchamia się przed skryptami renderowania i tag pozostaje na stronie. Zobacz [Skrypty frontendu](../integrator/frontend-scripts/01-frontend-scripts.md).

## Nawigacja zaczynająca się na bieżącym poziomie {/* #navigation-starting-at-the-current-level */}
Zakodowane na stałe ID poziomów w `{NAV_LIST_UL:F,5,…}` przestają działać, gdy drzewo się zmienia. Zabezpiecz tag tagiem poziomu:

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

Nawigacja zaczyna się wtedy na pierwszym poziomie bieżącej ścieżki, co działa dla każdej sekcji najwyższego poziomu. Dwa końcowe parametry dodają klasy aktywnej ścieżki i aktywnego elementu do elementów listy. Pełna lista parametrów znajduje się na stronie [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

Nie włączaj przestarzałych tagów, aby stare tagi nawigacji, takie jak `{NAV_TABLE_COLUMN}`, działały. Zastąp je tagiem `{NAV_LIST_UL}` i CSS.

## Wielojęzyczne szablony i wiele domen {/* #multilingual-templates-and-multiple-domains */}
- Nadaj każdemu drzewu języka własny poziom i wybierz język dla poziomów i artykułów. Bloki `[LANG:de]…[/LANG:de]` w szablonach wyświetlają tekst tylko dla tego języka frontendu.
- Tokeny `@@Text@@` są rozwiązywane przez **Wygląd → T\u0142umaczenia szablonów**; zobacz [Języki](../editor/languages/01-languages.md).
- Język poziomu automatycznie ustawia atrybut `lang` strony.
- Język frontendu jest wybierany przez `?lang=de`, język treści, sesję, plik cookie lub język przeglądarki.
- Aby przekierowywać według przeglądarki lub domeny, aktywuj dostarczone przykłady `lang.init.php`, `lang_redirect.php` i `domaincheck.php`. Mapują domeny lub identyfikatory najwyższego poziomu na adresy URL stron głównych języków i używają przekierowań 301. Zobacz [Przekierowanie odwiedzających do ich języka](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- Gdy jedna instalacja obsługuje kilka domen, wymień je w `$phpwcms['trusted_hosts']`, aby generowane linki używały kanonicznego hosta.

## Znaczniki zależne od urządzenia {/* #device-specific-markup */}
Z `$phpwcms['render_device'] = 1;` szablony mogą zawierać warunki urządzenia:

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Połącz to z responsywnymi zestawami szablonów zamiast budować osobną witrynę mobilną.

## Czego się nauczyłeś {/* #what-you-learned */}
- Jak warunkowe sekcje bloków ukrywają puste kolumny i ograniczają znaczniki.
- Jak działają sekcje szablonów oparte na plikach, znaczniki komentarzy i komentarze w head.
- Jak kontrolować metadane, własne tagi i klasy body ze skryptu renderowania.
- Jak budować nawigację względną wobec poziomu i wielojęzyczne szablony.

## Następne kroki {/* #next-steps */}
- [Przepisy skryptów frontendu](frontend-scripts.md)
- [System szablonów](../integrator/templates/01-template-system.md)
- [Tagi zastępcze](../integrator/replacement-tags/01-overview.md)
