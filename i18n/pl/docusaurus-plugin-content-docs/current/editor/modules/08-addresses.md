---
title: Adresy
description: Zarządzaj rekordami adresów i kontaktów w backendzie i wyświetlaj je w lokalizatorze adresów na frontendzie.
sidebar_position: 8
---

# Adresy

Moduł Adresy zarządza rekordami firm i kontaktów w backendzie. Publiczne, aktywne rekordy pojawiają się w filtrowanym lokalizatorze adresów na frontendzie. Otwórz **Modules** w menu głównym i wybierz **phpwcms Addresses**.

![Zarządzanie adresami phpwcms z przyciskiem Add entry, filtrem kraju i listą adresów](/img/manual/pl/addresses/01-addresses.webp)

## Dodawanie adresu {/* #add-an-address */}
1. Otwórz **Modules** > **phpwcms Addresses**.
2. Kliknij **Add entry**.
3. Wypełnij **Company** lub **Name**. Firma lub nazwisko jest wymagane.
4. Wpisz adres pocztowy i dane kontaktowe.
5. Wybierz **Country** i w razie potrzeby kraje w **Also for**.
6. Włącz **Public**, aby wyświetlić wpis w lokalizatorze frontendu.
7. Pozostaw włączone **Active** i zapisz wpis.

## Widok listy {/* #list-view */}
Nagłówek strony to **phpwcms address management**. Lista pokazuje **Company/Name**, **City**, **C**, **S** i **Actions**.

- Wpisz w polu wyszukiwania, aby filtrować według imienia, nazwiska, firmy, miasta, kodu pocztowego, ulicy, dodatku lub adresu e-mail.
- Wybierz kraj w filtrze **- Country -**, aby ograniczyć listę.
- Użyj przycisków statusu, aby przełączać między aktywnymi i nieaktywnymi wpisami.
- Wybierz liczbę wierszy na stronę w selektorze listy.
- Użyj akcji, aby edytować, zweryfikować lub usunąć wpis.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Representation office | Oznacza wpis jako biuro reprezentacyjne. |
| Company | Nazwa firmy. Firma lub **Name** jest wymagana. |
| Location | Nazwa lokalizacji wpisu. |
| Title / Forename / Name | Pola osoby. |
| Street / Addition / City / Zip code / Region | Adres pocztowy. |
| Country | Główny kraj wpisu. |
| Also for | Dodatkowe kraje, w których wpis pojawia się w lokalizatorze. |
| Phone / Fax / Mobile / Website / Email | Pola kontaktowe. Format adresu e-mail jest walidowany. |
| Language | Język wpisu. |
| Files | Załączone pliki z opisami. |
| Annotation | Dowolna notatka tekstowa. |
| Zip code area | Wartość grupowania dla lokalizatora. |
| Geo latitude / Geo longitude | Współrzędne dla wyświetlania mapy. |
| Get coordinates | Wypełnia szerokość i długość geograficzną na podstawie adresu pocztowego. |
| Show map | Otwiera link do Google Maps ze współrzędnymi. |
| Sort | Kolejność sortowania w lokalizatorze frontendu. |
| Public | W lokalizatorze frontendu pojawiają się tylko publiczne wpisy. |
| Active | Stan rekordu. |

## Lokalizator frontendu {/* #frontend-locator */}
1. Utwórz lub edytuj artykuł, który ma wyświetlać listę adresów.
2. Dodaj placeholder `{PHPWCMS-ADDRESS-LOCATOR}` do tekstu artykułu lub szablonu.
3. Zapisz i opublikuj artykuł.

Lokalizator pokazuje tylko rekordy z włączonymi **Public** i **Active**. Odwiedzający mogą filtrować według kontynentu, kraju, miasta, kodu pocztowego i dowolnego tekstu. Każda karta pokazuje dane kontaktowe, a opcjonalne osoby kontaktowe i załączone pliki rozwijają się wewnątrz karty.

:::note
Układ lokalizatora jest stały i zgodny ze stylami Bootstrap witryny. Nie ma wyboru szablonu.
:::

:::note
Wpisy są uporządkowane według **Sort**, kodu pocztowego i firmy.
:::

:::tip
**Get coordinates** wymaga ulicy, kodu pocztowego i miasta.
:::

:::note
Usunięcie wpisu ukrywa go. Nie usuwa rekordu z bazy danych.
:::

:::note
Nie ma importu ani eksportu CSV dla rekordów adresów.
:::

:::note
Subskrybenci newslettera są oddzieleni od tego modułu. Znajdują się w **Communication**, zobacz [Subskrybenci newslettera](../messaging/02-subscribers.md).
:::

## Zobacz też {/* #see-also */}
- Dodaj placeholder do strony: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Sprawdź tagi zastępcze: [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md).
- Przeglądaj typy części treści: [Części treści](../content-parts/index.md).
