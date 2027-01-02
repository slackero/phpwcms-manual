---
title: Zmienne PHP
description: Ustawiaj własne wartości dla artykułu, które skrypty witryny i tagi zastępcze mogą odczytać.
sidebar_position: 30
---

# Zmienne PHP

Użyj części treści **Zmienne PHP**, aby przechowywać własne wartości dla strony. Nie wyświetla ona niczego na stronie; skrypty witryny i tagi zastępcze odczytują wartości, więc możesz ustawiać opcje dla każdego artykułu bez zmiany kodu.

![Blok PHP variables w edytorze artykułu](/img/manual/pl/php-variables/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Variables | Własne wartości w formacie `key = value`, jedna para na wiersz. Wartości tekstowe ujmij w cudzysłowie. Liczby oraz wartości `true` lub `false` są akceptowane. |

Przykład:

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Zapisywanie wartości {/* #writing-values */}
- Umieść każdą parę `key = value` w osobnym wierszu.
- Wartości tekstowe ujmij w podwójny cudzysłów, zwłaszcza tekst ze spacjami lub znakami interpunkcyjnymi.
- Liczby zapisuj bez cudzysłowu, a przełączniki jako `true` lub `false`.
- Pomiń klucz, gdy artykuł nie powinien podawać dla niego wartości.

## Uwagi {/* #notes */}
:::note
Część treści nie ma wyniku w frontendzie. Scala swoje wartości z globalną tablicą wartości własnych dla bieżącej strony.
:::

:::note
Puste pole nie dodaje żadnych wartości.
:::

:::note
Nazwy kluczy zależą od konfiguracji witryny.
:::

:::note
Używaj ponownie nazw kluczy z innych artykułów działających z tym samym skryptem witryny.
:::

:::note
Sama część treści nie dodaje widocznego tytułu ani zawartości. Wspólne ustawienia **Space before** i **Space after** nadal mają zastosowanie.
:::

:::note
Jeśli usuniesz część treści, wartości nie są już podawane dla strony.
:::

:::note
Wartości mogą być odczytywane przez skrypty witryny i tagi zastępcze. Zmiany zachowania skryptów wykonuje się poza edytorem artykułu.
:::

:::tip
Zapytaj integratora witryny, jakie klucze są dostępne.
:::

:::warning
Jeśli dwie części treści na tej samej stronie używają tego samego klucza, wygrywa część treści występująca później na stronie.
:::

:::warning
Wartości są dostępne dla całej strony, nie tylko dla artykułu, w którym występuje ta część treści.
:::

## Zobacz także {/* #see-also */}
- [Tagi zastępcze](../../integrator/replacement-tags/01-overview.md)
- [Skrypty frontendu](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Alias części treści](29-contentpart-alias.md)
