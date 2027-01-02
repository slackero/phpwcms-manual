---
title: "Liste"
description: "Verwandeln Sie einen Eintrag pro Zeile in eine einfache, templategesteuerte Aufzählung ohne Links."
sidebar_position: 5
---

# Liste

Verwenden Sie den Content Part **List**, um eine flache Aufzählungsliste hinzuzufügen. Sie geben einen Eintrag pro Zeile ein, und phpwcms rendert jede Zeile über das gewählte Template als Listeneintrag; die Liste hat keine Verschachtelungsebenen und keine Links.

![Das Formular des Content Parts List mit dem Textbereich List](/img/manual/de/list/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Add new content part**.
4. Füllen Sie das Formular aus und klicken Sie auf **Save & close**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| List (table) | Geben Sie einen Listeneintrag pro Zeile ein. |

## Beispiel {/* #example */}
Geben Sie einen Eintrag pro Zeile in das Feld **List (table)** ein:

```text
First entry
Second entry
Third entry
```

Jede Zeile wird ein Aufzählungspunkt.

## Hinweise {/* #notes */}
:::note
Leere Zeilen werden ignoriert, und jede Zeile wird vor der Anzeige gekürzt. Eine Zeile, die nur Leerzeichen enthält, gilt als leer und wird ignoriert.
:::

:::note
Einträge werden als HTML-maskierter Text gespeichert und angezeigt. HTML-Markup und Replacement Tags in einem Eintrag werden wörtlich angezeigt und nicht verarbeitet.
:::

:::note
Das Template steuert den Listen-Wrapper und das Markup jedes Listeneintrags. Die mitgelieferten Templates umschließen die Einträge mit einer ungeordneten Liste.
:::

:::note
Das Backend bezeichnet sowohl diesen Content Part als auch **List (HTML list)** als **List**. Prüfen Sie die Formularfelder, um sie zu unterscheiden.
:::

:::note
Titel und Untertitel des Content Parts erscheinen über der Liste, wenn das Template sie anzeigt.
:::

:::note
Die Reihenfolge der Zeilen im Feld ist die Reihenfolge der Einträge in der Liste.
:::

:::warning
Ohne Einträge wird der Listenblock gar nicht ausgegeben.
:::

:::tip
Prüfen Sie die Liste nach dem Speichern auf der Seite, denn das Template steuert das endgültige Markup.
:::

## Siehe auch {/* #see-also */}
- [Liste (HTML-Liste)](06-list-ul.md) für verschachtelte Listen, nummerierte Listen oder Definitionslisten
- [Linkliste](08-linklist.md) für eine Liste von Links
- [Plaintext](00-plaintext.md)
