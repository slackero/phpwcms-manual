---
title: Ustawienia sklepu
description: Ustaw walutę, VAT, wysyłkę, rabaty, metody płatności i opcje produktów dla sklepu.
sidebar_position: 4
---

# Ustawienia sklepu

Karta **Preferencje** zawiera wszystkie wspólne ustawienia modułu Shop/Products: walutę, stawki VAT, adresy e-mail, progi wysyłki, dopłaty, rabaty, metody płatności, warunki i dostęp do API. Otwórz **Moduły** > **Sklep/Produkty** i wybierz kartę **Preferencje**.

![Karta Preferences z ustawieniami waluty, VAT, wysyłki, rabatów, metod płatności i warunków](/img/manual/pl/shop-options/01-preferences.webp)

## Edytowanie preferencji {/* #edit-preferences */}
1. Otwórz **Moduły** > **Sklep/Produkty** i wybierz **Preferencje**.
2. Zmień potrzebne ustawienia.
3. Kliknij **Zapisz i zamknij**. Przycisk staje się aktywny po pierwszej zmianie.
4. Kliknij **Przycisk resetujący**, aby odrzucić niezapisane zmiany.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Obsługa języków frontendu | Tworzy rekordy produktów dla każdego języka i utrzymuje osobny koszyk dla każdego języka. |
| Waluta | Symbol waluty używany w cenach i podsumowaniach. |
| Jednostka - waga | Sufiks jednostki wagi. Przykłady: `kg`, `oz`, `g`. |
| Stawki VAT | Stawki VAT oferowane dla produktów, jedna stawka na linię. Domyślnie dostarczane są `0.00`, `7.00` i `19.00`. |
| E-mail nowego zamówienia (Do) | Odbiorcy e-maili nowego zamówienia. Oddziel kilka adresów znakiem `;`. |
| Nadawca e-maila (Od) | Adres nadawcy e-maili zamówienia. |
| Cel sklepu | ID strony lub URL strony startowej sklepu dla linków kategorii i produktów. |
| Cel koszyka | ID strony lub URL strony koszyka. |
| Wysyłka | Tryb wysyłki i progi opłat. Zobacz **Shipping modes** poniżej. |
| Odbiór osobisty | Zezwala na odbiór osobisty przy realizacji zamówienia. Włącz **Darmowa wysyłka**, aby usunąć koszty wysyłki dla zamówień z odbiorem osobistym. |
| Adres początkowy | Adres bazowy dla wysyłki według odległości. |
| Niskie zamówienie | Dodaje dopłatę do zamówień poniżej podanej kwoty netto. Ustaw próg, dopłatę i VAT. |
| Stan magazynowy | **NIE zmniejszaj stanu po zamówieniu** zatrzymuje odejmowanie stanu po zamówieniu. |
| Rabat | Do trzech progów, każdy z procentem, minimalną kwotą netto i **Darmowa wysyłka**. Stosowany jest najwyższy pasujący próg. |
| Metoda płatności | Włącza metody płatności przy realizacji zamówienia. Zobacz **Payment methods** poniżej. |
| Warunki | Tekst warunków dla realizacji zamówienia. Wybierz format **Tekst** lub **HTML**. |
| API | **Zezwól na dostġp** włącza API zamówień JSON. **Klucz API** chroni żądania. |

## Tryby wysyłki {/* #shipping-modes */}
Wybierz jeden przycisk opcji. Każdy tryb ma pięć wierszy progów:

- **Weight, max.** ustala opłaty według wagi koszyka w kilogramach.
- **Price, Net** ustala opłaty według sumy zamówienia.
- **Odległořć (km)** ustala opłaty według odległości od **Adres początkowy** do adresu dostawy. Wpisz tytuł dla każdego progu. Ten tryb wymaga połączenia z internetem do wyszukiwania adresów.

## Metody płatności {/* #payment-methods */}
Włącz metody oferowane przy realizacji zamówienia:

- **Płatnořć z góry**
- **Płatnořć przy odbiorze**
- **Faktura**
- **Gotówka**

Formularz wyświetla też **PayPal** i **Karta kredytowa** z **E-mail PayPal** oraz obsługiwanymi markami kart. Moduł zapisuje te wybory i rejestruje wybór w zamówieniu, ale nie ma bramki płatności. Żadna płatność kartą ani przez PayPal nie jest pobierana.

## Opcje produktów {/* #product-options */}
Wpisz opcje w polu tekstowym opcji 1 lub opcji 2 w formularzu produktu. Każde pole tekstowe zawiera jedną opcję na linię:

- Pierwsza linia to tytuł listy rozwijanej, na przykład `Size`.
- Każda następna linia ma format `Description|price|suffix`.

Przykłady:

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` to etykieta listy rozwijanej.
- `price` jest opcjonalna. `-50.00` odejmuje od ceny bazowej, `=99.00` zastępuje cenę bazową, a każda inna wartość jest do niej dodawana.
- `suffix` jest opcjonalny i jest dołączany do numeru zamówienia produktu w koszyku.
- Bez linii opcji produkt pomija listę rozwijaną.
- Gdy produkt ma opcje, odwiedzający musi wybrać wartość przed dodaniem go do koszyka.

## Ustawienia części treści sklepu {/* #shop-content-part-settings */}
W części treści **Wtyczki** wybierz moduł sklepu i wypełnij:

| Ustawienie | Przeznaczenie |
| --- | --- |
| Szablon sklepu | Plik szablonu dla danych wyjściowych sklepu. Pozostaw puste dla szablonu domyślnego. |
| Akcja sklepu | **Lista kategorii**, **Pojedyncza kategoria**, **Lista produktów**, **Koszyk / zamówienie** lub **Mały koszyk**. |
| Ustawienia akcji | Opcje dla wybranej akcji. |
| Konfiguracja | **Własne nadpisania INI** dla wybranego szablonu. |

Panel **Ustawienia akcji** zmienia się w zależności od wybranej akcji:

- Akcje kategorii: **Etykieta „Wszystkie produkty”**, pozycja, **Pokaż liczbę produktów**, **Lista produktów w kategorii** i **Sortuj produkty według**.
- **Pojedyncza kategoria** dodaje **ID kategorii** dla katalogu głównego menu.
- **Lista produktów** dodaje **Rozmiar miniaturki**, **Kadruj miniaturę** i **Lightbox miniaturki**.
- **Koszyk / zamówienie** dodaje **Format numeru zamówienia**, na przykład `EN%05s` lub `RANDOM`.
- **Mały koszyk** dodaje **Własny URL koszyka**.

## Następne kroki {/* #next-steps */}
- Przeczytaj przegląd modułu: [Sklep/Produkty](01-shop.md).
- Zarządzaj produktami i kategoriami: [Produkty i kategorie](02-shop-catalog.md).
- Przeglądaj przychodzące zamówienia: [Zamówienia](03-shop-ordering.md).
