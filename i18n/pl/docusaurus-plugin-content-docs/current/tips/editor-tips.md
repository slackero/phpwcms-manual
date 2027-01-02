---
title: Porady dla redaktorów
description: "Praktyczne przepisy do codziennej edycji: bezpośrednie linki do części treści, paginacja, obrazy i pliki z centrum plików, formularze, wyszukiwanie i treść wielojęzyczna."
sidebar_position: 1
---

# Porady dla redaktorów

Krótkie przepisy, które przyspieszają codzienną pracę z treścią: linkowanie bezpośrednio do akapitu, dzielenie długich artykułów na strony, używanie obrazów z centrum plików bez ponownego wpisywania adresów URL i unikanie typowych pułapek z formularzami, wyszukiwaniem i językami.

## Przeskok do części treści {/* #jump-to-a-content-part */}
Każda część treści może mieć kotwicę. Linki do konkretnego akapitu działają wtedy również z innych stron.

1. Otwórz artykuł i edytuj część treści.
2. Zaznacz **Kotwica** w ustawieniach części treści i zapisz.
3. Część treści renderuje teraz element kotwicy z id `cpid<ID>`, na przykład `cpid123`. Lista części treści pokazuje pasujący cel kotwicy w podpowiedzi.

Linkuj do niej za pomocą aliasu strony, po którym następuje kotwica:

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
Nazwy kotwic są pisane małymi literami (`cpid123`, nie `CPID123`). Najedź kursorem na link kotwicy, aby sprawdzić dokładne ID.
:::

## Paginacja części treści {/* #paginate-content-parts */}
Długie artykuły mogą dzielić swoje części treści na strony.

1. Otwórz ustawienia artykułu i zaznacz **Paginuj elementy zawartości**.
2. Dodaj tagi paginacji do szablonu podsumowania artykułu (zapasowy szablon aktywnego zestawu szablonów, niestandardowy szablon podsumowania lub wariant paginacji). Minimalna wersja:

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

Zewnętrzna sekcja `[CP_PAGINATE]…[/CP_PAGINATE]` usuwa całą nawigację, gdy artykuł nie jest podzielony na strony.

Pełna lista tagów, w tym menu tytułów `[CP_PAGINATE_MENU]`, znajduje się na stronie [Paginacja części treści](../integrator/replacement-tags/06-cp-paginate.md).

## Grupowanie części treści jako karty {/* #group-content-parts-as-tabs */}
[Część treści Karty](../editor/content-parts/35-tabs.md) renderuje kilka części treści jako blok z kartami. Zestawy szablonów dostarczają pasujące warianty:

- `bootstrap-5:pills.tmpl` w zestawach Bootstrap
- `accordion.tmpl` w Tailwind, UIkit, Bulma, Pico, Plain i Legacy

Wybierz wariant w polu szablonu części treści. W przypadku FAQ ten sam wybór istnieje z `cards.tmpl` i `accordion.tmpl`.

## Umieszczanie obrazów i plików z centrum plików w tekście {/* #place-file-center-images-and-files-in-text */}
Obrazy i pliki do pobrania z centrum plików można osadzać w polach tekstowych i szablonach części treści według ID. Bez wpisywania adresów URL, a zastąpienie pliku w centrum plików utrzymuje link działający.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

ID to identyfikator pliku wyświetlany w centrum plików. Tekst między tagami staje się tytułem lub etykietą linku. Starsze tagi `[imgx …]` nie są częścią phpwcms 2.x.

## Zmiana rozmiaru dowolnego obrazu z centrum plików przez URL {/* #resize-any-file-center-image-by-url */}
Usługa obrazów `img/cmsimage.php` renderuje na żądanie wersję dowolnego publicznego obrazu z centrum plików o zmienionym rozmiarze, przyciętą lub w skali szarości:

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

Segmenty to szerokość x wysokość x przycięcie x jakość, plus opcjonalne `GS` dla skali szarości. Serwowane są tylko pliki udostępnione publicznie. Przy przyjaznych adresach URL ścieżkę można też zapisać jako `/im/100x100x1x90/123.jpg`.

:::note
Administratorzy mogą ograniczyć dozwolone rozmiary za pomocą `cmsimage_settings`. Jeśli rozmiar obrazu nie zwraca obrazu, zapytaj, jakie rozmiary są dozwolone. Zobacz [Porady dla administratorów](administrator-tips.md#image-maintenance).
:::

## Tworzenie prawdziwej strony startowej {/* #create-a-real-start-page */}
Strona startowa to poziom **Home** w drzewie struktury. Jej alias, szablon i artykuły są edytowane właśnie tam.

- Umieść artykuł startowy na poziomie Home lub pozwól poziomowi Home przekierować na inny poziom.
- Nie edytuj `include/config/conf.indexpage.inc.php`. Odbija on ustawienia strony startowej, a backend nadpisuje go przy każdym zapisie.
- Poziom może przekierować na inny poziom w swoich ustawieniach; przekierowanie dotyczy każdego odwiedzającego.

## Wyszukiwanie nic nie zwraca {/* #search-returns-nothing */}
[Część treści Wyszukiwanie](../editor/content-parts/20-search.md) przeszukuje tylko poziomy wybrane jako **Start level**.

- Brak wybranego poziomu startowego oznacza brak wyników.
- W witrynie wielojęzycznej nadaj każdemu drzewu języka osobną stronę wyszukiwania i wybierz katalog główny tego drzewa jako poziom startowy.
- Wyszukiwanie ze strony, która nie zawiera części treści Wyszukiwanie, nie działa; linkuj formularz wyszukiwania do strony, która go zawiera.

## Formularze z przekierowaniem i e-maile z użytecznym tematem {/* #forms-that-redirect-and-mails-with-a-useful-subject */}
[Część treści Formularz](../editor/content-parts/25-form.md) obsługuje typowe przypadki bez kodu:

- **Przy sukcesie** i **Przy błędzie** mogą wyświetlać tekst, HTML lub przekierowywać na adres URL.
- Ochrona przed spamem to typ pola: **Kod captcha**, **Obraz captcha**, **Ochrona spamowa** lub reCAPTCHA. Użyj jednego pola ochrony na formularz.
- Form tracking rejestruje nadawcę, czas i czas trwania do kontroli antybotowych; wyłącz go dla formularza, gdy go nie używasz.

Aby utworzyć temat wiadomości na podstawie tytułu strony, dodaj ukryte pole o wartości `[%GLOBAL_FORM_SUBJECT%]` i aktywuj dostarczony przykładowy skrypt `email_subject.php` opisany na stronie [Przepisy skryptów frontendu](frontend-scripts.md).

## Treść wielojęzyczna {/* #multilingual-content */}
- Nadaj każdemu językowi własne drzewo struktury lub użyj pola języka na poziomach i artykułach, a następnie połącz tłumaczenia w karcie języka. Zobacz [Języki](../editor/languages/01-languages.md).
- Teksty szablonów przełączają się blokami `[LANG:de]…[/LANG:de]`. Powtarzające się etykiety, takie jak teksty przycisków, stają się tokenami `@@Edit@@` i są tłumaczone w **Wygląd → T\u0142umaczenia szablonów**.
- Odwiedzający wybierają język frontendu za pomocą `?lang=de` w dowolnym adresie URL lub przez menu przełączania języka.

## Czego się nauczyłeś {/* #what-you-learned */}
- Jak kotwice tworzą bezpośrednie linki do części treści.
- Jak podzielić artykuł na strony i wybrać warianty szablonów dla kart i FAQ.
- Jak odwoływać się do obrazów i plików z centrum plików według ID i zmieniać ich rozmiar przez URL.
- Gdzie znajdują się ustawienia strony startowej i wyszukiwania oraz jak obsługiwane są formularze i języki.

## Następne kroki {/* #next-steps */}
- [Porady dla administratorów](administrator-tips.md)
- [Porady dla integratorów](integrator-tips.md)
- [Części treści](../editor/content-parts/index.md)
