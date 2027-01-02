---
title: NAV_LIST_UL
description: Renderuje drzewo poziomów struktury jako nawigację ul/li z wariantami zwijanymi, Bootstrap i menu artykułów.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` to podstawowy tag zastępczy nawigacji. Renderuje drzewo poziomów struktury jako znaczniki `ul/li`. Działa zarówno w szablonach layoutu, szablonach części treści, jak i w kodzie nagłówka i stopki panelu administracyjnego; można go umieszczać tyle razy, ile potrzeba.

## Składnia {/* #syntax */}
```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

Wszystkie parametry oddziela się przecinkami. Nieustawione parametry końcowe można pozostawić puste (`,,`). Nie ujmuj nazw klas ani wartości w nawiasy klamrowe.

## Parametry {/* #parameters */}
| # | Nazwa | Domyślnie | Opis |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(puste)* | Wariant wyjścia, zobacz tabelę typów menu poniżej. |
| 2 | `start_id` | `0` | Identyfikator poziomu struktury, od którego zacząć; `0` = korzeń. |
| 3 | `max_depth` | `0` | Maksymalna głębokość poziomu; `0` = wszystkie poziomy. |
| 4 | `class_path` | *(puste)* | Klasy aktywnej ścieżki i list, oddzielone `\|`: pierwsza wartość to klasa aktywnej ścieżki i aktywnego elementu `<li>`, kolejne wartości to klasy `<ul>` dla poszczególnych głębokości (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(puste)* | Klasy aktywne, oddzielone `\|`: pierwsza wartość na aktywnym `<li>`, druga na aktywnym `<a>` (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(puste)* | Prefiks identyfikatorów elementów: każda lista otrzymuje `id="<name>_<level_id>"`, a każdy element `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` wyłączone, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (domyślny prefiks klasy `nav-level-` plus głębokość). Wartości powyżej 3 wracają do `2`, wartości poniżej 0 do `0`. |
| 8 | `wrap_link_text` | *(puste)* | Opakowanie tekstu linku: `prefix\|suffix` wokół tekstu wewnątrz elementu `<a>`. |
| 9 | `articlemenu` | *(puste)* | Opcje listy artykułów, istotne tylko dla typów menu artykułów — zobacz poniżej. |

## Typy menu {/* #menu-types */}
| Typ | Działanie |
| ---- | -------- |
| *(puste)* | Zwykłe pełne menu, wszystkie poziomy rozwinięte. |
| `A` | Dołącza tytuły artykułów każdego poziomu jako elementy menu. |
| `AH` | `A`, ale pomija pierwszy artykuł (zapobiega podwojeniu linku nadrzędnego). |
| `B` | Znaczniki `<li class="dropdown">` zgodne z listą rozwijaną Bootstrap. |
| `BA` / `BAH` | Bootstrap plus artykuły, opcjonalnie z ukrytym pierwszym artykułem. |
| `P` | Renderuje także link poziomu nadrzędnego. |
| `PB` | Link poziomu nadrzędnego plus znaczniki listy rozwijanej Bootstrap. |
| `PA` / `PBA` / `PBAH` | Warianty typów artykułów z linkiem nadrzędnym. |
| `F` | Zwinięte: rozwija się tylko aktywna ścieżka. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Zwinięte warianty łączone (zwinięcie plus artykuły lub link nadrzędny). |
| `HCSS` / `HCSSP` | Poziome przykładowe menu CSS, opcjonalnie z linkiem nadrzędnym. |
| `VCSS` / `VCSSP` | Pionowe przykładowe menu CSS, opcjonalnie z linkiem nadrzędnym. |

`HCSS`, `HCSSP`, `VCSS` i `VCSSP` generują otaczający szkielet `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` lub `<div class="vcssp_menu">` (typ małymi literami plus `_menu`), przeznaczony jako punkt wyjścia dla własnego CSS.

## Opcje menu artykułów {/* #article-menu-options */}
Dziewiąty parametr jest używany tylko przez typy zawierające `A`. Jest oddzielony pionowymi kreskami, z podwartościami oddzielonymi dwukropkami. Poniższy przykładowy zapis pokazuje wszystkie miejsca w jednym tagu:

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Pole | Wartości | Przeznaczenie |
| ---- | ------ | ------- |
| 1 | głębokość początkowa (liczba całkowita) | Menu artykułów renderuje się od tej głębokości rekurencji; pusta wartość lub `0` renderuje na każdej głębokości. |
| 2 | `W×H[×1]` | Rozmiar obrazu podsumowania artykułu; końcowe `×1` włącza przycinanie. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Źródło tekstu: opis podsumowania, tytuł menu artykułu lub tekst zajawki; tekst linku wraca do tytułu artykułu, gdy nie ustawiono menutitle. Dodatnie `N` = limit słów, ujemne `N` = limit znaków. |
| 4 | `inside` | Renderuj span podsumowania wewnątrz linku, a nie po nim. |
| 5 | HTML | Własny szablon opakowania podsumowania z placeholderami `[%IMAGE%]`, `[%IMAGE_NAME%]` i `[%TEXT%]`; domyślnie `<span class="amenu-extended">…</span>`. |

## Wynik {/* #output */}
Renderer produkuje zagnieżdżone elementy `<ul>`, jedną klasę na głębokość (nazwy `nav-level-<depth>`, gdy `wrap_ul_div` ma wartość `3`), z aktywną ścieżką oznaczoną klasami z parametrów 4 i 5. Wpisy artykułów używają obrazu podsumowania i tekstu zajawki skonfigurowanych w opcjach menu artykułów.

Typowe użycie w szablonie layoutu:

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Przykłady {/* #examples */}
Pełne rozwinięte menu od korzenia, dwa poziomy w głąb:

```
{NAV_LIST_UL:,0,2}
```

Zwinięte menu z klasą aktywnej ścieżki i klasą aktywnego linku:

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Lista rozwijana Bootstrap z tytułami artykułów i obrazami podsumowań:

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
Przestarzałe tagi nawigacji — `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` i `{NAV_TABLE_COLUMN}` — nadal istnieją, ale są renderowane tylko wtedy, gdy w pliku konfiguracyjnym włączono tryb przestarzały. Nie używaj ich w nowych szablonach.
:::

:::note
Link wylogowania felogin pojawia się jako wirtualny ostatni poziom w nawigacji, gdy w pliku INI logowania skonfigurowano link wylogowania; renderer nawigacji traktuje go jak zwykły wpis.
:::

## Zobacz także {/* #see-also */}
- [Przegląd tagów zastępczych](01-overview.md)
- [Tagi witryny i serwera](03-site.md)
- [Tagi funkcji i pozostałe](11-functions-misc.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
