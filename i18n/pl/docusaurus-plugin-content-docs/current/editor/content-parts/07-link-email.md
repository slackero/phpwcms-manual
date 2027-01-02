---
title: "Link i e-mail"
description: "Wyświetl jedno bezpośrednie łącze lub adres mailto jako pojedynczy znacznik kotwicy."
sidebar_position: 7
---

# Link i e-mail

Użyj części treści **Odnośnik & e-mail**, aby wyświetlić na stronie jedno łącze. Łącze może być zewnętrznym adresem URL lub adresem e-mail, a tekst łącza i jego cel mają tę samą wartość, więc zewnętrzny adres URL jest pokazywany jako własny adres.

![Formularz części treści Link & email z polami Direct link i Target](/img/manual/pl/link-email/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. Ta część treści używa stałych znaczników wyjściowych, więc wybór nie zmienia wyniku. |
| Direct link | Wpisz adres URL albo adres e-mail `mailto:`. |
| Target | Wybierz, gdzie otwiera się łącze: w nowym oknie, w ramce nadrzędnej, w tym samym oknie bez ramek albo w tej samej ramce lub oknie. Pozostaw puste dla wartości domyślnej. |

## Przykłady {/* #examples */}
Wpisz adres e-mail z prefiksem `mailto:`:

```text
mailto:name@example.com
```

Strona pokazuje adres bez prefiksu, a łącze otwiera program pocztowy.

Wpisz zewnętrzny adres URL:

```text
https://www.phpwcms.org/
```

Pełny adres jest pokazywany jako tekst łącza.

## Uwagi {/* #notes */}
:::note
Dla adresu e-mail wpisz `mailto:` i po nim adres. Strona pokazuje adres bez prefiksu `mailto:`.
:::

:::note
Dla zewnętrznego adresu URL adres służy jednocześnie jako widoczny tekst łącza.
:::

:::note
Atrybut target jest dodawany tylko wtedy, gdy wybierzesz cel.
:::

:::note
Wyjście jest opakowane domyślnymi ustawieniami układu twojego szablonu, więc łącze pojawia się we własnym bloku.
:::

:::note
Wybór **Szablon** nie ma wpływu na tę część treści, ponieważ jej znaczniki są stałe.
:::

:::tip
Łącze jest przechowywane tak, jak je wpisujesz. Po zapisie sprawdź wynik na stronie.
:::

## Zobacz także {/* #see-also */}
- [Lista linków](08-linklist.md) dla kilku łączy
- [Zajawka/łącze artykułu](17-teaser-link-article.md) dla zajawki łączącej do artykułu
- [Edycja i publikacja artykułu](../articles/02-edit-and-publish.md)
