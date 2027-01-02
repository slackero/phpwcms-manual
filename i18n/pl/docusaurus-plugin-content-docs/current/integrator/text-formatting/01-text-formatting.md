---
title: Formatowanie tekstu
description: Formatuj tekst za pomocą zwykłego tekstu, MarkDown, Textile, BBCode, własnych trybów renderowania pól, bloków językowych i tokenów tłumaczenia.
sidebar_position: 1
---

# Formatowanie tekstu

phpwcms formatuje tekst za pomocą reguł zwykłego tekstu, MarkDown lub Textile. Zwykły tekst obsługuje podstawowe tagi BBCode. Własne pola wybierają własny tryb renderowania, a analiza języka obsługuje tekst wielojęzyczny.

![Edytor części treści zwykłego tekstu w backendzie phpwcms](/img/manual/pl/text-formatting/01-plaintext-editor.webp)

## Część treści zwykłego tekstu {/* #plain-text-content-part */}
1. Dodaj część treści **Czysty Tekst** do artykułu.
2. Wybierz szablon części treści lub pozostaw go pusty, aby użyć domyślnego zestawu.
3. Wybierz jedną z opcji formatu: **Czysty Tekst**, **MarkDown** lub **Textile**.
4. Wprowadź tekst w edytorze.
5. Zapisz część treści.

Tryb składni edytora odpowiada wybranemu formatowi: zwykły tekst, Markdown lub Textile.

| Format | Wynik |
| --- | --- |
| **Czysty Tekst** | Koduje HTML, zamienia pojedyncze znaki nowej linii na `<br />`, tworzy akapity z pustych linii i renderuje podstawowy BBCode |
| **MarkDown** | Zamienia znaczniki Markdown na HTML |
| **Textile** | Zamienia znaczniki Textile na HTML |

Zagnieżdżona część treści **Lista (jako tabela)** (CP 100) również formatuje swoje wpisy jako zwykły tekst. Płaska część treści **Lista (jako tabela)** sterowana szablonem (CP 4, również oznaczona jako List) stosuje wybrany szablon i tylko koduje swoje wpisy jako HTML; nie renderuje BBCode.

## Podstawowy BBCode w zwykłym tekście {/* #basic-bbcode-in-plain-text */}
Zwykły tekst i wpisy zagnieżdżonej **Lista (jako tabela)** (CP 100) renderują te tagi BBCode:

| Tag | Wynik |
| --- | --- |
| `[b]…[/b]` | Pogrubiony tekst |
| `[strong]…[/strong]` | Mocny tekst |
| `[i]…[/i]` | Tekst kursywą |
| `[em]…[/em]` | Wyróżnienie |
| `[u]…[/u]` | Podkreślony tekst |
| `[s]…[/s]` | Tekst przekreślony |
| `[p]…[/p]` | Akapit |
| `[br]` | Znak nowej linii |
| `[nowrap]` | Zapobiega zawijaniu wierszy |

Przykład:

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

Tagi BBCode działają bez MarkDown lub Textile. W trybie MarkDown lub Textile wybrany formater obsługuje wynik.

## Zagnieżdżone listy {/* #nested-lists */}
Część treści **Lista (jako tabela)** buduje zagnieżdżoną listę ze zwykłego tekstu. Wybierz typ listy `<ul>`, `<ol>` lub `<dl>`, a następnie wprowadź jeden wpis na linię. Początkowe tyldy ustawiają głębokość zagnieżdżenia.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| Typ listy | Wynik |
| --- | --- |
| **Unordered list** | `<ul>` z jednym `<li>` na linię |
| **Numbered list** | `<ol>` z jednym `<li>` na linię |
| **Definition list** | `<dl>` z pionową kreską oddzielającą termin i opis |

Wpisy akceptują podstawowe tagi BBCode. Na liście definicji zapisz `Term|Description` w jednej linii.

## Część treści WYSIWYG HTML {/* #wysiwyg-html-content-part */}
Część treści **WYSIWYG HTML** edytuje tekst sformatowany w skonfigurowanym edytorze i przechowuje wynikowy HTML zgodnie z wprowadzeniem. Wybrany szablon kontroluje znaczniki wokół tekstu i może dodawać własne pola. Własne pola są definiowane w konfiguracji szablonu i powiązane z szablonem części treści.

## Własne tryby renderowania pól {/* #custom-field-render-modes */}
Własne pola w częściach treści WYSIWYG HTML, Tabs, Obrazy `<div>`, Obrazy specjalne i Własny CP akceptują tryb renderowania. Tryb renderowania decyduje, jak zapisana wartość pojawia się we frontendzie.

| Tryb renderowania | Wynik |
| --- | --- |
| `html` | Zapisane znaczniki zgodnie z zapisem |
| `markdown` | Zapisana wartość zamieniona z Markdown |
| `plain` | Zapisana wartość zakodowana jako zwykły tekst z zamienionymi znakami nowej linii |
| `wysiwyg` | Edytowana w edytorze tekstu sformatowanego w backendzie i wyprowadzana zgodnie z zapisem |

WYSIWYG HTML, Obrazy `<div>` i Obrazy specjalne obsługują `html`, `markdown`, `plain` i `wysiwyg`. Tabs obsługuje `html`, `markdown` i `plain`, bez `wysiwyg`. Własny CP obsługuje `markdown`, `plain`, `html` i `wysiwyg`.

Definicja pola ustawia tryb renderowania, na przykład na polu textarea. Pola bez trybu renderowania wyprowadzają swoją wartość zakodowaną jako HTML z zamienionymi znakami nowej linii. Pola opcji i select wypisują wybraną wartość/klucz i wypełniają bloki warunkowe właściwe dla opcji.

| Typ pola | Zachowanie |
| --- | --- |
| Wartość logiczna | Przełącza blok warunkowy |
| Liczba całkowita, zmiennoprzecinkowa | Wypisuje liczbę |
| Textarea | Używa trybu renderowania |
| Opcja, select | Wypisuje wybraną wartość/klucz i wypełnia blok dla wybranej opcji |

## Pola tekstowe własnego CP {/* #custom-cp-text-fields */}
Część treści **Custom CP** renderuje wartości pól przez plik szablonu. Pola textarea respektują tryby renderowania `markdown`, `plain`, `html` i `wysiwyg`. Inne typy pól wyprowadzają swoją oczyszczoną wartość:

| Typ pola | Wynik |
| --- | --- |
| Tekst | Tekst zakodowany jako HTML |
| Kolor, data, URL | Tekst zakodowany jako HTML |
| Textarea WYSIWYG lub HTML | Znaczniki zgodnie z zapisem |
| Plik, obraz | Link do pobrania lub adres URL obrazu z pamięci podręcznej |

Użyj pola textarea z trybem renderowania, gdy redaktorzy mają pisać sformatowany tekst wewnątrz ustrukturyzowanej części treści.

## Analiza języka backendu {/* #backend-language-parsing */}
Ustawienie `be_lang_parse` w **System** → **Konfiguracja**, grupa **Język i kodowanie**, wybiera sposób analizy bloków językowych backendu:

| Wartość | Znaczenie |
| --- | --- |
| `false` | Analiza bloków językowych backendu jest wyłączona; to domyślne ustawienie |
| `BBCode` | Analiza bloków językowych backendu ze znacznikami języka w stylu BBCode |
| `BraceCode` | Analiza bloków językowych backendu ze znacznikami języka w stylu nawiasów klamrowych |

W bieżącym kodzie phpwcms 2.x ustawienie jest przechowywane i pokazywane w **Konfiguracja**, ale żaden renderer tekstu backendu go nie odczytuje; domyślne `false` utrzymuje analizę bloków językowych backendu wyłączoną. Pozostaw je na `false`, chyba że uruchamiasz kod odczytujący to ustawienie.

## Zobacz też {/* #see-also */}
- [Część treści Plain text](../../editor/content-parts/00-plaintext.md)
- [Część treści WYSIWYG HTML](../../editor/content-parts/03-wysiwyg-html.md)
- [Część treści List](../../editor/content-parts/05-list.md)
- [Funkcje i pozostałe tagi](../replacement-tags/11-functions-misc.md)
