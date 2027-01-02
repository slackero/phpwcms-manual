---
title: Tabs
description: "Zeigen Sie benannte Registerkarten oder Akkordeon-Abschnitte innerhalb eines Content Parts an oder gruppieren Sie mehrere Content Parts."
sidebar_position: 35
---

# Tabs

Verwenden Sie den Content Part **Register (Tabs)**, um mehrere benannte Abschnitte anzuzeigen, die ohne Neuladen der Seite wechseln, etwa für Produktdetails, Anleitungen oder Fragen. Sie können auch separate Content Parts zu einem Registerkarten- oder Akkordeon-Block gruppieren.

![Tabs-Einstellungen des Content Parts im Artikelersteller](/img/manual/de/tabs/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout des Registerkartenblocks, etwa Registerkarten oder ein Akkordeon. |
| Disable WYSIWYG editor | Verwenden Sie für Registerkarteninhalte ein Textfeld statt des Rich-Text-Editors. |
| Add tab | Fügt der Liste eine neue Registerkarte hinzu. Ziehen Sie den Griff, um Registerkarten neu zu ordnen. Verwenden Sie die Papierkorb-Schaltfläche, um eine Registerkarte zu löschen. |
| Tab | Titel, der auf der Registerkarte oder Akkordeon-Überschrift angezeigt wird. |
| Headline | Optionale Überschrift über dem Registerkarteninhalt. |
| Link | Optionaler Weiterlesen-Link für die Registerkarte. |
| Text (multi-line) | Inhalt der Registerkarte. Die Beschriftung lautet **WYSIWYG HTML**, wenn **WYSIWYG Editor ausschalten** aktiviert ist, und **Text (mehrzeilig)**, wenn der Editor aktiviert ist. |
| Eye button | Zeigt die Registerkarte im Frontend an oder verbirgt sie. Eine verborgene Registerkarte behält ihren Inhalt. |
| Custom fields | Zusätzliche Felder, die das ausgewählte Template definiert, erscheinen für jede Registerkarte. |

## Hinweise {/* #notes */}
:::note
Der Registerkartentext wird in die Artikelsuche einbezogen.
:::

:::note
Die aktive Augenschaltfläche zeigt die Registerkarte an. Ein durchgestrichenes Auge verbirgt die Registerkarte, ohne ihren Inhalt zu löschen.
:::

:::note
Fügen Sie eine **Überschrift** hinzu, wenn der Registerkarteninhalt eine eigene Überschrift braucht. Diese Überschrift ist unabhängig vom Registerkartentitel.
:::

:::note
Ein **Link** fügt der Registerkarte einen Weiterlesen-Link hinzu. Er ersetzt nicht den Registerkarteninhalt.
:::

:::note
Benutzerdefinierte Felder erscheinen nur, wenn das ausgewählte Template sie definiert. Die Feldbeschriftungen stammen aus der Templatedefinition.
:::

:::note
Registerkartentitel und benutzerdefinierter Text akzeptieren `@@...@@`-Sprach-Tags. phpwcms ersetzt sie durch die Übersetzung für die Sprache des Besuchers.
:::

## Content Parts mit Subsection gruppieren {/* #group-content-parts-with-subsection */}
Verwenden Sie die Einstellung **Abschnitt** in den allgemeinen Content-Part-Einstellungen, um mehrere Content Parts zu einem Registerkarten- oder Akkordeon-Block zu kombinieren.

1. Setzen Sie **Anzeigen** jedes Content Parts auf denselben Bereich, üblicherweise **Hauptspalte**.
2. Setzen Sie **Abschnitt** auf **Register (Tabs)** oder **Gruppe (Accordion)**.
3. Geben Sie für alle Content Parts, die zusammengehören, dieselbe **Nummer** ein.
4. Geben Sie einen **Abschnittstitel** ein, wenn der Block eine Überschrift braucht.
5. Speichern Sie die Content Parts. Sie erscheinen zusammen in einem Block in der Reihenfolge des Artikels.

Content Parts mit unterschiedlichen **Nummer**-Werten bilden getrennte Registerkarten- oder Akkordeon-Blöcke.

## Siehe auch {/* #see-also */}
- [FAQ](33-faq.md)
- [Sprachen](../languages/01-languages.md)
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
