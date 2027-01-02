---
title: "Kanał do artykułu"
description: "Importuj wpisy z kanału RSS lub Atom jako artykuły w poziomie struktury."
sidebar_position: 1
---

# Kanał do artykułu

Moduł Kanał do artykułu importuje wpisy z kanału RSS lub Atom jako artykuły. Tworzysz źródło kanału, wybierasz docelowy poziom struktury i szablony, a importy uruchamiasz, żądając adresu URL wyzwalacza importu. Moduł sam nie planuje importów.

![Lista modułu Feed to article (pusty wynik wyszukiwania)](/img/manual/pl/feedimport/01-feedimport.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Prawidłowy i osiągalny adres URL kanału RSS lub Atom.
- Docelowy poziom struktury, szablony dla importowanych artykułów i folder plików dla obrazów załączników.

## Tworzenie źródła kanału {/* #create-a-feed-source */}
1. Otwórz **Moduły** w menu głównym i wybierz **Kanał do artykułów**.
2. Kliknij **Dodaj źródło kanału**.
3. Wpisz **Tytuł** źródła kanału i **URL źródła kanału**.
4. Wybierz **Poziom**, w której trafiają importowane artykuły.
5. Wybierz szablony **Wyświetl cały artykuł** i **Wylistuj artykuł**, folder obrazów i autora.
6. Ustaw interwał aktualizacji i opcje importu.
7. Kliknij **Utwórz**, aby zapisać i kontynuować edycję, albo **Zapisz i zamknij**, aby wrócić do listy. Istniejące źródła kanałów pokazują **Zaktualizuj** zamiast **Utwórz**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Title | Nazwa źródła kanału na liście. |
| Feed source URL | Adres kanału RSS lub Atom. Adres URL musi być prawidłowy i osiągalny. |
| Category | Poziom struktury, w którym tworzone są importowane artykuły. |
| Article detail | Szablon szczegółów importowanych artykułów. **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Article listing | Szablon listy importowanych artykułów. **Domyślny** używa szablonu aktywnego zestawu szablonów. |
| Import image to folder | Folder plików, w którym przechowywane są obrazy z załączników kanału. |
| Image-URL replace search string | Para wyszukaj-i-zamień w formacie `search>replace` dla adresów URL obrazów załączników. |
| Enable custom update intervals | Włącza sprawdzanie interwału dla tego źródła kanału. |
| Update interval | Czas między dwoma importami. Możesz wybrać od 1 Minute do 1 Month. Domyślnie 4 Hours. |
| Set new articles visible by default | Pokazuje importowane artykuły w frontendzie od razu. Pozostaw wyłączone, aby importować je jako ukryte. |
| Article owner | Użytkownik backendu ustawiony jako właściciel importowanych artykułów. |
| Fallback Author | Nazwa autora używana, gdy wpis kanału nie ma autora. Właściciel artykułu jest ustawiany osobno. |
| Add feed item source link | Dołącza łącze do oryginalnego wpisu kanału do tekstu artykułu. |
| Source link text | Etykieta łącza źródłowego. Domyślny tekst to `@@Source@@`. |
| Import status email | Adres e-mail, który otrzymuje dziennik importu po każdym uruchomieniu. |
| Activate | Powoduje, że źródło kanału uczestniczy w importach. |
| Import trigger URL | Adres URL tylko do odczytu, który uruchamia import. Pojawia się po zapisaniu źródła kanału. |

## Uruchamianie importu {/* #run-an-import */}
1. Otwórz źródło kanału i skopiuj **URL wyzwalacza importu**.
2. Żądaj adresu URL w przeglądarce albo skieruj na niego zewnętrzny harmonogram w regularnych odstępach.
3. Import uruchamia się tylko wtedy, gdy od ostatniego importu minął interwał aktualizacji.
4. Dodaj `-now` na końcu adresu wyzwalacza, aby uruchomić import natychmiast i zignorować interwał.
5. Sprawdź artykuł w wybranej **Poziom** albo przeczytaj dziennik na adresie e-mail ustawionym w **E-mail ze statusem importu**.

## Zarządzanie źródłami kanałów {/* #manage-feed-sources */}
- Kliknij nazwę kanału lub przycisk ołówka, aby edytować źródło kanału.
- Kliknij przycisk oka, aby włączyć lub wyłączyć **Aktywuj**.
- Kliknij przycisk kosza, aby usunąć źródło kanału. Potwierdź komunikat, aby je usunąć.
- Lista pokazuje **Nazwa**, **Source Host** i dostępne działania.

:::note
- Adres URL źródła kanału jest sprawdzany przy zapisie formularza. Nieprawidłowe lub nieosiągalne adresy URL pokazują błąd.
- Każdy import pomija wpisy zaimportowane wcześniej. Adres URL kanału, tytuł wpisu i data wpisu identyfikują wpis.
- Data wpisu staje się datą rozpoczęcia artykułu, a podsumowanie wpisu staje się podsumowaniem artykułu.
- Oczyszczone ciało wpisu jest przechowywane w pierwszej części treści nowego artykułu.
- Obrazy załączników są pobierane do folderu ustawionego w **Importuj obraz do folderu**.
- Interwał aktualizacji ma zastosowanie tylko wtedy, gdy włączone jest **Włącz niestandardowe interwały aktualizacji**. W przeciwnym razie importy uruchamiają się przy każdym żądaniu adresu wyzwalacza.
- Dostęp do modułu wynika z ustawień grupy modułów w edytorze grup użytkowników.
:::

:::warning
Nieaktywne źródła kanałów nie są importowane, a ich adresy wyzwalaczy nic nie robią.
:::

## Zobacz także {/* #see-also */}
- [Dziennik SEO](02-seolog.md)
- [Statystyki](03-statistic.md)
- [Część treści Kanał RSS](../../editor/content-parts/22-rss-feed.md)
