---
title: Lista plików
description: Opublikuj wybrane pliki z centrum plików jako uporządkowaną listę pobrań z opcjonalnym tekstem.
sidebar_position: 16
---

# Lista plików

Użyj części treści **Lista plików**, aby opublikować pliki z centrum plików jako uporządkowaną listę pobrań. Wybierasz pliki, ustawiasz ich nazwę wyświetlaną, tytuł, cel, rozmiar miniatury i linię praw autorskich oraz dodajesz tekst wstępu nad listą.

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

![Formularz części treści File list z szablonem, wyborem plików i polem opisu](/img/manual/pl/filelist/01-editor.webp)

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Template | Wybierz szablon listy pobrań. Opcja **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Download | Włącz **Bezpośrednio (nie zalecane!)**, aby linkować bezpośrednio do pliku zamiast używać obsługi pobierania. Ta opcja jest wyłączona, gdy archiwum plików blokuje bezpośredni dostęp. |
| Files | Wybierz pliki z centrum plików. Użyj przycisków strzałek, aby zmienić kolejność, i przycisku usuwania, aby usunąć plik. |
| Description | Wpisz jedną linię na plik. Oddziel części pionowym kreskowaniem: `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Dodaj tekst, który pojawia się nad listą plików. |

## Uwagi {/* #notes */}
:::note
Linia **Opis** należy do pliku na tej samej pozycji na liście **Pliki**. Wskazówka pod polem wymienia kolumny po kolei.
:::

:::note
W części **Cel** wpisz `_blank`, `_parent` lub `_self`. Jeśli jest pusta, łącze otwiera się w nowym oknie. Każda inna wartość jest traktowana jako własny adres URL łącza, a następne słowo jest jego celem.
:::

:::note
Ustaw część **imagesize** dla plików obrazów, aby pokazać miniaturę tego rozmiaru. Pozostaw puste, aby zamiast tego pokazać ikonę pliku.
:::

:::note
Zestaw szablonów oferuje warianty, takie jak siatki kart i kompaktowe jednolinijkowe listy. Wybierz wariant w polu **Szablon**.
:::

:::note
Część **display name** zastępuje rzeczywistą nazwę pliku na liście. Pozostaw puste, aby pokazać rzeczywistą nazwę pliku.
:::

:::note
Część **Tytuł** pojawia się jako tytuł łącza. Pozostaw puste, aby nie pokazywać tytułu.
:::

:::note
Część **Prawa autorskie** pojawia się obok wpisu pliku tam, gdzie umieści ją szablon.
:::

:::note
Część **custom URL** powoduje, że nazwa pliku linkuje do tego adresu zamiast pobierania. W razie potrzeby dodaj cel po adresie URL.
:::

:::note
Każdy wpis pliku pokazuje jego rozszerzenie, rozmiar, datę i licznik pobrań tam, gdzie umieści je szablon. Licznik pobrań każdego pliku zlicza kliknięcia łącza pobierania.
:::

:::note
Kolejność listy **Pliki** to kolejność na stronie. Użyj przycisków strzałek, aby przenieść plik w górę lub w dół.
:::

:::tip
Linia **Opis** pozostaje przy pliku na tej samej pozycji. Zmieniając kolejność plików, sprawdź, czy linie nadal pasują.
:::

:::tip
Pole **Tekst** jest pokazywane nad listą pobrań. Użyj go do wyjaśnienia plików.
:::

:::tip
Ustaw plik jako publiczny i aktywny w centrum plików, zanim wybierzesz go tutaj.
:::

:::warning
W oknie dialogowym wyboru plików pojawiają się tylko pliki publiczne, aktywne i w publicznej kategorii. Pliki wymagające logowania frontendu nie są wymienione w oknie wyboru. Najpierw sprawdź dostęp pliku w centrum plików.
:::

:::warning
Przy włączonym **Bezpośrednio (nie zalecane!)** łącze wskazuje plik w archiwum plików. Działa to tylko wtedy, gdy archiwum plików zezwala na bezpośredni dostęp.
:::

:::warning
Jeśli lista plików jest pusta, część treści nic nie pokazuje.
:::

## Zobacz także {/* #see-also */}
- [Lista linków](08-linklist.md), aby wyświetlić łącza zamiast plików
- [Centrum plików](../files-images/01-file-center.md)
- [Przesyłanie plików](../files-images/02-upload-files.md)
