---
title: Kalendarz
description: Zarządzaj wydarzeniami z datą i regułami powtarzania w module kalendarza i wyświetlaj je na frontendzie.
sidebar_position: 5
---

# Kalendarz

Moduł kalendarza przechowuje wydarzenia z datą, godziną, miejscem, opisem i obrazem. Backend wyświetla wydarzenia w widoku miesięcznym. Otwórz **Modules** w menu głównym i wybierz **calendar/events**.

![Przegląd kalendarza z nawigacją miesięczną, numerami tygodni, wierszami dni i przyciskami dodawania na każdy dzień](/img/manual/pl/calendar/01-calendar.webp)

## Przegląd backendu {/* #backend-overview */}
Nagłówek strony to **calendar**, a główny panel to **calendar overview**. Pokazuje bieżący miesiąc z jednym wierszem na dzień i numerami tygodni w lewej kolumnie.

- Kliknij lewą lub prawą strzałkę, aby zmienić miesiąc.
- Kliknij **today**, aby wrócić do bieżącego miesiąca.
- Kliknij przycisk kalendarza z plusem w wierszu dnia, aby utworzyć wydarzenie w tym dniu.
- Kliknij przycisk ołówka przy wydarzeniu, aby je edytować, oraz przycisk usuwania, aby je usunąć.

## Tworzenie wydarzenia {/* #create-an-event */}
1. Otwórz **Modules** > **calendar/events**.
2. Kliknij przycisk kalendarza z plusem w wierszu dnia.
3. Wypełnij **what** i datę w **when**.
4. Ustaw **to** dla daty i godziny zakończenia.
5. Włącz **all day**, gdy wydarzenie nie ma godziny.
6. Wybierz regułę powtarzania w **repeats** i ustaw **time period** oraz **till**, gdy wydarzenie się powtarza.
7. Wypełnij **where**, **calendar** i opcjonalny link.
8. Dodaj **teaser text**, **description** i **image**.
9. Włącz **Activated** i kliknij **Save & close**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| what | Wymagany tytuł wydarzenia. |
| when | Data i godzina rozpoczęcia. |
| to | Data i godzina zakończenia. Domyślnie godzina po rozpoczęciu. |
| all day | Ukrywa pola godziny i oznacza wydarzenie jako całodniowe. |
| repeats | Reguła powtarzania. Wybierz **Does not repeat**, **Daily**, **Weekly**, **Monthly**, **Yearly** lub regułę dnia tygodnia. |
| time period / till | Data rozpoczęcia i zakończenia zakresu powtarzania. Wyświetlane, gdy wybrano regułę powtarzania. |
| where | Miejsce wydarzenia. Używane też jako wartość filtra miejsca na frontendzie. |
| calendar | Tagi oddzielone przecinkami do filtrowania wydarzeń. |
| AID/alias/url | Cel linku wydarzenia na frontendzie. Generuje następujący link na frontendzie. |
| teaser text | Krótki tekst dla widoków listy. |
| description | Pełny tekst wydarzenia w edytorze WYSIWYG. |
| Image | Obraz wydarzenia z opcjami **Enlarge**, **Lightbox**, **Caption** i linku. |
| Status | **Activated** wyświetla wydarzenie na frontendzie. |
| Save entry as duplicate | Zapisuje wydarzenie ponownie jako nową kopię. |

:::note
Moduł nie ma części treści. Wyświetlaj wydarzenia na stronie za pomocą tagu zastępczego `{CALENDAR}` w artykule lub szablonie.
:::

:::note
Wpisy tagów są zarządzane w formularzu wydarzenia. Nie ma osobnej strony zarządzania tagami.
:::

:::note
Reguły powtarzania obejmują codziennie, tylko dni robocze, od poniedziałku do piątku, pojedyncze dni tygodnia, co tydzień, co miesiąc, co rok, od środy do niedzieli i weekendy.
:::

:::note
Daty powtarzania dotyczą tylko zakresu **time period** i **till**.
:::

:::note
**AID/alias/url** akceptuje ID strony, alias artykułu lub pełny adres URL.
:::

:::note
Wydarzenia potrzebują aktywnego statusu i daty w wybranym zakresie, aby pojawić się w zapytaniach frontendu.
:::

:::note
Odwiedzający mogą zmieniać zakres dat i filtr miejsca na frontendzie, gdy szablon oferuje te kontrolki.
:::

## Zobacz też {/* #see-also */}
- Dodaj tag zastępczy do strony: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Sprawdź tagi zastępcze: [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md).
- Przeglądaj typy części treści: [Części treści](../content-parts/index.md).
