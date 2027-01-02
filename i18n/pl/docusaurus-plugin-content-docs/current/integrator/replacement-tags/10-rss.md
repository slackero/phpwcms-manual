---
title: RSS
description: Dokumentuje tag zastępczy ikony RSS i znaczniki łącza kanału dla szablonów frontendu.
sidebar_position: 10
---

# RSS

phpwcms udostępnia kanały ze swojego punktu końcowego kanałów, a warstwa szablonu oferuje tag ikony RSS oraz znaczniki łącza kanału.

## Składnia {/* #syntax */}
```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Tagi {/* #tags */}
| Tag | Domyślne | Opis |
| --- | ------- | ----------- |
| `{RSSIMG}` | wbudowana ikona kanału SVG | Zastępowane domyślnym ustawieniem szablonu obrazu RSS. Wartość domyślna to wbudowana ikona kanału SVG (`width="14" height="14"`, fill `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Znaczniki tekstowe, które stają się łączem do `feeds.php?feed=<id>`; wewnętrzny tekst to etykieta łącza. |

## `{RSSIMG}` {/* #rssimg */}
```
{RSSIMG}
```

Nadpisz domyślne ustawienie szablonu obrazu RSS w pliku nadpisującym domyślne ustawienia szablonu, aby umieścić własne znaczniki ikony. `{RSSIMG}` jest rozwiązywany w późnym bloku kaskady z pozostałymi globalnymi tagami (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` i `{BROWSE}`), po symbolach zastępczych formularza wyszukiwania.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Znaczniki łącza kanału {/* #feed-link-markup */}
Warstwa znaczników tekstowych zamienia poniższy wzorzec w łącze do `feeds.php?feed=<id>`:

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

Klasa łącza pochodzi z domyślnego ustawienia szablonu klasy `link-rss` (domyślnie `link-rss`). Identyfikatory kanałów i ich definicje pochodzą z pliku konfiguracji kanałów.

## Przykłady {/* #examples */}
Połącz kanał dostarczoną ikoną:

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Użyj formy znaczników tekstowych wewnątrz części treści:

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Szablon listy kanału (część treści 22) {/* #feed-listing-template-content-part-22 */}
Część treści importu kanału RSS dostarcza własne pola szablonu, rozwiązywane w obrębie tej części treści — `{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` oraz pola wpisów wewnątrz `{ITEMS}`. Należą do dokumentacji części treści, a nie do globalnej kaskady tagów.

Część treści aktualności opakowuje swoje wyjście w `[NEWS_ENTRIES]…[/NEWS_ENTRIES]` z tego samego powodu.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` i inne tagi zastępcze poszczególnych kanałów ze starszej dokumentacji nie mają handlera w phpwcms 2.x. Generuj strony kanałów przez punkt końcowy kanałów albo skrypt renderowania frontendu.
- `{RSSIMG}` jest też wymieniony wśród globalnych [tagów witryny i serwera](03-site.md).
- Tagi wyszukiwania i przeglądania dzielą ten sam slot kaskady; zobacz [tagi funkcji i pozostałe](11-functions-misc.md).
:::

## Zobacz także {/* #see-also */}
- [Tagi witryny i serwera](03-site.md)
- [Tagi funkcji i pozostałe](11-functions-misc.md)
- [Przegląd tagów zastępczych](01-overview.md)
- [Część treści Kanał RSS](../../editor/content-parts/22-rss-feed.md)
