---
title: "Liste (HTML-Liste)"
description: "Erstellen Sie verschachtelte ul-, ol- oder dl-Listen aus Tilde-Einrückungsmarkern in einfachem Text."
sidebar_position: 6
---

# Liste (HTML-Liste)

Verwenden Sie den Content Part **Liste**, um eine verschachtelte Liste aus einfachem Text zu erstellen. Sie geben einen Eintrag pro Zeile ein, und führende Tilden markieren die Verschachtelungstiefe; außerdem wählen Sie, ob die Liste ungeordnet, nummeriert oder eine Definitionsliste ist.

![Das Formular des Content Parts List (HTML list) mit Listentyp-Optionen und Textbereich](/img/manual/de/list-ul/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| List type | Wählen Sie das Ausgabeelement: eine ungeordnete Liste, eine nummerierte Liste oder eine Definitionsliste. |
| List | Geben Sie einen Eintrag pro Zeile ein. Verwenden Sie eine Tilde für die erste Ebene, zwei Tilden für die zweite Ebene und so weiter. Trennen Sie bei einer Definitionsliste den Begriff und die Beschreibung durch einen senkrechten Strich. |

## Beispiel {/* #example */}
Geben Sie die Liste in das Feld **Aufzählung** ein:

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

Die zwei führenden Tilden erzeugen eine eingerückte Unterliste.

Für eine Definitionsliste schreiben Sie jeden Eintrag als Begriff und Beschreibung:

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Hinweise {/* #notes */}
:::note
Die erste Zeile beginnt mit einer Tilde. Jede weitere Tilde fügt eine Verschachtelungsebene hinzu.
:::

:::note
Der Formularhinweis lautet: `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
Wenn eine Zeile keine führende Tilde hat, fügt phpwcms automatisch eine hinzu.
:::

:::note
Das Feld **Aufzählung** akzeptiert einfaches BBCode wie `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]` und `[nowrap]` und behält einzelne Zeilenumbrüche.
:::

:::note
Bei einer Definitionsliste zeigt eine Zeile ohne senkrechten Strich nur den Begriff.
:::

:::note
Das Ausgabe-Markup ist fest, und dieser Content Part hat keine Template-Auswahl.
:::

:::warning
Wenn im Text nirgends eine Tilde vorkommt, wird der Inhalt als einfacher maskierter Text statt als Liste angezeigt.
:::

## Siehe auch {/* #see-also */}
- [Liste](05-list.md) für eine flache Aufzählungsliste mit templatedefiniertem Eintrags-Markup
- [Linkliste](08-linklist.md) für eine Liste von Links
- [Plaintext](00-plaintext.md)
