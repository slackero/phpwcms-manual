---
title: Własna część treści
description: Wyświetlaj ustrukturyzowane wiersze danych za pomocą pól i layoutów zdefiniowanych we Własnych częściach treści.
sidebar_position: 36
---

# Własna część treści

Użyj części treści **Custom CP**, aby wyświetlać rekordy danych na podstawie definicji z obszaru administracyjnego **Custom Content Parts**. Administrator ustawia pola, tryb i layout; redaktorzy wypełniają wartości dla każdego artykułu.

![Ustawienia Custom CP w edytorze artykułu](/img/manual/pl/custom-cp/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Layout dla tej własnej części treści. Szablony dla tej samej definicji pojawiają się jako pierwsze. |
| Item | Jeden rekord danych. W trybie **Pojedynczy element** formularz pokazuje jeden rekord. W trybie **Powtarzalny (Lista)** kliknij **Dodaj**, aby utworzyć więcej rekordów, przeciągnij uchwyt, aby zmienić ich kolejność, i użyj przycisku kosza, aby usunąć rekord. |
| Definition fields | Pola zdefiniowane przez administratora. Każda etykieta, typ pola i instrukcja pochodzą z definicji. |

### Typy pól {/* #field-types */}
| Pole | Przeznaczenie |
| --- | --- |
| Text (Single line) | Tekst jednowierszowy. |
| Textarea | Tekst wielowierszowy, opcjonalnie renderowany jako HTML lub Markdown. |
| WYSIWYG Editor | Zawartość tekstu sformatowanego w edytorze. |
| Dropdown (Select) | Wybór jednej opcji z menu. |
| Radio (Option) | Wybór jednej opcji spośród przycisków opcji. |
| Checkbox / Toggle | Przełącznik włączony lub wyłączony. |
| Integer Number | Liczba całkowita. |
| Decimal / Float | Liczba z częścią dziesiętną. |
| Color Picker | Wartość koloru. |
| Date | Wartość daty. |
| File Download | Plik wybrany z File center. |
| Image Picker | Obraz wybrany z File center. |
| URL / Link | Adres internetowy lub łącze. |

## Uwagi {/* #notes */}
:::note
Definicje tworzy się i edytuje w **Wygląd → Custom Content Parts**. Administratorzy budują tam pola i tryby oraz projektują szablon wyniku. Zobacz [Budowanie i projektowanie własnych części treści](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Pojedynczy element** pokazuje jeden rekord ze wszystkimi polami. **Powtarzalny (Lista)** pokazuje jeden lub więcej rekordów na sortowalnej liście.
:::

:::note
Formularz pokazuje tylko pola zdefiniowane dla wybranej własnej części treści. Etykiety pól i instrukcje pochodzą z definicji.
:::

:::note
Pola tekstowe mogą być renderowane jako zwykły tekst, HTML, Markdown lub WYSIWYG, zależnie od definicji pola. Używaj pola zgodnie z konfiguracją administratora.
:::

:::note
Wartości mogą używać tagów językowych `@@...@@`. phpwcms zastępuje każdy tag tłumaczeniem w języku odwiedzającego.
:::

:::note
Wybierz **Szablon**, aby użyć layoutu przygotowanego dla tej definicji. Domyślny layout ma zastosowanie, gdy nie wybrano szablonu.
:::

:::warning
Zmiany w definicji wpływają na wszystkie części treści, które jej używają.
:::

## Zobacz także {/* #see-also */}
- [Budowanie i projektowanie własnych części treści](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Przepis](32-recipe.md)
- [Karty](35-tabs.md)
- [Języki](../languages/01-languages.md)
