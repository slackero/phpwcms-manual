---
title: "WYSIWYG HTML"
description: "Bearbeiten Sie formatierten Rich Text mit dem konfigurierten WYSIWYG-Editor und optionalen benutzerdefinierten Feldern."
sidebar_position: 3
---

# WYSIWYG HTML

Verwenden Sie den Content Part **WYSIWYG HTML**, um formatierten Text mit dem für Ihr Konto konfigurierten Rich-Text-Editor hinzuzufügen. Der Editor erzeugt HTML, das phpwcms speichert und so ausgibt, wie es eingegeben wurde; je nach gewähltem Template kann das Formular zusätzliche benutzerdefinierte Felder für strukturierte Inhalte anzeigen.

![Das Formular des Content Parts WYSIWYG HTML mit dem Rich-Text-Editor und optionalen benutzerdefinierten Feldern](/img/manual/de/wysiwyg-html/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. Eine Änderung lädt das Formular neu, wenn das Template benutzerdefinierte Felder hat. |
| HTML text | Geben Sie den Hauptinhalt mit Ihrem konfigurierten Rich-Text-Editor ein. |
| Custom fields | Optionale Felder, die vom Template definiert werden, etwa Texteingaben, Textbereiche, Drop-down-Listen, Kontrollkästchen oder numerische Felder. Ihre Bezeichnungen und Optionen stammen aus dem Template. |

## Benutzerdefinierte Felder {/* #custom-fields */}
- Ein benutzerdefiniertes Feld kann eine einzelne Textzeile, ein mehrzeiliger Textbereich, eine Auswahl aus einer Liste, eine Zahl oder ein Ja/Nein-Schalter sein.
- Das Template definiert, welche benutzerdefinierten Felder im Formular erscheinen und wie der jeweilige Wert auf der Seite angezeigt wird.
- Ein benutzerdefiniertes Textbereichsfeld kann Ihren Rich-Text-Editor verwenden oder einfachen Text bleiben, je nach Template.
- Ein benutzerdefiniertes Feld kann als einfacher Text, Markdown, HTML oder mit dem Rich-Text-Editor angezeigt werden.
- Werte in einem Auswahlfeld stammen aus einer festen, vom Template definierten Liste.

## Hinweise {/* #notes */}
:::note
Der angezeigte Editor hängt von Ihrer Backend-Benutzereinstellung ab: TinyMCE, CKEditor oder eine einfache Texteingabe.
:::

:::note
Beim Speichern wird nachfolgendes leeres Editor-Markup entfernt. Leere Tags mit einer Klasse, einer ID oder einem Style bleiben erhalten, damit Icons und Abstandselemente erhalten bleiben.
:::

:::note
Benutzerdefinierte Felder erscheinen nur, wenn ein Template sie für diesen Content Part definiert.
:::

:::note
Wenn Sie das Template wechseln, bleiben eingegebene benutzerdefinierte Werte als versteckte Felder im Formular, wenn ihre Definition zu einem anderen Template verschoben wird.
:::

:::note
Ihr Editor-Inhalt wird wie eingegeben gespeichert, einschließlich Zeilenumbrüchen.
:::

:::note
Titel und Untertitel des Content Parts erscheinen über dem Text, wenn das Template sie anzeigt.
:::

:::note
Wenn ein benutzerdefiniertes Feld ein Auswahlfeld ist, sind seine Optionen durch das Template festgelegt. Sie können nur aus der angezeigten Liste wählen.
:::

:::note
Wenn ein benutzerdefiniertes Feld einen Standardwert hat, zeigt das Formular diesen Wert an, bis Sie ihn ändern.
:::

:::note
Die Editor-Höhe ist fest, und längerer Text scrollt im Editorbereich.
:::

:::tip
Sie können optionale benutzerdefinierte Felder leer lassen. Das Template entscheidet, ob und wie ein leeres Feld angezeigt wird.
:::

:::tip
Sie können formatierten Inhalt aus anderen Programmen einfügen. Prüfen Sie das Ergebnis, denn der Editor kann manche Formatierungen beibehalten oder verwerfen.
:::

## Siehe auch {/* #see-also */}
- [HTML](02-html.md) für rohes Markup
- [Plaintext](00-plaintext.md) für unformatierten Text
- [Text mit Bild](01-text-with-image.md) für Text mit einem Bild
- [Profil](../profile/01-profile.md) für die Editor-Einstellung Ihres Backend-Benutzers
