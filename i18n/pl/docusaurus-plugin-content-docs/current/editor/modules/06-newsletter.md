---
title: Newsletter
description: Twórz wydania newslettera, zarządzaj listami subskrypcji i subskrybentami oraz wysyłaj newslettery z przeglądarki.
sidebar_position: 6
---

# Newsletter

Narzędzia newslettera są częścią rdzenia phpwcms i znajdują się w **Communication** w menu głównym, a nie w **Modules**. Strony newslettera wymagają uprawnień superadministratora. Menu **Communication** wymaga też uprawnień do newslettera w Twojej grupie użytkowników.

- [Newsletter](../messaging/01-newsletter.md): twórz wydania, wypełniaj treść i wysyłaj je.
- [Subskrybenci newslettera](../messaging/02-subscribers.md): przeglądaj, filtruj, importuj, eksportuj i weryfikuj adresy.
- [Subskrypcje newslettera](../messaging/03-subscriptions.md): twórz listy subskrypcji i zarządzaj nimi.

## Najważniejsze informacje {/* #key-facts */}
- Wpisz placeholdery, takie jak `###RECIPIENT_NAME###`, w polu **HTML newletter content** lub **TEXT newletter content** formularza wydania. Kliknij plakietkę placeholdera, aby wstawić go do ostatnio aktywnego pola.
- Włącz **Newsletter active** i zapisz wydanie, aby zbudować kolejkę. Widok wysyłki otwiera się ikoną papierowego samolotu w wierszu przeglądu. Ikona pojawia się dla aktywnego wydania, które ma kolejkę.
- Gdy wydanie ma treść **TEXT newletter content**, mailer używa jej jako alternatywy w postaci zwykłego tekstu. Bez treści tekstowej mailer konwertuje treść HTML na zwykły tekst.

:::note
Formularz wydania nie ma przycisku wysyłania ani pola wyboru zapisu jako duplikat. Akcje wiersza w przeglądzie to edycja (ołówek), duplikowanie (kopiuj) i usuwanie (kosz).
:::

:::note
Wpis kolejki ma jeden z czterech stanów: niewysłany, wysłany, błąd lub zresetowany (nigdy nie wysłany). Wysyłka wybiera tylko niewysłane wpisy. Nieudani odbiorcy ze stanem błędu nie są ponawiani przy następnej wysyłce.
:::

:::warning
Ponowne aktywowanie wydania resetuje stare niewysłane wpisy i odbudowuje kolejkę.
:::

## Zobacz też {/* #see-also */}
- Utwórz i wyślij wydanie: [Newsletter](../messaging/01-newsletter.md).
- Zarządzaj odbiorcami: [Subskrybenci newslettera](../messaging/02-subscribers.md).
- Zarządzaj listami: [Subskrypcje newslettera](../messaging/03-subscriptions.md).
- Dodaj formularz subskrypcji do strony: [Część treści Newsletter](../content-parts/27-newsletter-cp.md).
