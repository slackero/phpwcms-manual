---
title: Sklep/Produkty
description: Zarządzaj produktami, kategoriami, zamówieniami i ustawieniami sklepu w module Sklep/Produkty.
sidebar_position: 1
---

# Sklep/Produkty

Moduł Sklep/Produkty dodaje do phpwcms niewielki sklep internetowy. Zawiera produkty i kategorie, koszyk i realizację zamówienia, e-maile zamówień oraz backend zamówień. Otwórz **Moduły** w menu głównym i wybierz **Sklep/Produkty**. Moduł jest dostępny, gdy Twoja grupa użytkowników ma dostęp do sklepu.

![Backend modułu Shop/Products z kartami Orders, Products, Categories i Preferences](/img/manual/pl/shop/01-shop.webp)

## Karty backendu {/* #backend-tabs */}
Strona modułu ma tytuł **Sklep/Produkty** i cztery karty. Najpierw otwiera się karta **Zamówienia**.

| Karta | Przeznaczenie |
| --- | --- |
| **Zamówienia** | Przeglądaj przychodzące zamówienia, otwieraj szczegóły zamówień, zmieniaj status zamówienia, pisz do klienta i usuwaj zamówienia. |
| **Produkty** | Twórz i edytuj produkty, w tym ceny, stany magazynowe, opisy, obrazy, pliki i opcje. |
| **Kategorie** | Buduj drzewo kategorii produktów. |
| **Preferencje** | Ustaw walutę, stawki VAT, adresy e-mail, wysyłkę, rabaty, metody płatności, warunki i dostęp do API. |

:::note
Produkty, kategorie, zamówienia i preferencje pozostają na tej samej stronie modułu.
:::

## Podstawy frontendu {/* #frontend-basics */}
1. Utwórz strony sklepu, listy produktów i koszyka.
2. Otwórz **Artykuły** i edytuj artykuł, który wyświetla sklep.
3. Dodaj część treści **Wtyczki** i wybierz moduł sklepu.
4. Wybierz **Akcja sklepu** dla strony: **Lista kategorii**, **Pojedyncza kategoria**, **Lista produktów**, **Koszyk / zamówienie** lub **Mały koszyk**.
5. Ustaw **Cel sklepu** i **Cel koszyka** na karcie **Preferencje** na identyfikatory stron lub adresy URL stron sklepu i koszyka.

Strona sklepu wyświetla menu kategorii, listę produktów lub szczegóły produktu albo koszyk i realizację zamówienia. Wiele części treści sklepu na tej samej stronie używa szablonu i ustawień pierwszej z nich.

:::note
Linki kategorii i produktów używają strony **Cel sklepu**. Linki koszyka używają strony **Cel koszyka**.
:::

:::note
Koszyk jest przechowywany w sesji odwiedzającego i jest czyszczony po zakończeniu sesji.
:::

## Metody płatności {/* #payment-methods */}
Realizacja zamówienia oferuje metody płatności włączone na karcie **Preferencje**. Domyślnie włączone są wszystkie sześć metod:

- **PayPal**
- **Karta kredytowa**
- **Płatnořć z góry**
- **Płatnořć przy odbiorze**
- **Faktura**
- **Gotówka**

Moduł nie ma bramki płatności. Zapisuje wybraną metodę w zamówieniu i uwzględnia ją w e-mailach zamówienia. Każda płatność kartą online lub przez PayPal wymaga osobnej integracji.

:::note
Numery zamówień i wartości statusów są ustawiane przy tworzeniu zamówienia i zmieniane na karcie **Zamówienia**.
:::

## Następne kroki {/* #next-steps */}
- Dodaj produkty i zbuduj drzewo kategorii: [Produkty i kategorie](02-shop-catalog.md).
- Przeglądaj i obsługuj zamówienia: [Zamówienia](03-shop-ordering.md).
- Ustaw ustawienia sklepu i opcje części treści: [Ustawienia sklepu](04-shop-options.md).
