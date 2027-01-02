---
title: Ankieta
description: Przeprowadzaj ankietę z jednym wyborem i wyświetlaj wyniki jako słupki procentowe po głosowaniu.
sidebar_position: 31
---

# Ankieta

Użyj części treści **Ankieta**, aby dodać głosowanie z jednym wyborem. Odwiedzający wybiera jedną odpowiedź i wysyła ją, a następnie widzi wyniki jako słupki procentowe; każdy odwiedzający może zagłosować raz na adres IP.

![Ustawienia ankiety w edytorze artykułu](/img/manual/pl/poll/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| CSS [class] | Opcjonalna klasa CSS kontenera ankiety. |
| Button text | Tekst przycisku głosowania. |
| Choices | Odpowiedzi do wyboru, jedna na wiersz. Każdy wiersz jest powiązany z obrazem na tej samej pozycji. |
| Image | Opcjonalny obraz dla każdej odpowiedzi. Wybierz obrazy z File center i użyj przycisków strzałek, aby ustawić kolejność. |
| Size | **Maks. Szer.** i **Maks. Wys.** ograniczają obrazy odpowiedzi w pikselach. **Włącz powiększanie** ustawia opcję powiększania dla wybranych obrazów. |

### Przykładowe odpowiedzi {/* #example-choices */}
```text
Yes
No
Not sure
```

## Uwagi {/* #notes */}
:::note
Odpowiedzi są zwykłym tekstem. Znaki końca wiersza określają kolejność odpowiedzi.
:::

:::note
Kolejność obrazów jest zgodna z kolejnością odpowiedzi. Pierwszy obraz należy do pierwszego wiersza odpowiedzi.
:::

:::note
Pozostaw pole obrazu puste, aby wyświetlić odpowiedzi tylko jako tekst.
:::

:::note
Wynik wyświetla każdą odpowiedź, jej obraz, wartość procentową i słupek.
:::

:::note
**Maks. Szer.** ogranicza obrazy odpowiedzi. Pozostaw **Maks. Wys.** na 0, aby zachować proporcje obrazu.
:::

:::note
Formularz głosowania i wynik używają tych samych limitów rozmiaru obrazów.
:::

:::note
**Włącz powiększanie** jest zapisywane wraz z obrazami, ale w tej wersji nie zmienia obrazów ankiety.
:::

:::note
Odwiedzający widzą wynik zaraz po zagłosowaniu. Późniejsze wizyty z tego samego adresu IP pokazują tabelę wyników.
:::

:::note
Ankieta przechowuje tylko sumy głosów. Nie zapisuje pojedynczych rekordów głosów.
:::

:::warning
Każdy odwiedzający głosuje raz na adres IP. Po głosowaniu formularz zostaje zastąpiony tabelą wyników.
:::

:::warning
Zmiana kolejności wierszy odpowiedzi zmienia także przypisanie zapisanych sum do tekstów.
:::

## Zobacz także {/* #see-also */}
- [Formularz](25-form.md)
- [Księga gości/komentarze](28-guestbook.md)
- [Logowanie frontendu](34-frontend-login.md)
