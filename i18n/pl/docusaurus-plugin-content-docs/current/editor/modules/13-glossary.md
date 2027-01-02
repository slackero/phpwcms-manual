---
title: Słownik
description: Zarządzaj terminami słownika i wyświetlaj je jako wyróżnione słowa kluczowe oraz część treści słownika na frontendzie.
sidebar_position: 13
---

# Słownik

Moduł Słownik przechowuje definicje terminów i zamienia jawne tagi słownika w treści frontendu na dymki podpowiedzi. Udostępnia też część treści **Wtyczki**, która wyświetla terminy słownika z filtrem alfabetycznym. Otwórz **Moduły** w menu głównym i wybierz **Słownik**.

![Backend słownika z przyciskiem Create glossary entry, wyszukiwaniem i kolumnami Title, Keyword, Tag oraz Actions](/img/manual/pl/glossary/01-glossary.webp)

## Tworzenie wpisu słownika {/* #create-a-glossary-entry */}
1. Otwórz **Moduły** > **Słownik**.
2. Kliknij **Utwórz wpis słownika**.
3. Wpisz termin w **Tytuł słownika**.
4. Wpisz słowa kluczowe oddzielone przecinkami w **Słowo kluczowe słownika**.
5. Wypełnij **Tag słownika**, gdy filtrujesz wpisy według tagu.
6. Wpisz definicję w **Opis słownika**.
7. Włącz **Oznacz słowo kluczowe słownika w serwisie**, aby wpis był dostępny dla tagów słownika na stronach.
8. Włącz **Aktywowany** i zapisz wpis.

## Widok listy {/* #list-view */}
Lista pokazuje **Tytuł**, **Słowo kluczowe**, **Znacznik** i **Akcje**.

- Wpisz w polu wyszukiwania i kliknij przycisk wyszukiwania, aby filtrować wpisy.
- Użyj przycisków statusu, aby przełączać między aktywnymi i nieaktywnymi wpisami.
- Wybierz liczbę wierszy na stronę w selektorze listy.
- Użyj akcji, aby edytować lub usunąć wpis.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Glossary title | Nazwa terminu wyświetlana na listach i w dymkach podpowiedzi. |
| Glossary keyword | Słowa kluczowe oddzielone przecinkami, które wywołują dymek podpowiedzi. |
| Glossary tag | Tag do filtrowania w części treści słownika. |
| Glossary description | Tekst definicji wyświetlany w dymku podpowiedzi i na listach. |
| Tag glossary keyword in frontend | Wymagane dla tagów słownika: tylko wpisy z włączoną tą flagą zamieniają się na dymki podpowiedzi. |
| Activated | Stan wpisu. Nieaktywne wpisy nie pojawiają się na frontendzie. |

## Używanie części treści Słownik {/* #use-the-glossary-content-part */}
1. Otwórz **Artykuły** i edytuj artykuł, który ma wyświetlać słownik.
2. Dodaj część treści **Wtyczki** i wybierz moduł **Słownik**.
3. Wypełnij pola.
4. Kliknij **Zapisz i zamknij**.

| Ustawienie | Przeznaczenie |
| --- | --- |
| Template | Plik szablonu dla listy słów kluczowych. Pozostaw puste dla szablonu domyślnego. |
| Glossary filter | Grupy nawigacji alfabetycznej, na przykład `A B C D E ... Z` lub `A-D E-H ... W-Z`. |
| List view | **Maks. liczba słów z opisu** ogranicza długość definicji na liście. |
| Glossary tag | Wyświetla tylko wpisy z tym tagiem. |
| No entry found text | Komunikat wyświetlany, gdy filtr nie zwraca żadnych wpisów. |

## Dymki podpowiedzi na frontendzie {/* #frontend-tooltips */}
Oznacz termin w treści tagiem słownika:

```text
[glossary CMS]content management system[/glossary]
```

Moduł zamienia ten znacznik na dymek podpowiedzi. Słowo kluczowe między `[glossary ` i `]` musi pasować do jednego słowa kluczowego aktywnego wpisu z włączonym **Oznacz słowo kluczowe słownika w serwisie**. Pasujący wpis dostarcza tytuł i opis dymka podpowiedzi. Widoczny tekst między tagami jest opakowany w element z klasą CSS `glossary`. Moduł nie skanuje automatycznie tekstu strony w poszukiwaniu słów kluczowych; tylko jawne tagi słownika tworzą dymki podpowiedzi.

:::note
Dymek podpowiedzi wymaga aktywnego wpisu z włączonym **Oznacz słowo kluczowe słownika w serwisie**.
:::

:::note
Dopasowanie słów kluczowych jest dokładne dla każdego słowa oddzielonego przecinkiem. Tag słownika musi używać dokładnej formy słowa kluczowego wpisu.
:::

:::note
Część treści słownika wyświetla wpisy i obsługuje filtr alfabetyczny. Nie dodaje tagów słownika do tekstu strony.
:::

:::note
Tekst słownika uczestniczy też w wyszukiwaniu na frontendzie.
:::

:::tip
Aby dodać część treści słownika, dodaj część treści **Wtyczki** i wybierz moduł glossary. Zobacz [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
:::

## Zobacz też {/* #see-also */}
- Dodaj część treści słownika do strony: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Przeglądaj typy części treści: [Części treści](../content-parts/index.md).
- Sprawdź tagi zastępcze: [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md).
