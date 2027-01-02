---
title: Działania poziomu
description: Dodawaj, kopiuj, przenoś i edytuj poziomy struktury za pomocą menu Actions i formularza poziomu.
sidebar_position: 2
---

# Działania poziomu

Każdy wiersz poziomu w drzewie struktury ma menu **Actions**. Użyj go, aby dodawać poziomy i artykuły, zmieniać kolejność lub kopiować poziomy oraz je usuwać.

![Menu Actions poziomu struktury](/img/manual/pl/level-actions/01-actions-menu.webp)

1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Kliknij **Actions** w wierszu poziomu, z którym chcesz pracować.
3. Wybierz akcję:

   | Akcja | Co robi |
   | ------ | ------------ |
   | **Insert structure level** | Otwiera formularz poziomu. Nowy poziom jest umieszczany wewnątrz bieżącego poziomu. |
   | **Create new article** | Otwiera formularz artykułu z już wybranym tym poziomem. |
   | **Copy structure level** | Oznacza poziom do skopiowania. Potem przycisk wklejania pojawia się w wierszach innych poziomów. Kliknij przycisk wklejania w wierszu poziomu docelowego. Jego podpowiedź brzmi **Paste in structure level**. Kopiuje tam poziom razem z jego artykułami i poziomami podrzędnymi. |
   | **Cut structure level** | Oznacza poziom do przeniesienia. Potem przycisk wklejania pojawia się w wierszach innych poziomów. Kliknij przycisk wklejania w wierszu poziomu docelowego. Jego podpowiedź brzmi **Paste in structure level**. Przenosi tam poziom. |
   | **Sort up** | Przenosi poziom o jedną pozycję w górę wśród sąsiadów. |
   | **Sort down** | Przenosi poziom o jedną pozycję w dół wśród sąsiadów. |
   | **Delete structure level** | Oznacza poziom i wszystko w nim jako usunięte. |

:::note
Polecenia sortowania działają tylko wtedy, gdy poziom ma sąsiada w danym kierunku. Poziomu nie można przenieść do niego samego.
:::

## Edytuj poziom struktury {/* #edit-a-structure-level */}
Kliknij przycisk ołówka, aby otworzyć formularz poziomu.

![Formularz poziomu struktury](/img/manual/pl/level-actions/02-level-form.webp)

Nagłówek formularza pokazuje poziom nadrzędny, na przykład **Site structure (Child of): Home**. Najczęstsze pola:

| Pole | Użycie |
| ----- | --- |
| **Category title** | Nazwa pokazywana w menu i drzewie struktury. Wymagana. |
| **Category alternative title** | Druga nazwa poziomu, jeśli jej potrzebujesz. |
| **Alias this category** | Część adresu internetowego tego poziomu. Przyciski obok wypełniają alias z tytułu i rodzica. |
| **Page title** | Nadpisuje tytuł strony w karcie przeglądarki. |
| **Keywords** | Słowa kluczowe dla wyszukiwarek. |
| **Category infotext** | Swobodny tekst opisu poziomu. |
| **Template** | Szablon layoutu używany dla stron tego poziomu. |
| **Settings** | Opcjonalny plik ustawień, który nadpisuje domyślne ustawienia dla tego poziomu. |
| **Sort value** | Ręczna pozycja wśród poziomów równorzędnych. |
| **Ordering of assigned articles** | Jak są wyświetlane artykuły tego poziomu: ręcznie, według daty lub według tytułu, rosnąco albo malejąco. |

Dalsze przełączniki widoczności, pamięci podręcznej, wyszukiwania i udostępniania społecznościowego znajdują się niżej w formularzu. Użyj **Update**, aby zapisać i pozostać w formularzu, **Save & close**, aby zapisać i wrócić do drzewa struktury, lub **Cancel**, aby wyjść bez zapisywania.

Sekcja **Frontend menu status** zawiera przełączniki widoczności:

| Przełącznik | Efekt |
| --- | --- |
| **Hidden** | Poziom pozostaje osiągalny przez URL, ale jest pomijany w menu |
| **Visible when active** | Pokazuje poziom w menu tylko wtedy, gdy jest aktywny |
| **Visible for users logged on only** | Blokuje poziom i każdy poziom poniżej niego dla anonimowych odwiedzających; są wysyłani do formularza logowania w frontendzie |

Konfigurację formularza logowania oraz powiązane przełączniki części treści i plików opisuje [Ochrona treści za pomocą logowania w frontendzie](../protect-content/01-protect-content.md).

:::tip
Gdy `usergroup_support` jest włączone w `include/config/conf.inc.php`, formularz pokazuje dodatkowy selektor **Access (User groups)**. Ustawienie jest eksperymentalne, a frontend nie ocenia jeszcze zapisanych grup.
:::

## Następne kroki {/* #next-steps */}
- Dowiedz się, jak zorganizowane jest drzewo: [Drzewo struktury](01-structure-tree.md).
- Utwórz artykuł wewnątrz poziomu: [Utwórz artykuł](../articles/01-create-article.md).
- Zmień kolejność poziomów i artykułów: [Przenoszenie i sortowanie](../articles/03-move-and-sort.md).
