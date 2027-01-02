---
title: "Plaintext"
description: "Geben Sie unformatierten Text ein und rendern Sie ihn mit Plaintext-, Markdown- oder Textile-Formatierung."
sidebar_position: 0
---

# Plaintext

Verwenden Sie den Content Part **Einfacher Text**, um einen Textblock ohne Rich-Text-Editor hinzuzufügen. Sie geben unformatierten Text ein, und phpwcms wandelt ihn beim Anzeigen der Seite gemäß der Option **Format** in formatiertes HTML um.

![Das Formular des Content Parts Plain text mit der Option Format und dem Textbereich](/img/manual/de/plaintext/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| Format | Wählen Sie, wie der Text für die Ausgabe umgewandelt wird: **Einfacher Text**, **MarkDown** oder **Textile**. |
| Plain text | Geben Sie den Text ein. Der Editor verwendet eine Code-Eingabe, deren Hervorhebung dem ausgewählten Format folgt. |

## Formatierungsbeispiele {/* #formatting-examples */}
Mit **Einfacher Text** als Format wird ein einzelner Zeilenumbruch zu einem Zeilenumbruch auf der Seite, und eine Leerzeile beginnt einen neuen Absatz. HTML wird maskiert und nicht interpretiert. Einfaches BBCode wird erkannt: `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]` und `[nowrap]`.

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

Mit **MarkDown** verwenden Sie Markdown-Syntax wie Überschriften, Listen und Hervorhebungen. Mit **Textile** verwenden Sie Textile-Syntax.

## Hinweise {/* #notes */}
:::note
Ihr Text wird genau so gespeichert, wie Sie ihn eingeben. Führende und nachfolgende Leerzeichen werden nicht entfernt.
:::

:::note
Das Template zeigt Titel und Untertitel des Content Parts über dem Text an, wenn sie ausgefüllt sind. Sie können sie nicht im Textbereich festlegen.
:::

:::note
Wenn ein Format nicht verfügbar ist oder der gespeicherte Wert ungültig ist, fällt die Ausgabe auf **Einfacher Text** zurück.
:::

:::tip
Die Editor-Hervorhebung folgt dem ausgewählten Format, sodass Sie Syntaxfehler beim Tippen erkennen können.
:::

## Siehe auch {/* #see-also */}
- [WYSIWYG HTML](03-wysiwyg-html.md) für formatierten Text mit Überschriften und Inline-Formatierung
- [Text w/image](01-text-with-image.md) für Text gemischt mit einem Bild
- [Code](04-code.md) für Quellcode, der genau so angezeigt werden muss, wie er eingegeben wurde
- [Textformatierung](../../integrator/text-formatting/01-text-formatting.md)
