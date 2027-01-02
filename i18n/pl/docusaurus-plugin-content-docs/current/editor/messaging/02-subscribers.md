---
title: Subskrybenci newslettera
description: Wyświetlaj, filtruj, importuj i eksportuj subskrybentów newslettera oraz ich status weryfikacji.
sidebar_position: 2
---

# Subskrybenci newslettera

Lista subskrybentów zawiera wszystkie adresy e-mail zapisane na Twoje newslettery. Otwórz **Communication** w menu głównym i wybierz **Newsletter subscribers**, aby wyświetlić listę, sprawdzić status weryfikacji, zaimportować adresy z pliku CSV lub wyeksportować listę.

:::note
Tylko użytkownicy z uprawnieniami superadministratora mogą otworzyć stronę. Menu **Communication** również wymaga uprawnień do newslettera w Twojej grupie użytkowników.
:::

![Przegląd subskrybentów newslettera z przyciskami akcji, filtrami i tabelą subskrybentów](/img/manual/pl/communication-subscribers/01-subscribers.webp)

## Lista subskrybentów {/* #subscriber-list */}
Karta **Overview Subscribers** wyświetla wszystkich subskrybentów z kolumnami **Email** i **Name**. Elementy sterowania paginacją znajdują się na pasku filtrów nad tabelą i pojawiają się, gdy lista ma więcej niż jedną stronę.

Użyj paska narzędzi nad tabelą:

- **Add recipient** otwiera formularz nowego subskrybenta.
- **Delete duplicates** usuwa duplikaty adresów e-mail z listy.
- **Import** otwiera stronę importu CSV.
- **Export selection** pobiera listę subskrybentów jako plik tabeli HTML o nazwie `*_newsletterRecipients.html`.

Użyj wiersza filtrów, aby zawęzić listę:

- Przycisk oka pokazuje aktywnych subskrybentów.
- Przycisk przekreślonego oka pokazuje nieaktywnych subskrybentów.
- Przycisk koperty pokazuje subskrybentów list newslettera.
- Wpisz termin w polu filtrowania, aby filtrować według adresu e-mail lub nazwy, i kliknij **Filter**.

Każdy wiersz oferuje trzy akcje:

- Przycisk ołówka otwiera subskrybenta do edycji.
- Przycisk oka oznacza subskrybenta jako zweryfikowanego. Zielone oko oznacza weryfikację; kliknij je, aby przełączyć adres na niezweryfikowany.
- Przycisk kosza usuwa tylko ten wiersz subskrybenta. Duplikaty tego samego adresu pozostają na liście; użyj **Delete duplicates**, aby je usunąć.

## Dodaj lub edytuj subskrybenta {/* #add-or-edit-a-subscriber */}
1. Kliknij **Add recipient** lub przycisk ołówka subskrybenta.
2. Wypełnij **Email** i **Name**.
3. Wybierz listy **Subscription**, do których należy subskrybent.
4. Włącz przełącznik **Status** **Activated**, gdy adres jest zweryfikowany.
5. Kliknij **Create** lub **Update**, aby zapisać i pozostać w formularzu, **Save & close**, aby zapisać i wrócić do listy, albo **Close**, aby wrócić bez zapisywania.

:::note
Wiersz subskrybenta może należeć do więcej niż jednej listy subskrypcji.
:::

:::note
Subskrybenci rejestrują się przez część treści subskrypcji newslettera i potwierdzają adres linkiem weryfikacyjnym w wiadomości rejestracyjnej.
:::

## Import CSV {/* #csv-import */}
1. Kliknij **Import**, aby otworzyć kartę **Import of newsletter recipients**.
2. Przygotuj plik CSV lub TXT z jednym subskrybentem na linię i adresem e-mail w pierwszej kolumnie. Strona pokazuje format jako `emailA;nameA` i `"emailB";"nameB"`.
3. Kliknij **Select CSV file** i wybierz plik.
4. Wpisz **Delimeter**. Domyślnie jest to `;`.
5. Wybierz listy **Subscription** dla importowanych adresów.
6. Włącz przełącznik **Status** **Activated**, gdy importowane adresy są zweryfikowane.
7. Wyślij formularz, aby zaimportować adresy. Strona wyniku raportuje zaimportowane wpisy.

:::note
Import odczytuje adres e-mail z pierwszej kolumny, a nazwę z drugiej kolumny.
:::

## Eksport {/* #export */}
Kliknij **Export selection**, aby pobrać listę subskrybentów jako plik tabeli HTML o nazwie `*_newsletterRecipients.html`. Eksport uwzględnia aktywny filtr i wybór aktywnych lub nieaktywnych. Zawiera kolumny **verified**, **email**, **name**, **last change**, **all** oraz po jednej kolumnie na listę subskrypcji. Pobieranie otwiera się w nowej karcie lub oknie przeglądarki.

## Następne kroki {/* #next-steps */}
- Napisz i wyślij wydanie: [Newsletter](01-newsletter.md).
- Utwórz listy subskrypcji: [Subskrypcje newslettera](03-subscriptions.md).
- Dodaj formularz subskrypcji do strony: [Część treści Newsletter](../content-parts/27-newsletter-cp.md).
