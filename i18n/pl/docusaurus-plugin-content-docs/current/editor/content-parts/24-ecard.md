---
title: E-kartka
description: Pozwól odwiedzającym wybrać obraz i wysłać go z osobistą wiadomością jako e-kartkę e-mailem.
sidebar_position: 24
---

# E-kartka

Użyj części treści **E-kartka elektroniczna**, aby wyświetlić formularz kartki okolicznościowej z wyborem i wysyłką. Odwiedzający wybiera obraz, wpisuje dane nadawcy i odbiorcy oraz opcjonalną wiadomość, a strona wysyła kartkę odbiorcy e-mailem.

![Formularz części treści E-card](/img/manual/pl/ecard/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Subject | Temat e-maila z e-kartką. Pozostaw puste, aby użyć podpisu obrazu. |
| Selector | Sposób wybierania kartki przez odwiedzającego: **Pole wyboru** wyświetla przycisk opcji pod każdym obrazem; **Funkcjonalność JavaScript** używa twojego kodu najechania i kliknięcia na podpisie. |
| onMouseOver | Kod uruchamiany, gdy odwiedzający wskaże podpis kartki. Używany tylko w trybie JavaScript. |
| onClick | Kod uruchamiany, gdy odwiedzający kliknie podpis kartki. Używany tylko w trybie JavaScript. |
| onMouseOut | Kod uruchamiany, gdy odwiedzający opuści podpis kartki. Używany tylko w trybie JavaScript. |
| Image | Obrazy oferowane jako kartki. Wybierz je w przeglądarce obrazów, a następnie ułóż za pomocą **Do góry** i **Do dołu**. |
| Alignment | Wyrównanie wyboru kartek: **Po lewej (domyślnie)**, **śRodek** lub **Prawo**. |
| Size | Rozmiar obrazu kartki. Ustaw **Maks. Szer.** i **Maks. Wys.** w pikselach. Pozostaw jedną wartość na 0, aby zachować proporcje obrazu. |
| Column | Liczba obrazów kartek w wierszu, od 1 do 25. |
| Image space | Poziomy odstęp między obrazami kartek w pikselach. |
| Click enlarge | Zapisywane wraz z częścią treści, ale mechanizm renderowania e-kartek go nie używa; opcja nie ma efektu. |
| Title/e-card | Jeden wiersz podpisu na obraz, w tej samej kolejności co obrazy. Wiersz zaczynający się od `~` służy tylko jako podpis, a obraz nie jest oferowany jako kartka. Dodaj drugą część po `\|`, aby zachować pierwszy wiersz dla listy wyboru. |
| Form tmpl | Layout HTML formularza. |
| Sent tmpl | Layout HTML wiadomości wyświetlanej po udanej wysyłce. |
| Mail tmpl | Layout HTML e-maila, który otrzymuje odbiorca. Pozostaw puste, aby użyć wbudowanego layoutu. |

## Konfiguracja e-kartki {/* #configure-the-e-card */}
1. Opcjonalnie: wpisz **Temat** e-maila. Pozostaw puste, aby użyć podpisu obrazu jako tematu.
2. Wybierz **Wybierz**: **Pole wyboru** lub **Funkcjonalność JavaScript**. Wypełnij **onMouseOver**, **onClick** i **onMouseOut** tylko w trybie JavaScript.
3. Wybierz obrazy kartek w przeglądarce obrazów, a następnie ułóż je za pomocą **Do góry** i **Do dołu**.
4. Ustaw **Wyrównanie**, **Rozmiar** (**Maks. Szer.** i **Maks. Wys.**), **Kolumna(y)** i **Odstęp obrazka**.
5. **Włącz powiększanie** nie ma wpływu na e-kartki; pozostaw wyłączone.
6. Wpisz jeden wiersz podpisu na obraz w **Tytuł/kartka elektroniczna**. Wiersz zaczynający się od `~` jest wyświetlany tylko jako podpis i nie jest oferowany jako kartka.
7. Opcjonalnie: edytuj layouty **Szablon formularza**, **Szablon wysyłki** i **Szablon wiadomości**.
8. Kliknij **Zapisz i zamknij**.

## Uwagi {/* #notes */}
:::note
Udana wysyłka wyświetla tekst potwierdzenia i od razu wysyła kartkę e-mailem. Nic nie jest zapisywane w backendzie.
:::

:::note
Layouty formularza, potwierdzenia i e-maila używają symboli zastępczych, takich jak `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###` i `###ECARD_SUBJECT###`. Lista wyboru zastępuje `###ECARD_CHOOSER###`; tag formularza jest dodawany wokół twojego layoutu automatycznie, więc pomiń tagi `<form>`.
:::

:::note
Kartka jest wysyłana z ustawieniami e-mail strony.
:::

:::warning
Odwiedzający musi podać prawidłowe adresy e-mail nadawcy i odbiorcy. Gdy adres jest brakujący lub nieprawidłowy, formularz wyświetla błąd i zachowuje wprowadzone wartości.
:::

## Zobacz także {/* #see-also */}
- [Formularz](25-form.md)
- [Obrazy](09-images.md)
- [File center](../files-images/01-file-center.md)
