---
title: "Lista (lista HTML)"
description: "Twórz zagnieżdżone listy ul, ol lub dl za pomocą znaczników wcięcia ze znakiem tyldy w zwykłym tekście."
sidebar_position: 6
---

# Lista (lista HTML)

Użyj części treści **Lista**, aby zbudować zagnieżdżoną listę ze zwykłego tekstu. Wpisujesz jeden wpis na linię, a początkowe tyldy oznaczają głębokość zagnieżdżenia; wybierasz też, czy lista jest nieuporządkowana, numerowana, czy to lista definicji.

![Formularz części treści List (HTML list) z opcjami typu listy i polem tekstowym](/img/manual/pl/list-ul/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| List type | Wybierz element wyjściowy: listę nieuporządkowaną, listę numerowaną lub listę definicji. |
| List | Wpisz jeden wpis na linię. Użyj jednej tyldy dla pierwszego poziomu, dwóch tyld dla drugiego poziomu i tak dalej. Dla listy definicji oddziel termin i opis pionowym kreskowaniem. |

## Przykład {/* #example */}
Wpisz listę w polu **Lista (jako tabela)**:

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

Dwie początkowe tyldy tworzą wciętą podlistę.

Dla listy definicji zapisz każdy wpis jako termin i opis:

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Uwagi {/* #notes */}
:::note
Pierwsza linia zaczyna się od jednej tyldy. Każda dodatkowa tylda dodaje jeden poziom zagnieżdżenia.
:::

:::note
Wskazówka formularza brzmi: `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
Jeśli linia nie ma początkowej tyldy, phpwcms dodaje jedną automatycznie.
:::

:::note
Pole **Lista (jako tabela)** akceptuje podstawowy BBCode, taki jak `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]` i `[nowrap]`, i zachowuje pojedyncze znaki nowej linii.
:::

:::note
Dla listy definicji linia bez pionowego kreskowania pokazuje tylko termin.
:::

:::note
Znaczniki wyjściowe są stałe, a ta część treści nie ma wyboru szablonu.
:::

:::warning
Bez tyldy w dowolnym miejscu tekstu treść jest pokazywana jako zwykły escapowany tekst zamiast listy.
:::

## Zobacz także {/* #see-also */}
- [Lista](05-list.md) dla płaskiej listy punktowanej ze znacznikami elementów zdefiniowanymi w szablonie
- [Lista linków](08-linklist.md) dla listy łączy
- [Zwykły tekst](00-plaintext.md)
