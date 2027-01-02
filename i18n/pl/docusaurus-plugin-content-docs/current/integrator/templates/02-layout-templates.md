---
title: Layout strony
description: Twórz i edytuj layouty stron, które kontrolują sposób składania bloków nagłówka, treści głównej, lewej i prawej kolumny oraz stopki we frontendzie.
sidebar_position: 2
---

# Layout strony

Layout strony kontroluje, jak frontend składa bloki strony. Przechowuje tryb renderowania, styl kolumn oraz szerokość, kolor, tło i klasę każdego bloku.

![Lista layoutów stron w backendzie phpwcms](/img/manual/pl/layout-templates/01-page-layout.webp)

## Otwarcie listy layoutów stron {/* #open-the-page-layout-list */}
1. W backendzie otwórz **Wygląd** → **Układ strony**.
2. Lista pokazuje istniejące layouty stron. Standardowa instalacja dostarcza **Default Pagelayout (Default)**.
3. Kliknij **Utwórz nowy układ strony**, aby dodać layout, lub kliknij nazwę layoutu, aby go edytować.

## Tworzenie layoutu strony {/* #create-a-page-layout */}
1. Kliknij **Utwórz nowy układ strony**.
2. Wprowadź **Nazwa układu**.
3. Wybierz tryb **Renderowanie**: **Tabela**, **CSS DIV** lub **Własne**.
4. Wybierz styl kolumn dla renderowania tabelarycznego lub div.
5. Zaznacz flagę domyślności, gdy ten layout ma być używany dla szablonów layoutu bez layoutu strony. Tylko jeden layout strony ma flagę domyślności.
6. Zdefiniuj własne bloki w polu **Własne**, gdy potrzebujesz nazw bloków spoza wstępnie zdefiniowanych bloków.
7. Wypełnij wymiary bloków, kolory, tła i klasy dla używanych bloków.
8. Kliknij **Zapisz układ strony**.

## Tryby renderowania {/* #rendering-modes */}
| Tryb | Zachowanie |
| --- | --- |
| **Tabela** | Otacza nagłówek, lewą kolumnę, treść, prawą kolumnę i stopkę klasyczną strukturą tabeli |
| **CSS DIV** | Otacza te same bloki strukturą kolumn opartą na div |
| **Własne** | Używa tekstów bloków szablonu layoutu zgodnie z zapisem; szablon layoutu kontroluje znaczniki |

Tryby tabeli i div dodają klasyczne pola strony: wyrównanie, marginesy, tło, kolory tekstu i linków, styl kolumn oraz wymiary bloków. Tryb własny ukrywa te pola.

## Bloki {/* #blocks */}
Wszystkie layouty stron oferują stałe bloki nagłówka, treści głównej, lewej i prawej kolumny, stopki, a także górną, lewą, prawą i dolną przestrzeń dla klasycznych trybów renderowania.

| Pole bloku | Przeznaczenie |
| --- | --- |
| **Szerokość** / **Wysokość** | Wymiar bloku w pikselach lub procentach |
| **Kolor** | Kolor tła bloku |
| **Tło** | Obraz tła bloku |
| **Klasa** | Klasa CSS stosowana do opakowania bloku |
| **Nagłówek** | Blok nagłówka |
| **Stopka** | Blok stopki |
| **Główny** | Blok treści głównej |
| **Lewo** / **Prawo** | Bloki boczne |
| **Lewy odstęp** / **Prawy odstęp** | Bloki odstępów w klasycznych trybach renderowania |
| **Górny odstęp** / **Dolny odstęp** | Górne i dolne bloki odstępów w klasycznych trybach renderowania |

Klasyczne style kolumn to **Bloki w 3 kolumnach**, **Bloki w 2 kolumnach (główna kolumna z prawej, menu z lewej)**, **Bloki w 2 kolumnach (główna kolumna z lewej, menu z prawej)** i **Bloki w 1 kolumnie**.

## Własne bloki {/* #custom-blocks */}
Wprowadź nazwy bloków oddzielone przecinkami w polu **Własne**, aby utworzyć dodatkowe bloki dla części treści.

- Nazwy bloków są zamieniane na wielkie litery, a spacje są normalizowane.
- Każda nazwa jest ograniczona do 20 znaków.
- Zastrzeżone nazwy `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` i `SYSTEM` są odrzucane.

Część treści przypisana do własnego bloku renderuje się pod pasującym tagiem takim jak `{SIDEBAR}`.

## Ustawienia tytułu strony {/* #page-title-settings */}
| Pole | Przeznaczenie |
| --- | --- |
| **Tytuł witryny** | Tytuł bazowy używany, gdy żaden tytuł poziomu ani artykułu go nie nadpisuje |
| **Dodaj do tytułu** | Kolejność tytułu strony, nazwy poziomu i nazwy artykułu w złożonym tytule |
| **Przerwa** | Separator między częściami tytułu, domyślnie spacja, pionowa kreska, spacja |

Tytuł jest składany automatycznie. Nie istnieje tag layoutu `{TITLE}`.

## Tagi szablonu layoutu w layoutach stron {/* #layout-template-tags-in-page-layouts */}
Teksty bloków szablonu layoutu używają tagów layoutu. Główne z nich to:

| Tag | Treść |
| --- | --- |
| `{HEADER}` | Części treści przypisane do bloku nagłówka |
| `{LEFT}` | Części treści przypisane do lewego bloku |
| `{CONTENT}` | Wyrenderowany stos artykułów |
| `{RIGHT}` | Części treści przypisane do prawego bloku |
| `{FOOTER}` | Części treści przypisane do bloku stopki |
| `{<CUSTOMBLOCK>}` | Części treści przypisane do własnego bloku |

Każdy blok obsługuje też sekcje warunkowe `[BLOCK]…[/BLOCK]` i `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Tagi takie jak `{CONTENT_LEFT}` lub `{CONTENT_TOP}` nie istnieją. Używaj zamiast nich zwykłych nazw bloków. Pełna dokumentacja tagów znajduje się na stronie [Tagi layoutu](../layout-tags/01-layout-tags.md).

## Przykładowy tekst bloku {/* #example-block-text */}
```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Przypisanie layoutu strony {/* #assign-a-page-layout */}
1. Otwórz **Wygląd** → **Szablony**.
2. Edytuj szablon layoutu, który ma używać layoutu strony.
3. Wybierz layout strony w polu **Układ strony**.
4. Zapisz szablon.

Szablon layoutu przechowuje jeden layout strony. Kilka szablonów layoutu może współdzielić ten sam layout strony.

## Zobacz też {/* #see-also */}
- [System szablonów](01-template-system.md)
- [Zestawy szablonów](03-template-sets.md)
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
