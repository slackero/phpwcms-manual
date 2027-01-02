---
title: Przejście z phpwcms 1.x
description: "Zmapuj stare ścieżki, tagi i funkcje phpwcms 1.x na phpwcms 2.x: lokalizacje plików, przestarzałe tagi zastępcze, wbudowany PHP, zmiany w edytorze i moduły."
sidebar_position: 6
---

# Przejście z phpwcms 1.x

Większość starych porad społeczności, stron wiki i odpowiedzi na forum dotyczy phpwcms 1.x. Zanim wykonasz którąkolwiek z nich, sprawdź tę stronę: ścieżki się przeniosły, niektóre tagi zastępcze są przestarzałe, a wbudowany PHP jest domyślnie wyłączony. Ta strona mapuje stary świat na phpwcms 2.x.

## Stara ścieżka, nowa ścieżka {/* #old-path-new-path */}
| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` dla istniejących layoutów; nowe layouty używają zestawu szablonów |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` i `content/images/` dla miniatur | `content/images/` dla wygenerowanych obrazów; `filearchive/` dla przesłanych plików |
| `content/tmp/`, `content/log/`, `content/cache/` | Prywatny katalog przechowywania: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Prywatny katalog przechowywania: `storage_path/form/` |
| adresy URL `image_resized.php` | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (starsze adresy URL są przepisywane na wyjściu) |
| własne skrypty w `config/phpwcms/` | Trzymaj skrypty w `template/inc_script/`; w `include/config/` nie należy nic umieszczać poza plikami konfiguracji |

Wskazówki migracji w repozytorium obejmują aktualizację bazy danych i plików: [Aktualizacje](../administrator/updates/01-updates.md).

## Tagi zastępcze i wbudowany PHP {/* #replacement-tags-and-inline-php */}
- **Przestarzałe tagi nawigacji i obrazów** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — renderują się tylko wtedy, gdy włączone jest `enable_deprecated`. Nie włączaj tego w produkcji. Zastąp je `{NAV_LIST_UL}`, szablonami części treści i częściami treści obrazów. Zobacz [Tagi zastępcze](../integrator/replacement-tags/01-overview.md).
- **Stare skrypty pomocnicze**, takie jak `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` i `[downloadx…]`, to skrypty użytkowników z wiki. Ich funkcje są wbudowane: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` i `[download=ID]`.
- **Wbudowany PHP w treści** — `[PHP]…[/PHP]`, `{PHP:file}` i `{PHPVAR:…}` są domyślnie wyłączone. Działają tylko wtedy, gdy w `conf.inc.php` są ustawione jednocześnie `allow_cntPHP_rt = 1` i `enable_inline_php = true`. `enable_inline_php` przyznaje pełne wykonywanie PHP każdemu, kto może edytować treść; nigdy nie włączaj go w witrynie z wieloma redaktorami. Zamiast tego użyj szablonu części treści lub skryptu frontendu.
- **Dołączanie zewnętrzne** — `{URL:…}` wymaga `enable_url_rptag = true`. Zdalne dołączanie przez `{PHP:…}` wymaga `allow_remote_URL = 1`. Oba są domyślnie wyłączone.
- **Tagi dat** — `{DATEX_…}` był skryptem użytkownika. Użyj wbudowanych `{DATE:<format>}` i `{NOW:<format>}`.
- **Edycja CSS szablonu w backendzie** — edytor CSS w backendzie został usunięty. Edytuj pliki CSS w `template/inc_css/` lub w aktywnym zestawie szablonów i wybierz je w szablonie layoutu.

## Zmiany w edytorze {/* #editor-changes */}
- Domyślnym edytorem WYSIWYG jest **TinyMCE 8**. CKEditor 4 pozostaje dostępny jako starszy edytor w profilu użytkownika. FCKeditor został usunięty; stare porady dotyczące konfiguracji FCK nie mają zastosowania.
- Przeglądarka plików i obrazów edytora otwiera centrum plików phpwcms przez `filebrowser.php` i `articlebrowser.php`. Starsza nazwa ustawienia `FCK_FileBrowser` nadal to kontroluje.
- Końcowe puste akapity i podziały wiersza z edytora są usuwane przy zapisie za pomocą `wysiwyg_strip_trailing`.
- Stary Email form generator jest przestarzały. Użyj bieżącej [części treści Formularz](../editor/content-parts/25-form.md).

## Klucze konfiguracji, które się zmieniły {/* #configuration-keys-that-changed */}
| Stary klucz | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) i `library_path` |
| `compress_page` | Usunięty; kompresja serwera WWW obsługuje gzip i Brotli |
| `gt_mod` i moduł Graphical Text | Usunięte; `{GT:…}` już nie istnieje |
| `phpmyadmin` | Usunięty; użyj narzędzia bazy danych od dostawcy hostingu |
| `cache_enabled`, `cache_timeout`, tabela `phpwcms_cache` | Brak tabeli bufora stron. `cache_timeout` wysyła tylko nagłówki buforowania HTTP. Zobacz [Pamięć podręczna i wydajność](../administrator/cache-performance/01-cache-performance.md) |
| Samo `allow_cntPHP_rt` dla wbudowanego PHP | Wymaga też `enable_inline_php = true`; niezalecane |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Pozostaw `site` puste dla automatycznego wykrywania; ustaw `trusted_hosts` dla kilku domen |
| Ręczna edycja `conf.indexpage.inc.php` | Edytuj poziom Home w backendzie; plik jest kopią |
| `enable_deprecated = true` do przywracania funkcji | Nie włączaj; migruj na bieżące tagi |

## Moduły i dodatki {/* #modules-and-add-ons */}
Moduły społeczności i dodatki z wiki z ery 1.x nie są zgodne z 2.x. Dostarczone moduły — sklep, kalendarz, newsletter, reklamy, książka adresowa, słownik, dziennik SEO, statystyki i import kanałów — są konfigurowane w backendzie w sekcji **Modules**; zobacz [Moduły administratora](../administrator/modules/index.md).

## Przykłady skryptów frontendu {/* #frontend-script-examples */}
Stare fragmenty z wiki i forum, które wrzucały plik do `include/inc_script/frontend_init/` lub `frontend_render/`, nadal opisują właściwy pomysł. W 2.x:

- Foldery to `template/inc_script/frontend_init/` i `template/inc_script/frontend_render/`.
- Wiele dawniej popularnych fragmentów jest teraz dostarczanych jako gotowe przykłady w podfolderach `disabled/`. Sprawdź [Przepisy skryptów frontendu](frontend-scripts.md) przed przeniesieniem kodu.
- MooTools i `initMootools()` już nie istnieją; zestawy szablonów przynoszą własny JavaScript frameworka lub natywne elementy `<details>`.

## Wymagania PHP {/* #php-requirements */}
Każda linia phpwcms celuje w jedno pokolenie PHP:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (bieżący rozwój) | 8.5 lub nowszy |
| 1.12.x (stabilna) | 8.2 lub nowszy |
| 1.9.x (starsza) | 7.4 lub nowszy |

Serwer ze starszym PHP nie może uruchomić 2.x. Najpierw zaktualizuj PHP lub pozostań na pasującej linii. Historyczne porady 1.x dotyczące błędów aktualizacji PHP 5.5 lub 5.6 nie mają już zastosowania.

## Czego się nauczyłeś {/* #what-you-learned */}
- Dokąd przeniosły się pliki, konfiguracja i wartości domyślne szablonów z 1.x.
- Które stare tagi zastępcze i skrypty pomocnicze są zastąpione wbudowanymi funkcjami.
- Dlaczego wbudowany PHP i tryb przestarzałych funkcji powinny pozostać wyłączone.
- Które zmiany edytora i modułów mają znaczenie przy migracji treści.

## Następne kroki {/* #next-steps */}
- [Rozwiązywanie problemów](troubleshooting.md)
- [Aktualizacje](../administrator/updates/01-updates.md)
- [Konfiguracja i środowisko](../getting-started/07-configuration.md)
