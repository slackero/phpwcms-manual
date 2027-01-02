---
title: "Jak działa phpwcms"
description: "Poznaj elementy składowe witryny phpwcms: poziomy struktury, artykuły, części treści, szablony, pliki, języki i użytkowników."
sidebar_position: 4
---

# Jak działa phpwcms

Witryna phpwcms składa się z kilku prostych części. Gdy je poznasz, każda strona i każda pozycja menu w backendzie nabiera sensu. Ta strona wyjaśnia te części i to, jak do siebie pasują.

## Elementy składowe {/* #the-building-blocks */}
| Część | Co to jest | Gdzie nad nią pracujesz |
| ---- | ---------- | -------------------- |
| **Poziom struktury** | Strona lub sekcja nawigacji. Poziomy tworzą drzewo; strona główna to poziom najwyższy. | [Drzewo struktury](../editor/structure/01-structure-tree.md) |
| **Artykuł** | Treść jednej strony. Każdy artykuł należy do dokładnie jednego poziomu struktury. Poziom może zawierać kilka artykułów. | [Artykuły](../editor/articles/01-create-article.md) |
| **Część treści** | Jeden blok wewnątrz artykułu: tekst z obrazem, blok sformatowanego tekstu, galeria, formularz, lista produktów sklepu i tak dalej. Artykuły układają części treści od góry do dołu. | [Części treści](../editor/content-parts/index.md) |
| **Plik** | Obraz, dokument lub inne przesłane pliki. Części treści odwołują się do plików w centrum plików. | [Pliki i obrazy](../editor/files-images/01-file-center.md) |
| **Szablon** | Układ strony i znaczniki części treści. Szablony decydują, gdzie na stronie pojawiają się części treści. | [Szablony](../integrator/templates/01-template-system.md) |
| **Użytkownik i grupa użytkowników** | Konta backendu i ich uprawnienia. Grupy uprawnień decydują, jakie menu i działania widzi użytkownik. | [Użytkownicy i grupy użytkowników](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Moduł** | Opcjonalna funkcjonalność, taka jak sklep, kalendarz, newsletter, glosariusz, reklamy banerowe lub statystyki. | [Moduły](../editor/modules/01-shop.md) |

## Od poziomu do strony {/* #from-level-to-page */}
1. Odwiedzający otwiera adres internetowy, na przykład adres poziomu **Aktualności**.
2. phpwcms szuka poziomu struktury i pokazuje jego artykuły. Które artykuły się pojawiają i w jakiej kolejności, wynika z ustawień poziomu albo z [drzewa struktury](../editor/structure/01-structure-tree.md).
3. Dla artykułu phpwcms zbiera szczegóły artykułu (tytuł, podtytuł, alias, daty, status) i jego [części treści](../editor/content-parts/index.md) po kolei.
4. Układ strony i zestaw szablonów nadają stronie ramę: nagłówek, nawigację, kolumnę główną, kolumny boczne i stopkę. Kolumna główna zwykle pokazuje główne części treści artykułu.
5. Tagi zastępcze i znaczniki języka są rozwiązywane, a gotowa strona jest wysyłana do przeglądarki.

:::tip
Nie musisz rozumieć szablonów, aby tworzyć treść. Jako redaktor pracujesz z poziomami struktury, artykułami i częściami treści; szablon decyduje, jak wygląda wynik.
:::

## Role a backend {/* #roles-and-the-backend */}
Menu backendu jest takie samo dla każdego użytkownika, ale to, co widzisz, zależy od twojej grupy użytkowników:

- **Redaktorzy** tworzą i edytują poziomy struktury, artykuły, części treści, pliki i wpisy modułów.
- **Administratorzy** zarządzają użytkownikami, grupami użytkowników, przechowywaniem plików, przetwarzaniem obrazów, SEO, ustawieniami pamięci podręcznej, brandingiem whitelabel, aktualizacjami i modułami backendu.
- **Integratorzy** tworzą i dostosowują szablony, układy, tagi zastępcze i skrypty frontendu.

## Dokąd dalej {/* #where-next */}
- Przejdź praktyczny samouczek: [Utwórz pierwszą stronę](05-first-page.md).
- Zapoznaj się z interfejsem: [Przegląd backendu](03-backend-tour.md).
- Przejdź do swojej roli: [Redaktor](../editor/index.md), [Administrator](../administrator/index.md), [Integrator](../integrator/index.md).
