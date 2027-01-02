---
title: "Lista linków"
description: "Renderuj jeden wpis na linię jako sterowaną szablonem listę łączy z celami i tytułami."
sidebar_position: 8
---

# Lista linków

Użyj części treści **Lista odnośników**, aby dodać listę łączy. Wpisujesz jeden wpis na linię zwykłego tekstu, z nazwą, adresem URL i opcjonalnym tytułem podpowiedzi; wybrany szablon definiuje, jak renderowane jest każde łącze.

![Formularz części treści Link list z polem tekstowym Link list](/img/manual/pl/linklist/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon części treści z listy albo pozostaw puste, aby użyć wartości domyślnej. |
| Link list | Wpisz jeden wpis na linię w formacie `name \| link \| title`. Tytuł jest opcjonalny. |

## Składnia linii {/* #line-syntax */}
Oddziel pola pionowym kreskowaniem `|`. Trzecie pole, tytuł, jest opcjonalne.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- Linia z nazwą, łączem i tytułem pokazuje nazwę jako tekst łącza, a tytuł jako podpowiedź.
- Linia zawierająca tylko adres URL używa adresu URL zarówno jako celu łącza, jak i tekstu łącza.
- Aby dodać cel ramki, wpisz go jako drugie słowo pola łącza, na przykład `https://example.org/ _blank`.

## Uwagi {/* #notes */}
:::note
Jeśli tytuł jest pusty, łącze nie ma podpowiedzi.
:::

:::note
Wiele spacji w linii jest zwijanych do jednej przed zapisem.
:::

:::note
Cel ramki jest pobierany z drugiego słowa pola łącza oddzielonego białym znakiem.
:::

:::note
Szablon kontroluje opakowanie listy i znaczniki każdego wpisu. Dostarczone szablony renderują listę nieuporządkowaną łączy.
:::

:::note
Tytuł i podtytuł części treści pojawiają się nad listą, gdy szablon je wyświetla.
:::

:::warning
Bez wpisów blok listy w ogóle nie jest wyświetlany.
:::

## Zobacz także {/* #see-also */}
- [Link i e-mail](07-link-email.md) dla jednego bezpośredniego łącza lub adresu e-mail
- [Lista plików](16-filelist.md) dla listy pobrań
- [Zajawka/łącze artykułu](17-teaser-link-article.md)
