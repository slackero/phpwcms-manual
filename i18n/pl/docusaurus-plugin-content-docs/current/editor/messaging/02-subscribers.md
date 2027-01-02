---
title: Subskrybenci newslettera
description: Wyświetlaj, filtruj, importuj i eksportuj subskrybentów newslettera oraz ich status weryfikacji.
sidebar_position: 2
---

# Subskrybenci newslettera

Lista subskrybentów zawiera wszystkie adresy e-mail zapisane na Twoje newslettery. Otwórz **Wiadomości** w menu głównym i wybierz **Subskrybenci nowości**, aby wyświetlić listę, sprawdzić status weryfikacji, zaimportować adresy z pliku CSV lub wyeksportować listę.

:::note
Tylko użytkownicy z uprawnieniami superadministratora mogą otworzyć stronę. Menu **Wiadomości** również wymaga uprawnień do newslettera w Twojej grupie użytkowników.
:::

![Przegląd subskrybentów newslettera z przyciskami akcji, filtrami i tabelą subskrybentów](/img/manual/pl/communication-subscribers/01-subscribers.webp)

## Lista subskrybentów {/* #subscriber-list */}
Karta **Overview Subscribers** wyświetla wszystkich subskrybentów z kolumnami **E-mail** i **Nazwa**. Elementy sterowania paginacją znajdują się na pasku filtrów nad tabelą i pojawiają się, gdy lista ma więcej niż jedną stronę.

Użyj paska narzędzi nad tabelą:

- **Dodaj odbiorcę** otwiera formularz nowego subskrybenta.
- **Usuń duplikaty** usuwa duplikaty adresów e-mail z listy.
- **Importuj** otwiera stronę importu CSV.
- **Eksportuj wybrane** pobiera listę subskrybentów jako plik tabeli HTML o nazwie `*_newsletterRecipients.html`.

Użyj wiersza filtrów, aby zawęzić listę:

- Przycisk oka pokazuje aktywnych subskrybentów.
- Przycisk przekreślonego oka pokazuje nieaktywnych subskrybentów.
- Przycisk koperty pokazuje subskrybentów list newslettera.
- Wpisz termin w polu filtrowania, aby filtrować według adresu e-mail lub nazwy, i kliknij **Filtr**.

Każdy wiersz oferuje trzy akcje:

- Przycisk ołówka otwiera subskrybenta do edycji.
- Przycisk oka oznacza subskrybenta jako zweryfikowanego. Zielone oko oznacza weryfikację; kliknij je, aby przełączyć adres na niezweryfikowany.
- Przycisk kosza usuwa tylko ten wiersz subskrybenta. Duplikaty tego samego adresu pozostają na liście; użyj **Usuń duplikaty**, aby je usunąć.

## Dodaj lub edytuj subskrybenta {/* #add-or-edit-a-subscriber */}
1. Kliknij **Dodaj odbiorcę** lub przycisk ołówka subskrybenta.
2. Wypełnij **E-mail** i **Nazwa**.
3. Wybierz listy **Subskrypcja/Kanał**, do których należy subskrybent.
4. Włącz przełącznik **Status** **Aktywowany**, gdy adres jest zweryfikowany.
5. Kliknij **Utwórz** lub **Zaktualizuj**, aby zapisać i pozostać w formularzu, **Zapisz i zamknij**, aby zapisać i wrócić do listy, albo **Zamknij**, aby wrócić bez zapisywania.

:::note
Wiersz subskrybenta może należeć do więcej niż jednej listy subskrypcji.
:::

:::note
Subskrybenci rejestrują się przez część treści subskrypcji newslettera i potwierdzają adres linkiem weryfikacyjnym w wiadomości rejestracyjnej.
:::

## Import CSV {/* #csv-import */}
1. Kliknij **Importuj**, aby otworzyć kartę **Importuj Subskrybentów Nowości**.
2. Przygotuj plik CSV lub TXT z jednym subskrybentem na linię i adresem e-mail w pierwszej kolumnie. Strona pokazuje format jako `emailA;nameA` i `"emailB";"nameB"`.
3. Kliknij **Wybierz plik CSV** i wybierz plik.
4. Wpisz **Znak rozdzielający**. Domyślnie jest to `;`.
5. Wybierz listy **Subskrypcja/Kanał** dla importowanych adresów.
6. Włącz przełącznik **Status** **Aktywowany**, gdy importowane adresy są zweryfikowane.
7. Wyślij formularz, aby zaimportować adresy. Strona wyniku raportuje zaimportowane wpisy.

:::note
Import odczytuje adres e-mail z pierwszej kolumny, a nazwę z drugiej kolumny.
:::

## Eksport {/* #export */}
Kliknij **Eksportuj wybrane**, aby pobrać listę subskrybentów jako plik tabeli HTML o nazwie `*_newsletterRecipients.html`. Eksport uwzględnia aktywny filtr i wybór aktywnych lub nieaktywnych. Zawiera kolumny **verified**, **E-mail**, **Nazwa**, **Ostatnio zmieniane**, **Wszystkie** oraz po jednej kolumnie na listę subskrypcji. Pobieranie otwiera się w nowej karcie lub oknie przeglądarki.

## Następne kroki {/* #next-steps */}
- Napisz i wyślij wydanie: [Newsletter](01-newsletter.md).
- Utwórz listy subskrypcji: [Subskrypcje newslettera](03-subscriptions.md).
- Dodaj formularz subskrypcji do strony: [Część treści Newsletter](../content-parts/27-newsletter-cp.md).
