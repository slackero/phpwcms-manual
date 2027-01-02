---
title: Działania poziomu
description: Dodawaj, kopiuj, przenoś i edytuj poziomy struktury za pomocą menu Actions i formularza poziomu.
sidebar_position: 2
---

# Działania poziomu

Każdy wiersz poziomu w drzewie struktury ma menu **Akcje**. Użyj go, aby dodawać poziomy i artykuły, zmieniać kolejność lub kopiować poziomy oraz je usuwać.

![Menu Actions poziomu struktury](/img/manual/pl/level-actions/01-actions-menu.webp)

1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Kliknij **Akcje** w wierszu poziomu, z którym chcesz pracować.
3. Wybierz akcję:

   | Akcja | Co robi |
   | ------ | ------------ |
   | **Wstaw poziom struktury** | Otwiera formularz poziomu. Nowy poziom jest umieszczany wewnątrz bieżącego poziomu. |
   | **Utwórz nowy artykuł** | Otwiera formularz artykułu z już wybranym tym poziomem. |
   | **Kopiuj poziom struktury** | Oznacza poziom do skopiowania. Potem przycisk wklejania pojawia się w wierszach innych poziomów. Kliknij przycisk wklejania w wierszu poziomu docelowego. Jego podpowiedź brzmi **Wklej na ten poziom struktury**. Kopiuje tam poziom razem z jego artykułami i poziomami podrzędnymi. |
   | **Wytnij ten poziom struktury** | Oznacza poziom do przeniesienia. Potem przycisk wklejania pojawia się w wierszach innych poziomów. Kliknij przycisk wklejania w wierszu poziomu docelowego. Jego podpowiedź brzmi **Wklej na ten poziom struktury**. Przenosi tam poziom. |
   | **Sortuj w górę** | Przenosi poziom o jedną pozycję w górę wśród sąsiadów. |
   | **Sortuj w dół** | Przenosi poziom o jedną pozycję w dół wśród sąsiadów. |
   | **Usuń poziom struktury** | Oznacza poziom i wszystko w nim jako usunięte. |

:::note
Polecenia sortowania działają tylko wtedy, gdy poziom ma sąsiada w danym kierunku. Poziomu nie można przenieść do niego samego.
:::

## Edytuj poziom struktury {/* #edit-a-structure-level */}
Kliknij przycisk ołówka, aby otworzyć formularz poziomu.

![Formularz poziomu struktury](/img/manual/pl/level-actions/02-level-form.webp)

Nagłówek formularza pokazuje poziom nadrzędny, na przykład **Site structure (Child of): Home**. Najczęstsze pola:

| Pole | Użycie |
| ----- | --- |
| **Tytuł poziomu** | Nazwa pokazywana w menu i drzewie struktury. Wymagana. |
| **Tytuł alternatywny kategorii** | Druga nazwa poziomu, jeśli jej potrzebujesz. |
| **Alias poziomu** | Część adresu internetowego tego poziomu. Przyciski obok wypełniają alias z tytułu i rodzica. |
| **Tytuł witryny** | Nadpisuje tytuł strony w karcie przeglądarki. |
| **Słowa kluczowe** | Słowa kluczowe dla wyszukiwarek. |
| **Informacja o poziomie** | Swobodny tekst opisu poziomu. |
| **Szablon** | Szablon layoutu używany dla stron tego poziomu. |
| **Ustawienia** | Opcjonalny plik ustawień, który nadpisuje domyślne ustawienia dla tego poziomu. |
| **Sortowanie wartość** | Ręczna pozycja wśród poziomów równorzędnych. |
| **Kolejność przydzielona artykułom** | Jak są wyświetlane artykuły tego poziomu: ręcznie, według daty lub według tytułu, rosnąco albo malejąco. |

Dalsze przełączniki widoczności, pamięci podręcznej, wyszukiwania i udostępniania społecznościowego znajdują się niżej w formularzu. Użyj **Zaktualizuj**, aby zapisać i pozostać w formularzu, **Zapisz i zamknij**, aby zapisać i wrócić do drzewa struktury, lub **Anuluj**, aby wyjść bez zapisywania.

Sekcja **Status Dostępności w menu** zawiera przełączniki widoczności:

| Przełącznik | Efekt |
| --- | --- |
| **Ukryty** | Poziom pozostaje osiągalny przez URL, ale jest pomijany w menu |
| **Widoczny kiedy aktywny** | Pokazuje poziom w menu tylko wtedy, gdy jest aktywny |
| **Widoczne tylko dla zalogowanych użytkowników** | Blokuje poziom i każdy poziom poniżej niego dla anonimowych odwiedzających; są wysyłani do formularza logowania w frontendzie |

Konfigurację formularza logowania oraz powiązane przełączniki części treści i plików opisuje [Ochrona treści za pomocą logowania w frontendzie](../protect-content/01-protect-content.md).

:::tip
Gdy `usergroup_support` jest włączone w `include/config/conf.inc.php`, formularz pokazuje dodatkowy selektor **Dostęp (Użytkownicy i grupy)**. Ustawienie jest eksperymentalne, a frontend nie ocenia jeszcze zapisanych grup.
:::

## Następne kroki {/* #next-steps */}
- Dowiedz się, jak zorganizowane jest drzewo: [Drzewo struktury](01-structure-tree.md).
- Utwórz artykuł wewnątrz poziomu: [Utwórz artykuł](../articles/01-create-article.md).
- Zmień kolejność poziomów i artykułów: [Przenoszenie i sortowanie](../articles/03-move-and-sort.md).
