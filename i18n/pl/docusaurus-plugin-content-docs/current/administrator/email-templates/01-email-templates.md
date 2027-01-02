---
title: Szablony e-mail
description: Edytuj tematy oraz treść HTML i tekstową e-maili transakcyjnych phpwcms, używaj symboli zastępczych, przywracaj wartości domyślne i wysyłaj wiadomości testowe.
sidebar_position: 1
---

# Szablony e-mail

phpwcms wysyła e-maile transakcyjne, takie jak reset hasła, powiadomienia o kontach i alerty bezpieczeństwa. **Administracja → Szablony e-mail** wyświetla każdy systemowy e-mail dla każdego języka i pozwala nadpisać temat, treść HTML oraz wersję tekstową zastępczą.

![Lista Email Templates z wierszami szablonów, tematem i statusem](/img/manual/pl/email-templates/01-list.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany na konto z uprawnieniem **Szablony e-mail**. Zobacz [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md).
- Transport poczty działa. Karta **Wyślij testowy e-mail** wysyła za pomocą zapisanych ustawień poczty z **System → Konfiguracja**, grupa **E-mail**.

## Strona listy {/* #list-page */}
Użyj listy rozwijanej **Wybierz język** nad listą, aby wybrać język, którego szablony edytujesz. Każdy szablon pojawia się z nazwą, kluczem, tematem i plakietką statusu:

| Status | Znaczenie |
| --- | --- |
| **Domyślny** | Nie jest zapisana żadna dostosowana wersja. Używana jest dostarczona treść |
| **Dostosowany** | Zapisana jest dostosowana wersja i jest włączona |
| **Nieaktywne** | Zapisana jest dostosowana wersja, ale jest wyłączona. Używana jest dostarczona treść |

## Szablony {/* #templates */}
| Szablon | Wysyłany, gdy |
| --- | --- |
| Password Reset Request | Użytkownik żąda łącza do resetu hasła na stronie logowania |
| New User Account Welcome | Administrator tworzy konto użytkownika i wysyła dane konta |
| User Account Updated | Administrator aktualizuje konto użytkownika i wysyła zmienione dane |
| Account Deactivation Notification | Administrator dezaktywuje konto użytkownika |
| Password Changed Confirmation | Użytkownik zmienia lub resetuje hasło |
| Email Address Changed Notification | Wysyłany na poprzedni adres, gdy zmienia się adres e-mail konta |
| Security Alert (Failed Login Attempts) | Wykryto powtarzające się nieudane próby logowania na konto |
| Master Email Layout (HTML Shell) | Otacza każdy e-mail transakcyjny; zawiera responsywny dokument, nagłówek, kontener treści i stopkę |
| Email Header Component | Renderowany w głównym layoucie w miejscu `{HEADER}` |
| Email Footer Component | Renderowany w głównym layoucie w miejscu `{FOOTER}` |

## Edycja szablonu {/* #edit-a-template */}
![Edycja szablonu Password Reset Request z symbolami zastępczymi i zakładką HTML](/img/manual/pl/email-templates/02-edit.webp)

1. Kliknij przycisk ołówka w wierszu szablonu.
2. Zmień **Temat**.
3. Edytuj zakładkę **HTML Content**. Znaczniki HTML są automatycznie opakowywane w główny layout, więc szablon zawiera tylko treść wiadomości.
4. Opcjonalnie: edytuj zakładkę **Plain Text Content**. Zawiera ona tekstową wersję zastępczą dla klientów poczty, którzy nie wyświetlają HTML.
5. Pozostaw włączone **Aktywny** (etykieta: **Użyj tej dostosowanej wersji podczas wysyłania wiadomości e-mail**), aby używać dostosowanej wersji. Wyłącz je, aby zachować dostosowanie w zapisie, ale wysyłać dostarczoną wersję.
6. Kliknij **Zapisz**, aby zostać na formularzu, albo **Zapisz i zamknij**, aby wrócić do listy. **Powrót do przeglądu** wraca do listy bez zapisywania.

Zacznij od dostarczonej wersji: kliknij **Przywróć domyślne** na formularzu edycji, aby usunąć dostosowaną kopię dla tego języka i szablonu. Lista pokazuje wtedy ten szablon ponownie jako **Domyślny**.

:::note
Szablon **Master Email Layout** zawiera cały dokument HTML. Zachowaj `{CONTENT}` dla wewnętrznej wiadomości, `{HEADER}` i `{FOOTER}` dla bloków brandingu oraz `{TITLE}` dla nagłówka. Szablony nagłówka i stopki są renderowane w te dwa bloki.
:::

:::warning
Dostosowany szablon jest przechowywany osobno dla każdego szablonu i języka. Zmiana języka na liście rozwijanej przełącza na szablony tego języka; inne języki zachowują własne dostosowania.
:::

## Symbole zastępcze {/* #placeholders */}
Karta **Dostępne znaczniki** wyświetla zmienne obsługiwane przez ten szablon. Kliknij plakietkę, aby wstawić ją w pozycji kursora aktywnego edytora. phpwcms zastępuje symbole zastępcze przy renderowaniu e-maila.

| Symbol zastępczy | Wartość |
| --- | --- |
| `{NAME}` | Wyświetlana nazwa odbiorcy lub nazwa użytkownika |
| `{LOGIN}` | Nazwa użytkownika |
| `{SITE}` | Nazwa hosta witryny, na przykład `example.com` |
| `{SITE_URL}` | Pełny adres URL witryny |
| `{LOGIN_PAGE}` | Bezpośredni adres URL strony logowania |
| `{ADMIN_EMAIL}` | Adres e-mail kontaktu administratora |
| `{RESET_LINK}` | Adres URL resetu hasła z bezpiecznym tokenem |
| `{EXPIRES}` | Czas wygaśnięcia łącza resetu |
| `{PASSWORD}` | Początkowe lub zaktualizowane hasło |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | Nowy i poprzedni adres e-mail |
| `{IP}` | Adres IP klienta próby |
| `{DATE}` | Data i czas próby |
| `{LOGO}` | Znacznik obrazu logo lub ostylowana nazwa witryny |
| `{PREHEADER}` | Ukryty fragment tekstu podglądu |
| `{HEADER}`, `{FOOTER}` | Wyrenderowane komponenty nagłówka i stopki e-maila |
| `{TITLE}` | Temat lub nagłówek e-maila |
| `{CONTENT}` | Treść właściwa konkretnego e-maila |
| `{BUTTON}` | Znaczniki przycisku wezwania do działania |
| `{SIGNATURE}` | Blok podpisu końcowego |
| `{CREDENTIALS_TABLE}` | Dwuwierszowa tabela z nazwą użytkownika i hasłem, tworzona, gdy ustawione są `{LOGIN}` i `{PASSWORD}` |

Lista obejmuje symbole zastępcze pokazane w edytorze szablonu. `{CREDENTIALS_TABLE}`, `{BUTTON}` i `{SIGNATURE}` są generowane z danych e-maila i nie zawsze są wymienione jako klikalne plakietki.

phpwcms zastępuje tylko symbole zastępcze, dla których ma wartość w danym szablonie. Symbol zastępczy bez wartości pozostaje jako zwykły tekst.

:::tip
Zachowaj łącze `{RESET_LINK}` lub `{LOGIN_PAGE}` w e-mailach o kontach, które proszą użytkowników o zalogowanie się. Oba używają adresu URL witryny i nazwy skryptu logowania z konfiguracji.
:::

## Wysyłanie e-maila testowego {/* #send-a-test-email */}
1. Otwórz formularz edycji szablonu.
2. W karcie **Wyślij testowy e-mail** wpisz **Recipient Email**. Pole jest wstępnie wypełnione adresem zalogowanego konta.
3. Kliknij **Wyślij testowy e-mail**.

phpwcms renderuje szablon z przykładowymi wartościami i wysyła go jako `[TEST] <subject>` przez skonfigurowany transport poczty. Dla głównego layoutu oraz komponentów nagłówka i stopki test używa przykładowej treści. Sprawdź Mailpit lub skrzynkę odbiorczą, aby zweryfikować wygląd i formatowanie, zanim redaktorzy otrzymają prawdziwą wiadomość.

:::note
E-mail testowy zawsze używa zapisanych ustawień szablonu. Najpierw zapisz zmiany, potem wyślij test.
:::

## Zobacz także {/* #see-also */}
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
- [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md)
- [Porady i rozwiązywanie problemów dla administratorów](../../tips/administrator-tips.md)
