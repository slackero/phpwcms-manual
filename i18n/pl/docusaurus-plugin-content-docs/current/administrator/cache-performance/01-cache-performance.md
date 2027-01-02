---
title: Pamięć podręczna i wydajność
description: Zrozum, jak phpwcms dostarcza strony, co kontrolują ustawienia pamięci podręcznej i które działania konserwacyjne czyszczą dane z pamięci podręcznej.
sidebar_position: 1
---

# Pamięć podręczna i wydajność

phpwcms 2.x renderuje każdą stronę na żądanie. W bazie danych nie ma tabeli pełnej pamięci podręcznej stron ani tabeli `phpwcms_cache`. Ustawienia pamięci podręcznej w **System → Konfiguracja** sterują nagłówkami HTTP i limitami czasu, a nie przechowywanymi kopiami stron.

![Grupa ustawień Cache na stronie Configuration](/img/manual/pl/cache-performance/01-cache.webp)

## Ustawienia pamięci podręcznej {/* #cache-settings */}
Otwórz **System → Konfiguracja** i rozwiń **Pamięć podręczna**:

| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `cache_enabled` | `0` | Starszy przełącznik zachowany dla zgodności konfiguracji. Nie włącza buforowania stron w 2.x. |
| `cache_timeout` | `0` | Gdy ustawiona jest wartość w sekundach, strony wysyłają nagłówki pamięci podręcznej HTTP z maksymalnym wiekiem równym tej wartości. `0` wyłącza te nagłówki. |

Gdy `cache_timeout` jest ustawione, frontend wysyła przy każdej stronie nagłówki `Expires`, `Last-Modified`, `Cache-Control` i `Pragma`. Wartość `0` nie wysyła żadnego z nich.

Kompresją wyjścia nie zajmuje się phpwcms. Kompresję gzip lub Brotli obsługuje serwer WWW.

## Pamięci podręczne danych {/* #data-caches */}
| Pamięć podręczna | Lokalizacja | Czyszczenie lub ponowne budowanie |
| --- | --- | --- |
| Pamięć podręczna obrazów | Wygenerowane pliki w katalogu pamięci podręcznej obrazów | **System → Opróżnij pamięć podręczną grafik**. Nowe rozmiary są generowane przy następnym żądaniu. |
| Pamięć podręczna metadanych struktury | Wartości systemowe bazy danych | Odbudowywana automatycznie podczas renderowania strony. Nie jest wymagane żadne działanie ręczne. |
| Pamięć podręczna mapy witryny | Plik mapy witryny w prywatnym folderze pamięci podręcznej | Odbudowywana po 12 godzinach lub natychmiast po usunięciu pliku. |
| Pamięć podręczna konwersji obrazów | Pliki w katalogu pamięci podręcznej obrazów | Czyszczona razem z pamięcią podręczną obrazów. |

## Działania konserwacyjne {/* #maintenance-actions */}
**System → Opróżnij pamięć podręczną grafik** prosi o potwierdzenie i usuwa każdy wygenerowany plik JPG, PNG, GIF, SVG i WebP w katalogu pamięci podręcznej obrazów. Raportuje liczbę usuniętych plików. Pliki źródłowe w przechowywaniu plików pozostają nietknięte.

**System → Skasuj usunięte pliki** prosi o potwierdzenie i przetwarza pliki oznaczone jako usunięte. Zależnie od ustawienia `trash_delete_files` każdy plik jest usuwany albo przenoszony do folderu usuwania w przechowywaniu plików. Opróżnij folder usuwania ręcznie.

## Lazy loading {/* #lazy-loading */}
Ustawienie `lazy_loading` w grupie **Obrazy i multimedia** kontroluje sposób ładowania obrazów i ramek iframe:

| Wartość | Działanie |
| --- | --- |
| `lazy` | Ładuje obrazy, gdy pojawią się w oknie widoku. To domyślna i zalecana wartość. |
| `eager` | Ładuje obrazy od razu. |
| `auto` | Pozostawia decyzję przeglądarce. |

Szablony umieszczają wartość lazy loading za pomocą tagu zastępczego w znaczniku obrazu.

## Przełączniki wydajności {/* #performance-switches */}
| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `version_check` | `1` | Sprawdza online nowe wydania phpwcms. Ustaw `0` na serwerach bez dostępu do internetu. |
| `gd_memcheck_off` | `0` | Ustaw `1`, aby pominąć wstępne sprawdzanie pamięci PHP przed zmianą rozmiaru obrazów w GD. |
| `render_clean_html` | `0` | Przełącznik zgodności dla obsługi komentarzy HTML. |

## Przełączniki debugowania {/* #debug-switches */}
| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `db_errorlog` | `false` | Rejestruje zapytania do bazy danych i błędy. Włączaj tylko przy diagnozowaniu problemu. |
| `log_404error` | `false` | Rejestruje trafienia 404 dla edytora przekierowań. |
| `disable_generator` | `false` | Usuwa znacznik meta generator i nagłówek odpowiedzi z wersją. |
| `disable_processed_in` | `false` | Usuwa nagłówek odpowiedzi z czasem przetwarzania strony. |

Po diagnozie wyłącz przełączniki debugowania. Tryb whitelabel usuwa nagłówki generatora i czasu przetwarzania niezależnie od tych ustawień.

:::tip
- Po zmianie ustawień obrazów opróżnij pamięć podręczną obrazów. W przeciwnym razie stare rozmiary nadal zwracają poprzednie wymiary i jakość.
- Katalog pamięci podręcznej obrazów rośnie z każdą kombinacją rozmiaru, przycięcia, jakości i wyostrzania. Opróżnij go po dużych zmianach treści.
:::

:::note
- Obszary logowania frontendu rozpoczynają sesje przy każdym żądaniu. Trzymaj inicjalizację sesji frontendu wyłączoną, gdy nie jest używane logowanie frontendu. Agenci użytkowników botów nigdy nie rozpoczynają sesji.
- Usunięcie pliku pamięci podręcznej mapy witryny wymusza utworzenie świeżej mapy po opublikowaniu treści.
:::

## Zobacz także {/* #see-also */}
- [Przetwarzanie obrazów](../image-processing/01-image-processing.md)
- [Przechowywanie plików](../file-storage/01-file-storage.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
