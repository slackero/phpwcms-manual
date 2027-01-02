---
title: "HTML WYSIWYG"
description: "Edytuj sformatowany tekst za pomocą skonfigurowanego edytora WYSIWYG i opcjonalnych pól własnych."
sidebar_position: 3
---

# HTML WYSIWYG

Użyj części treści **WYSIWYG HTML**, aby dodać sformatowany tekst za pomocą edytora sformatowanego tekstu skonfigurowanego dla twojego konta. Edytor tworzy HTML, który phpwcms przechowuje i wyświetla tak, jak został wpisany; w zależności od wybranego szablonu formularz może pokazywać dodatkowe pola własne dla treści strukturalnej.

![Formularz części treści WYSIWYG HTML z edytorem sformatowanego tekstu i opcjonalnymi polami własnymi](/img/manual/pl/wysiwyg-html/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. Zmiana przeładowuje formularz, gdy szablon ma pola własne. |
| HTML text | Wpisz główną treść w skonfigurowanym edytorze sformatowanego tekstu. |
| Custom fields | Opcjonalne pola zdefiniowane przez szablon, takie jak pola tekstowe, obszary tekstowe, listy rozwijane, pola wyboru lub pola liczbowe. Ich etykiety i opcje pochodzą z szablonu. |

## Pola własne {/* #custom-fields */}
- Pole własne może być pojedynczą linią tekstu, wielowierszowym obszarem tekstowym, wyborem z listy, liczbą lub przełącznikiem tak/nie.
- Szablon definiuje, które pola własne pojawiają się w formularzu i jak każda wartość jest pokazywana na stronie.
- Pole własne obszaru tekstowego może używać twojego edytora sformatowanego tekstu albo pozostać zwykłym tekstem, zależnie od szablonu.
- Pole własne może być pokazywane jako zwykły tekst, Markdown, HTML albo w edytorze sformatowanego tekstu.
- Wartości pola wyboru pochodzą ze stałej listy zdefiniowanej przez szablon.

## Uwagi {/* #notes */}
:::note
Edytor, który widzisz, zależy od ustawienia użytkownika backendu: TinyMCE, CKEditor albo pole zwykłego tekstu.
:::

:::note
Przy zapisie usuwane są końcowe puste znaczniki edytora. Puste tagi, które mają klasę, identyfikator lub styl, są zachowywane, więc ikony i odstępy przetrwają.
:::

:::note
Pola własne pojawiają się tylko wtedy, gdy szablon je zdefiniuje dla tej części treści.
:::

:::note
Jeśli zmienisz szablon, wpisane wartości własne pozostają w formularzu jako ukryte pola, gdy ich definicja przenosi się do innego szablonu.
:::

:::note
Treść edytora jest przechowywana tak, jak wpisano, łącznie ze znakami nowej linii.
:::

:::note
Tytuł i podtytuł części treści pojawiają się nad tekstem, gdy szablon je wyświetla.
:::

:::note
Jeśli pole własne jest polem wyboru, jego opcje są stałe według szablonu. Możesz wybrać tylko z pokazanej listy.
:::

:::note
Jeśli pole własne ma wartość domyślną, formularz pokazuje tę wartość, dopóki jej nie zmienisz.
:::

:::note
Wysokość edytora jest stała, a dłuższy tekst przewija się w obszarze edytora.
:::

:::tip
Możesz pozostawić opcjonalne pola własne puste. Szablon decyduje, czy i jak puste pole jest pokazywane.
:::

:::tip
Możesz wkleić sformatowaną treść z innych programów. Sprawdź wynik, ponieważ edytor może zachować lub odrzucić część formatowania.
:::

## Zobacz także {/* #see-also */}
- [HTML](02-html.md) dla surowych znaczników
- [Zwykły tekst](00-plaintext.md) dla nieformatowanego tekstu
- [Tekst z obrazem](01-text-with-image.md) dla tekstu z obrazem
- [Profil](../profile/01-profile.md) dla ustawienia edytora użytkownika backendu
