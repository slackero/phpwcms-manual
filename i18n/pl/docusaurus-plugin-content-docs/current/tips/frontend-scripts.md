---
title: Przepisy skryptów frontendu
description: "Używaj skryptów frontendu dostarczonych z phpwcms 2.x: aktywuj gotowe przykłady, pisz własne tagi zastępcze i wyzwalacze części treści."
sidebar_position: 4
---

# Przepisy skryptów frontendu

phpwcms 2.x dostarcza zestaw gotowych skryptów frontendu w folderach `disabled/` katalogów hooków. Wiele funkcji, które w phpwcms 1.x wymagały dodatków społeczności, teraz jest odległych o przeniesienie jednego pliku. Ta strona wymienia dostarczone skrypty, pokazuje jak je aktywować i jak napisać własne.

## Co zrobisz {/* #what-you-will-do */}
- Aktywuj dostarczony skrypt, przenosząc go z `disabled/`.
- Wybierz odpowiedni przykład do zadania.
- Napisz własny skrypt renderowania z własnym tagiem zastępczym lub wyzwalaczem części treści.

## Jak ładują się skrypty frontendu {/* #how-frontend-scripts-load */}
Mechanizm jest opisany na stronie [Skrypty frontendu](../integrator/frontend-scripts/01-frontend-scripts.md). W skrócie:

- `template/inc_script/frontend_init/` uruchamia się przed renderowaniem artykułu. Używaj go do przekierowań, języka i kontekstu.
- `template/inc_script/frontend_render/` uruchamia się na gotowym znaczniku strony w `$content['all']`. Używaj go do zamian i dodawania znaczników.
- Ładowane są tylko pliki `.php` bezpośrednio w katalogu, w kolejności alfabetycznej. Podkatalogi takie jak `disabled/` są ignorowane.
- Przełączniki `allow_ext_init` i `allow_ext_render` w `include/config/conf.inc.php` są domyślnie włączone.

Aby aktywować przykład, przenieś plik o jeden poziom wyżej:

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Każdy skrypt uruchamia się przy każdym żądaniu frontendu. Dwa skrypty, które zastępują ten sam tag lub przepisują `$content['all']`, mogą ze sobą kolidować. Aktywuj tylko to, czego potrzebujesz, i sprawdzaj stronę po każdym nowym skrypcie.
:::

## Dostarczone skrypty inicjujące {/* #shipped-init-scripts */}
Wszystkie przykłady znajdują się w `template/inc_script/frontend_init/disabled/`.

| Skrypt | Co robi |
| --- | --- |
| `lang_redirect.php` | Mapuje domeny na drzewa językowe i przekierowuje z 301; opcjonalne wykrywanie języka przeglądarki. Edytuj tablicę `$_DOMAIN_REDIRECT` na górze. |
| `domaincheck.php` | Przekierowuje żądania, których host nie pasuje do domeny poziomu, na prawidłową domenę. |
| `lang.init.php` | Definiuje mapę poziomów na języki `$phpwcms['id_lang']` i ustawia język frontendu na podstawie bieżącego drzewa. |
| `inject_body_id.php` | Ustawia ID struktury pierwszego poziomu jako `<body id>`, wygodne dla CSS poszczególnych sekcji. |
| `trigger_test.php` | Przykładowy wyzwalacz części treści, który zastępuje `{CPDATE}` datą utworzenia części treści. |
| `felogin.init.php` | Część inicjująca opcjonalnego zestawu skryptów logowania frontendu; zobacz `template/inc_script/felogin/README.txt`. |

## Dostarczone skrypty renderowania {/* #shipped-render-scripts */}
Wszystkie przykłady znajdują się w `template/inc_script/frontend_render/disabled/`.

| Skrypt | Co robi |
| --- | --- |
| `h3_menu.php` | Zastępuje `{H3_MENU}` menu stopki lub paska bocznego: każdy poziom najwyższy jako `<h3>` plus jego podmenu. |
| `customPageTitle.php` | Składa tytuł strony z nazwy poziomu, tytułu layoutu i tytułu artykułu. Edytuj kolejność i separatory w tablicy na górze. |
| `keywords.php` | Przykład dla `set_meta()`: rozszerza słowa kluczowe i ustawia opis oraz tagi robots i http-equiv. |
| `email_subject.php` | Zastępuje wartość ukrytego pola formularza `[%GLOBAL_FORM_SUBJECT%]` tekstem `web form: <page title>`. |
| `makeEmailSpamSave.php` | Zaciemnia adresy e-mail i linki `mailto:` na gotowej stronie. |
| `logged_in.php` | Przykład warunkowej treści `[LOGGED_IN]…[/LOGGED_IN]` przez `render_cnt_template()`. |
| `switchCSS.php` | Przełącznik arkuszy stylów oparty na plikach cookie: `?switchCSS=<name>` wybiera `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Przełącznik rozmiaru czcionki oparty na plikach cookie dla szablonów, które udostępniają pasujące linki. |
| `breadcrumb.php` | Alternatywny okruszek `{BREADCRUMB_ARTICLE}`, który zawiera tytuł artykułu. |
| `list_form_entries.php` | Renderuje zapisane wpisy formularza w `{FORM_RESULT_LISTING}` przy użyciu własnych znaczników nagłówka, wpisu i stopki. Ustaw `FORM_ID` i `FIELDS`. |
| `fe_user.php` | Pomocnik rejestracji i zarządzania użytkownikami frontendu (używa `feuser_regkey`). |
| `grouped-accordion.php` | Akordeon w czystym JavaScript dla grup części treści. |
| `gallery.php` | Klasa galerii obrazów oparta na folderach `phpwcmsImageGallery`. |
| `calendar.php` | Zastępuje `{CALENDAR}` dynamicznym kalendarzem zbudowanym z `template/calendar/calendar.ini`. |
| `vgwort.php` | Piksel zliczający dla VG Wort: odczytuje `VGW:<code>` ze słów kluczowych artykułu i zastępuje `{VGWort}`. |
| `memory_usage.php` | Dołącza do strony zużycie pamięci PHP; tylko do debugowania. |
| `menuStructure.php` | Zrzuca `$LEVEL_ID` i struktury za pomocą `dumpVar()`; tylko do debugowania. |
| `felogin.render.php` | Część renderująca opcjonalnego zestawu skryptów logowania frontendu. |
| `lang.render.php`, `lang_replace.php` | Tagi przełączania języka `{SWITCH_LANG}`, `{LANG}` i filtrowanie bloków `[en]…[/en]`. Zobacz komentarze w plikach i [Języki](../editor/languages/01-languages.md). |

:::note
`email_subject.php` działa z bieżącą częścią treści Formularz: dodaj ukryte pole o wartości `[%GLOBAL_FORM_SUBJECT%]`, a następnie użyj tego pola jako tematu wiadomości lub jego części.
:::

## Pisanie własnego skryptu renderowania {/* #write-your-own-render-script */}
Zacznij od tego samego wzorca, którego używa każdy dostarczony skrypt:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Zasady praktyczne:

- Nigdy nie wypisuj ani nie używaj `echo` bezpośrednio. Dane wyjściowe przed renderowaniem szablonu psują przekierowania i pliki cookie (`headers already sent`).
- Escapuj dynamiczne wartości za pomocą `html_specialchars()`, gdy budujesz znaczniki.
- Chroń kosztowną pracę za pomocą `str_contains()`, aby strony bez placeholdera nic nie kosztowały.
- Ogranicz zapytania do bazy danych; `_dbQuery()` jest dostępne, gdy potrzebujesz danych.
- Usuń plik lub zmień jego nazwę na `*.php.off`, aby dezaktywować skrypt.

## Dodawanie wyzwalacza części treści {/* #add-a-content-part-trigger */}
Wyzwalacz części treści otrzymuje każdą renderowaną część treści i jej rekord z bazy danych. Użyj go, gdy placeholder potrzebuje wartości rekordu, takich jak data utworzenia, komentarz lub flaga `granted`.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Przydatne pola rekordu obejmują `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` i `acontent_granted`. Rejestracja wyzwalacza obsługuje tryby kolejności (`FIRST`, `LAST`, `RFIRST`, `RLAST`) i uruchamia się ze skryptu inicjującego lub renderującego.

## Debugowanie wartości {/* #debugging-values */}
- `dumpVar($value)` wypisuje czytelny zrzut dowolnej wartości; używaj go tymczasowo tylko w kopii deweloperskiej.
- `memory_usage.php` pokazuje, ile pamięci zużywa renderowanie.
- `menuStructure.php` zrzuca `$LEVEL_ID` i dane struktury.
- Do szybkich kontroli dodaj tymczasowy skrypt renderowania, który dołącza komentarz do `$content['all']`, a potem go usuń.

Nigdy nie włączaj wbudowanego PHP w częściach treści do debugowania w witrynie z wieloma redaktorami. Zobacz [Przejście z phpwcms 1.x](migrating-from-1x.md).

## Czego się nauczyłeś {/* #what-you-learned */}
- Jak aktywować dostarczone skrypty bez dotykania plików rdzenia.
- Który przykład obejmuje które typowe zadanie.
- Jak napisać bezpieczny skrypt renderowania i wyzwalacz części treści.

## Następne kroki {/* #next-steps */}
- [Porady dla integratorów](integrator-tips.md)
- [Dokumentacja skryptów frontendu](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Rozwiązywanie problemów](troubleshooting.md)
