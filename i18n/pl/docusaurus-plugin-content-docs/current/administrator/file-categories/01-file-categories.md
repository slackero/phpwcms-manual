---
title: Kategorie plików
description: Definiuj kategorie słów kluczowych i wybieralne klucze dla plików w menu Admin oraz przypisuj je podczas przesyłania lub przejmowania plików.
sidebar_position: 1
---

# Kategorie plików

**Administracja → Kategorie plików** definiuje kategorie słów kluczowych i klucze, które pojawiają się jako listy wyboru **Słowa kluczowe** w formularzu przesyłania pliku, formularzu edycji pliku i formularzu przejmowania przez FTP. Każda kategoria zawiera dowolną liczbę kluczy; redaktorzy wybierają jeden klucz na kategorię dla pliku.

![Strona File categories z drzewem kategorii i formularzem kategorii](/img/manual/pl/file-categories/01-file-categories.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany na konto z uprawnieniem **Kategorie plików**. Zobacz [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md).
- Nie pracujesz z **Tag/Hasło**. Wolne tagi wpisuje się dla każdego pliku i dzielą one pulę ze słowami kluczowymi artykułów. Zobacz [Przesyłanie plików](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Tworzenie kategorii {/* #create-a-category */}
1. Otwórz **Administracja → Kategorie plików**.
2. Kliknij **Utwórz nową kategorię plików**.
3. Wypełnij pola:

   | Pole | Przeznaczenie |
   | --- | --- |
   | Category name | Nazwa wyświetlana jako etykieta listy wyboru **Słowa kluczowe** w formularzach plików. Wymagane |
   | Sorting | Wartość sortowania kategorii na liście |
   | Active | Nieaktywne kategorie i klucze nie są proponowane do wyboru |
   | Needed | Czyni kategorię wymaganą: formularz pliku odrzuca zapis, dopóki nie zostanie wybrany klucz tej kategorii |

4. Kliknij **Zaktualizuj** lub **Utwórz**.

## Dodawanie klucza do kategorii {/* #add-a-key-to-a-category */}
1. W przeglądzie kategorii kliknij przycisk klucza w wierszu kategorii. Przyciski pokazują podpowiedź z działaniem.
2. Wybierz **Kategoria plików**, gdy formularz klucza otworzy się dla nowego klucza.
3. Wpisz **Nazwa rozszerzenia** oraz opcjonalną wartość **Sortowanie**.
4. Pozostaw włączone **Aktywny**, aby proponować klucz do wyboru.
5. Kliknij **Zaktualizuj** lub **Utwórz**.

Klucze pojawiają się z wcięciem pod swoją kategorią z plakietką sortowania. Przycisk oka przełącza stan aktywności kategorii lub klucza, a przycisk kosza usuwa go po potwierdzeniu.

## Działania drzewa kategorii {/* #category-tree-actions */}
| Działanie | Efekt |
| --- | --- |
| Trójkąt rozwijania | Pokazuje lub ukrywa klucze kategorii |
| Przycisk klucza | Dodaje klucz do tej kategorii |
| Przycisk ołówka | Edytuje nazwę kategorii, wartość sortowania i przełączniki |
| Przycisk oka | Zmienia stan aktywności |
| Przycisk kosza | Usuwa kategorię |
| **Utwórz nową kategorię plików** | Otwiera pusty formularz kategorii |

:::note
Usunięcie kategorii lub klucza usuwa go z list wyboru. Pliki, które już przechowują klucz, zachowują zapisaną wartość.
:::

:::warning
Formularz pliku z kategorią **Należy używać** odrzuca przesyłanie lub zapis, gdy nie wybrano żadnego klucza tej kategorii. Zachowaj kategorię aktywną z co najmniej jednym aktywnym kluczem albo wyłącz **Należy używać**, zanim redaktorzy będą przesyłać pliki.
:::

## Gdzie pojawiają się słowa kluczowe {/* #where-keywords-appear */}
Zdefiniowane tutaj kategorie i klucze pojawiają się w tych formularzach:

- **Wgraj pliki** i **Edytuj informację o pliku** w centrum plików (wiersz `Keywords`, lista wyboru na każdą aktywną kategorię). Zobacz [Przesyłanie plików](../../editor/files-images/02-upload-files.md).
- **Wgrane przez ftp** w **Pliki → Przesyłanie wielu plików**, gdzie wiersz **Słowa kluczowe** oferuje te same kategorie dla każdego zaznaczonego pliku. Zobacz [Przesyłanie wielu plików](../../editor/files-images/03-multiple-upload.md).

Redaktorzy wybierają jeden klucz na kategorię. Nazwa kategorii etykietuje listę wyboru, a nazwy kluczy pojawiają się jako etykiety opcji, więc wybieraj nazwy kluczy zrozumiałe same w sobie.

## Zobacz także {/* #see-also */}
- [Przesyłanie plików](../../editor/files-images/02-upload-files.md)
- [Przesyłanie wielu plików](../../editor/files-images/03-multiple-upload.md)
- [Centrum plików](../../editor/files-images/01-file-center.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
