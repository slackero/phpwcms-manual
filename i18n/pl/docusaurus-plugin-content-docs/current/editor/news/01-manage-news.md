---
title: Zarządzaj wpisami aktualności
description: Twórz, edytuj, filtruj i sortuj rekordy aktualności na backendowej stronie News i pokazuj je za pomocą części treści News.
sidebar_position: 1
---

# Zarządzaj wpisami aktualności

Wpisy aktualności to rekordy istniejące niezależnie od artykułów. Tworzysz je i edytujesz na backendowej stronie **Aktualności**, a część treści **Aktualności** w artykule wyświetla je na liście i otwiera jako strony szczegółów. Te same rekordy zasilają wyszukiwanie, filtry tagów zajawki i kanały RSS.

![Strona News z listą wpisów, filtrami i przyciskiem Create news entry](/img/manual/pl/news-backend/01-news-list.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Twoje konto ma uprawnienie **Aktualności**. Zapytaj administratora, gdy wpisu brakuje w menu **Artykuły**. Zobacz [Użytkownicy i grupy użytkowników](../../administrator/users-usergroups/01-users-and-usergroups.md).
- Wiesz, który artykuł zawiera listę. Część treści **Aktualności** buduje listę i widok szczegółów. Zobacz [Część treści News](../content-parts/19-news.md).

## Otwórz stronę News {/* #open-the-news-page */}
1. Otwórz **Artykuły** w menu głównym.
2. Wybierz **Aktualności** w podmenu.

Strona wyświetla każdy wpis aktualności z tytułem, datą początkową, datą końcową, datą sortowania, priorytetem i akcjami wiersza. Pasek narzędzi nad listą filtruje ją:

| Element sterowania | Efekt |
| --- | --- |
| Przyciski oka i przekreślonego oka | Przełączają, czy wyświetlane są aktywne wpisy, nieaktywne wpisy czy oba. Domyślnie oba są podświetlone |
| Lista rozwijana **Kolejnořć sortowania** | Sortuje według priorytetu, tytułu, daty początkowej, daty końcowej lub daty sortowania, rosnąco albo malejąco |
| Lista rozwijana **Znacznik** | Ogranicza listę do wpisów z jednym tagiem aktualności |
| Pole wyszukiwania i przycisk **Filtr** | Ogranicza listę do wpisów, których tytuł lub tekst zawiera termin |
| Lista rozwijana liczby elementów na stronę | Liczba wpisów na stronę listy |
| **Utwórz wpis news-a** | Otwiera pusty formularz aktualności |

![Formularz wpisu aktualności z tytułem, formatem tekstu, datami, tagami i przełącznikami statusu](/img/manual/pl/news-backend/02-news-form.webp)

## Utwórz lub edytuj wpis aktualności {/* #create-or-edit-a-news-entry */}
1. Kliknij **Utwórz wpis news-a** lub przycisk edycji w wierszu listy.
2. Wypełnij pola formularza, zobacz tabelę poniżej.
3. Kliknij **Utwórz** (istniejący wpis: **Zaktualizuj**), aby pozostać w formularzu, lub **Zapisz i zamknij**, aby wrócić do listy.

| Pole | Przeznaczenie |
| --- | --- |
| Content title | Nagłówek wpisu. Wymagany; zapis jest odrzucany, gdy jest puste |
| Subtitle | Opcjonalna druga linia pod tytułem |
| Text format | Format tekstu zajawki: **Czysty Tekst**, **Markdown**, **Textile** lub **Line breaks** (`br`) |
| Teaser text | Podsumowanie pokazywane na liście i używane jako opis strony w widoku szczegółów |
| Start date and time | Data, od której wpis się pojawia; wpisy z datą początkową w przyszłości pozostają ukryte |
| End date and time | Data, po której wpis liczy się jako zarchiwizowany |
| Sorting date and time | Data używana przez sortowanie **Sortuj daty** części treści News |
| Title | Tytuł URL używany dla aliasu i linków |
| Alias | Nazwa URL widoku szczegółów. Kliknij etykietę aliasu, aby wypełnić go z tytułu |
| Author | Nazwa pokazywana jako autor |
| Place | Linia miejsca wpisu; dostępna jako pole sortowania w części treści |
| Tags | Tagi aktualności rozdzielane przecinkami. Istniejące tagi są podpowiadane; potwierdź każdy klawiszem tabulatora |
| Language | Język wpisu. Pokazywany, gdy instalacja używa więcej niż jednego języka |
| Prioritization | Wartość priorytetu; **Zastosuj priorytetyzację** w części treści wyświetla najpierw wyższe wartości |
| Template | Szablon części treści dla znaczników listy i szczegółów. **Domyślny** używa aktywnego zestawu szablonów |
| More URL/ID | Cel linku czytaj więcej, na przykład zewnętrzny URL lub artykuł |
| Template image, file and caption | Opcjonalny obraz i plik do pobrania z tytułem, opisem, prawami autorskimi i tekstem alternatywnym dla wpisu |
| [More…] link | Włącza link szczegółów. Linki szczegółów działają tylko dla wpisów z włączonym tym przełącznikiem |
| No search | Trzyma wpis poza indeksem wyszukiwania i wyszukiwaniem witryny |
| Allow Social Sharing | Dodaje metadane OpenGraph dla wpisu |
| Available after end date (archive) | Utrzymuje wpis dostępny po jego dacie końcowej zamiast go ukrywać |
| Save entry as duplicate | Zapisuje formularz jako nowy wpis zamiast nadpisywać bieżący |
| Publish | Powoduje, że wpis jest aktywny w frontendzie i na liście |

Formularz oferuje też przyciski **Otwórz przeglądarkę grafiki** i **Otwórz przeglądarkę plików** do wyboru obrazu szablonu i pliku z centrum plików oraz pola **Opis** i **Strona internetowa** dla metadanych wpisu.

## Kopiowanie, przełączanie i usuwanie {/* #copy-toggle-and-delete */}
Każdy wiersz listy oferuje cztery przyciski: przycisk oka przełącza wpis między aktywnym i nieaktywnym, ołówek otwiera formularz edycji, przycisk kopiowania otwiera formularz wstępnie wypełniony tymi samymi danymi, więc możesz zapisać go jako nowy wpis, a przycisk kosza usuwa wpis po potwierdzeniu. Przełącznik publikowania jest też dostępny w formularzu edycji jako **Opublikuj**; przełącznik **Zapisz wpisy jako duplikaty** tworzy tam duplikat wpisu.

:::note
Tagi aktualności są przechowywane we własnym typie kategorii `news` i nie są tagami plików ani słowami kluczowymi artykułów. Formularz News podpowiada tylko nazwy tagów aktualności. Pola słów kluczowych artykułu i tagów pliku podpowiadają z całej puli kategorii, więc nazwy tagów aktualności mogą się tam też pojawić. Słowa kluczowe glosariusza to osobny system. Wpisz tagi, po których chcesz filtrować, w części treści News.
:::

:::warning
Wpis aktualności pojawia się w frontendzie tylko wtedy, gdy minęła jego data początkowa i ustawienie archiwum na to pozwala. Pole **Więcej URL/ID** kontroluje, dokąd prowadzi link szczegółów; bez **Read more** wpis nie ma linku szczegółów.
:::

## Jak część treści News pokazuje wpisy {/* #how-the-news-content-part-shows-entries */}
Część treści **Aktualności** w artykule wyświetla wpisy i otwiera **Więcej URL/ID** albo wbudowany widok szczegółów. Sortowanie, filtry tagów, filtr języka, archiwizowanie, limity elementów, liczba pomijanych elementów i paginacja są konfigurowane dla każdej części treści osobno, nie globalnie. Zobacz [Część treści News](../content-parts/19-news.md).

Powiązane części treści odczytują te same rekordy:

- **Wyszukiwarka** może uwzględniać wyniki aktualności i filtrować je według tagów.
- **Odnośniki do artykułów** zbiera rekordy aktualności z wybranymi tagami.
- **RSS** może publikować wpisy aktualności jako elementy kanału.

## Zobacz też {/* #see-also */}
- [Część treści News](../content-parts/19-news.md)
- [Część treści Search](../content-parts/20-search.md)
- [Teaser/link article](../content-parts/17-teaser-link-article.md)
- [Użytkownicy i grupy użytkowników](../../administrator/users-usergroups/01-users-and-usergroups.md)
