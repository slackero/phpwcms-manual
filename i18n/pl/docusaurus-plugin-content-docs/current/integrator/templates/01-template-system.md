---
title: System szablonów
description: Dowiedz się, jak phpwcms składa strony frontendu z szablonów layoutu, layoutów stron, zestawów szablonów i szablonów części treści.
sidebar_position: 1
---

# System szablonów

phpwcms rozdziela layout strony od treści. Każda strona frontendu jest składana z szablonu layoutu, layoutu strony i szablonów części treści na stronie.

![Przegląd szablonów w backendzie phpwcms](/img/manual/pl/template-system/01-templates.webp)

## Elementy składowe {/* #building-blocks */}
| Element | Przeznaczenie | Zarządzany w |
| --- | --- | --- |
| Szablon layoutu | Zawiera szkielet HTML, teksty bloków, CSS, JavaScript i ustawienia śledzenia | **Wygląd** → **Szablony** |
| Layout strony | Definiuje sposób składania bloków oraz szerokość i styl każdego bloku | **Wygląd** → **Układ strony** |
| Zestaw szablonów | Zapewnia szablony zapasowe i CSS/JS frameworka dla całego szablonu layoutu | Selektor **Zestaw szablonów** w szablonie layoutu |
| Szablon części treści | Kontroluje znaczniki jednej części treści | Selektor szablonu w oknie dialogowym części treści |

Wymagany jest zarówno szablon layoutu, jak i layout strony. Bez layoutu strony frontend nie może złożyć strony.

## Jak składana jest strona {/* #how-a-page-is-assembled */}
1. Poziom struktury otwiera artykuł.
2. Szablon layoutu dostarcza teksty bloków dla nagłówka, treści głównej, lewej i prawej kolumny, stopki, własnych bloków i bloku błędu.
3. Teksty bloków zawierają tagi layoutu takie jak `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` i `{FOOTER}`.
4. Części treści przypisane do bloku trafiają w pasujące tagi.
5. Każda część treści renderuje się przez wybrany szablon części treści.
6. Layout strony decyduje o trybie renderowania i wymiarach bloków wokół tekstów bloków.

Przypisanie części treści do bloku używa selektora bloku w oknie dialogowym części treści. Zastrzeżonych nazw `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` i `SYSTEM` nie można używać jako nazw własnych bloków.

## Szablon layoutu a layout strony {/* #layout-template-and-page-layout */}
Szablon layoutu zawiera edytowalne teksty bloków. Rozszerzenia nagłówka HTML oraz treść bloków nagłówka, treści głównej, lewej, prawej kolumny, stopki i błędu zapisujesz w edytorze szablonów.

Layout strony zawiera reguły składania. Wybiera renderowanie własne, tabelaryczne lub div i przechowuje szerokości, kolory, tła i klasy dla każdego bloku. W trybie renderowania własnego teksty bloków są wyprowadzane zgodnie z zapisem. W trybach tabeli i div layout strony otacza bloki stałą strukturą kolumn.

## Gdzie znajdują się szablony {/* #where-templates-live */}
Wszystkie szablony znajdują się w katalogu `template/` instalacji:

| Lokalizacja | Zawartość |
| --- | --- |
| `template/sets/<slug>/` | Samodzielne zestawy szablonów z `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` i opcjonalnym `module/` |
| `template/inc_cntpart/<type>/` | Szablony części treści witryny; pliki tutaj mają pierwszeństwo przed plikami zestawu |
| `template/inc_settings/template_default/` | Pliki nadpisujące wartości domyślne szablonów |
| `template/inc_cntpart/template-sections/` | Pliki tekstowe, które mogą zastąpić teksty bloków w szablonie layoutu |
| `template/inc_css/` | Arkusze stylów wybieralne w szablonie layoutu |
| `template/inc_js/` | Skrypty frontendu specyficzne dla witryny |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Skrypty hooków frontendu |
| `template/lib/` | Dołączone biblioteki dla znaczników szablonu |

Katalogi witryny, takie jak `template/inc_cntpart/` i `template/inc_settings/template_default/`, znajdują się poza zestawami szablonów. Twoje dostosowania przetrwają aktualizacje zestawów.

## Zestawy szablonów i szablony zapasowe {/* #template-sets-and-fallbacks */}
Każdy szablon layoutu wybiera jeden zestaw szablonów. Zestaw dostarcza zasoby frameworka i szablony zapasowe dla części treści, które nie mają jawnego szablonu.

Kolejność szablonów zapasowych dla szablonu części treści:

1. Wybrany szablon: nazwa z kwalifikatorem zestawu `<set>:<name>` jest rozwiązywana do `custom/cntpart/<type>/<name>` tego zestawu. Nazwa bez kwalifikatora jest rozwiązywana do `template/inc_cntpart/<type>/<name>`, a następnie do `custom/cntpart/<type>/<name>` aktywnego zestawu.
2. Szablon zapasowy aktywnego zestawu `custom/tmpl/<name>.tmpl`, następnie `tmpl/<name>.tmpl`.
3. Szablon zapasowy starszego zestawu `sets/legacy/custom/tmpl/<name>.tmpl`, następnie `sets/legacy/tmpl/<name>.tmpl`.
4. Wbudowane minimalne znaczniki renderera, gdy istnieją.

Jeśli poziom struktury nie ma przypisanego szablonu layoutu, używany jest szablon oznaczony jako domyślny. Jeśli szablon layoutu nie odwołuje się do layoutu strony, używany jest layout strony oznaczony jako domyślny.

## Domyślny zestaw szablonów {/* #default-template-set */}
Domyślnym zestawem jest `bootstrap-5`. Zawiera Bootstrap 5 i Bootstrap Icons oraz dostarcza szablony zapasowe dla wszystkich części treści.

Zestaw `legacy` zawiera oryginalne szablony zapasowe bez zasobów frameworka. Istniejące szablony layoutu bez wybranego zestawu są rozwiązywane do `legacy`.

Świeże instalacje tworzą szablony layoutu z ustawień wstępnych layoutu strony wybranych zestawów podczas instalacji. Ustawienia wstępne `Full width`, `Left sidebar` i `Right sidebar` obejmują typowe układy.

## Sprawdzenie przypisania strony {/* #check-the-assignment-of-a-page */}
1. Otwórz **Wygląd** → **Układ strony** i sprawdź, czy istnieje domyślny layout strony.
2. Otwórz **Wygląd** → **Szablony** i wybierz szablon layoutu.
3. Sprawdź pola **Układ strony** i **Zestaw szablonów**.
4. Otwórz poziom struktury i sprawdź wybrany szablon.
5. Otwórz artykuł i sprawdź blok oraz szablon każdej części treści.

## Powiązane strony {/* #related-pages */}
- [Layout strony](02-layout-templates.md)
- [Zestawy szablonów](03-template-sets.md)
- [Wartości domyślne szablonów](04-template-defaults.md) — `$template_default`, pliki nadpisujące i tablica ustawień
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
