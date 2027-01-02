---
title: "Statystyki"
description: "Przeglądaj raporty o statusie artykułów, pobraniach, subskrypcjach newslettera, dzienniku SEO, ankietach, wpisach księgi gości i logowaniach."
sidebar_position: 3
---

# Statystyki

Moduł Statistics raportuje dane, które inne części phpwcms już przechowują. Użyj go do sprawdzania statusu artykułów, ruchu pobrań, subskrypcji newslettera, polecających stron wyszukiwarek, głosów w ankietach, wpisów księgi gości i logowań do backendu. Moduł sam nie rejestruje statystyk.

![Przegląd modułu Statistics z zakładkami i liczbami statusów artykułów](/img/manual/pl/statistic/01-statistics.webp)

## Otwieranie raportu {/* #open-a-report */}
1. Otwórz **Moduły** w menu głównym i wybierz **Statystyki**.
2. Otwiera się zakładka **Przegląd**.
3. Wybierz zakładkę na górze strony.
4. Niektóre zakładki pojawiają się tylko wtedy, gdy istnieją pasujące dane. Zakładka **Użytkownicy** jest widoczna tylko dla administratorów.
5. W zakładkach **Pobierania** i **Dziennik SEO** użyj pola **Wyszukiwarka** i przycisku filtra do wyszukiwania.
6. Wybierz wartość na liście wierszy na stronę albo użyj pola strony i strzałek, aby przeglądać długie listy.

## Pola {/* #fields */}
| Pole | Przeznaczenie |
| --- | --- |
| Overview | Liczby statusów artykułów, aliasy obrazów, użyte części treści i wygasłe artykuły. |
| Downloads | Pliki z centrum plików z ruchem pobrań. Pokazuje nazwę pliku, rozpoczęte pobrania, ukończone pobrania i datę przesłania. |
| Newsletter | Subskrypcje newslettera z liczbami subskrybentów, liczbami aktywacji i dziennikiem zmian subskrybentów. |
| SEO Log | Każde trafienie z wyszukiwarki z datą, domeną, pozycją i terminem wyszukiwania oraz listę zapytań **Top 20**. |
| Polls | Części treści ankiety z liczbami uczestników. |
| Guestbook | Części treści księgi gości z liczbami wpisów. |
| User | Ostatnie 100 logowań do backendu z nazwą użytkownika i datą logowania. Tylko dla administratorów. |

## Zakładka Overview {/* #overview-tab */}
- Karta **Przegląd** pokazuje aktywne artykuły i liczby statusów artykułów: data rozpoczęcia jeszcze nieosiągnięta, data zakończenia osiągnięta, brakujący alias i brakujący opis.
- Kliknij **Uzupełnij brakujące aliasy lub opisy**, aby otworzyć stronę konserwacji brakujących aliasów i opisów.
- Karta **Aliasy obrazów** pokazuje obrazy w centrum plików i obrazy bez aliasu.
- Karta **Użyte części treści** liczy aktywne części treści według typu. Kliknij nazwę części treści, aby wyświetlić artykuły, które jej używają.
- Karta **Wygasłe artykuły** wyświetla artykuły, których data zakończenia minęła, oraz aktywne artykuły bez daty zakończenia. Kliknij wiersz lub przycisk ołówka, aby otworzyć artykuł.

## Zakładka Newsletter {/* #newsletter-tab */}
- Karta **Nowości** wyświetla listy subskrypcji z liczbami subskrybentów.
- Karta **Aktywacje** pokazuje aktywowanych i dezaktywowanych subskrybentów.
- Karta **Zmiany subskrybentów** wyświetla ostatnie zmiany subskrybentów. Legenda wyjaśnia numery działań: 1 = Re-subscribed, 2 = First time subscribed, 3 = Subscription confirmed, 4 = Unsubscribed.
- Kliknij przycisk kosza, aby usunąć wpis dziennika.
- Kliknij przycisk blokowania, aby dodać adres subskrybenta do czarnej listy.
- Kliknij przycisk statusu, aby przełączyć adres między zweryfikowanym i niezweryfikowanym.

:::note
- Zakładka **Pobierania** pojawia się tylko wtedy, gdy pliki mają ruch pobrań.
- Zakładka **Nowości** pojawia się tylko wtedy, gdy istnieją adresy newslettera.
- Zakładka **Ankiety** pojawia się tylko wtedy, gdy istnieją aktywne części treści ankiety.
- Zakładka **Księga gości** pojawia się tylko wtedy, gdy istnieją aktywne części treści księgi gości.
- Zakładka **Dziennik SEO** używa własnego filtra, niezależnego od modułu SEO Log.
- Listę **Pobierania** można sortować według nazwy pliku, rozpoczętych pobrań, ukończonych pobrań lub daty przesłania.
- Widoki raportów nie zmieniają danych treści. Działania w zakładce **Nowości** zmieniają dane adresów newslettera.
- Dostęp do modułu wynika z ustawień grupy modułów w edytorze grup użytkowników.
:::

## Zobacz także {/* #see-also */}
- [Dziennik SEO](02-seolog.md)
- [Kanał do artykułu](01-feedimport.md)
- [Ustawienia SEO](../seo-settings/01-seo-settings.md)
