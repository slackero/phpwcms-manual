---
title: "Utwórz pierwszą stronę"
description: "Przejdź przez tworzenie poziomu struktury, artykułu i treści, a potem podejrzyj i opublikuj stronę."
sidebar_position: 5
---

# Utwórz pierwszą stronę

Ten samouczek prowadzi przez pełny proces pracy redaktora na małym przykładzie: dodajesz do witryny nową sekcję, piszesz artykuł, publikujesz go i sprawdzasz wynik we frontendzie.

## Co będziesz robić {/* #what-you-will-do */}
- Utworzysz poziom struktury o nazwie **News**.
- Utworzysz w nim artykuł.
- Dodasz część treści z tekstem.
- Podejrzysz stronę i ją opublikujesz.

## Zanim zaczniesz {/* #before-you-start */}
- Jesteś zalogowany do backendu na konto użytkownika, które może edytować artykuły. Zobacz [Logowanie do backendu](02-login.md).
- Konto ma uprawnienia do artykułów i poziomów struktury.

## 1. Tworzenie poziomu struktury {/* #1-create-a-structure-level */}
1. Otwórz **Articles** w menu głównym i wybierz **Article center**.
2. Kliknij **Actions** w wierszu **Home** i wybierz **Insert structure level**.
3. Wpisz `News` w polu **Category title**.
4. Kliknij **Save & close**.

Nowy poziom pojawia się w drzewie struktury pod stroną główną.

![Drzewo struktury z nowym poziomem News pod Home](/img/manual/pl/structure-tree/01-structure-tree.webp)

## 2. Tworzenie artykułu {/* #2-create-an-article */}
1. Kliknij **Actions** w wierszu **News** i wybierz **Create new article**.
2. Otwiera się formularz **Article basis information** na zakładce **Content**.
3. Wpisz `Welcome to our news` w polu **Article title**.
4. Opcjonalnie: wypełnij **Subtitle** i **Article alias**.
5. Kliknij **Create**, aby zapisać artykuł i zostać na formularzu.

![Formularz nowego artykułu na zakładce Content z wstępnie wybranym poziomem News](/img/manual/pl/create-article/01-article-basis.webp)

## 3. Dodawanie treści {/* #3-add-content */}
1. Zamknij formularz artykułu przyciskiem **Save & close**, a potem otwórz artykuł ponownie z **Article center** przyciskiem ołówka w jego wierszu.
2. Przy **Add new content part** wybierz typ treści z listy rozwijanej, na przykład **Plain text** lub **Text w/image**, i kliknij **Add new content part**.
3. Wpisz tekst w formularzu części treści.
4. Kliknij **Save & close**.

Część treści pojawia się teraz na stosie części treści artykułu.

![Artykuł z jedną częścią treści w bloku kolumny Main](/img/manual/pl/edit-and-publish/01-article-stack.webp)

## 4. Podgląd i publikacja {/* #4-preview-and-publish */}
1. Kliknij **Preview** w nagłówku artykułu, aby otworzyć artykuł we frontendzie.
2. Aby opublikować, kliknij przycisk ołówka obok tytułu artykułu, aby ponownie otworzyć podstawowe dane.
3. Przełącz na zakładkę **Settings** i upewnij się, że **Active** jest włączone.
4. Opcjonalnie: ustaw datę **From**, aby zaplanować początek, albo datę **Ends**, aby później ukryć artykuł.
5. Kliknij **Save & close**.

Strona jest teraz widoczna dla odwiedzających pod poziomem **News**.

:::tip
Otwórz ponownie drzewo struktury i kliknij nazwę poziomu, aby sprawdzić poziom we frontendzie. Poziom i jego artykuły pojawiają się, gdy tylko poziom jest aktywny.
:::

## Czego się nauczyłeś {/* #what-you-learned */}
- Poziomy struktury organizują witrynę i zawierają artykuły.
- Artykuł ma podstawowe dane, obrazy, metadane i ustawienia oraz stos części treści.
- Przełącznik **Active** w ustawieniach artykułu kontroluje, czy odwiedzający widzą artykuł.
- **Preview** pokazuje wynik bez opuszczania backendu.

## Następne kroki {/* #next-steps */}
- Poznaj pojęcia w szczegółach: [Jak działa phpwcms](04-concepts.md).
- Dodaj obrazy i pliki: [Przesyłanie plików](../editor/files-images/02-upload-files.md).
- Odkryj wszystkie typy części treści: [Części treści](../editor/content-parts/index.md).
- Edytuj, przenoś i sortuj artykuły: [Edycja i publikacja artykułu](../editor/articles/02-edit-and-publish.md), [Przenoszenie i sortowanie](../editor/articles/03-move-and-sort.md).
