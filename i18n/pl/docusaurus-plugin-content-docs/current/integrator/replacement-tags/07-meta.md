---
title: Tagi meta i nagłówka
description: Wyjaśnia, jak phpwcms wypełnia tytuł strony, opis, słowa kluczowe, łącza kanoniczne, Open Graph i inne wartości nagłówka.
sidebar_position: 7
---

# Tagi meta i nagłówka

phpwcms buduje nagłówek dokumentu automatycznie: doctype i język dokumentu, typ treści, base href, tytuł strony, opis, słowa kluczowe, łącze kanoniczne i meta udostępniania społecznościowego. Dodajesz do niego wpisy nagłówka rejestrowane przez skrypt renderowania frontendu albo własny kod w polach nagłówka szablonu.

## Składnia {/* #syntax */}
```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` to jedyny tag zastępczy w tej grupie. Pozostałe wartości nagłówka są tworzone z artykułu, poziomu i ustawień konfiguracji opisanych poniżej.

## Język dokumentu {/* #document-language */}
Atrybut `lang` elementu `html` pochodzi z ustawienia języka doctype. Symbol zastępczy `{DOCTYPE_LANG}` znajduje się w ciągu szablonu doctype i otrzymuje dwuliterowy kod języka frontendu (na przykład `en`, `de`). Przy włączonym `use_content_lang` język poziomu struktury nadpisuje domyślny, więc przetłumaczone poddrzewo obsługuje pasujący atrybut `lang`. Ta sama wartość zasila `og:locale` i zlokalizowane [tagi daty](08-date-time.md).

Doctype XHTML (tryby 1 i 2) emitują dodatkowo `xml:lang`; formy HTML 4.01 i HTML5 emitują tylko `lang`.

## Tytuł strony {/* #page-title */}
phpwcms zapisuje tytuł strony w elemencie `title`. Wartość buduje się z trzech części — tytułu układu, nazwy poziomu struktury i tytułu artykułu — łączonych w kolejności skonfigurowanej przez `layout_title_order` (domyślnie `0`: tytuł układu, poziom, artykuł), połączonych przez `layout_title_spacer` (domyślnie ` | `). Kolejności `1` do `14` tworzą inne kombinacje aż do pojedynczej części; puste części wypadają, a duplikaty się scalają.

Własny tytuł wygrywa ze złożonym: tytuł strony artykułu dla artykułu, tytuł strony poziomu dla poziomu. Pary tagów zastępczych wewnątrz tytułu strony są czyszczone przed wyjściem — pary `{TAG}…{/TAG}` są zastępowane ich wewnętrzną treścią — więc zbłąkane tagi nigdy nie przeciekają do tytułu.

| Źródło | Priorytet |
| ------ | -------- |
| Pole tytułu strony artykułu | 1 — widok szczegółów artykułu |
| Pole tytułu strony poziomu | 2 — widok poziomu i tryb listy |
| Tytuł złożony z układu, poziomu i artykułu | 3 — zastępczy |

## Opis i słowa kluczowe {/* #description-and-keywords */}
| Wartość | Źródło | Zachowanie |
| ----- | ------ | -------- |
| `description` | Pole Description wyświetlanego artykułu | Dodawane, gdy artykuł je definiuje; zasila `og:description`. |
| `description` | Tekst informacyjny bieżącego poziomu | Zastępcze, gdy strona nie ma jeszcze opisu, a poziom ma tekst informacyjny. |
| `keywords` | Słowa kluczowe artykułu plus słowa kluczowe poziomu | Scalane, słowa kluczowe klasy `*CSS-…*` są odfiltrowywane, dodawane jako jedno meta `keywords`, gdy żadne nie zostało zdefiniowane. |

Automatyczny opis i słowa kluczowe są dodawane do własnego bloku nagłówka tylko wtedy, gdy wcześniej nie ustawiono meta `description` lub `keywords` — szablon albo skrypt renderowania frontendu może ustawić ten sam wpis wcześniej, aby zachować własną wartość.

Robots: gdy metadane artykułu definiują `noindex` lub `nofollow`, phpwcms emituje element meta `robots` i pasujący nagłówek HTTP `X-Robots-Tag`.

## Łącze kanoniczne {/* #canonical-link */}
Łącze kanoniczne jest rozwiązywane w tej kolejności:

| Źródło | Pole lub ustawienie | Zachowanie |
| ------ | ---------------- | -------- |
| Własne kanoniczne artykułu | Pole canonical artykułu | Zastępuje każde inne kanoniczne. |
| Własne kanoniczne poziomu | Pole canonical poziomu | Wartości względne rozwiązują się względem adresu URL instalacji; wartość zaczynająca się od `{SITE}` najpierw rozwija się do adresu URL instalacji. |
| Automatyczne kanoniczne | domyślnie, o ile nie ustawiono `canonical_off` | Wskazuje alias artykułu albo alias poziomu, gdy poziom pokazuje dokładnie jeden artykuł. |
| Wyłączone | Ustawienie `canonical_off` | Brak łącza kanonicznego. |

Przy włączonym `force301_2struct` automatyczne kanoniczne zamienia się w prawdziwe przekierowanie 301 do aliasu poziomu tam, gdzie przekierowanie jest dozwolone. Poziom może wykluczyć się z przekierowania, a żądania POST i widoki stronicowane częściami treści zachowują swój adres URL. Przekierowanie poziomu do jego aliasu uruchamia się wcześniej dla zwykłych adresów URL poziomu (`force301_2struct`) i dla adresów URL artykułów z aliasem (`force301_id2alias`).

## Open Graph i udostępnianie społecznościowe {/* #open-graph-and-social-sharing */}
Gdy renderowanie łączy społecznościowych jest włączone, a strona pozwala na udostępnianie (na poziomie lub artykule), renderer dodaje:

| Meta | Wartość |
| ---- | ----- |
| `og:type` | `website` na stronach poziomów, `article` na stronach artykułów. |
| `og:title` | Oczyszczony tytuł Open Graph — tytuł artykułu, nazwa poziomu lub tytuł układu, z wyczyszczonymi parami `{TAG}…{/TAG}`. |
| `og:url` | Adres URL strony bez wartości GET `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` i `subscribe`. |
| `og:site_name` | Tytuł układu, gdy ustawiony. |
| `og:locale` | Ustawiony przez skrypt frontendu, inaczej kanoniczny locale z `{DOCTYPE_LANG}` z domyślnym językiem i `en` jako wartościami zastępczymi. |
| `og:description` | Opis artykułu, gdy ustawiony. |
| `og:image` | Obraz sklepu, aktualności lub artykułu w skonfigurowanym rozmiarze obrazu Open Graph (domyślnie `1200x630x0`; `1200x630x1` jest używane tylko wtedy, gdy ustawienie jest puste), inaczej domyślny obraz Open Graph, gdy istnieje. |

Twitter i X Cards: `twitter:card` domyślnie ma wartość `summary_large_image`, gdy strona ma obraz, inaczej `summary`. Komentarz szablonu `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` lub `<!--TWITTER:app-->` nadpisuje ją, podobnie jak wartość `twitter:card` ustawiona przez skrypt frontendu. `twitter:site` pochodzi ze skonfigurowanej wartości Twitter site; `twitter:creator` pochodzi z nazwy autora artykułu, gdy zaczyna się od `@`.

## Meta generatora {/* #generator-meta */}
Element meta `generator` i nagłówek `X-phpwcms-Release` renderują się, o ile generator nie jest wyłączony w konfiguracji albo instalacja nie działa w trybie whitelabel.

## Base href i viewport {/* #base-href-and-viewport */}
phpwcms dodaje element base, gdy ustawiono `base_href` (`true` używa adresu URL instalacji; ścieżka używa tej ścieżki), oraz meta `viewport` z ustawienia `viewport`. Przebieg doctype zapisuje też meta typu treści z zestawu znaków instalacji albo krótką formę HTML5 `<meta charset="…">` w trybie doctype 3 (`<!DOCTYPE html>`).

## Dodawanie meta ze skryptów {/* #adding-meta-from-scripts */}
Skrypty renderowania frontendu rejestrują dodatkowe wpisy nagłówka za pomocą `set_meta($name, $content, $type, $return, $allow_multiple)`:

| Wartość | Domyślne | Opis |
| ----- | ------- | ----------- |
| Nazwa lub właściwość | — | Nazwa meta (`description`) lub właściwość (`og:image`). |
| Treść | — | Wartość, escapowana HTML na wyjściu. |
| Typ atrybutu | `name` | `name`, `property`, `itemprop`, `http-equiv` lub dowolna nazwa atrybutu. |
| Zwróć znaczniki | wyłączone | Włączone zwraca zbudowany ciąg meta zamiast rejestrować go w kodzie nagłówka. |
| Zezwól na wiele | wyłączone | Włączone dołącza zamiast nadpisywać — używane dla kilku wartości `og:image`. |

## Przykłady {/* #examples */}
```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Własne wpisy nagłówka są wstawiane tak, jak zapisano, i nie przechodzą przez przebieg zastępowania. Wpisz pełny adres URL dla wpisu `og:image`, na przykład `https://example.com/images/share.png`; tag `{SITE}` w kodzie nagłówka pozostaje dosłowny.

:::note
- `{DOCTYPE_LANG}` wybiera też zlokalizowane nazwy miesięcy i dni w [tagach daty](08-date-time.md).
- `{SITE}` wewnątrz wartości kanonicznej rozwija się do adresu URL instalacji; zobacz [tagi witryny i serwera](03-site.md).
- Wartość zaczynająca się od `{SITE}` w adresie URL formularza logowania rozwija się w ten sam sposób; zobacz [funkcje logowania](09-login-functions.md).
:::

## Zobacz także {/* #see-also */}
- [Tagi witryny i serwera](03-site.md)
- [Tagi artykułu](05-article.md)
- [Data i czas](08-date-time.md)
- [Funkcje logowania](09-login-functions.md)
