---
title: "Code"
description: "Veröffentlichen Sie Quellcode-Ausschnitte, maskiert zur Anzeige als Code."
sidebar_position: 4
---

# Code

Verwenden Sie den Content Part **Code**, um Quellcode als Quellcode anzuzeigen: phpwcms maskiert den Text und zeigt ihn in einem Codeblock an. Der Ausschnitt wird nie ausgeführt, und Marker wie Replacement Tags werden wörtlich angezeigt.

![Das Formular des Content Parts Code mit dem Quell-Editor für Code](/img/manual/de/code/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| Code | Geben Sie den Quellcode ein. Das Feld öffnet einen Code-Editor mit PHP-Syntaxhervorhebung. |

## Beispiel {/* #example */}
Geben Sie den Ausschnitt direkt in das Feld **Code** ein:

```php
<?php
echo "Hello world";
?>
```

Der Ausschnitt wird wie eingegeben angezeigt und nicht ausgeführt.

## Hinweise {/* #notes */}
:::note
Der Code wird ohne Kürzung gespeichert. Führende Leerzeilen im Ausschnitt bleiben erhalten.
:::

:::note
HTML-Zeichen wie `<`, `>` und `&` werden maskiert, sodass das Markup angezeigt und nicht interpretiert wird.
:::

:::note
Leerzeichen bleiben erhalten, und jeder Tabulator wird als vier Leerzeichen angezeigt.
:::

:::note
Eckige und geschweifte Klammern werden in HTML-Entitäten umgewandelt, sodass Replacement-Tag-Syntax im Ausschnitt wörtlich angezeigt und nie verarbeitet wird.
:::

:::note
Wenn das Template den Code nicht in ein `<pre>`-Element einbettet, werden Zeilenumbrüche in HTML-Zeilenumbrüche umgewandelt.
:::

:::note
Die Syntaxhervorhebung im Editor folgt der PHP-Syntax. Sie ist nur eine Bearbeitungshilfe und beeinflusst den gespeicherten Text nicht.
:::

:::note
Titel und Untertitel des Content Parts erscheinen über dem Codeblock, wenn das Template sie anzeigt.
:::

:::note
Lange Zeilen werden nicht umbrochen, es sei denn, das Template bietet einen Umbruch.
:::

:::tip
Prüfen Sie die Seite nach dem Speichern, um zu bestätigen, dass der Codeblock im vorgesehenen Layout sitzt.
:::

## Siehe auch {/* #see-also */}
- [HTML](02-html.md) und [WYSIWYG HTML](03-wysiwyg-html.md), um Markup zu rendern, statt es anzuzeigen
- [Plaintext](00-plaintext.md) für unformatierten Text ohne Codeblock
