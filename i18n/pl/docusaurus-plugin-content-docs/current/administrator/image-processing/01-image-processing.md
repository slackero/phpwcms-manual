---
title: Przetwarzanie obrazów
description: Konfiguruj silnik grafiki, jakość obrazów, wyjście WebP i rozszerzenia multimediów w phpwcms.
sidebar_position: 1
---

# Przetwarzanie obrazów

phpwcms generuje przeskalowane i przycięte obrazy na żądanie z przesłanych oryginałów. Silnik grafiki i jakość wyjścia są ustawieniami konfiguracji. Edytuj je w **System → Konfiguracja** w grupie **Obrazy i multimedia**.

![Grupa ustawień Images & media na stronie Configuration](/img/manual/pl/image-processing/01-images-media.webp)

## Ustawienia główne {/* #core-settings */}
Otwórz **System → Konfiguracja** i rozwiń **Obrazy i multimedia**:

| Ustawienie | Domyślne | Działanie |
| --- | --- | --- |
| `image_library` | `GD2` | Silnik grafiki. Wybierz z listy opcji. |
| `library_path` | puste | Katalog plików binarnych dla silników wiersza poleceń, takich jak ImageMagick, GraphicsMagick lub NetPBM. Nie jest potrzebny dla GD2 i Imagick. |
| `jpg_quality` | `85` | Jakość wyjścia JPEG od 25 do 100. |
| `webp_enable` | `1` | Dostarcza przeskalowane obrazy jako WebP, gdy przeglądarka to obsługuje. Plik oryginalny pozostaje niezmieniony. |
| `webp_quality` | `85` | Jakość wyjścia WebP. |
| `resize_animated_gif` | `true` | Zmienia rozmiar klatek animowanego GIF. Może to zwiększyć rozmiar plików. |
| `sharpen_level` | `1` | Wyostrzanie od 0 (wyłączone) do 5 (ekstra ostre). Dotyczy tylko ImageMagick, GraphicsMagick i Imagick. GD2 je ignoruje. |
| `imgext_disabled` | puste | Rozdzielana przecinkami lista typów obrazów wykluczonych z przetwarzania, na przykład `pdf,ps`. |
| `multimedia_ext` | lista | Rozdzielana przecinkami lista rozszerzeń plików, które przeglądarka plików traktuje jako wpisy multimedialne. |

Zmień wartości i kliknij **Zapisz wartości**.

## Silniki grafiki {/* #graphics-engines */}
| Silnik | Wymaganie | Uwagi |
| --- | --- | --- |
| `GD2` | Rozszerzenie PHP GD | Domyślny. Obsługuje JPG, GIF, PNG, WebP i AVIF, gdy GD obsługuje AVIF. Brak wyostrzania. Nie potrafi odczytać źródeł TIFF, PSD, PDF, EPS ani AI. |
| `Imagick` | Rozszerzenie PHP Imagick | Zalecany, gdy jest zainstalowany. Obsługuje wszystkie typowe formaty. |
| `ImageMagick` | Narzędzie wiersza poleceń ImageMagick | Ustaw `library_path` na katalog plików binarnych. |
| `GraphicsMagick` lub `GM` | Narzędzie wiersza poleceń GraphicsMagick | Ustaw `library_path` na katalog plików binarnych. |
| `NetPBM` | Narzędzia wiersza poleceń NetPBM | Ustaw `library_path` na katalog plików binarnych. |

Imagick ma najwyższy priorytet zalecenia, po nim ImageMagick, GraphicsMagick i GD2.

## Obsługa formatów źródłowych {/* #source-format-support */}
| Źródło | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Obsługiwane | Obsługiwane |
| TIFF, PSD, BMP, TGA, ICO i podobne | Nieobsługiwane | Konwertowane do JPG |
| EPS, PS, AI, PDF | Nieobsługiwane | Renderowane do PNG. Wymaga Ghostscript i polityki zezwalającej na odczyt. |

Dodaj rozszerzenie do `imgext_disabled`, gdy te typy źródeł nie mają być przetwarzane jako obrazy.

## Stosowanie nowych ustawień obrazów {/* #apply-new-image-settings */}
1. Otwórz **System → Konfiguracja** i zmień wartości w **Obrazy i multimedia**.
2. Kliknij **Zapisz wartości**.
3. Otwórz **System → Opróżnij pamięć podręczną grafik**.
4. Potwierdź okno dialogowe.

Opróżnienie usuwa tylko wygenerowane pliki przeskalowane i przycięte. Przesłane oryginały pozostają w przechowywaniu plików. Nowe rozmiary są generowane przy następnym żądaniu.

## Aliasy obrazów {/* #image-aliases */}
**Administracja → Alias obrazu** wyświetla pliki obrazów bez aliasu. Użyj go do generowania aliasów partiami na podstawie nazw plików, opcjonalnie z prefiksem. Aliasy pozostają edytowalne dla każdego pliku w centrum plików.

:::note
- Limit pamięci PHP wpływa na zmianę rozmiaru w GD2. Zwiększ go, gdy duże obrazy nie mogą zostać przetworzone.
- `imgext_disabled` jest listą rozszerzeń plików. Oddzielaj wartości przecinkami i nie dodawaj spacji.
- Silniki wiersza poleceń wymagają, aby skonfigurowana `library_path` wskazywała katalog zawierający pliki binarne.
:::

:::tip
- Jeśli kolory wyglądają źle w silnikach opartych na ImageMagick, spróbuj przełączyć przestrzeń barw obrazu na SRGB.
- Pamięć podręczna obrazów przechowuje jeden plik na każdą kombinację rozmiaru, przycięcia, jakości, wyostrzania i przestrzeni barw. Zmiana wartości nie aktualizuje istniejących plików w pamięci podręcznej, dopóki jej nie opróżnisz.
:::

## Zobacz także {/* #see-also */}
- [Przechowywanie plików](../file-storage/01-file-storage.md)
- [Pamięć podręczna i wydajność](../cache-performance/01-cache-performance.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
