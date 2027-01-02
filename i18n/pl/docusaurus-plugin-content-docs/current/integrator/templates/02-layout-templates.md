---
title: Layout strony
description: Twórz i edytuj layouty stron, które kontrolują sposób składania bloków nagłówka, treści głównej, lewej i prawej kolumny oraz stopki we frontendzie.
sidebar_position: 2
---

# Layout strony

Layout strony kontroluje, jak frontend składa bloki strony. Przechowuje tryb renderowania, styl kolumn oraz szerokość, kolor, tło i klasę każdego bloku.

![Lista layoutów stron w backendzie phpwcms](/img/manual/pl/layout-templates/01-page-layout.webp)

## Otwarcie listy layoutów stron {/* #open-the-page-layout-list */}
1. W backendzie otwórz **Design** → **Page layout**.
2. Lista pokazuje istniejące layouty stron. Standardowa instalacja dostarcza **Default Pagelayout (Default)**.
3. Kliknij **Create new pagelayout**, aby dodać layout, lub kliknij nazwę layoutu, aby go edytować.

## Tworzenie layoutu strony {/* #create-a-page-layout */}
1. Kliknij **Create new pagelayout**.
2. Wprowadź **Layout name**.
3. Wybierz tryb **Rendering**: **Table**, **CSS div** lub **Custom**.
4. Wybierz styl kolumn dla renderowania tabelarycznego lub div.
5. Zaznacz flagę domyślności, gdy ten layout ma być używany dla szablonów layoutu bez layoutu strony. Tylko jeden layout strony ma flagę domyślności.
6. Zdefiniuj własne bloki w polu **Custom**, gdy potrzebujesz nazw bloków spoza wstępnie zdefiniowanych bloków.
7. Wypełnij wymiary bloków, kolory, tła i klasy dla używanych bloków.
8. Kliknij **Save page layout**.

## Tryby renderowania {/* #rendering-modes */}
| Tryb | Zachowanie |
| --- | --- |
| **Table** | Otacza nagłówek, lewą kolumnę, treść, prawą kolumnę i stopkę klasyczną strukturą tabeli |
| **CSS div** | Otacza te same bloki strukturą kolumn opartą na div |
| **Custom** | Używa tekstów bloków szablonu layoutu zgodnie z zapisem; szablon layoutu kontroluje znaczniki |

Tryby tabeli i div dodają klasyczne pola strony: wyrównanie, marginesy, tło, kolory tekstu i linków, styl kolumn oraz wymiary bloków. Tryb własny ukrywa te pola.

## Bloki {/* #blocks */}
Wszystkie layouty stron oferują stałe bloki nagłówka, treści głównej, lewej i prawej kolumny, stopki, a także górną, lewą, prawą i dolną przestrzeń dla klasycznych trybów renderowania.

| Pole bloku | Przeznaczenie |
| --- | --- |
| **Width** / **Height** | Wymiar bloku w pikselach lub procentach |
| **Color** | Kolor tła bloku |
| **Background** | Obraz tła bloku |
| **Class** | Klasa CSS stosowana do opakowania bloku |
| **Header** | Blok nagłówka |
| **Footer** | Blok stopki |
| **Main** | Blok treści głównej |
| **Left** / **Right** | Bloki boczne |
| **Left space** / **Right space** | Bloki odstępów w klasycznych trybach renderowania |
| **Top space** / **Bottom space** | Górne i dolne bloki odstępów w klasycznych trybach renderowania |

Klasyczne style kolumn to **3 Column layout**, **2 Column layout (main column right, nav column left)**, **2 Column layout (main column left, nav column right)** i **1 Column layout**.

## Własne bloki {/* #custom-blocks */}
Wprowadź nazwy bloków oddzielone przecinkami w polu **Custom**, aby utworzyć dodatkowe bloki dla części treści.

- Nazwy bloków są zamieniane na wielkie litery, a spacje są normalizowane.
- Każda nazwa jest ograniczona do 20 znaków.
- Zastrzeżone nazwy `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` i `SYSTEM` są odrzucane.

Część treści przypisana do własnego bloku renderuje się pod pasującym tagiem takim jak `{SIDEBAR}`.

## Ustawienia tytułu strony {/* #page-title-settings */}
| Pole | Przeznaczenie |
| --- | --- |
| **Page title** | Tytuł bazowy używany, gdy żaden tytuł poziomu ani artykułu go nie nadpisuje |
| **Add to title** | Kolejność tytułu strony, nazwy poziomu i nazwy artykułu w złożonym tytule |
| **Break** | Separator między częściami tytułu, domyślnie spacja, pionowa kreska, spacja |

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
1. Otwórz **Design** → **Templates**.
2. Edytuj szablon layoutu, który ma używać layoutu strony.
3. Wybierz layout strony w polu **Layout**.
4. Zapisz szablon.

Szablon layoutu przechowuje jeden layout strony. Kilka szablonów layoutu może współdzielić ten sam layout strony.

## Zobacz też {/* #see-also */}
- [System szablonów](01-template-system.md)
- [Zestawy szablonów](03-template-sets.md)
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
