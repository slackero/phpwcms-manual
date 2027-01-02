---
title: Zamówienia
description: Przeglądaj przychodzące zamówienia, otwieraj szczegóły zamówień i zmieniaj status zamówienia w module Sklep/Produkty.
sidebar_position: 3
---

# Zamówienia

Karta **Zamówienia** wyświetla wszystkie otwarte zamówienia modułu Shop/Products. Otwórz zamówienie, aby zobaczyć adres klienta, zamówione produkty, sumy, wybraną metodę płatności i oba zapisane e-maile zamówienia. Karta otwiera się jako pierwsza po wybraniu **Moduły** > **Sklep/Produkty**.

![Strona Shop/Products z otwartą kartą Orders i pustą listą zamówień](/img/manual/pl/shop-ordering/01-orders.webp)

## Przeglądanie i obsługa zamówień {/* #view-and-handle-orders */}
1. Otwórz **Moduły** > **Sklep/Produkty**. Karta **Zamówienia** jest aktywna.
2. Przeczytaj listę zamówień. Zamówienia są sortowane według daty, od najnowszych.
3. Kliknij przycisk ołówka w wierszu zamówienia, aby otworzyć **Szczegóły zamówienia**.
4. Sprawdź adres, pozycje zamówienia, sumy i zapisane e-maile.
5. Użyj przycisków statusu, aby zaktualizować zamówienie.

## Kolumny listy zamówień {/* #order-list-columns */}
| Kolumna | Zawartość |
| --- | --- |
| ord# | Numer zamówienia. Flaga języka pojawia się, gdy obsługa języków jest włączona. |
| date | Data i godzina zamówienia. |
| customer | Nazwa klienta. |
| net total | Suma zamówienia bez VAT. |
| gross total | Suma zamówienia z VAT. |
| pay by | Metoda płatności wybrana przy realizacji zamówienia. |

## Akcje wiersza {/* #row-actions */}
| Akcja | Przeznaczenie |
| --- | --- |
| Edit order | Otwiera stronę szczegółów zamówienia. |
| Mail to customer | Otwiera program pocztowy z adresem klienta i numerem zamówienia jako tematem. |
| Delete | Zamyka zamówienie. Wiersz zamówienia pozostaje w bazie danych. |

## Szczegóły zamówienia {/* #order-detail */}
Widok szczegółów zamówienia pokazuje adres do faktury, w tym niestandardowe pola realizacji zamówienia, tabelę pozycji z cenami, wiersze sum i oba e-maile zamówienia. E-maile pozostają czytelne po wysłaniu.

Użyj przycisków statusu, aby oznaczyć zamówienie:

| Przycisk statusu | Znaczenie |
| --- | --- |
| Paid | Płatność wpłynęła. |
| Sent/Picked up | Towar został wysłany lub odebrany. |
| Completed | Zamówienie jest zakończone. |
| Return | Towar został zwrócony. |

Nowe zamówienie ma status **NEW-ORDER**. Przyciski statusu łączą swoje flagi, więc zamówienie może być jednocześnie opłacone i wysłane. Komunikat **Status zamówienia został zaktualizowany.** potwierdza aktualizację.

## Kroki realizacji zamówienia {/* #checkout-steps */}
Część treści **Koszyk / zamówienie** przeprowadza przez trzy kroki:

1. Odwiedzający przegląda koszyk i otwiera realizację zamówienia.
2. Odwiedzający wypełnia adres do faktury, e-mail, telefon i metodę płatności.
3. Odwiedzający akceptuje **Regulamin** i składa zamówienie.

Po pomyślnym złożeniu zamówienia klient widzi potwierdzenie i tworzone są oba e-maile zamówienia. W przypadku błędu klient widzi sekcję błędu z awaryjną opcją e-mail.

:::note
Koszyk znajduje się w sesji odwiedzającego. Nie ma widoku w backendzie.
:::

:::note
Numer zamówienia jest losowy lub zgodny z **Format numeru zamówienia** ustawionym w części treści koszyka, na przykład `EN%05s`.
:::

:::note
Zamknięte i zarchiwizowane zamówienia nie pojawiają się na liście.
:::

:::note
Stany magazynowe maleją po pomyślnym zamówieniu, chyba że w preferencjach aktywne jest **NIE zmniejszaj stanu po zamówieniu**.
:::

:::note
Koszty wysyłki, rabaty i dopłata za niską wartość zamówienia pochodzą z karty **Preferencje**.
:::

:::note
Realizacja zamówienia oferuje wszystkie metody płatności włączone na karcie **Preferencje**. Domyślnie włączone są wszystkie sześć: **PayPal**, **Karta kredytowa**, **Płatnořć z góry**, **Płatnořć przy odbiorze**, **Faktura** i **Gotówka**. Moduł nie ma bramki płatności.
:::

:::note
E-maile zamówienia używają tematów ustawionych w szablonie sklepu i są wysyłane z adresu **E-mail nadawcy (Od)** w preferencjach.
:::

## Następne kroki {/* #next-steps */}
- Przeczytaj przegląd modułu: [Sklep/Produkty](01-shop.md).
- Zarządzaj produktami i kategoriami: [Produkty i kategorie](02-shop-catalog.md).
- Zmień wysyłkę, rabaty i metody płatności: [Ustawienia sklepu](04-shop-options.md).
