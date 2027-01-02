---
title: "Zwykły tekst"
description: "Wpisz nieformatowany tekst i renderuj go z formatowaniem zwykłego tekstu, Markdown lub Textile."
sidebar_position: 0
---

# Zwykły tekst

Użyj części treści **Czysty Tekst**, aby dodać blok tekstu bez edytora sformatowanego tekstu. Wpisujesz zwykły tekst, a phpwcms konwertuje go na sformatowany HTML zgodnie z opcją **Format** podczas wyświetlania strony.

![Formularz części treści Plain text z opcją Format i polem tekstowym](/img/manual/pl/plaintext/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| Format | Wybierz sposób konwersji tekstu do wyjścia: **Czysty Tekst**, **MarkDown** lub **Textile**. |
| Plain text | Wpisz tekst. Edytor używa pola w stylu kodu, którego podświetlanie zależy od wybranego formatu. |

## Przykłady formatowania {/* #formatting-examples */}
Przy formacie **Czysty Tekst** pojedynczy znak nowej linii staje się łamaniem wiersza na stronie, a pusty wiersz rozpoczyna nowy akapit. HTML jest escapowany i nieinterpretowany. Rozpoznawany jest podstawowy BBCode: `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]` i `[nowrap]`.

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

Przy **MarkDown** używasz składni Markdown, takiej jak nagłówki, listy i wyróżnienia. Przy **Textile** używasz składni Textile.

## Uwagi {/* #notes */}
:::note
Twój tekst jest przechowywany dokładnie tak, jak został wpisany. Początkowe i końcowe białe znaki nie są usuwane.
:::

:::note
Szablon wyświetla tytuł i podtytuł części treści nad tekstem, gdy są wypełnione. Nie możesz ich ustawić w polu tekstowym.
:::

:::note
Jeśli format jest niedostępny lub zapisana wartość jest nieprawidłowa, wyjście wraca do **Czysty Tekst**.
:::

:::tip
Podświetlanie edytora zależy od wybranego formatu, więc możesz zauważyć błędy składni już podczas pisania.
:::

## Zobacz także {/* #see-also */}
- [HTML WYSIWYG](03-wysiwyg-html.md) dla sformatowanego tekstu z nagłówkami i stylem w tekście
- [Tekst z obrazem](01-text-with-image.md) dla tekstu połączonego z obrazem
- [Kod](04-code.md) dla kodu źródłowego, który musi być pokazany dokładnie tak, jak wpisano
- [Formatowanie tekstu](../../integrator/text-formatting/01-text-formatting.md)
