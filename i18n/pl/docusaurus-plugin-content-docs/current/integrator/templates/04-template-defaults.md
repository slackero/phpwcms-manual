---
title: Wartości domyślne szablonów
description: Poznaj conf.template_default.inc.php, tablicę template_default, jej kolejność wczytywania i nadpisywania oraz tablicę settings ze znacznikami formularzy i własnymi grupami pól.
sidebar_position: 4
---

# Wartości domyślne szablonów

`$template_default` to tablica kontrolująca znaczniki, w które phpwcms otacza treść: nagłówki, odstępy, tabele obrazów, tabele nawigacji, okruszki nawigacji, formaty dat i ustawienia przełączające zachowanie formularzy lub części treści. Znajduje się w `include/config/conf.template_default.inc.php` i jest wypełniana z dostarczonego `include/config/dist.conf.template_default.inc.php`.

## Dwa pliki {/* #the-two-files */}
| Plik | Rola |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Dostarczany szablon. Dokumentuje każdy klucz i jego wartość domyślną. Nigdy go nie edytuj; aktualizacje go zastępują |
| `include/config/conf.template_default.inc.php` | Kopia instalacji tworzona przez kreator instalacji z dostarczonego szablonu. Przetrwa aktualizacje. Edytuj ją dla zmiany obejmującej całą witrynę |

Dostarczany plik zaczyna się od domyślnych ustawień prostej tabeli nawigacji i przechodzi przez znaczniki artykułów, obrazów, dat, aktualności, powiązanych artykułów i RSS, kończąc na `$template_default['settings']` i `$template_default['tracking']`.

:::tip
Zmień wartość w `conf.template_default.inc.php` tylko wtedy, gdy zmiana ma dotyczyć każdej strony witryny. Aktywny zestaw szablonów ładuje się po tym pliku i nadpisuje `classes`, `attributes`, `search_highlight` i `settings.form_field_markup` we własnym `template_default.php`. Gdy zestaw ustawia klucz, który chcesz zmienić, użyj zamiast tego szablonu layoutu lub pliku nadpisującego poziomu.
:::

## Kolejność wczytywania {/* #load-order */}
phpwcms buduje `$template_default` w tej kolejności; późniejsze pliki nadpisują wcześniejsze wartości:

1. Twój `conf.template_default.inc.php` (wypełniany z `dist.conf.template_default.inc.php`). Gdy brakuje tego pliku, phpwcms używa dostarczonego `dist.conf.template_default.inc.php`.
2. Klasy i atrybuty rdzenia z `$phpwcms['default_template_classes']` i `$phpwcms['default_template_attributes']`, scalone z dowolnymi `$template_default['classes']` i `$template_default['attributes']`, które zdefiniujesz. `data-gallery` domyślnie ma wartość `gallery`.
3. Aktywny zestaw szablonów: `template/sets/<slug>/template_default.php`, a następnie `template/sets/<slug>/custom/template_default.php`, gdy istnieje.
4. Plik **Ustawienia** wybrany w szablonie layoutu: `template/inc_settings/template_default/<file>`, z powrotem do pliku ustawień zestawu.
5. Plik **Ustawienia** wybrany na poziomie struktury, rozwiązywany w ten sam sposób.

Źródła: `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

Listy rozwijane **Ustawienia** szablonu layoutu i poziomu struktury listują tylko pliki `.php` z `template/inc_settings/template_default/`; plik nadpisujący musi mieć rozszerzenie `.php`, aby pojawić się na liście. Zapisana wartość to sama nazwa pliku; phpwcms usuwa ukośniki z wartości przed jej rozwiązaniem. Plik, którego nie znaleziono, jest po cichu pomijany.

:::warning
Plik nadpisujący to zwykły PHP dołączany w czasie renderowania. Może zmienić dowolny klucz `$template_default`, w tym klucze, na których opiera się inny szablon. Skupiaj pliki nadpisujące na kluczach potrzebnych przez layout lub poziom.
:::

## Klucze najwyższego poziomu {/* #top-level-keys */}
| Klucz | Kontroluje |
| --- | --- |
| `nav_row` | Prosta nawigacja tekstowa: znaczniki przed, po i pomiędzy, opakowania linków aktywnych i po najechaniu |
| `nav_table_simple_struct` | Prosta nawigacja tabelaryczna: szerokość, obramowanie, wypełnienie i odstępy komórek |
| `nav_table_struct` | Pełna nawigacja tabelaryczna: znaczniki tabeli, komórek, wierszy, po najechaniu i aktywne, obrazy odstępów, nadpisania `array_struct` dla poziomu |
| `top_*` | Lista aktualności na górze: opakowanie wpisu, nagłówek, podnagłówek, tekst i znaczniki czytaj więcej, odstępy, `top_count` |
| `list_*` | Wpisy listy na poziomach struktury: obraz początkowy, znaczniki nagłówka |
| `article` | Renderowanie artykułu: opakowania tytułu, podtytułu i podsumowania, odstępy, nagłówek i podnagłówek treści, klasy tekstu i kodu, znaki linków i punktów, link do góry, komórki plików i formularzy, znaczniki tabel obrazów i list obrazów oraz domyślne rozmiary |
| `article_order` | Domyślna kolejność artykułów na poziomie: `0` ręcznie, `2` data utworzenia, `4` data rozpoczęcia, plus `1` dla porządku malejącego |
| `article_paginate_navi`, `article_paginate_show` | Znaczniki paginacji artykułów i miejsce jej wyświetlania (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` renderuje kotwicę `jumpID` artykułu |
| `breadcrumb_*` | Znaczniki odstępu, aktywne i niebędące linkami dla okruszków nawigacji |
| `date`, `time` | Domyślne ciągi języka i formatu: `date` dla dat długich, średnich, krótkich i artykułu, `time` dla godzin długich i krótkich |
| `imagegallery_default_*` | Liczba kolumn, szerokość, wysokość i odstępy dla galerii obrazów |
| `news` | Opakowania listy aktualności, znaczniki linków, ustawienia skracania tytułu, format i język daty, pole sortowania (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Znaczniki powiązanych artykułów i ikona RSS |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Symbole zastępcze odstępów między sekcjami strony |
| `body` | Wartości `id` i `class` dla tagu `<body>`; przydatne w plikach nadpisujących |
| `search_highlight` | Znaczniki prefiksu i sufiksu wokół dopasowań wyszukiwania; domyślnie `<mark class="highlight">` i `</mark>` |
| `classes`, `attributes` | Nazwy klas i atrybuty scalane z domyślnymi wartościami rdzenia |
| `settings` | Przełączniki zachowania i własne grupy pól, zobacz poniżej |

Dostarczany `dist.conf.template_default.inc.php` komentuje każdy klucz w miejscu. Przeczytaj ten plik, aby poznać dokładną wartość domyślną klucza.

## Tablica ustawień {/* #the-settings-array */}
`$template_default['settings']` zawiera przełączniki i powtarzalne definicje, które nie pasują do kluczy znaczników. Każdy klucz jest opcjonalny; dostarczany plik zawiera domyślne wartości pokazane tutaj.

### `force_article_list_mode` {/* #force_article_list_mode */}
Domyślnie `0`. Gdy poziom struktury zawiera dokładnie jeden artykuł, phpwcms przełącza się w tryb szczegółów artykułu i pokazuje artykuł bezpośrednio. Ustaw wartość `1`, aby w tym przypadku zachować widok listy (`content.func.inc.php:710`).

### `form_field_markup` {/* #form_field_markup */}
Domyślnie pusta tablica. Ustawia domyślne znaczniki dla pól formularza we wszystkich częściach treści formularzy. Klucze to typy elementów formularza oraz klucze opakowań pól (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`):

| Klucz | Znaczniki |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Opakowanie i atrybuty dla pól wyboru i przycisków opcji używających znaczników Bootstrap (wartości układu formularza B3/B4/B5) |
| `checkbox`, `radio` | To samo dla wszystkich innych znaczników |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | Domyślne `class` i `attributes` |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | Domyślna `class` dla etykiety pola, opakowania pola, opakowań komunikatów błędu i sukcesu oraz opakowania grupy pól; domyślne wartości rdzenia to `form-label`, `form-field`, `form-error`, `form-success` i pusta |
| `form` | Domyślna `class` dla elementu formularza |

Podklucze pól wyboru i przycisków opcji: `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (wartość logiczna; `true` pozwala opakowaniu inline zastąpić normalne opakowanie zamiast je dodawać), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` i `label_position` (`wrap` umieszcza pole wewnątrz etykiety, `after` umieszcza etykietę po polu). Wartości `*_attributes` są wstawiane dosłownie, więc muszą pochodzić wyłącznie z konfiguracji szablonu. Klasa ustawiona na pojedynczym polu formularza zawsze ma pierwszeństwo przed wartością domyślną tutaj.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player` {/* #html5_player */}
Domyślnie zawiera wstępnie ustawione rozmiary dla części treści **Flashplayer** (odtwarzacz HTML5): `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` plus cztery ustawienia wstępne 21:9 (`640x267`, `854x356`, `1280x533`, `1920x800`). Każdy wpis mapuje klucz `widthxheight` na etykietę pokazywaną w edytorze. Dodawaj lub usuwaj wpisy w `html5_player` → `sizes`, aby zmienić listę w selektorze rozmiaru części treści. Gdy `sizes` jest puste, phpwcms wraca do wbudowanej listy, która nadal zawiera przestarzałe rozmiary.

### Własne grupy pól {/* #custom-field-groups */}
Pięć kluczy rejestruje dodatkowe pola formularza dla typów części treści. Współdzielą składnię definicji pól z Własnymi częściami treści:

| Klucz | Część treści | Prefiks tagu |
| --- | --- | --- |
| `tabs_custom_fields` | Zakładki | `TAB_` |
| `imagespecial_custom_fields` | Obrazy specjalne | `IMGSPCL_` |
| `wysiwyg_custom_fields` | WYSIWYG HTML | `WYSIWYG_` |
| `customctp_custom_fields` | Własny CP, starsze grupy pól oparte na plikach | `CUSTCTP_` |
| `imgdiv_custom_fields` | Obrazy `<div>` | `IMGDIV_` |

Każdy klucz zawiera mapę nazw grup na definicje grup:

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Zasady grup i pól:

- `legend` to etykieta grupy pokazywana w formularzu części treści; `template` wiąże grupę z nazwą szablonu części treści, a `default` to grupa aktywna, gdy część treści używa domyślnego szablonu (żaden szablon nie jest wybrany).
- `fields` używa składni definicji pól Własnych części treści, ale starsze renderery obsługują mniej typów. Zakładki na przykład akceptują `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` i `file`; każdy inny typ wraca do `str` (`cnt32.inc.php:122`). Obsługiwane opcje to `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (wstępnie wybiera wartości opcji, przycisków opcji i pól wyboru), `class` i `hr` (separator). Przed użyciem typu spoza tej listy sprawdź szablon formularza części treści.
- Dla `select` i `option` zdefiniuj `values` jako tablicę `key => label`. Wybrany klucz renderuje się w `{TAB_OPTIONNAME}`, a każda opcja ma pasujący blok `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]`.
- Tagi pól używają prefiksu części treści, na przykład `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` dla pola o nazwie `string1` w grupie zakładek. Skomentowane przykłady w `dist.conf.template_default.inc.php` pokazują tagi dla każdej części treści.

:::note
Własne części treści utworzone w **Wygląd → Custom Content Parts** nie potrzebują już `customctp_custom_fields`. Klucz pozostaje dla instalacji, które nadal używają grup pól opartych na plikach; `customctp_custom_fields` jest wartością zapasową, gdy własny CP nie ma pasującego wiersza definicji.
:::

### `tracking` {/* #tracking */}
Zawiera wzorce dla kodów śledzenia Google Analytics, Google Tag Manager i Matomo. Dostarczany plik pozostawia każdy wzorzec zakomentowany i ostrzega przed ich nadpisywaniem. Skonfiguruj śledzenie przez zakładkę **Tracking & Cookie Consent** szablonu layoutu. Zobacz [Edytor szablonów](../template-editor/01-template-editor.md).

## Praktyczne przykłady {/* #practical-examples */}
Zmień klasę body tylko dla jednego szablonu layoutu: utwórz `template/inc_settings/template_default/theme-dark.php`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Następnie wpisz `theme-dark.php` w polu **Ustawienia** szablonu layoutu. Tylko strony używające tego szablonu otrzymają klasę.

Zmień domyślny rozmiar obrazu dla każdej strony w `include/config/conf.template_default.inc.php` (zestawy szablonów nie nadpisują domyślnych ustawień obrazu `article`):

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Zachowaj kopię `conf.template_default.inc.php` z kopiami zapasowymi szablonów. Po aktualizacji pozostaje nietknięty, ale przywrócenie witryny wymaga tego pliku.
:::

## Zobacz też {/* #see-also */}
- [System szablonów](01-template-system.md)
- [Layout strony](02-layout-templates.md)
- [Zestawy szablonów](03-template-sets.md)
- [Edytor szablonów](../template-editor/01-template-editor.md)
- [Konfiguracja i środowisko](../../getting-started/07-configuration.md)
- [Tworzenie i projektowanie własnych części treści](../../administrator/custom-content-parts/01-build-and-design.md)
