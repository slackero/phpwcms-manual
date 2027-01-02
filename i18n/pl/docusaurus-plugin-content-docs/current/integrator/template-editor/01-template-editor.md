---
title: Edytor szablonów
description: Edytuj szablony layoutu w backendzie phpwcms, aby zarządzać tekstami bloków, zmiennymi szablonu, CSS, JavaScriptem, śledzeniem i zgodą na pliki cookie.
sidebar_position: 1
---

# Edytor szablonów

Edytor szablonów edytuje szablon layoutu. Szablon layoutu zawiera szkielet HTML i teksty bloków, które otaczają wszystkie strony, które go używają.

![Edytor szablonów w backendzie phpwcms](/img/manual/pl/template-editor/01-editor.webp)

## Otwarcie edytora szablonów {/* #open-the-template-editor */}
1. W backendzie otwórz **Wygląd** → **Szablony**.
2. Lista pokazuje wszystkie szablony layoutu.
3. Kliknij nazwę szablonu, aby go edytować, lub kliknij **Utwórz nowy/ą**, aby dodać szablon.
4. Edytor pokazuje pola wybranego szablonu layoutu w czterech zakładkach: **Układ strony** (ustawienia podstawowe), **Bloki** (teksty bloków), **Nagłówek html** (znaczniki nagłówka i biblioteka JavaScript) oraz **Tracking & Cookie Consent** (szablony zgody na pliki cookie i brama zgody dla kodów śledzących). Odpowiadające sekcje poniżej są w tej samej kolejności; pola **Tracking** należą do zakładki **Tracking & Cookie Consent** i są opisane obok ustawień zgody na pliki cookie.

## Ustawienia podstawowe {/* #base-settings */}
| Pole | Przeznaczenie |
| --- | --- |
| **Nazwa** | Etykieta pokazywana na liście szablonów |
| **Domyślny** | Używany dla poziomów struktury bez wybranego szablonu |
| **Układ strony** | Layout strony używany do składania bloków |
| **Zestaw szablonów** | Szablony zapasowe i zasoby frameworka z `template/sets/<slug>/` |
| **Traktuj jako szablon OnePage** | Łączy wszystkie poziomy struktury jako kotwice `#<alias>` na jednej stronie |
| **Ustawienia** | Plik z `template/inc_settings/template_default/`, który nadpisuje wartości domyślne szablonów |
| **Plik css** | Wielokrotny wybór plików z `template/inc_css/`; każdy plik renderuje się jako link arkusza stylów |
| **FE url logowania** | Cel przekierowania dla poziomów tylko dla zarejestrowanych; `{SITE}` jest zastępowane adresem URL witryny |

Zmiana layoutu strony może zmienić dostępne bloki. Edytor pokazuje ostrzeżenie i prosi o potwierdzenie, gdy istnieją różnice istotne dla bloków.

## Bloki {/* #blocks */}
Edytor pokazuje jedno pole tekstowe kodu na blok: nagłówek, treść główną, lewą, prawą, stopkę, blok błędu i każdy własny blok zdefiniowany w powiązanym layoucie strony.

Każdy blok oferuje selektor pliku. Selektor listuje pliki w `template/inc_cntpart/template-sections/<dir>/`, używając jednego katalogu na blok, takiego jak `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` i `error/`. Po wybraniu pliku jego treść zastępuje treść pola tekstowego.

Blok błędu rozumie dwie sekcje:

| Sekcja | Treść |
| --- | --- |
| `[404]…[/404]` | Pokazywane, gdy wykryto błąd 404 |
| `[404_ELSE]…[/404_ELSE]` | Pokazywane, gdy strona renderuje się bez treści |

## Zmienne szablonu {/* #template-variables */}
Zapisuj tagi layoutu i tagi wyjściowe części treści w tekstach bloków. Główne tagi bloków to:

| Tag | Wynik |
| --- | --- |
| `{HEADER}` | Części treści nagłówka |
| `{LEFT}` | Części treści lewego bloku |
| `{CONTENT}` | Wyrenderowany stos artykułów |
| `{RIGHT}` | Części treści prawego bloku |
| `{FOOTER}` | Części treści stopki |
| `{<CUSTOMBLOCK>}` | Części treści własnego bloku |

Teksty bloków akceptują też tagi nawigacji takie jak `{NAV_LIST_UL:…}`, tagi witryny takie jak `{SITE}` i `{TEMPLATE}`, tagi dat, warunki i komentarze wstrzykujące nagłówek. Pełna lista znajduje się w [Tagi layoutu](../layout-tags/01-layout-tags.md).

## Nagłówek HTML i JavaScript {/* #html-head-and-javascript */}
| Pole | Przeznaczenie |
| --- | --- |
| **Nagłówek html** | Znaczniki emitowane do nagłówka strony zgodnie z zapisem, takie jak tagi meta, linki i skrypty |
| **Biblioteka JS** | Bazowa biblioteka JavaScript dla szablonu |
| **Zawsze ładuj** | Ładuje bibliotekę bazową na każdej stronie |
| **Użyj CDN** | Ładuje bibliotekę JavaScript z CDN, gdy jest dostępna |
| **Skrypt przy otwarciu** | Wywołania JavaScript scalane z blokiem DOM-ready |
| **łAduj frontend.js (więcej z przyczyn historycznych)** | Zawsze ładuje `template/inc_js/frontend.js` |

Nieprawidłowa wartość biblioteki powoduje powrót do `jquery-3.8-migrate`.

## Śledzenie {/* #tracking */}
Edytor oferuje przełączniki włączania i pola ID dla Google Analytics z gtag.js, Google Tag Manager oraz Matomo lub Piwik.

| Usługa | Wymagane wartości |
| --- | --- |
| Google Analytics | Przełącznik włączania, **ŚLedzenie ID** (starszy symbol zastępczy `UA-XXXXX-Y`), opcjonalne opcje anonimizacji IP i plików cookie |
| Google Tag Manager | Przełącznik włączania i ID kontenera |
| Matomo / Piwik | Przełącznik włączania, adres URL hosta bez protokołu i ID witryny |

Skrypty śledzenia renderują się tylko wtedy, gdy ustawione jest pasujące ID.

## Zgoda na pliki cookie {/* #cookie-consent */}
Edytor obsługuje dwa warianty zgody. Gdy oba są włączone, pierwszeństwo ma wersja 3.

| Grupa | Ustawienia |
| --- | --- |
| Wersja 2 | Teksty wiadomości, odrzucenia, więcej i linku, cel linku i motyw |
| Wersja 3 | Włączenie, przeładowanie po zmianie, teksty przycisków i okna modalnego, motyw, układ okna modalnego i teksty poszczególnych kategorii |

Kategorie wersji 3 to General, Necessary, Functional, Analytics, Marketing, Social i More. Każda kategoria ma flagę aktywności, tytuł i opis. Tłumaczenia wczytują się z `template/lib/cookieconsent3/lang/<lang>.json` z zastępczym językiem angielskim.

| Opcja | Przeznaczenie |
| --- | --- |
| **Dezaktywuj kod śledzący bez zgody** | Wstrzymuje skrypty śledzenia do momentu, gdy istnieje plik cookie zgody o skonfigurowanej nazwie i wartości. Renderowanie innych skryptów nie jest dotknięte. |

## Zapisywanie, kopiowanie i usuwanie {/* #save-copy-and-delete */}
1. Kliknij **Zapisz szablon**, aby zapisać szablon layoutu.
2. Edytor aktualizuje pamięć podręczną backendu, więc widoki list i formularze struktury widzą zmianę natychmiast.
3. Użyj **Skopiuj szablon**, aby utworzyć nowy szablon z tymi samymi ustawieniami.
4. Usuń szablon layoutu z listy szablonów.

Edytor szablonów scala przy wczytywaniu zapisane wartości z bieżącymi wartościami domyślnymi. Nowe opcje dodane w aktualizacji phpwcms pozostają dostępne dla starych szablonów.

## Powiązane strony {/* #related-pages */}
- [System szablonów](../templates/01-template-system.md)
- [Layout strony](../templates/02-layout-templates.md)
- [Tagi layoutu](../layout-tags/01-layout-tags.md)
