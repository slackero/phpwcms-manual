---
title: Tworzenie i projektowanie własnych części treści
description: Twórz definicje Custom Content Parts z polami, trybami, presetami i szablonami startowymi oraz projektuj ich znaczniki wyjściowe w template/inc_cntpart/custom/.
sidebar_position: 1
---

# Tworzenie i projektowanie własnych części treści

Własna część treści (Custom Content Part) to wielokrotnego użytku struktura danych, którą redaktorzy wypełniają przez część treści **Custom CP**. Jako administrator tworzysz definicję w **Wygląd → Custom Content Parts**: nadajesz jej nazwę, wybierasz, czy pokazuje jeden rekord czy listę, i definiujesz pola. Jako integrator projektujesz wyjście w pliku szablonu albo zaczynasz od wygenerowanego szablonu startowego.

![Lista Custom Content Parts w menu Design](/img/manual/pl/custom-content-parts/01-list.webp)

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany na konto z uprawnieniem **Custom Content Parts**. Zobacz [Użytkownicy i grupy użytkowników](../users-usergroups/01-users-and-usergroups.md).
- Wiesz, jakie dane muszą wprowadzać redaktorzy. Definicje są wspólne: zmiana jednej zmienia każdą część treści, która jej używa.

## Otwieranie kreatora {/* #open-the-builder */}
1. W backendzie otwórz **Wygląd** → **Custom Content Parts**.
2. Lista pokazuje każdą skonfigurowaną definicję z kolumnami **Status**, **Tytuł**, **Identifier Key**, **Tryb**, **Fields** i **Akcje**.
3. Kliknij **Nowy Custom Content Part**, aby dodać definicję, albo przycisk ołówka w wierszu, aby edytować istniejącą.

Lista pokazuje też definicje pochodzące z innych źródeł, których nie można edytować w backendzie:

| Plakietka | Znaczenie |
| --- | --- |
| **Ustawienie wstępne** | Preset w pliku JSON dostarczony lub wrzucony do folderu presetów; wymieniony do użycia, tylko do odczytu |
| **Legacy** | Definicja zarejestrowana przez starszą tablicę konfiguracji; wymieniona do użycia, tylko do odczytu |

Wpisy tylko do odczytu pokazują **Tylko do odczytu (Plik)** zamiast przycisków działań.

## Ustawienia definicji {/* #definition-settings */}
![Edycja definicji Team Members z tabelą pól i przełącznikiem szablonu startowego](/img/manual/pl/custom-content-parts/02-edit.webp)

| Pole | Przeznaczenie |
| --- | --- |
| Title / Display Name | Nazwa pokazywana redaktorom na liście typów treści jako `Custom CP: <title>`. Obsługuje tokeny językowe `@@…@@` |
| Identifier Key / Alias | Klucz małymi literami dla adresów URL, szablonów i JSON. Dozwolone znaki: `a-z`, `0-9`, `-` i `_`. Musi być unikalny |
| Mode | **Powtarzalny (Lista)** pokazuje jeden lub więcej sortowalnych rekordów (domyślnie); **Pojedynczy element** pokazuje dokładnie jeden rekord |
| Description | Krótka linia instrukcji pokazywana pod tytułem na liście administracyjnej **Custom Content Parts** |
| Icon | Klasa FontAwesome pokazywana obok tytułu na liście administracyjnej, na przykład `fa-cube` lub `fa-star` |
| Active | Nieaktywne definicje pozostają na liście, ale nie są proponowane redaktorom |

:::note
Klucz jest zamieniany na małe litery i pozbawiany innych znaków przy zapisie. Gdy co najmniej jedna część treści używa klucza, pole jest zablokowane i pokazuje plakietkę blokady z liczbą użyć. Utwórz nową definicję zamiast zmieniać nazwę klucza, którego treść już używa.
:::

:::note
Tytuł bez klucza wyprowadza klucz z tytułu. Dwie definicje nie mogą dzielić tego samego klucza.
:::

## Definicje pól {/* #field-definitions */}
Karta **Definicje pól** zawiera tabelę pól. Kliknij **Dodaj pole**, aby dodać wiersz, przeciągnij uchwyt, aby zmienić kolejność wierszy, i kliknij przycisk kosza, aby usunąć wiersz. Kolejność wierszy to kolejność widoczna dla redaktorów.

| Kolumna | Przeznaczenie |
| --- | --- |
| Key (Tag) | Klucz pola małymi literami. Tabela podgląda tag szablonu jako `{FIELD_KEY}` |
| Label / Title | Etykieta pola w formularzu edytora. Druga linia zawiera opcjonalny tekst zastępczy |
| Type | Typ pola, zobacz tabelę poniżej |
| Divider | Renderuje separator `<hr>` przed tym polem w formularzu edytora |
| Options / Config | Wartości dla **Dropdown** i **Radio** oraz opcjonalna wartość domyślna dla każdego typu |
| Action | Usuwa wiersz po potwierdzeniu |

### Typy pól {/* #field-types */}
| Typ | Wartość tagu szablonu |
| --- | --- |
| Text (Single line) | Zwykły tekst |
| Textarea | Tekst wielowierszowy, opcjonalnie renderowany jako HTML lub Markdown |
| WYSIWYG Editor | Tekst sformatowany HTML ze skonfigurowanego edytora |
| Dropdown (Select) | Zapisany klucz opcji; warunki dla poszczególnych opcji, zobacz poniżej |
| Radio (Option) | Zapisany klucz opcji; warunki dla poszczególnych opcji, zobacz poniżej |
| Checkbox / Toggle | Spacja, gdy włączone, puste, gdy wyłączone; użyj warunku `[FIELD]` dla stałego tekstu |
| Integer Number | Liczba całkowita |
| Decimal / Float | Liczba z częścią dziesiętną |
| Color Picker | Wartość koloru |
| Date | Wartość daty |
| File Download | Adres URL pliku ustalony z wyboru w centrum plików |
| Image Picker | Adres URL obrazu ustalony z wyboru w centrum plików |
| URL / Link | Adres internetowy lub łącze |

Formularz udostępnia tylko wartości opcji i wartość domyślną. Zaimportowane definicje JSON mogą też zawierać `class`, `attributes`, `wrapper_class` i `label_class` dla pola; `attributes` są wstawiane dosłownie i muszą pochodzić wyłącznie z zaufanej konfiguracji.

Dla **Dropdown** i **Radio** wypełnij **Opcje / Konfiguracja** jedną opcją na linię w formacie `key:Label`. Separator `=` jest również akceptowany, a linia bez separatora używa tego samego tekstu jako klucza i etykiety. Wartość tekstowa z dwukropkiem jest dzielona tylko przy pierwszym dwukropku.

`{FIELD_KEY}` renderuje zapisany **klucz** opcji, a nie jej etykietę. Dla każdej opcji renderer wypełnia też warunkowy tag `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, gdzie `OPTKEY` to klucz opcji zapisany wielkimi literami. Użyj tych bloków, aby wypisywać etykiety lub znaczniki dla każdego wyboru:

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

Wewnętrzny tekst bloku jest wstawiany tylko dla pasującej opcji. `{STYLE_STYLE1}` działa też jako zwykły symbol zastępczy: renderuje klucz opcji, gdy pasuje, a w przeciwnym razie jest pusty.

### Klucze zarezerwowane {/* #reserved-keys */}
Klucze pól nie mogą być standardowymi nazwami tagów części treści phpwcms. Te klucze są odrzucane:

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Wybierz zamiast tego klucz specyficzny dla domeny, taki jak `headline`, `subline` lub `cta_label`. Zapis jest odrzucany z komunikatem wskazującym nieprawidłowy klucz.

:::warning
Zmiana klucza pola psuje istniejące dane: zapisane rekordy zachowują stary klucz, a nowy klucz pozostaje pusty. Preferuj dodanie nowego pola zamiast zmiany nazwy pola, które redaktorzy już wypełnili.
:::

## Szablon startowy i pliki szablonów {/* #starter-template-and-template-files */}
phpwcms renderuje własną część treści przez plik szablonu. Plik szablonu jest wymagany: bez niego część treści nie renderuje żadnego wyjścia. phpwcms szuka następujących plików po kolei i używa pierwszego pasującego:

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` aktywnego zestawu szablonów jako ostatnie rozwiązanie zastępcze

Forma katalogowa wygrywa, gdy istnieją zarówno `default.tmpl`, jak i plik płaski. Przełącznik szablonu startowego zawsze zapisuje formę katalogową.

### Tworzenie szablonu startowego {/* #create-a-starter-template */}
1. Zapisz definicję, aby klucz istniał.
2. Na formularzu edycji pozostaw włączony przełącznik **Automatycznie utwórz plik szablonu:**, aby zapisać szablon startowy przy zapisie. Gdy plik już istnieje, przełącznik ma etykietę **Nadpisz plik szablonu:** i jest domyślnie wyłączony.
3. Alternatywnie skopiuj tekst z pola **Szablon startowy** za pomocą **Kopiuj do schowka** i zapisz go ręcznie pod ścieżką podaną powyżej.

Formularz pokazuje zieloną plakietkę ze ścieżką, gdy plik szablonu istnieje.

### Składnia szablonu {/* #template-syntax */}
Wygenerowany szablon startowy pokazuje tagi obsługiwane przez renderer. Każdy tag sekcji ma odpowiednik `_ELSE` (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`), który renderuje się, gdy tag jest pusty:

| Tag | Wartość |
| --- | --- |
| `{FIELD_KEY}` | Wartość pola `field_key`, klucz wielkimi literami |
| `[FIELD_KEY]…[/FIELD_KEY]` | Sekcja renderowana tylko wtedy, gdy pole ma wartość |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Wersje tych samych tagów z prefiksem; użyj ich, gdy klucz pola kolidowałby ze standardowym tagiem części treści |
| `[TITLE]…[/TITLE]` | Sekcja wokół tytułu części treści |
| `{TITLE}`, `{SUBTITLE}` | Tytuł i podtytuł części treści |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Sekcja wokół wartości atrybutu `class`, dzięki czemu pusta klasa atrybutu nie zostawia zbędnych znaczników |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Klasa atrybutu i identyfikator z ustawień części treści |
| `{TEXT}`, `{HTML}` | Treść z pól zwykłego tekstu i HTML w formularzu części treści |
| `{BEFORE}`, `{AFTER}` | Wartości odstępów części treści |
| `{ANCHOR}`, `{ID}` | Przełącznik kotwicy i identyfikator części treści |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Klucz, tytuł i opis definicji części treści |

W trybie **Powtarzalny (Lista)** szablon używa też sekcji rekordów:

| Sekcja | Otacza |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Znaczniki przed pierwszym rekordem |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | Jeden rekord; powtarzany dla każdego wpisu |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Znaczniki po ostatnim rekordzie |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Opcjonalne znaczniki wstawiane między dwa rekordy; w przeciwnym razie znak nowej linii |

Wewnątrz szablonu wpisu dostępne są te tagi pętli:

| Tag | Wartość |
| --- | --- |
| `{ITEM_INDEX}` | Indeks bieżącego rekordu liczony od zera |
| `{ITEM_NUM}` | Numer bieżącego rekordu liczony od jednego |
| `{ITEM_TOTAL}` | Łączna liczba rekordów |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Renderuj tylko dla pierwszego rekordu albo dla wszystkich pozostałych |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Renderuj tylko dla ostatniego rekordu albo dla wszystkich pozostałych |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Zachowywane dla rekordu i zbierane; `[DATA]…[/DATA]` w nagłówku lub stopce otrzymuje wszystkie zebrane dane wpisów |

Tryb Single Item renderuje szablon raz, bez trzech sekcji rekordów.

:::tip
Szablon startowy dobiera znaczniki według typu pola: pola wyboru renderują plakietkę, obrazy znacznik `<img>`, a adresy URL łącze. Zastąp przykładowe znaczniki i klasy znacznikami, których potrzebuje twoja witryna, i zachowaj wokół nich tagi sekcji.
:::

:::note
Własne szablony w `template/inc_cntpart/custom/` są plikami instalacji. Pozostają na miejscu podczas aktualizacji. Zachowaj ich kopię razem z kopiami zapasowymi szablonów.
:::

## Import i eksport {/* #import-and-export */}
- **Eksportuj JSON** w wierszu listy pobiera definicję jako `custom_cpt_<key>.json`.
- **Importuj JSON** na stronie listy przyjmuje przesłany plik lub wklejony JSON. Import tworzy nową definicję i ignoruje zapisany identyfikator; definicja z tym samym kluczem nie jest nadpisywana.
- Nieprawidłowy JSON jest odrzucany z komunikatem i nic nie jest zapisywane.

Użyj eksportu i importu do przenoszenia definicji między instalacjami. Przenieś razem z nią plik szablonu i sprawdź klucze pól i opcje w zaimportowanej kopii.

## Usuwanie definicji {/* #delete-a-definition */}
Użyj przycisku kosza w wierszu listy i potwierdź. Usunięcie usuwa wiersz definicji z **Custom Content Parts** i z listy typów treści. Części treści, które już używają klucza, zachowują zapisane rekordy, a istniejące strony nadal renderują się przez plik szablonu w `template/inc_cntpart/custom/<key>/`. Redaktorzy nie mogą już dodawać nowych części treści tego typu. Utwórz ponownie definicję z tym samym kluczem, aby edytować zapisane wartości w formularzu.

:::warning
Usunięcia definicji nie można cofnąć w backendzie. Najpierw wyeksportuj ją, gdy części treści jej używają.
:::

## Widok redaktora {/* #editor-view */}
Redaktorzy dodają część treści Custom CP i wybierają definicję po jej tytule i ikonie. Formularz i obsługa rekordów są opisane w [Custom CP](../../editor/content-parts/36-custom-cp.md).

## Zobacz także {/* #see-also */}
- [Część treści Custom CP](../../editor/content-parts/36-custom-cp.md)
- [System szablonów](../../integrator/templates/01-template-system.md)
- [Panel administracyjny](../admin-panel/01-admin-panel.md)
