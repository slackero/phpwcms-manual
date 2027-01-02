---
title: Tagi artykułu
description: Rozwiązuje wartości na poziomie artykułu, takie jak autor, kategoria i daty, oraz wymienia pola szablonu podsumowania artykułu.
sidebar_position: 5
---

# Tagi artykułu

Gdy żądanie pokazuje artykuł, phpwcms przechowuje dane artykułu w kontekście strony i dodaje do kaskady zastępowania przebieg specyficzny dla artykułu. Poniższe tagi są rozwiązywane na całej stronie — szablon układu, kod nagłówka i stopki oraz wyjście części treści.

## Składnia {/* #syntax */}
```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Tagi {/* #tags */}
| Tag | Domyślne | Opis |
| --- | ------- | ----------- |
| `{AUTHOR}` | autor artykułu | Nazwa autora wyświetlanego artykułu, ochroń przez `[AUTHOR]…[/AUTHOR]`; pusta w trybie listy. |
| `{CATEGORY}` | nazwa bieżącego poziomu | Nazwa poziomu struktury artykułu w widoku artykułu, nazwa bieżącego poziomu w trybie listy. |
| `{DATE_ARTICLE}` | — | Data artykułu sformatowana domyślnym szablonem daty artykułu; zobacz [tagi daty](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Czas artykułu sformatowany domyślnym szablonem krótkiego czasu. |
| `{CURRENT_ARTICLEID}` | `0` | Numeryczny identyfikator renderowanego artykułu, `0` na stronach poziomów. |
| `{CURRENT_CATEGORYID}` | `0` | Numeryczny identyfikator bieżącego poziomu struktury. |

W trybie listy bez widoku szczegółów artykułu `{AUTHOR}` renderuje się jako pusty, a tagi daty wracają do bieżącego czasu.

Sekcje podążają za standardowym wzorcem ochrony: `[AUTHOR]…[/AUTHOR]` zachowuje treść tylko wtedy, gdy wartość istnieje, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` zachowuje ją w przeciwnym razie.

## Pola daty artykułu {/* #date-fields-of-the-article */}
Parametryczny przebieg daty otrzymuje datę artykułu oraz daty publikacji i wygaśnięcia wyświetlanego artykułu i renderuje [tagi daty](08-date-time.md) na całej stronie:

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` i `[KILLDATE]…[/KILLDATE]` zachowują wewnętrzną treść tylko wtedy, gdy data publikacji lub wygaśnięcia jest ustawiona, więc szablon może ukryć wiersz daty dla artykułów bezterminowych.

## Pola szablonu podsumowania artykułu {/* #article-summary-template-fields */}
Szczegóły artykułu renderują się przez szablon zastępczy aktywnego zestawu szablonów, potem szablon zastępczy starszego zestawu, albo przez własny szablon podsumowania. Renderer szczegółów wypełnia:

| Pole | Zawartość |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | tytuł i podtytuł artykułu |
| `{SUMMARY}` | tekst podsumowania, pomijany, gdy artykuł ukrywa podsumowanie |
| `{IMAGE}` | element `img` obrazu podsumowania |
| `{ZOOMIMAGE}` | znaczniki łącza powiększenia, gdy skonfigurowane |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | docelowy adres URL obrazu i cel z informacji podpisu |
| `{THUMB_*}` / `{IMAGE_*}` | wartości miniatury i obrazu powiększonego (nazwa, względna, bezwzględna, szerokość, wysokość, rozszerzenie) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | tożsamość oryginalnego pliku |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | wartości podpisu z informacji o pliku |
| `{EDITOR}` | nazwa autora |
| `{MORE}` | pojedyncza spacja, gdy artykuł ma łącze czytania dalej |
| `{CLASS}` | klasa CSS ze słów kluczowych `*CSS-class*` i metadanych artykułu |
| `[SYSTEM]…[/SYSTEM]` | części treści bloku `SYSTEM` artykułu |

Renderowanie listy używane przez [SHOW_CONTENT](04-show-content.md) dodaje pola: `{SUMMARY:n}` podsumowanie ograniczone liczbą słów, `{CATEGORYID}`, `{ARTICLELINK}` i `{TARGET}`, `{ARTICLEID}`, `{MORE}` jako pełne znaczniki czytania dalej oraz `{SPACE}` między wpisami.

Nawigacja listy artykułów to osobny ciąg szablonu umieszczany na górze lub dole listy; wewnątrz niej `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` lub `{NAVI:1-3}` budują łącza stron, a `{POS}` mówi, czy znajduje się na górze czy na dole. Szczegóły analogicznego stronicowania części treści znajdują się w [stronicowaniu części treści](06-cp-paginate.md).

## Tytuł strony {/* #page-title */}
Dla widoku artykułu phpwcms buduje tytuł strony z trzech części: tytułu układu, nazwy poziomu artykułu i tytułu artykułu. Łączą się w kolejności skonfigurowanej przez `layout_title_order` (od `0` do `14`, domyślnie `0` = tytuł układu, poziom, artykuł), połączone przez `layout_title_spacer` (domyślnie ` | `). Własny tytuł ustawiony dla artykułu lub poziomu nadpisuje złożony. Zobacz [tagi meta i nagłówka](07-meta.md).

## Przykłady {/* #examples */}
Pokaż linię autora tylko wtedy, gdy autor istnieje:

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Pokaż nazwę poziomu i sformatowaną datę artykułu:

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- Warianty `{ARTICLE:FIELD}` znane ze starszej dokumentacji nie istnieją w phpwcms 2.x. Pola artykułu docierają do szablonów przez powyższe pola szablonu podsumowania albo przez wartości metadanych artykułu — opis i słowa kluczowe — opisane w [tagach meta i nagłówka](07-meta.md).
- Tagi daty są rozwiązywane na całej stronie, więc możesz umieścić `{DATE_ARTICLE}` i `{TIME_ARTICLE}` także w szablonie układu.
:::

## Zobacz także {/* #see-also */}
- [SHOW_CONTENT](04-show-content.md)
- [Tagi meta i nagłówka](07-meta.md)
- [Data i czas](08-date-time.md)
- [Przegląd tagów zastępczych](01-overview.md)
