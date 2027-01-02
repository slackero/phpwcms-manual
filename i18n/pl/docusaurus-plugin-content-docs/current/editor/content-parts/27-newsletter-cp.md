---
title: Newsletter
description: Pozwól odwiedzającym zapisać się do list newslettera z potwierdzeniem podwójnej opt-in przez e-mail.
sidebar_position: 27
---

# Newsletter

Użyj części treści **Nowości**, aby dodać formularz zapisu. Odwiedzający wpisuje adres e-mail i opcjonalne imię, wybiera jedną lub więcej list i potwierdza zapis przez e-mail weryfikacyjny; moduł newslettera używa potwierdzonych adresów do wysyłki.

![Ustawienia formularza zapisu do newslettera w edytorze artykułu](/img/manual/pl/newsletter-cp/01-editor.webp)

## Dodawanie tej części treści {/* #add-this-content-part */}
1. Otwórz **Artykuły** w menu głównym i wybierz **Centrum artykułów**.
2. Rozwiń poziom i kliknij przycisk ołówka w wierszu artykułu.
3. Wybierz typ treści z listy rozwijanej i kliknij **Dodaj nową treść**.
4. Wypełnij formularz i kliknij **Zapisz i zamknij**.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Subscription | Listy oferowane w formularzu. Przenieś listy z prawej kolumny do lewej. Wybierz **Wszystkie subskrypcje**, aby zaoferować wszystkie listy. |
| Label email | Etykieta pola e-mail. |
| Table align | Wyrównanie formularza: **Domyślny**, **Lewo**, **śRodek** lub **Prawo**. |
| Label name | Etykieta pola opcjonalnego imienia. |
| Button text | Tekst przycisku wysyłania. |
| Label subscr. | Legenda nad polami wyboru list. |
| All subscr. | Etykieta pola wyboru wszystkich subskrypcji. |
| Info text | Akapit nad formularzem. |
| Success text | Wiadomość wyświetlana po prawidłowym przesłaniu. `{NEWSLETTER_EMAIL}` jest zastępowane adresem subskrybenta. |
| URL 1 | Strona otwierana po potwierdzeniu adresu przez subskrybenta. |
| URL 2 | Strona otwierana po usunięciu adresu przez subskrybenta. |
| ReCAPTCHA | Ochrona przed botami: **Wył**, **ReCAPTCHA niewidoczny** lub **ReCAPTCHA v2**. |
| Settings | Klucz witryny, klucz tajny i opcje wyświetlania dla wybranego typu reCAPTCHA. |
| Regist.email | E-mail weryfikacyjny dla nowych subskrybentów. |
| Logoff.email | E-mail dla istniejących subskrybentów, którzy zmieniają adres. |
| Change.email | E-mail weryfikacyjny dla zmienionych adresów. Używa e-maila rejestracji, gdy jest pusty. |

## Uwagi {/* #notes */}
:::note
Teksty e-maili akceptują `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}` i `{DATE:m/d/Y}`. Użyj `[SUBJECT]...[/SUBJECT]`, aby ustawić temat e-maila.
:::

:::note
Pozostaw pole e-maila puste, aby użyć wbudowanej wiadomości weryfikacyjnej.
:::

:::note
Etykieta i tekst przycisku akceptują tagi językowe `@@...@@`. Na przykład `@@Subscribe@@` używa tłumaczenia w języku odwiedzającego.
:::

:::note
Gdy oferujesz dokładnie jedną listę, odwiedzający nie widzą pola wyboru. Formularz zapisuje ich do tej listy.
:::

:::note
Odwiedzający musi potwierdzić adres przez e-mail, zanim adres zostanie uznany za zweryfikowany.
:::

:::note
Jeśli **URL 1** lub **URL 2** jest puste, subskrybent po wykonaniu działania pozostaje na stronie potwierdzenia.
:::

:::note
Style formularza są zgodne z aktywnym szablonem witryny. Opcja wyrównania działa tam, gdzie szablon ją obsługuje.
:::

:::warning
Subskrybent, który zmienia istniejący adres, musi ponownie potwierdzić listy.
:::

## Zobacz także {/* #see-also */}
- [Subskrypcje newslettera](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Języki](../languages/01-languages.md)
- [Moduł newslettera](../modules/06-newsletter.md)
