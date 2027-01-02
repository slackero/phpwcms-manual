---
title: Banery reklamowe
description: Twórz kampanie banerowe i miejsca reklamowe, a następnie wyświetlaj banery na frontendzie za pomocą kodu banera.
sidebar_position: 7
---

# Banery reklamowe

Moduł Banery reklamowe zarządza kampaniami banerowymi i miejscami reklamowymi. Miejsce reklamowe to slot na stronie. Kampania dostarcza media banera i docelowy adres URL. Otwórz **Modules** w menu głównym i wybierz **Banner ads**.

![Backend modułu Banery reklamowe z przyciskami Create new campaign, Create ad place oraz kartami Campaign i Banner ads format](/img/manual/pl/ads/01-ads.webp)

## Tworzenie miejsca reklamowego {/* #create-an-ad-place */}
1. Otwórz **Modules** > **Banner ads**.
2. Kliknij **Create ad place**.
3. Wpisz **Ad place title**.
4. Wybierz **Banner ads format**, na przykład Leaderboard lub Banner. Rozmiar w pikselach pochodzi z formatu.
5. Wypełnij **HTML prefix** i **HTML suffix**, gdy dane wyjściowe potrzebują znacznika opakowującego.
6. Pozostaw włączone **Activated** i kliknij **Save & close**.
7. Skopiuj **banner code** i wklej go do artykułu lub szablonu tam, gdzie ma się pojawić baner.

:::tip
Kod banera wklej w to samo miejsce, w którym ma się pojawić reklama.
:::

## Tworzenie kampanii {/* #create-a-campaign */}
1. Otwórz **Modules** > **Banner ads** i kliknij **Create new campaign**.
2. Wpisz **Title of campaign** i wybierz **Ad place**.
3. Wpisz **Target URL** i wybierz okno **Target**, na przykład `_blank`.
4. Ustaw początek w **When** i koniec w **To**.
5. Wpisz **Max. views**, **Max. clicks** i **Max. views/visitor**, aby ograniczyć dostarczanie.
6. Wybierz **Ad type** i prześlij lub wpisz media.
7. Wypełnij **ALT text**, **TITLE text**, **Background color** i **Border color**, gdy są potrzebne.
8. Pozostaw włączone **Activated** i kliknij **Save & close**.

:::warning
Przesyłanie i wybór plików multimedialnych jest możliwe tylko podczas tworzenia nowej kampanii.
:::

Formularz przechowuje też notatkę **Annotations** i opcję kopiowania **Save entry as duplicate**.

## Pola kampanii {/* #campaign-fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Title of campaign | Wewnętrzna nazwa kampanii. |
| Ad place | Slot, w którym dostarczana jest kampania. Rozmiar miejsca jest wyświetlany tylko do odczytu. |
| Target URL | Cel linku banera. |
| Target | Okno, w którym otwiera się link: `_blank`, `_top`, `_self` lub `_parent`. |
| When / To | Data i godzina rozpoczęcia i zakończenia dostarczania. |
| Limit to | Limity dostarczania: **Max. views**, **Max. clicks** i **Max. views/visitor** z liczeniem **Unique (cookie)**. |
| Ad type | **Image**, **Video**, **HTML**, **HTML5 Package** lub **Remote HTML**. |
| Media | Obraz (`gif`, `jpg`, `jpeg`, `png`, `webp`), wideo (`mp4`, `webm`) lub pakiet zip HTML5 z opcjonalnym plikiem CSS. |
| HTML | Surowy HTML dla kampanii **HTML** i **Remote HTML**. |
| ALT text / TITLE text | Atrybuty obrazu. |
| Background color / Border color | Kolory ramki opakowującej. |
| Annotations | Wewnętrzna notatka. |
| Activated | Stan kampanii. |
| Save entry as duplicate | Zapisuje kopię przy zapisie. |

## Pola miejsca reklamowego {/* #ad-place-fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Ad place title | Nazwa slotu. |
| Banner ads format | Format o stałej szerokości i wysokości. |
| HTML prefix / HTML suffix | Opcjonalny znacznik wokół danych wyjściowych banera. |
| banner code | Gotowy do skopiowania placeholder w formie `{ADS_<id>}`. |
| Activated | Stan miejsca reklamowego. |

## Karty {/* #tabs */}
- **Campaign** wyświetla wszystkie kampanie z tytułem kampanii, zakresem dat `from–to`, miejscem reklamowym i akcjami.
- **Banner ads format** wyświetla wszystkie miejsca reklamowe z tytułem, formatem, rozmiarem, kodem banera i akcjami.
- Użyj pola wyszukiwania i przycisków statusu, aby filtrować wpisy.
- Duplikowanie kampanii kopiuje jej ustawienia i odwołania do mediów.
- Usunięcie kampanii ukrywa ją i zmienia nazwy jej plików multimedialnych, dodając prefiks usuniętych.

:::note
Placeholder `{ADS_<id>}` uruchamia dostarczanie banera na frontendzie. Każde miejsce reklamowe ma własne ID wyświetlane w **banner code**.
:::

:::note
Dostarczanie wybiera losową pasującą kampanię, która jest aktywna, znajduje się w swoim oknie dat i nie przekracza limitów.
:::

:::note
Boty i nieznane przeglądarki nie otrzymują banera.
:::

:::note
Liczniki wyświetleń i kliknięć są przechowywane dla każdego odwiedzającego i kampanii.
:::

:::note
Śledzenie kliknięć przekierowuje odwiedzającego na **Target URL**.
:::

:::note
Przesłane media kampanii są przechowywane w katalogu treści i nie mogą uruchamiać skryptów PHP.
:::

## Zobacz też {/* #see-also */}
- Dodaj kod banera do strony: [Edytuj i opublikuj artykuł](../articles/02-edit-and-publish.md).
- Sprawdź tagi zastępcze: [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md).
- Przeglądaj typy części treści: [Części treści](../content-parts/index.md).
