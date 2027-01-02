---
title: Ustawienia sklepu
description: Ustaw walutę, VAT, wysyłkę, rabaty, metody płatności i opcje produktów dla sklepu.
sidebar_position: 4
---

# Ustawienia sklepu

Karta **Preferences** zawiera wszystkie wspólne ustawienia modułu Shop/Products: walutę, stawki VAT, adresy e-mail, progi wysyłki, dopłaty, rabaty, metody płatności, warunki i dostęp do API. Otwórz **Modules** > **Shop/Products** i wybierz kartę **Preferences**.

![Karta Preferences z ustawieniami waluty, VAT, wysyłki, rabatów, metod płatności i warunków](/img/manual/pl/shop-options/01-preferences.webp)

## Edytowanie preferencji {/* #edit-preferences */}
1. Otwórz **Modules** > **Shop/Products** i wybierz **Preferences**.
2. Zmień potrzebne ustawienia.
3. Kliknij **Save & close**. Przycisk staje się aktywny po pierwszej zmianie.
4. Kliknij **Reset button**, aby odrzucić niezapisane zmiany.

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
| Odbiór osobisty | Zezwala na odbiór osobisty przy realizacji zamówienia. Włącz **free shipping**, aby usunąć koszty wysyłki dla zamówień z odbiorem osobistym. |
| Adres początkowy | Adres bazowy dla wysyłki według odległości. |
| Niskie zamówienie | Dodaje dopłatę do zamówień poniżej podanej kwoty netto. Ustaw próg, dopłatę i VAT. |
| Stan magazynowy | **do NOT reduce inventory on order** zatrzymuje odejmowanie stanu po zamówieniu. |
| Rabat | Do trzech progów, każdy z procentem, minimalną kwotą netto i **free shipping**. Stosowany jest najwyższy pasujący próg. |
| Metoda płatności | Włącza metody płatności przy realizacji zamówienia. Zobacz **Payment methods** poniżej. |
| Warunki | Tekst warunków dla realizacji zamówienia. Wybierz format **TEXT** lub **HTML**. |
| API | **enable access** włącza API zamówień JSON. **API key** chroni żądania. |

## Tryby wysyłki {/* #shipping-modes */}
Wybierz jeden przycisk opcji. Każdy tryb ma pięć wierszy progów:

- **Weight, max.** ustala opłaty według wagi koszyka w kilogramach.
- **Price, Net** ustala opłaty według sumy zamówienia.
- **Distance (km)** ustala opłaty według odległości od **Starting address** do adresu dostawy. Wpisz tytuł dla każdego progu. Ten tryb wymaga połączenia z internetem do wyszukiwania adresów.

## Metody płatności {/* #payment-methods */}
Włącz metody oferowane przy realizacji zamówienia:

- **Advance payment**
- **Cash on delivery**
- **On account**
- **Cash**

Formularz wyświetla też **PayPal** i **Credit card** z **PayPal email** oraz obsługiwanymi markami kart. Moduł zapisuje te wybory i rejestruje wybór w zamówieniu, ale nie ma bramki płatności. Żadna płatność kartą ani przez PayPal nie jest pobierana.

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
W części treści **Plug-in** wybierz moduł sklepu i wypełnij:

| Ustawienie | Przeznaczenie |
| --- | --- |
| Szablon sklepu | Plik szablonu dla danych wyjściowych sklepu. Pozostaw puste dla szablonu domyślnego. |
| Akcja sklepu | **Category list**, **Single category**, **Product list**, **Cart / order** lub **Small cart**. |
| Ustawienia akcji | Opcje dla wybranej akcji. |
| Konfiguracja | **Custom INI overrides** dla wybranego szablonu. |

Panel **Action settings** zmienia się w zależności od wybranej akcji:

- Akcje kategorii: **All products label**, pozycja, **Show product count**, **List products under category** i **Sort products by**.
- **Single category** dodaje **Category ID** dla katalogu głównego menu.
- **Product list** dodaje **Thumbnail size**, **Crop thumbnail** i **Thumbnail lightbox**.
- **Cart / order** dodaje **Order number format**, na przykład `EN%05s` lub `RANDOM`.
- **Small cart** dodaje **Custom Cart URL**.

## Następne kroki {/* #next-steps */}
- Przeczytaj przegląd modułu: [Sklep/Produkty](01-shop.md).
- Zarządzaj produktami i kategoriami: [Produkty i kategorie](02-shop-catalog.md).
- Przeglądaj przychodzące zamówienia: [Zamówienia](03-shop-ordering.md).
