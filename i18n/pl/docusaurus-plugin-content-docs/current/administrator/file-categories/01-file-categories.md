---
title: Kategorie plików
description: Definiuj kategorie słów kluczowych i wybieralne klucze dla plików w menu Admin oraz przypisuj je podczas przesyłania lub przejmowania plików.
sidebar_position: 1
---

# Kategorie plików

**Admin → File categories** definiuje kategorie słów kluczowych i klucze, które pojawiają się jako listy wyboru **Keywords** w formularzu przesyłania pliku, formularzu edycji pliku i formularzu przejmowania przez FTP. Każda kategoria zawiera dowolną liczbę kluczy; redaktorzy wybierają jeden klucz na kategorię dla pliku.

![Strona File categories z drzewem kategorii i formularzem kategorii](/img/manual/pl/file-categories/01-file-categories.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany na konto z uprawnieniem **File categories**. Zobacz [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md).
- Nie pracujesz z **Tags**. Wolne tagi wpisuje się dla każdego pliku i dzielą one pulę ze słowami kluczowymi artykułów. Zobacz [Przesyłanie plików](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Tworzenie kategorii {/* #create-a-category */}
1. Otwórz **Admin → File categories**.
2. Kliknij **Create new file category**.
3. Wypełnij pola:

   | Pole | Przeznaczenie |
   | --- | --- |
   | Category name | Nazwa wyświetlana jako etykieta listy wyboru **Keywords** w formularzach plików. Wymagane |
   | Sorting | Wartość sortowania kategorii na liście |
   | Active | Nieaktywne kategorie i klucze nie są proponowane do wyboru |
   | Needed | Czyni kategorię wymaganą: formularz pliku odrzuca zapis, dopóki nie zostanie wybrany klucz tej kategorii |

4. Kliknij **Update** lub **Create**.

## Dodawanie klucza do kategorii {/* #add-a-key-to-a-category */}
1. W przeglądzie kategorii kliknij przycisk klucza w wierszu kategorii. Przyciski pokazują podpowiedź z działaniem.
2. Wybierz **File category**, gdy formularz klucza otworzy się dla nowego klucza.
3. Wpisz **File key name** oraz opcjonalną wartość **Sorting**.
4. Pozostaw włączone **Active**, aby proponować klucz do wyboru.
5. Kliknij **Update** lub **Create**.

Klucze pojawiają się z wcięciem pod swoją kategorią z plakietką sortowania. Przycisk oka przełącza stan aktywności kategorii lub klucza, a przycisk kosza usuwa go po potwierdzeniu.

## Działania drzewa kategorii {/* #category-tree-actions */}
| Działanie | Efekt |
| --- | --- |
| Trójkąt rozwijania | Pokazuje lub ukrywa klucze kategorii |
| Przycisk klucza | Dodaje klucz do tej kategorii |
| Przycisk ołówka | Edytuje nazwę kategorii, wartość sortowania i przełączniki |
| Przycisk oka | Zmienia stan aktywności |
| Przycisk kosza | Usuwa kategorię |
| **Create new file category** | Otwiera pusty formularz kategorii |

:::note
Usunięcie kategorii lub klucza usuwa go z list wyboru. Pliki, które już przechowują klucz, zachowują zapisaną wartość.
:::

:::warning
Formularz pliku z kategorią **Needed** odrzuca przesyłanie lub zapis, gdy nie wybrano żadnego klucza tej kategorii. Zachowaj kategorię aktywną z co najmniej jednym aktywnym kluczem albo wyłącz **Needed**, zanim redaktorzy będą przesyłać pliki.
:::

## Gdzie pojawiają się słowa kluczowe {/* #where-keywords-appear */}
Zdefiniowane tutaj kategorie i klucze pojawiają się w tych formularzach:

- **Upload file** i **Edit file info** w centrum plików (wiersz `Keywords`, lista wyboru na każdą aktywną kategorię). Zobacz [Przesyłanie plików](../../editor/files-images/02-upload-files.md).
- **FTP takeover** w **Files → Multiple file upload**, gdzie wiersz **Keywords** oferuje te same kategorie dla każdego zaznaczonego pliku. Zobacz [Przesyłanie wielu plików](../../editor/files-images/03-multiple-upload.md).

Redaktorzy wybierają jeden klucz na kategorię. Nazwa kategorii etykietuje listę wyboru, a nazwy kluczy pojawiają się jako etykiety opcji, więc wybieraj nazwy kluczy zrozumiałe same w sobie.

## Zobacz także {/* #see-also */}
- [Przesyłanie plików](../../editor/files-images/02-upload-files.md)
- [Przesyłanie wielu plików](../../editor/files-images/03-multiple-upload.md)
- [Centrum plików](../../editor/files-images/01-file-center.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
