---
title: Stronicowanie części treści
description: Dzieli artykuł na strony za pomocą tagów stronicowania części treści i opcji menu.
sidebar_position: 6
---

# Stronicowanie części treści

Stronicowanie części treści zamienia jeden artykuł w kilka stron: każda część treści należy do strony stronicowania, a czytelnik porusza się za pomocą numerowanych łączy albo łączy poprzedni/następny. Poniższe tagi renderują się tylko wtedy, gdy artykuł używa stronicowania; gdy artykuł nie ma drugiej strony, cała sekcja `CP_PAGINATE` szablonu jest usuwana.

## Składnia {/* #syntax */}
```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Umieść je w szablonie podsumowania artykułu — szablonie zastępczym aktywnego zestawu szablonów, własnym szablonie podsumowania albo wariancie stronicowania. Ochron je pasującymi sekcjami nawiasów kwadratowych, na przykład `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, aby znaczniki znikały, gdy dany kierunek nie istnieje.

## Jak zbierane są strony {/* #how-pages-are-collected */}
Dla każdej części treści backend przechowuje numer strony stronicowania i opcjonalny tytuł strony. Strona `0` i strona `1` to ta sama strona; części treści bez numeru stronicowania należą do niej. Renderer zbiera odrębne strony tylko z części treści w bloku `CONTENT`, które są widoczne i mieszczą się w oknie publikacji/wygaśnięcia. Żądana strona przychodzi jako część po pierwszym myślniku identyfikatora artykułu, więc `index.php?aid=12-2` pokazuje stronę 2 artykułu 12.

Gdy pokazywana jest strona większa od 1, szablon podsumowania artykułu wraca do wariantu stronicowania, gdy istnieje: szablonu stronicowania w wybranym folderze szablonów, szablonu zastępczego stronicowania aktywnego zestawu szablonów, szablonu zastępczego starszego zestawu albo wbudowanego szablonu zastępczego z łączami poprzedni, następny i numerowanymi.

## Tagi {/* #tags */}
| Tag | Domyślne | Opis |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | Jedno łącze na stronę, etykieta = numer strony. Klasy łączy z `cp-paginate-link` i `cp-paginate-link-active`. Ochron przez `[CP_PAGINATE]…[/CP_PAGINATE]`. |
| `{CP_PAGINATE_PREV}` | — | Bezwzględny adres URL poprzedniej strony, pusty na stronie 1. |
| `{CP_PAGINATE_NEXT}` | — | Bezwzględny adres URL następnej strony, pusty na ostatniej stronie. |
| `{CP_PAGINATE_CLASS}` | — | Wartość klasy `cp-paginate-link`, ułatwienie dla szablonów poza standardowym renderowaniem listy. |

Numerowane łącza są budowane z atrybutów szablonu `cp-paginate`: każde łącze jest opakowane przez `link-prefix` i `link-suffix`, a jego etykieta przez `value-prefix` i `value-suffix`. Obsługa aktywnej strony używa klasy `cp-paginate-link-active`.

Gdy łącza następny/poprzedni nie są wyłączone w konfiguracji, renderer zapisuje też w nagłówku dokumentu elementy `link` z `rel="prev"` i `rel="next"` dla bieżącej strony.

## CP_PAGINATE_MENU {/* #cp_paginate_menu */}
`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` renderuje jedno łącze na stronę, używając zapisanego tytułu strony każdej strony jako etykiety (zastępczo: numer strony `#n`). Własne parametry nadpisują wartości domyślne:

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Parametr | Domyślne | Opis |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML przed łączem każdej pozycji. |
| 2 | `item_suffix` | `link-suffix` | HTML po łączu każdej pozycji. |
| 3 | `active_class` | `cp-paginate-link-active` | Klasa dla łącza aktywnej strony; gdy pusta, używana jest domyślna klasa `cp-paginate-link-active` (`page-link active`). |
| 4 | `hide_active` | `0` | `1` usuwa aktywną stronę z menu zamiast ją oznaczać. |

Przy własnych parametrach zewnętrzne opakowanie (`wrap-prefix` i `wrap-suffix`) jest pomijane; bez nich obowiązują wartości domyślne, więc menu renderuje się domyślnie jako lista `<ul class="pagination">`.

## Przykłady {/* #examples */}
Szablon z domyślnymi znacznikami:

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Wyjście dla dwustronicowego artykułu, gdy żądana strona przychodzi jako `aid=12-2`:

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Łącza poprzedni i następny chronione sekcjami:

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menu z tytułami stron i ukrytą aktywną stroną:

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- Strona 1 linkuje z powrotem do aliasu strony — aliasu artykułu, gdy artykuł go ma, inaczej aliasu poziomu, inaczej identyfikatora artykułu; wszystkie pozostałe strony używają identyfikatora artykułu i numeru strony, nawet gdy artykuł ma alias.
- Domyślne nazwy klas i atrybutów pochodzą z domyślnej konfiguracji: klasy `page-link`, `page-link active` i `page-link disabled` oraz atrybuty `cp-paginate` `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), z pustymi `value-prefix`, `value-suffix` i `href-disabled`. Szablon może je nadpisać w swoim domyślnym dołączanym szablonie.
- Znaczniki komentarza `CP_PAGINATE_START` i `CP_PAGINATE_END` wokół bloku stronicowania są usuwane, gdy stronicowanie działa, a cała sekcja znika, gdy artykuł nie ma stron.
- Łącze kanoniczne artykułu używa stronicowanego adresu URL (`aid=<id>-<page>`); zobacz [tagi meta i nagłówka](07-meta.md).
:::

## Zobacz także {/* #see-also */}
- [Tagi artykułu](05-article.md)
- [Tagi meta i nagłówka](07-meta.md)
- [Przegląd tagów zastępczych](01-overview.md)
