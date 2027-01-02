---
title: "Kod"
description: "Publikuj fragmenty kodu źródłowego escapowane do wyświetlania jako kod."
sidebar_position: 4
---

# Kod

Użyj części treści **Kod programistyczny**, aby pokazać kod źródłowy jako kod źródłowy: phpwcms escapuje tekst i wyświetla go wewnątrz bloku kodu. Fragment nigdy nie jest wykonywany, a znaczniki, takie jak tagi zastępcze, są pokazywane dosłownie.

![Formularz części treści Code z edytorem źródłowym kodu](/img/manual/pl/code/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| Code | Wpisz kod źródłowy. Pole otwiera edytor kodu z podświetlaniem składni PHP. |

## Przykład {/* #example */}
Wpisz fragment bezpośrednio w polu **Kod programistyczny**:

```php
<?php
echo "Hello world";
?>
```

Fragment jest wyświetlany tak, jak wpisano, i nie jest wykonywany.

## Uwagi {/* #notes */}
:::note
Kod jest przechowywany bez przycinania. Początkowe puste linie we fragmencie pozostają.
:::

:::note
Znaki HTML, takie jak `<`, `>` i `&`, są escapowane, więc znaczniki są wyświetlane, a nie interpretowane.
:::

:::note
Spacje są zachowywane, a każdy tabulator jest pokazywany jako cztery spacje.
:::

:::note
Nawiasy kwadratowe i klamrowe są zamieniane na encje HTML, więc składnia tagów zastępczych we fragmencie jest pokazywana dosłownie i nigdy nieprzetwarzana.
:::

:::note
Jeśli szablon nie opakuje kodu w element `<pre>`, znaki nowej linii są zamieniane na łamania wierszy HTML.
:::

:::note
Podświetlanie składni w edytorze podąża za składnią PHP. Jest tylko pomocą przy edycji i nie wpływa na zapisany tekst.
:::

:::note
Tytuł i podtytuł części treści pojawiają się nad blokiem kodu, gdy szablon je wyświetla.
:::

:::note
Długie linie nie są zawijane, chyba że szablon zapewnia zawijanie.
:::

:::tip
Po zapisie sprawdź stronę, aby potwierdzić, że blok kodu znajduje się w zamierzonym układzie.
:::

## Zobacz także {/* #see-also */}
- [HTML](02-html.md) i [HTML WYSIWYG](03-wysiwyg-html.md), aby renderować znaczniki zamiast je pokazywać
- [Zwykły tekst](00-plaintext.md) dla nieformatowanego tekstu bez bloku kodu
