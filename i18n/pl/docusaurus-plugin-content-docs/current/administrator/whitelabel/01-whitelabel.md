---
title: Whitelabel
description: Aktywuj podpisaną licencję whitelabel i zmień branding backendu phpwcms na własną markę.
sidebar_position: 1
---

# Whitelabel

Tryb whitelabel zastępuje nazwę i tożsamość phpwcms w backendzie własną marką. Wymaga prawidłowego, podpisanego klucza licencyjnego. Bez prawidłowego klucza instalacja zachowuje standardowy branding phpwcms.

![Grupa ustawień White Label Branding na stronie Configuration](/img/manual/pl/whitelabel/01-whitelabel.webp)

## Wymagania {/* #requirements */}
- Klucz licencyjny whitelabel wydany dla twojej instalacji.
- Prawidłowy podpis klucza. phpwcms weryfikuje podpis, zanim aktywuje tryb whitelabel.
- Rozszerzenie PHP `sodium`. Jest opcjonalne dla samego phpwcms, ale whitelabel nigdy się nie aktywuje bez niego.
- Nazwa hosta zgodna ze wzorcem domeny w kluczu licencyjnym.

Klucz licencyjny zawiera nazwę licencjobiorcy, wzorzec domeny, nazwę marki i opcjonalną datę wygaśnięcia. Wygasły klucz dezaktywuje tryb whitelabel. Wzorzec domeny akceptuje dowolny host, dokładną domenę lub domenę z symbolem wieloznacznym.

## Aktywacja licencji {/* #activate-a-license */}
1. Otwórz **System → Konfiguracja**.
2. Rozwiń **Branding white label**.
3. Wpisz klucz licencyjny w `whitelabel_key`.
4. Kliknij **Zapisz wartości**.

Strona zapisuje klucz, sprawdza go i pokazuje ostrzeżenie, gdy klucz nie jest prawidłowy dla tej instalacji. Klucz jest przechowywany jako sekret. Pozostaw pole puste, aby zachować bieżący klucz.

Aby usunąć zapisany klucz, wybierz **Usuń licencję**, potwierdź okno dialogowe i kliknij **Zapisz wartości**.

Kreator instalacji weryfikuje wklejony klucz przed instalacją i pokazuje licencjobiorcę, domenę i datę wygaśnięcia.

## Ustawienia marki {/* #brand-settings */}
Pola marki pojawiają się w grupie **Branding white label**, gdy aktywna jest prawidłowa licencja. Wartości konfiguracji mają pierwszeństwo przed wartościami z zawartości licencji, gdy oba są ustawione.

| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `whitelabel_key` | puste | Podpisany klucz licencyjny. Pusty lub nieprawidłowy oznacza standardowy branding phpwcms. |
| `brand_name` | puste | Nazwa produktu zastępująca phpwcms w interfejsie backendu, tytułach stron, etykietach i komunikatach. |
| `brand_logo_light` | puste | Adres URL lub ścieżka logo dla jasnego motywu w nagłówku backendu i na stronie logowania. |
| `brand_logo_dark` | puste | Logo dla ciemnego motywu. Wraca do `brand_logo_light`. |
| `brand_logo_email` | puste | Logo e-mail jako adres URL lub osadzony obraz rastrowy. Akceptowane są PNG, JPG, WebP i GIF. |
| `brand_custom_css` | puste | Adres URL lub ścieżka arkusza stylów stosowanego jako łącze w backendzie. |
| `brand_support_url` | puste | Adres URL wsparcia lub dokumentacji. |
| `brand_url` | puste | Adres URL witryny produktu używany w stopce. |
| `brand_copyright` | puste | Tekst praw autorskich w stopce. |

## Co zmienia tryb whitelabel {/* #what-whitelabel-mode-changes */}
- Ciągi językowe backendu i tekst interfejsu zawierające nazwę phpwcms używają twojej nazwy marki.
- Stopka backendu, stopka strony logowania i okno About pokazują twoją nazwę marki, logo, adres URL i prawa autorskie.
- Informacje o wydaniu w panelu System Update używają nazwy marki.
- Znacznik meta generator i nagłówki odpowiedzi phpwcms są usuwane.

:::note
- Prefiks tabel bazy danych jest niezależny od licencji whitelabel. Klucz licencyjny nigdy nie zmienia prefiksu tabel.
- Starsze ustawienie prefiksu tabel marki w starym kluczu licencyjnym jest ignorowane. Prefiks tabel pochodzi wyłącznie z konfiguracji.
:::

:::warning
Trzymaj klucz licencyjny w bezpiecznym miejscu. Po zapisie strona pokazuje klucz jako puste pole hasła.
:::

:::tip
Jeśli tryb whitelabel nie aktywuje się, sprawdź rozszerzenie `sodium` i potwierdź, że nazwa hosta witryny jest zgodna ze wzorcem domeny licencji.
:::

## Zobacz także {/* #see-also */}
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
- [Aktualizacje](../updates/01-updates.md)
- [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md)
