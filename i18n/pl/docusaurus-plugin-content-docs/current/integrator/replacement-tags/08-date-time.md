---
title: Data i czas
description: Dokumentuje stałe i parametryczne tagi zastępcze daty i czasu oraz ich opcje formatowania.
sidebar_position: 8
---

# Data i czas

Istnieją dwie grupy tagów daty: tagi stałe, które biorą format z konfiguracji, oraz tagi parametryczne, które podają format PHP `date()` bezpośrednio w tagu.

## Składnia {/* #syntax */}
```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Tagi stałe {/* #fixed-tags */}
| Tag | Domyślny format | Opis |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Bieżąca data, pełna (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Bieżąca data, średnia (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Bieżąca data. |
| `{DATE_ARTICLE}` | `Y/m/d` | Data wyświetlanego artykułu, sformatowana domyślnym szablonem daty artykułu. |
| `{TIME_LONG}` | `H:i:s` | Bieżący czas z sekundami. |
| `{TIME_SHORT}` | `H:i` | Bieżący czas. |
| `{TIME_ARTICLE}` | `H:i` (krótki format czasu) | Czas wyświetlanego artykułu. |

Stałe tagi daty formatują według domyślnych ustawień szablonu daty, więc ustawienie języka daty lokalizuje nazwy miesięcy i dni. Wszystkie wartości mają domyślne z konfiguracji; w domyślnych ustawieniach szablonu konfigurujesz klucz języka i ciągi formatu.

## Tagi parametryczne {/* #parametric-tags */}
Parametryczny przebieg daty działa na złożonej stronie po renderowaniu artykułu i dla każdego wpisu w szablonach listy artykułów, zastępując:

| Tag | Użyta data |
| --- | --------- |
| `{DATE:format}` | Data artykułu w widoku artykułu, w przeciwnym razie bieżący czas. |
| `{NOW:format}` | Zawsze bieżący czas. |
| `{LIVEDATE:format}` | Data publikacji artykułu. Treść `[LIVEDATE]…[/LIVEDATE]` pozostaje tylko, gdy data jest ustawiona. |
| `{KILLDATE:format}` | Data wygaśnięcia artykułu. Treść `[KILLDATE]…[/KILLDATE]` pozostaje tylko, gdy data jest ustawiona. |

Poza widokiem szczegółów artykułu przebieg używa bieżącego czasu dla wszystkich czterech wartości, więc `{LIVEDATE:…}` i `{KILLDATE:…}` renderują tam bieżący czas.

Format podąża za kodami PHP `date()`.

### Parametr lang {/* #lang-parameter */}
```
{DATE:j. F Y lang=de}
```

Gdy tag kończy się ` lang=<dwie litery>`, renderer przełącza się na zlokalizowane nazwy dni tygodnia i miesięcy dla tego języka. Dostarczone pliki języka daty obejmują języki phpwcms, z aliasami `cz` do `cs`, `se` do `sv`, `vn` do `vi`, `el` do `gr`, `uk` do `ua`, `zh` do `zh-cn` i `in` do `id`. Pusty język używa `{DOCTYPE_LANG}`.

Bez parametru `lang` litery formatu dni tygodnia i miesięcy nadal lokalizują się automatycznie, gdy język dokumentu nie jest `en`, a format zawiera `M`, `F`, `D` lub `l`; w przeciwnym razie uruchamia się zwykły format `date()`.

### Opcja set {/* #set-option */}
```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

Callbacks daty akceptują końcowe ` set=` w części formatu: wartość numeryczna to bezpośredni znacznik czasu, ciąg jest parsowany do znacznika czasu. Bez niego tag używa daty artykułu.

## Wariant GMDATE {/* #gmdate-variant */}
Jeszcze jedna para parametryczna dotyczy tylko tekstu poczty newslettera i weryfikacji frontendu, nie zwykłych stron:

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` przyjmuje znacznik czasu albo ciąg daty; `{GMDATE:…}` renderuje UTC. Na zwykłych stronach używaj rodziny `{DATE:…}` powyżej.

## SORTDATE {/* #sortdate */}
Część treści aktualności dodaje `{SORTDATE:format}` w swoich szablonach wpisów, powiązany z datą sortowania wpisu — tag o zakresie części treści. Tag rozwiązuje się przez te same callbacks daty co powyżej.

## Przykłady {/* #examples */}
```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- Starsza dokumentacja wymienia `{DATE_M_<format>}` i podobne warianty miesięcy; w phpwcms 2.x nie ma takiego handlera. Użyj `{DATE:format lang=xx}`, aby uzyskać zlokalizowane wyjście.
- `{DOCTYPE_LANG}` ustawia domyślny język dokumentu dla lokalizacji daty; zobacz [tagi meta i nagłówka](07-meta.md).
- Daty artykułu zasilające tagi parametryczne opisano w [tagach artykułu](05-article.md).
:::

## Zobacz także {/* #see-also */}
- [Tagi artykułu](05-article.md)
- [Tagi meta i nagłówka](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
