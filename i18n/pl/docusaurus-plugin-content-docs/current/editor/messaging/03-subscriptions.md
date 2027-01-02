---
title: Subskrypcje newslettera
description: Twórz i zarządzaj listami subskrypcji grupującymi odbiorców newslettera.
sidebar_position: 3
---

# Subskrypcje newslettera

Listy subskrypcji grupują odbiorców newslettera, na przykład po jednej liście na temat lub na język. Otwórz **Communication** w menu głównym i wybierz **Newsletter subscriptions**, aby wyświetlić wszystkie listy, ich liczbę subskrybentów i akcje.

:::note
Tylko użytkownicy z uprawnieniami superadministratora mogą otworzyć stronę. Menu **Communication** również wymaga uprawnień do newslettera w Twojej grupie użytkowników.
:::

![Przegląd subskrypcji newslettera z pustą listą i przyciskami Create new mailing list](/img/manual/pl/communication-subscriptions/01-subscriptions.webp)

## Lista subskrypcji {/* #subscription-list */}
Karta **Overview Newsletter subscriptions** wyświetla każdą listę. Gdy nie istnieje jeszcze żadna lista subskrypcji, karta pozostaje pusta.

- Wiersz **All subscriptions** jest obecny, gdy istnieje co najmniej jedna lista subskrypcji, i pokazuje liczbę wszystkich subskrybentów.
- Każdy inny wiersz pokazuje nazwę subskrypcji, liczbę **Subscribers** i akcje dla listy.

Każdy wiersz listy oferuje te akcje:

- Przycisk ołówka otwiera formularz **Edit newsletter subscription**.
- Przycisk oka przełącza listę między aktywną i nieaktywną. Zielone oko oznacza aktywną; oko w kolorze ostrzeżenia oznacza nieaktywną.
- Przycisk kosza usuwa listę.

:::note
Stan aktywności listy kontroluje, czy odwiedzający mogą wybrać ją w formularzu subskrypcji newslettera w serwisie.
:::

:::note
Wydanie newslettera wysyła tylko do subskrypcji wybranych w jego polu **Subscription**. **All subscriptions** wysyła do każdego zweryfikowanego subskrybenta.
:::

## Utwórz listę subskrypcji {/* #create-a-subscription-list */}
1. Otwórz **Communication** i wybierz **Newsletter subscriptions**.
2. Kliknij **Create new mailing list**.
3. Otwiera się formularz **Add newsletter subscription**. Wpisz **Name**.
4. Wpisz **Info** jako opis listy pokazywany subskrybentom.
5. Kliknij **Add newsletter subscription**, aby zapisać listę, lub **Cancel**, aby wrócić do przeglądu bez zapisywania.

## Edytuj listę subskrypcji {/* #edit-a-subscription-list */}
1. Kliknij przycisk ołówka listy lub nazwę listy. Otwiera się formularz **Edit newsletter subscription**.
2. Zmień **Name** lub **Info**.
3. Kliknij **Save subscription**.

## Usuń listę subskrypcji {/* #delete-a-subscription-list */}
1. Kliknij przycisk kosza listy, która nie ma subskrybentów.
2. Potwierdź pytanie **Delete mailing list**.

Listy, która nadal ma subskrybentów, nie można usunąć. Jej przycisk kosza jest nieaktywny i pokazuje wskazówkę **Mailing list cannot be deleted because subscribers exist**. Usuń subskrybentów z listy lub najpierw usuń subskrybentów.

## Następne kroki {/* #next-steps */}
- Napisz i wyślij wydanie: [Newsletter](01-newsletter.md).
- Zarządzaj odbiorcami listy: [Subskrybenci newslettera](02-subscribers.md).
- Dodaj formularz subskrypcji do strony: [Część treści Newsletter](../content-parts/27-newsletter-cp.md).
