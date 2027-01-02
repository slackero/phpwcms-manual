---
title: FAQ
description: "Zeigen Sie eine Frage mit einer formatierten Antwort und einem optionalen Bild an."
sidebar_position: 33
---

# FAQ

Verwenden Sie den Content Part **FAQ**, um eine Frage mit ihrer Antwort anzuzeigen, und fügen Sie einen FAQ-Content-Part pro Frage hinzu, um eine Liste aufzubauen. Mitgelieferte Layouts können Einträge als Karten oder als aufklappbare Akkordeons anzeigen.

![FAQ-Einstellungen im Artikelersteller](/img/manual/de/faq/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout von Frage und Antwort, etwa Karten oder ein aufklappbares Akkordeon. |
| Question | Frage als einfacher Text. Sie wird als Überschrift angezeigt. |
| Answer | Formatierte Antwort im Rich-Text-Editor. |
| Image | Optionales Bild aus dem Dateizentrum. Verwenden Sie die Löschen-Schaltfläche, um es zu entfernen. |
| Size | **Max. Breite** und **Max. Höhe** begrenzen das Bild in Pixeln. **Klick vergrößern** verlinkt das Bild mit einer größeren Ansicht. |
| Caption | Text unter dem Bild. Die erste Zeile wird als Bildunterschriftentext angezeigt. Weitere Zeilen legen Link- und Titeldaten der Bildunterschrift fest. |

### Bild und Bildunterschrift {/* #image-and-caption */}
- Wählen Sie ein Bild aus dem Dateizentrum. Die Vorschau erscheint neben dem Bildunterschriftenfeld.
- Die erste Bildunterschriftenzeile wird unter dem Bild ausgegeben.
- Weitere Bildunterschriftenzeilen legen Bildlink und Titel fest.
- Ein Link in der Bildunterschrift hat Vorrang vor dem Link **Klick vergrößern**.

## Hinweise {/* #notes */}
:::note
Das Feld Question ist einfacher Text. Verwenden Sie das Feld Answer für Formatierung, Listen und Links.
:::

:::note
Die Liste **Vorlage** bietet die Templates des aktiven Template-Sets (zum Beispiel `bootstrap-5:accordion.tmpl`) sowie `default.tmpl`. Wenn kein Template gespeichert ist, fällt phpwcms auf `faq.tmpl` aus dem aktiven Template-Set zurück, das Titel und Untertitel des Content Parts ausgibt, wenn sie ausgefüllt sind. Nur der integrierte Fallback und `default.tmpl` blenden sie aus.
:::

:::note
Wenn Sie das Bildfeld leer lassen, zeigt der FAQ-Eintrag nur Frage und Antwort.
:::

:::note
Mitgelieferte Akkordeon-Layouts lassen jeden Eintrag einzeln aufklappen. Karten zeigen alle Inhalte auf einmal.
:::

:::note
Das Template steuert, ob die Frage als Überschrift oder als Schaltfläche erscheint.
:::

:::note
**Max. Breite** und **Max. Höhe** begrenzen das mit der Antwort angezeigte Bild.
:::

:::note
Das Feld **Antwort** akzeptiert dieselbe Rich-Text-Formatierung wie andere Rich-Text-Felder.
:::

:::note
Ein Link in der Bildunterschrift hat Vorrang vor **Klick vergrößern**.
:::

:::tip
Fügen Sie einen Content Part pro Frage hinzu. Verwenden Sie dasselbe **Vorlage** für alle Einträge einer FAQ-Liste.
:::

:::tip
Verwenden Sie die Löschen-Schaltfläche neben **Bild**, um ein Bild vor dem Speichern zu entfernen.
:::

:::tip
Prüfen Sie die FAQ-Liste im Frontend, nachdem Sie das **Vorlage** eines Eintrags geändert haben.
:::

:::tip
Halten Sie den Fragetext kurz, damit die Überschrift oder Akkordeon-Schaltfläche lesbar bleibt.
:::

## Siehe auch {/* #see-also */}
- [Rezept](32-recipe.md)
- [Custom CP](36-custom-cp.md)
- [Tabs](35-tabs.md)
