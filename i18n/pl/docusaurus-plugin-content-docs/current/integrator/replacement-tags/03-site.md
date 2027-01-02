---
title: Tagi witryny i serwera
description: Rozwiązuje adresy URL instalacji, ścieżki szablonów, wartości żądania i wynik pomocniczych tagów obrazów.
sidebar_position: 3
---

# Tagi witryny i serwera

Te tagi reprezentują ścieżki instalacji i wartości żądania. Działają wszędzie tam, gdzie uruchamiany jest przebieg zastępowania — w szablonach layoutu, szablonach części treści i kodzie nagłówka i stopki panelu administracyjnego.

## Składnia {/* #syntax */}
```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

Wszystkie są zwykłymi tagami bez parametrów.

## Tagi {/* #tags */}
| Tag | Rozwiązuje się na | Opis |
| --- | ----------- | ----------- |
| `{SITE}` | adres URL instalacji | Absolutny adres URL instalacji, uwzględniający protokół. Zobacz [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | ścieżka szablonu | Ścieżka URL bieżącego katalogu szablonu, na przykład `template/`. |
| `{PHPWCMS_URL}` | adres URL instalacji | Ta sama wartość co `{SITE}`; zobacz [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | ścieżka szablonu | Ta sama wartość co `{TEMPLATE}`. |
| `{IP}` | adres IP odwiedzającego | Adres IP klienta, anonimizowany w trybie RODO. Zobacz [Tryb RODO](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | ścieżka skalowania obrazów | `img/cmsimage.php` lub, gdy włączone jest przepisywanie adresów URL, `im`. |
| `{LAZY_LOADING}` | ciąg atrybutów ładowania | `loading="…" decoding="async"` z wartości konfiguracyjnej `lazy_loading` (`lazy`, `eager` lub `auto`, domyślnie `lazy`); puste po wyłączeniu. Części treści dołączają go do swoich tagów `img`. |
| `{RSSIMG}` | znaczniki ikony RSS | Wartość domyślna szablonu obrazu RSS, wbudowana ikona kanału w SVG. |

`{RSSIMG}` należy do [grupy RSS](10-rss.md) i wymieniono go tutaj tylko dla kompletności.

## Przykłady {/* #examples */}
`{SITE}` i `{TEMPLATE}` są zastępowane dwukrotnie, aby widziała je zarówno gotowa strona, jak i warstwa znaczników tekstu:

- W głównym przebiegu zastępowania, przed renderowaniem nawigacji.
- W warstwie znaczników tekstu po przetworzeniu tekstu części treści, więc `{SITE}` w tekście artykułu również jest rozwiązywane.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` działa w jednym przebiegu na końcu kaskady zastępowania, ponieważ części treści osadzają go w tagach obrazów podczas renderowania.

## PHPWCMS_URL {/* #phpwcms_url */}
`{SITE}` i `{PHPWCMS_URL}` przenoszą tę samą wartość, ale działają na różnych etapach:

| Tag | Używany w | Działa dla |
| --- | ------- | -------- |
| `{SITE}` | wynik strony i warstwa znaczników tekstu | każde żądanie frontendu |
| `{PHPWCMS_URL}` | globalny przebieg zastępowania | tekst wiadomości newslettera i wynik weryfikacji frontendu |

Używaj `{PHPWCMS_URL}` w szablonach, które trafiają zarówno do przeglądarki, jak i do tekstu wiadomości, na przykład w szablonie potwierdzenia newslettera. W pozostałych przypadkach używaj `{SITE}`.

## Tryb RODO {/* #gdpr-mode */}
Po włączeniu trybu RODO w pliku konfiguracyjnym `{IP}` zwraca zanonimizowany adres — druga połowa adresu jest zerowana (styl IPv4 `76.97.0.0`) — zamiast surowego adresu klienta. Tag jest rozwiązywany tylko w globalnym przebiegu zastępowania, więc jest dostępny w tekście wiadomości newslettera i w weryfikacji frontendu, a nie w głównym wyniku strony.

## Tagi nieobecne w 2.x {/* #tags-not-present-in-2x */}
Starsze wydania i dokumentacja zewnętrzna wymieniają dodatkowe tagi witryny, które już nie istnieją. Nie używaj ich; tabela pokazuje, co je zastąpiło:

| Usunięty tag | Zamiennik |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | zwykły tekst szablonu; nazwy poziomów pochodzą ze struktury, nawigacja z [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | niedostępny jako tag zastępczy |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | nieobsługiwane; użyj warunków urządzeń `<!--if:…-->` lub skryptu renderowania frontendu |
| `{PHPWCMS_DOMAIN}` | nieobsługiwany |

## Zobacz także {/* #see-also */}
- [Tagi meta i nagłówka](07-meta.md)
- [Funkcje logowania](09-login-functions.md)
- [RSS](10-rss.md)
- [Tagi funkcji i pozostałe](11-functions-misc.md)
