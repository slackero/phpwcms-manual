---
title: Adresy
description: Zarządzaj rekordami adresów i kontaktów w backendzie i wyświetlaj je w lokalizatorze adresów na frontendzie.
sidebar_position: 8
---

# Adresy

Moduł Adresy zarządza rekordami firm i kontaktów w backendzie. Publiczne, aktywne rekordy pojawiają się w filtrowanym lokalizatorze adresów na frontendzie. Otwórz **Moduły** w menu głównym i wybierz **phpwcms Adresy**.

![Zarządzanie adresami phpwcms z przyciskiem Add entry, filtrem kraju i listą adresów](/img/manual/pl/addresses/01-addresses.webp)

## Dodawanie adresu {/* #add-an-address */}
1. Otwórz **Moduły** > **phpwcms Adresy**.
2. Kliknij **Dodaj wpis**.
3. Wypełnij **Firma** lub **Nazwa**. Firma lub nazwisko jest wymagane.
4. Wpisz adres pocztowy i dane kontaktowe.
5. Wybierz **Kraj** i w razie potrzeby kraje w **Równieą dla**.
6. Włącz **Publiczne**, aby wyświetlić wpis w lokalizatorze frontendu.
7. Pozostaw włączone **Aktywny** i zapisz wpis.

## Widok listy {/* #list-view */}
Nagłówek strony to **phpwcms Zarządzanie adresami**. Lista pokazuje **Company/Name**, **Miejscowość**, **C**, **S** i **Akcje**.

- Wpisz w polu wyszukiwania, aby filtrować według imienia, nazwiska, firmy, miasta, kodu pocztowego, ulicy, dodatku lub adresu e-mail.
- Wybierz kraj w filtrze **Kraj**, aby ograniczyć listę.
- Użyj przycisków statusu, aby przełączać między aktywnymi i nieaktywnymi wpisami.
- Wybierz liczbę wierszy na stronę w selektorze listy.
- Użyj akcji, aby edytować, zweryfikować lub usunąć wpis.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Representation office | Oznacza wpis jako biuro reprezentacyjne. |
| Company | Nazwa firmy. Firma lub **Nazwa** jest wymagana. |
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

Lokalizator pokazuje tylko rekordy z włączonymi **Publiczne** i **Aktywny**. Odwiedzający mogą filtrować według kontynentu, kraju, miasta, kodu pocztowego i dowolnego tekstu. Każda karta pokazuje dane kontaktowe, a opcjonalne osoby kontaktowe i załączone pliki rozwijają się wewnątrz karty.

:::note
Układ lokalizatora jest stały i zgodny ze stylami Bootstrap witryny. Nie ma wyboru szablonu.
:::

:::note
Wpisy są uporządkowane według **Kolejnořć sortowania**, kodu pocztowego i firmy.
:::

:::tip
**Pobierz współrzġdne** wymaga ulicy, kodu pocztowego i miasta.
:::

:::note
Usunięcie wpisu ukrywa go. Nie usuwa rekordu z bazy danych.
:::

:::note
Nie ma importu ani eksportu CSV dla rekordów adresów.
:::

:::note
Subskrybenci newslettera są oddzieleni od tego modułu. Znajdują się w **Wiadomości**, zobacz [Subskrybenci newslettera](../messaging/02-subscribers.md).
:::

## Zobacz też {/* #see-also */}
- Dodaj placeholder do strony: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Sprawdź tagi zastępcze: [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md).
- Przeglądaj typy części treści: [Części treści](../content-parts/index.md).
