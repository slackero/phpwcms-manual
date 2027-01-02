---
title: "HTML"
description: "Wyświetl surowy blok HTML edytowany w edytorze kodu źródłowego."
sidebar_position: 2
---

# HTML

Użyj części treści **HTML**, aby umieścić na stronie własne znaczniki HTML. Edytujesz znaczniki w edytorze źródłowym, a frontend wyświetla je bez zmian, bez czyszczenia, formatowania i escapowania.

![Formularz części treści HTML z edytorem źródłowym Plain html](/img/manual/pl/html/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| Plain html | Wpisz znaczniki HTML. Pole otwiera edytor kodu z podświetlaniem składni HTML. |

## Przykład {/* #example */}
Wpisz znaczniki bezpośrednio w polu **Czysty HTML**:

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

Znaczniki są umieszczane na stronie tak, jak zostały wpisane, bez czyszczenia przez edytor.

## Uwagi {/* #notes */}
:::note
Znaczniki są przechowywane dokładnie tak, jak je wpisujesz. Znaki nowej linii, wcięcia i końcowe znaczniki są zachowywane.
:::

:::note
Ta część treści nie ma edytora sformatowanego tekstu, więc przy zapisie nie uruchamia się żadne czyszczenie edytora.
:::

:::note
Tagi znaczników w tekście są wyświetlane tak, jak zostały wpisane. Globalne tagi zastępcze, takie jak `{SITE}`, są jednak nadal rozwiązywane przez przebieg zastępowania.
:::

:::note
Jeśli wybrano szablon, jego tytuł i podtytuł są wyświetlane wokół znaczników, gdy szablon je definiuje.
:::

:::note
Edytor stosuje podświetlanie składni HTML podczas pisania. Podświetlanie jest tylko pomocą przy edycji i nie zmienia zapisanych znaczników.
:::

:::warning
Wyjście nie jest sanityzowane. Wprowadzaj tylko znaczniki, którym ufasz, i sprawdź stronę po zapisie.
:::

:::warning
Sprawdź stronę po zapisie, ponieważ nieprawidłowe lub niezrównoważone tagi mogą wpłynąć na otaczający układ.
:::

## Zobacz także {/* #see-also */}
- [HTML WYSIWYG](03-wysiwyg-html.md), aby edytować sformatowany tekst w edytorze sformatowanego tekstu
- [Kod](04-code.md), aby wyświetlić kod jako kod, a nie go renderować
- [Zwykły tekst](00-plaintext.md) dla zwykłego tekstu bez znaczników
- [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md)
