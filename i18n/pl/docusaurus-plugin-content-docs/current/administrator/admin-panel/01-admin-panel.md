---
title: Panel administracyjny
description: Używaj menu Admin i System do zarządzania użytkownikami, konfiguracją i zadaniami konserwacyjnymi w backendzie phpwcms.
sidebar_position: 1
---

# Panel administracyjny

Panel administracyjny to obszar administracji w backendzie phpwcms. Dzieli się na menu. Menu **Administracja** zawiera strony administracji użytkownikami i treścią. Menu **Wygląd** zawiera strony układu strony i szablonów. Menu **System** zawiera działania konserwacyjne i edytor konfiguracji.

Każda pozycja menu pojawia się tylko wtedy, gdy twoje konto ma odpowiednie uprawnienie. Menu **System** jest widoczne tylko dla superadministratorów.

![Strona Configuration w menu System z grupami ustawień i brakującymi parametrami](/img/manual/pl/admin-panel/01-configuration.webp)

## Menu Admin {/* #admin-menu */}
| Pozycja | Przeznaczenie |
| --- | --- |
| Email Templates | Edycja tematów, tekstów i symboli zastępczych e-maili transakcyjnych. |
| User administration | Tworzenie, edycja, aktywacja i usuwanie kont użytkowników backendu i frontendu. |
| User groups | Zarządzanie grupami oraz ich członkami lub uprawnieniami. |
| Pictures Alias | Generowanie aliasów plików dla obrazów. |
| File categories | Zarządzanie kategoriami plików i kluczami kategorii. |
| Alias | Ponowne budowanie aliasów struktury i artykułów. |
| Link & Redirect | Zarządzanie wpisami linków i przekierowań oraz przekierowaniami 404. |

Menu **Wygląd** oferuje Page layout, Templates, Template Translations i Custom Content Parts.

## Menu System {/* #system-menu */}
Menu **System** zawiera następujące pozycje:

| Pozycja | Działanie |
| --- | --- |
| Flush image cache | Usuwa każdy wygenerowany rozmiar obrazu z pamięci podręcznej obrazów. Obrazy źródłowe pozostają nienaruszone. |
| Remove delete files | Przenosi pliki oznaczone jako usunięte do folderu usuwania lub je usuwa, zależnie od ustawienia przechowywania. |
| System Update | Sprawdza, czy dostępne jest nowe wydanie, i uruchamia aktualizację. Zobacz [Aktualizacje](../updates/01-updates.md). |
| Security Check | Skanuje katalogi przechowywania, pliki deny i reguły serwera, a wyniki wyświetla jako OK, Warning lub Problem. |
| Configuration | Porównuje konfigurację z dostarczonym domyślną i edytuje wartości. |
| phpinfo() | Pokazuje wersję PHP, załadowane rozszerzenia i wartości środowiska w trybie tylko do odczytu. |

Użyj **Napraw bezpieczne ustalenia** na stronie Security Check, aby utworzyć brakujące prywatne katalogi i pliki deny. Nigdy nie usuwa ani nie przenosi danych użytkownika.

## Konfiguracja {/* #configuration */}
**System → Konfiguracja** pokazuje bieżącą konfigurację obok dostarczonej domyślnej. Strona raportuje zmiany przed zapisem, sprawdza składnię i zachowuje kopię zapasową każdego zapisu.

### Edycja wartości {/* #edit-a-value */}
1. Otwórz **System → Konfiguracja**.
2. Rozwiń grupę ustawień zawierającą wartość.
3. Zmień pole lub przełącz przełącznik.
4. Kliknij **Zapisz wartości**.

Strona odrzuca zapis, gdy konfiguracja została zmieniona przez kogoś innego od czasu otwarcia strony. Odśwież stronę, ponownie sprawdź porównanie i wyślij jeszcze raz.

### Porównanie ustawień {/* #settings-comparison */}
| Sekcja | Działanie |
| --- | --- |
| Missing parameters | Wyświetla ustawienia obecne w konfiguracji domyślnej, ale nieobecne w twojej. Kliknij **Dodaj do conf.inc.php**, aby je wstawić. |
| No longer in the default file | Wyświetla ustawienia obecne tylko w twojej konfiguracji. Zaznacz wpisy i kliknij **Usuń zaznaczone**. |
| Values | Pokazuje wszystkie edytowalne ustawienia w zwijanych grupach. Kliknij **Zapisz wartości**, aby zapisać zmiany. |

### Grupy ustawień {/* #setting-groups */}
| Grupa | Typowe ustawienia |
| --- | --- |
| Database | Wartości połączenia z bazą danych. Chronione przed edycją. |
| Site | Nazwa witryny, domena i przełączniki na poziomie witryny. |
| Paths | Document root, przechowywanie plików, katalog szablonów i ścieżka przechowywania. |
| Content | Domyślne ustawienia treści i przełączniki obsługi treści. |
| URLs & aliases | Przepisywanie adresów URL, reguły aliasów i przekierowania. Zobacz [Ustawienia SEO](../seo-settings/01-seo-settings.md). |
| Language & charset | Język frontendu i zestaw znaków. |
| Images & media | Silnik grafiki, jakość, WebP, lazy loading i rozszerzenia multimediów. Zobacz [Przetwarzanie obrazów](../image-processing/01-image-processing.md). |
| Editor | Edytor WYSIWYG i opcje edytora. |
| Cache | Limit czasu pamięci podręcznej i starsze przełączniki pamięci podręcznej. Zobacz [Pamięć podręczna i wydajność](../cache-performance/01-cache-performance.md). |
| Security & sessions | Opcje sesji i zabezpieczeń. |
| Content defaults | Domyślne szablony i ustawienia treści. |
| Output & rendering | Tryb wyjścia i przełączniki renderowania. |
| Backend | Opcje wyświetlania i języka backendu. |
| Email | Transport poczty i adresy e-mail. |
| Backend dashboard support/contact | Dane wsparcia i kontaktu dla pulpitu backendu. |
| Other settings | Pozostałe ustawienia najwyższego poziomu. |
| White Label Branding | Klucz licencyjny i ustawienia marki. Zobacz [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Ustawień bazy danych, loginu administratora i chronionych kluczy nie można na tej stronie edytować, przełączać ani usuwać.
- Brakujący lub niezapisywalny katalog kopii zapasowych zatrzymuje zapis. Sprawdź komunikat nad stroną.
:::

:::note
- Pola tajne są puste przy wczytywaniu strony. Pozostaw pole tajne puste, aby zachować zapisaną wartość.
- Wybierz **Usuń licencję** i zapisz, aby usunąć zapisany klucz licencyjny whitelabel.
- Sekcja **Wyślij testowy e-mail** wysyła wiadomość testową za pomocą zapisanych ustawień poczty. Między wysyłkami testowymi obowiązuje krótkie oczekiwanie.
- **Opróżnij pamięć podręczną grafik** i **Skasuj usunięte pliki** przed uruchomieniem proszą o potwierdzenie.
:::

:::tip
Po zmianie ustawień obrazów opróżnij pamięć podręczną obrazów, aby wygenerowane obrazy zostały utworzone ponownie z nowymi wartościami.
:::

## Zobacz także {/* #see-also */}
- [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md)
- [Aktualizacje](../updates/01-updates.md)
- [Pamięć podręczna i wydajność](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
