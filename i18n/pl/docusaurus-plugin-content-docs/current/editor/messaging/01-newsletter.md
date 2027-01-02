---
title: Newsletter
description: Twórz wydania newslettera, zarządzaj ich kolejką wysyłki i wysyłaj je do subskrybentów.
sidebar_position: 1
---

# Newsletter

Menu **Communication** zawiera trzy pozycje: **Newsletter**, **Newsletter subscribers** i **Newsletter subscriptions**. Użyj **Newsletter**, aby napisać wydanie, przygotować odbiorców i je wysłać. phpwcms 2.x nie oferuje w tym menu wewnętrznej komunikacji między użytkownikami backendu; stare strony Message center i New message są niedostępne. Formularze kontaktowe i inne formularze frontendu wysyłają swoje dane pocztą e-mail.

:::note
Tylko użytkownicy z uprawnieniami superadministratora mogą otwierać strony newslettera. Menu **Communication** również wymaga uprawnień do newslettera w Twojej grupie użytkowników i pokazuje tylko pozycje dozwolone przez te uprawnienia.
:::

![Strona przeglądu newslettera z menu Communication, pustą listą wydań i przyciskami Create new](/img/manual/pl/communication-newsletter/01-newsletter.webp)

## Przegląd newslettera {/* #newsletter-overview */}
Otwórz **Communication** w menu głównym i wybierz **Newsletter**. Karta **Overview Newsletter** wyświetla wszystkie wydania z tymi kolumnami:

| Kolumna | Znaczenie |
| --- | --- |
| Subject | Temat newslettera. |
| Language | Język newslettera. |
| Start date | Data publikacji newslettera. |
| Last sending | Data i godzina ostatniej partii wysyłki. |
| Total/Queuing/Sent/Open | Liczba odbiorców łącznie, w kolejce wysyłki, wysłanych i otwartych. |

Kliknij **Create new**, aby otworzyć pusty formularz newslettera. W wierszu przycisk ołówka otwiera **Edit newsletter**, przycisk kopiowania tworzy **Duplicate**, a przycisk kosza usuwa wydanie. Przycisk samolotu uruchamia widok wysyłki dla aktywnego wydania, które ma kolejkę.

## Utwórz newsletter {/* #create-a-newsletter */}
1. Otwórz **Communication** i wybierz **Newsletter**.
2. Kliknij **Create new**.
3. Wypełnij pola i treść wydania.
4. Włącz przełącznik **Newsletter active**, aby zbudować kolejkę wysyłki. Wszyscy zweryfikowani odbiorcy wybranych subskrypcji są dodawani do kolejki partiami podczas zapisywania.
5. Kliknij **Save & close**, aby zapisać newsletter i wrócić do przeglądu.
6. Otwórz widok wysyłki przyciskiem samolotu, aby wysłać wydanie.

:::warning
Wyłączenie **Newsletter active** usuwa niewysłane wiersze z kolejki. Ponowne aktywowanie newslettera resetuje stare niewysłane wiersze i odbudowuje kolejkę.
:::

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Start date | Data publikacji pokazywana w przeglądzie. |
| Subject | Temat. Wymagany. |
| From name | Nazwa nadawcy pokazywana w e-mailu. |
| From email | Adres e-mail nadawcy. Musi być poprawnym adresem. |
| Reply email | Adres Reply-to newslettera. Musi być poprawnym adresem. |
| Language | Język newslettera. |
| Subscription | Listy subskrypcji, które otrzymają wydanie. **All subscriptions** wysyła do każdego zweryfikowanego subskrybenta. |
| Template | Opcjonalny szablon newslettera, który otacza treść. |
| HTML newletter content | Treść HTML e-maila edytowana w edytorze WYSIWYG. |
| TEXT newletter content | Treść e-maila w zwykłym tekście. |
| Placeholder | Kliknij odznakę placeholdera, aby wstawić go w pozycji kursora w ostatnio aktywnym polu treści HTML lub tekstu. |
| Status | Przełącznik **Newsletter active**. Nota **All recipients will be taken over to sending queue** objaśnia efekt. |

Dostępne placeholdery to `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` i `###OPENER###`. Nadawca zastępuje je dla każdego odbiorcy. `###OPENER###` wstawia obraz śledzący, który liczy otwarte newslettery.

:::note
Licznik **Open** zlicza obraz śledzący `###OPENER###`. Odbiorcy bez poczty HTML otrzymują tekstową wersję treści HTML.
:::

## Wyślij newsletter {/* #send-a-newsletter */}
1. Otwórz widok wysyłki przyciskiem samolotu w przeglądzie newslettera.
2. **Send newsletter** jest aktywne, gdy wpiszesz poprawny adres **Test email** lub zaznaczysz **Yes, send newsletter to all recipients!** w części **Confirm sending**. Nie ma osobnej akcji wysyłki testowej.
3. Wpisz adres **Test email** i kliknij **Send newsletter**, aby wysłać wiadomość testową na ten adres. Gdy adres testowy jest wypełniony, przycisk wysyła tylko na adres testowy. Wiadomość testowa nie dotyka kolejki wysyłki.
4. Aby wysłać do wszystkich odbiorców w kolejce, pozostaw **Test email** puste i zaznacz **Yes, send newsletter to all recipients!**
5. Opcjonalnie wybierz liczbę **Recipient** na pętlę i **Pause** w sekundach między partiami.
6. Kliknij **Send newsletter**.
7. Pozostaw okno przeglądarki otwarte podczas procesu wysyłki. Karta **Send process** pokazuje postęp partii.

:::warning
Zapisz newsletter przed wysłaniem. Zmiany, które nie zostały zapisane, nie są używane do wysyłki.
:::

:::warning
Wysyłka jest napędzana przez otwarte okno przeglądarki. Nie zatrzymuj procesu wysyłki, w przeciwnym razie odbiorca może otrzymać newsletter więcej niż raz.
:::

## Następne kroki {/* #next-steps */}
- Zarządzaj subskrybentami: [Subskrybenci newslettera](02-subscribers.md).
- Grupuj odbiorców na listy: [Subskrypcje newslettera](03-subscriptions.md).
- Dodaj formularz subskrypcji do strony: [Część treści Newsletter](../content-parts/27-newsletter-cp.md).
- Przeczytaj przegląd modułu: [Newsletter](../modules/06-newsletter.md).
