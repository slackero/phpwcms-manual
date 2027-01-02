---
title: "Porady i triki"
description: "Praktyczne przepisy, pułapki i rozwiązywanie problemów zebrane przez społeczność phpwcms i zaktualizowane dla phpwcms 2.x."
sidebar_position: 0
---

# Porady i triki

Ta sekcja zbiera praktyczne przepisy, które wykraczają poza strony referencyjne. Materiał pochodzi z dawnego wiki społeczności phpwcms, przywróconej witryny dokumentacji i powtarzających się odpowiedzi na forum pomocy, przepisanych i sprawdzonych pod kątem phpwcms 2.x.

:::note[O tej sekcji]

Starszy materiał społeczności był pisany dla phpwcms 1.x: ścieżki takie jak `content/tmp` lub `include/inc_conf`, skrypty MooTools i wbudowany PHP są przestarzałe. Wszystko tutaj używa układu plików 2.x, TinyMCE 8, zestawów szablonów i prywatnego katalogu przechowywania. [Tabela migracji](migrating-from-1x.md) mapuje stare lokalizacje i funkcje na ich obecne odpowiedniki.

:::

## Znajdź właściwą stronę {/* #find-the-right-page */}
| Strona | Dla kogo | Typowe pytania |
| --- | --- | --- |
| [Porady dla redaktorów](editor-tips.md) | Redaktorzy | Bezpośrednie linki do części treści, paginacja i grupowanie treści, obrazy z centrum plików, formularze, treść wielojęzyczna |
| [Porady dla administratorów](administrator-tips.md) | Administratorzy | Zablokowane konta, przekierowania i strony 404, buforowanie, poczta i SMTP, konserwacja obrazów, robots i mapa witryny |
| [Porady dla integratorów](integrator-tips.md) | Integratorzy i twórcy szablonów | Warunkowe sekcje layoutu, sekcje szablonów oparte na plikach, wpisy head, kontrola metadanych, własne tagi, nawigacja i języki |
| [Przepisy skryptów frontendu](frontend-scripts.md) | Integratorzy | Używanie dostarczonych skryptów w `disabled/`, pisanie własnych tagów i wyzwalaczy części treści |
| [Rozwiązywanie problemów](troubleshooting.md) | Wszyscy | Puste strony, błędy "headers already sent", błędy pamięci, problemy z aktualizacją, brakujące obrazy, pętle logowania |
| [Przejście z phpwcms 1.x](migrating-from-1x.md) | Aktualizujący | Stare ścieżki i funkcje zmapowane na 2.x, przestarzałe tagi, wbudowany PHP, zmiany w edytorze |

## Jak zorganizowane są porady {/* #how-the-tips-are-organized */}
- Każdy przepis wskazuje miejsce w backendzie lub plik, którego dotyczy.
- Fragmenty kodu są kompletne dla phpwcms 2.x: PHP 8.5, zabezpieczenie `PHPWCMS_ROOT` i escapowanie danych wyjściowych.
- Gdy strona referencyjna szczegółowo wyjaśnia już jakiś mechanizm, porada linkuje do niej zamiast go powtarzać.

## Następne kroki {/* #next-steps */}
- [Porady dla redaktorów](editor-tips.md)
- [Porady dla administratorów](administrator-tips.md)
- [Porady dla integratorów](integrator-tips.md)
- [Rozwiązywanie problemów](troubleshooting.md)
