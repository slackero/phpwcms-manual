---
title: Produkty i kategorie
description: Dodawaj produkty i buduj drzewo kategorii produktów w module Sklep/Produkty.
sidebar_position: 2
---

# Produkty i kategorie

Karta **Produkty** wyświetla wszystkie produkty sklepu, a karta **Kategorie** buduje drzewo kategorii. Obie karty znajdują się w **Moduły** > **Sklep/Produkty**.

![Karta Products z przyciskiem Add product, filtrami, wyszukiwaniem i listą produktów](/img/manual/pl/shop-catalog/01-products.webp)

## Dodawanie produktu {/* #add-a-product */}
1. Otwórz **Moduły** > **Sklep/Produkty** i wybierz kartę **Produkty**.
2. Kliknij **Utwórz nowy produkt**.
3. Wypełnij pola produktu. **Nr zamówienia** i **Produkt** są wymagane.
4. Wybierz co najmniej jedną kategorię w **Kategoria produktu**.
5. Wybierz obrazy i pliki z centrum plików.
6. Kliknij **Zapisz i zamknij**.

## Lista produktów {/* #product-list */}
- Użyj dwóch przycisków statusu, aby wyświetlić aktywne produkty, nieaktywne produkty lub oba rodzaje.
- Wpisz w polu wyszukiwania i kliknij przycisk wyszukiwania, aby filtrować według numeru zamówienia, modelu, nazwy produktu, tagu, ceny lub opisu.
- Wybierz liczbę produktów na stronę w selektorze listy.
- Użyj przycisku ołówka, aby edytować produkt, przycisku oka, aby przełączyć jego widoczność, oraz przycisku usuwania, aby go usunąć.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Numer zamówienia | Wymagany numer produktu, unikalny wśród produktów tego samego języka. |
| Model/typ | Opcjonalna nazwa modelu lub typu. |
| Język | Język produktu, gdy aktywne jest **Obsługa jġzyków w frontendzie**. |
| Produkt | Wymagana nazwa produktu wyświetlana na listach, w tytule strony i w e-mailach. |
| Dodatkowy | Opcjonalna druga linia nazwy. |
| Waga | Waga produktu w jednostce ustawionej na karcie **Preferencje**. |
| Stan magazynowy | Liczba sztuk. Zamówienia zmniejszają go, chyba że w preferencjach wyłączono zmniejszanie stanu. |
| Jednostka | Jednostka sprzedaży wyświetlana przy cenie. |
| Cena | Cena produktu. |
| Brutto | Wyłączone: wpisz cenę bez VAT. Włączone: wpisz cenę z VAT. |
| VAT | Stawka VAT dla produktu. |
| np. rozmiar | Pole tekstowe opcji 1. Pierwsza linia to tytuł listy rozwijanej. |
| np. kolor | Pole tekstowe opcji 2. Używa tego samego formatu linii co opcja 1. |
| Krótki opis | Tekst zajawki dla list produktów i zapasowy opis meta. |
| Opis | Pełny tekst produktu w edytorze WYSIWYG. |
| Informacje o produkcie 1 | Dodatkowe pole tekstowe. |
| Informacje o produkcie 2 | Dodatkowe pole tekstowe. |
| Obraz | Obrazy produktu z centrum plików. Pierwszy obraz jest obrazem listy. |
| Podpis | Linie podpisów dla wybranych obrazów. |
| Pliki | Pliki do pobrania wybrane z centrum plików. |
| Opis | Linie podpisów dla wybranych plików. |
| Link produktu | Opcjonalny zewnętrzny adres URL produktu. |
| Kategoria produktu | Jedna lub więcej kategorii sklepu dla produktu. |
| Tag (*,*) | Tagi oddzielone przecinkami. |
| Zamówienie na zapytanie | Zastępuje przycisk koszyka linkiem zapytania. Wpisz link w **URL zapytania**. |
| Status | **Aktywowany** włącza produkt. |
| Wyświetlaj w "All products" | Wyświetla produkt bez filtra aktywnej kategorii. |
| Szczegóły produktu nadpisują metadane | Dane produktu zastępują metadane artykułu na stronie szczegółów. |
| Zezwalaj na udostępnianie w mediach społecznościowych | Dodaje dane produktu OpenGraph do strony szczegółów. |
| Zapisz wpis jako duplikat | Zapisuje kopię produktu. Wyświetlane tylko podczas edycji. |

## Dodawanie kategorii {/* #add-a-category */}
1. Wybierz kartę **Kategorie** i kliknij **Utwórz nową kategoriġ**.
2. Wpisz nazwę kategorii w **Poziom**.
3. Wybierz kategorię nadrzędną w **Podkategoria dla** lub pozostaw puste dla kategorii najwyższego poziomu.
4. Wypełnij **Tekst informacji** i **Sortowanie**.
5. Pozostaw włączone **Aktywowany** i kliknij **Zapisz i zamknij**.

Kategorie obsługują jeden poziom zagnieżdżenia. Kategoria może być podkategorią tylko kategorii najwyższego poziomu. Nazwy kategorii muszą być unikalne.

:::warning
Usunięcie kategorii usuwa także jej podkategorie.
:::

:::note
Nieaktywne i usunięte kategorie znikają z wyboru produktów i list frontendu.
:::

:::tip
Linie opcji mają format `Description|price|suffix`. Zobacz [Ustawienia sklepu](04-shop-options.md), aby poznać zasady opcji.
:::

:::note
Produkty bez aktywnej kategorii są nadal wyświetlane, gdy włączone jest **Listuj w "Wszystkie produkty"**.
:::

:::note
Rozmiary obrazów produktów pochodzą z szablonu sklepu, a nie z pól produktu.
:::

:::note
Na listach produktów wyświetlany jest tylko pierwszy obraz. Widok szczegółów pokazuje wszystkie obrazy.
:::

:::note
Akcja usuwania ukrywa produkt. Nie usuwa rekordu z bazy danych.
:::

## Następne kroki {/* #next-steps */}
- Przeczytaj przegląd modułu: [Sklep/Produkty](01-shop.md).
- Przeglądaj przychodzące zamówienia: [Zamówienia](03-shop-ordering.md).
- Ustaw walutę, VAT i wysyłkę: [Ustawienia sklepu](04-shop-options.md).
