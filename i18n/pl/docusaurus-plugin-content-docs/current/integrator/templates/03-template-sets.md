---
title: Zestawy szablonów
description: Wybierz wbudowany zestaw szablonów, przypisz go do szablonu layoutu i zarządzaj dostarczanymi przez niego zasobami CSS i JavaScript.
sidebar_position: 3
---

# Zestawy szablonów

Zestaw szablonów pakuje szablony zapasowe, wartości domyślne szablonów i zasoby frameworka dla jednego frameworka CSS. Każdy szablon layoutu wybiera jeden zestaw szablonów.

Zestawy szablonów to sposób, w jaki phpwcms 2.x dostarcza gotowe frontendy. Zestaw zawiera kompletne szablony zapasowe dla każdej części treści, pliki CSS i JavaScript frameworka z licencjami oraz opcjonalne ustawienia wstępne layoutu strony. W świeżej instalacji kreator instalacji tworzy szablony layoutu z ustawień wstępnych wybranych zestawów, więc nowa witryna renderuje ostylowane strony bez edycji szablonu. Twoje własne szablony zawsze mają pierwszeństwo przed plikami zestawu, co oddziela dostosowania od dostarczanych plików i chroni je przed aktualizacjami.

![Selektor zestawu szablonów w edytorze szablonów](/img/manual/pl/template-sets/01-template-sets.webp)

## Wbudowane zestawy szablonów {/* #built-in-template-sets */}
| Zestaw | Dołączony framework | Uwagi |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Domyślny zestaw z kompletnymi szablonami zapasowymi |
| **Bootstrap 6** | Bootstrap 6.0 alpha, Bootstrap Icons | Zestaw podglądowy, dopóki Bootstrap 6 pozostaje w wersji alpha |
| **Tailwind CSS** | Tailwind CSS 4 | Wstępnie skompilowane style narzędziowe |
| **UIkit** | UIkit 3, ikony | Szablony UIkit z klasami `uk-*` |
| **Bulma** | Bulma 1.0 | Szablony kolumn, kart i formularzy Bulma |
| **Pico CSS** | Pico CSS 2 | Semantyczne szablony stylizowane przez Pico |
| **Plain** | brak | Semantyczne szablony bez frameworka |
| **Legacy** | brak | Oryginalne szablony zapasowe dla istniejących layoutów |

Domyślnym zestawem jest Bootstrap 5. Zestaw legacy nie ma zasobów frameworka i nie jest oferowany w kreatorze instalacji.

## Dostarczane szablony layoutu {/* #shipped-layout-templates */}
W świeżej instalacji kreator instalacji tworzy szablony layoutu z ustawień wstępnych layoutu strony każdego nowoczesnego zestawu. Z domyślnym zestawem otrzymasz te wpisy w **Wygląd** → **Szablony**:

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

Szablon **Full width** renderuje tylko treść. **Left sidebar** dodaje lewy pasek boczny z `{LEFT}`. **Right sidebar** dodaje prawy pasek boczny z `{RIGHT}`.

## Przypisanie zestawu szablonów {/* #assign-a-template-set */}
1. Otwórz **Wygląd** → **Szablony**.
2. Kliknij szablon layoutu, aby go edytować.
3. Wybierz zestaw w polu **Zestaw szablonów**.
4. Zapisz szablon.

Wybrany zestaw dotyczy całego szablonu layoutu, w tym jawnych szablonów części treści oraz wyjścia do druku lub PDF. Zestaw kontroluje też wartości domyślne szablonów i szablony zapasowe używane przez wszystkie strony szablonu.

Istniejące szablony layoutu bez zapisanego zestawu są rozwiązywane do `legacy`.

## Zasoby i biblioteki szablonów {/* #template-assets-and-libraries */}
Każdy zestaw znajduje się w swoim katalogu pod `template/sets/<slug>/`:

| Katalog | Zawartość |
| --- | --- |
| `tmpl/` | Szablony zapasowe dla części treści i funkcji |
| `custom/` | Nakładka zestawu z wybieralnymi wariantami części treści i ustawieniami |
| `css/` | CSS specyficzny dla zestawu |
| `js/` | JavaScript specyficzny dla zestawu |
| `img/` | Obrazy specyficzne dla zestawu |
| `vendor/` | Dołączone pliki frameworka i licencje |
| `module/` | Nadpisania szablonów modułów |

Manifest zestawu listuje zasoby CSS i JS, które phpwcms emituje do nagłówka strony. Zasoby zestawu ładują się przed CSS szablonu z pola **Plik css** szablonu layoutu. Katalogi `css/`, `js/`, `img/` i `vendor/` są publiczne. Katalogi `tmpl/`, `custom/`, `module/` i pliki manifestu PHP są zablokowane przed bezpośrednim dostępem przez sieć.

Szablony odwołują się do plików lokalnych zestawu przez `{SET}`. Rozwiązuje się on do ścieżki aktywnego zestawu pod `template/sets/<slug>/`. Symbol zastępczy jest pusty dla zestawu `legacy`.

Zestawy są samodzielne. Nie ładują plików z `template/lib/` ani z CDN.

## Warianty części treści z zestawów {/* #content-part-variants-from-sets */}
Każdy zestaw udostępnia wybieralne warianty części treści. Selektor szablonu części treści listuje je z prefiksem zestawu, na przykład `bootstrap-5:gallery-cards.tmpl`.

| Część treści | Warianty | Zestawy |
| --- | --- | --- |
| Obrazy | `gallery-cards.tmpl`, `gallery-grid.tmpl` | Wszystkie zestawy |
| Obrazy specjalne | `gallery-cards.tmpl` | Wszystkie zestawy |
| Lista plików | `cards.tmpl`, `singleline.tmpl` | Wszystkie zestawy |
| FAQ | `cards.tmpl`, `accordion.tmpl` | Wszystkie zestawy |
| Zakładki | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Zakładki | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Wybór wariantu zapisuje nazwę szablonu z kwalifikatorem zestawu w części treści.

## Katalog szablonów witryny {/* #site-template-directory */}
Katalog `template/lib/` zawiera biblioteki dla znaczników szablonu poza zestawami:

| Biblioteka | Przeznaczenie |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | CSS Bootstrap i pakiet JS dla starszych layoutów |
| `jquery/` | Wersje i wtyczki jQuery |
| `glightbox/` | Lightbox dla galerii obrazów |
| `cookieconsent2/`, `cookieconsent3/` | Skrypty i motywy zgody na pliki cookie |
| `splide/` | Suwak |
| `simplegmaps/` | Otoczka Google Maps |
| `video-js/` | Odtwarzacz wideo |
| `swfobject/` | Starsza treść Flash |

Nie odwołuj się do `template/lib/` z zestawu. W nowoczesnym layoucie używaj zasobów dostarczanych przez zestaw.

## Zmiana zestawu szablonów {/* #switch-the-template-set */}
1. Otwórz **Wygląd** → **Szablony**.
2. Otwórz szablon layoutu.
3. Wybierz nowy zestaw w **Zestaw szablonów**.
4. Zapisz szablon.
5. Sprawdź w wyjściu frontendu, czy nie ma zduplikowanych linków frameworka w polu **Nagłówek html**.

Gdy szablon layoutu nadal zawiera ręcznie Bootstrap lub Bootstrap Icons w polu **Nagłówek html**, usuń te linki po wybraniu zestawu Bootstrap 5. W przeciwnym razie strona zawiera zasoby dwukrotnie.

## Powiązane projekty {/* #related-projects */}
Dołączone frameworki i biblioteki to projekty open source. Ich pliki są dostarczane pod `template/sets/<slug>/vendor/` wraz z plikami licencji.

| Zestaw lub biblioteka | Projekt |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 i podgląd Bootstrap 6 |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — lightbox dla galerii |
| **jQuery** | [jquery.com](https://jquery.com/) — używane przez `template/lib/jquery/` i wtyczki |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — baner zgody |
| **Splide** | [splidejs.com](https://splidejs.com/) — biblioteka suwaka |
| **Video.js** | [videojs.com](https://videojs.com/) — odtwarzacz wideo |
| **SimpleGmaps** | [subzane.github.io/simplegmaps](https://subzane.github.io/simplegmaps/) — otoczka Google Maps |

Pełna lista z licencjami znajduje się na stronie **About** w backendzie oraz w README repozytorium phpwcms. Zobacz też [Struktura katalogów](../../getting-started/08-directory-structure.md), aby poznać układ folderów `template/sets/` i `template/lib/`.

## Powiązane strony {/* #related-pages */}
- [System szablonów](01-template-system.md)
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Struktura katalogów](../../getting-started/08-directory-structure.md)
- [Porady integratora](../../tips/integrator-tips.md)
