---
title: "E-Card"
description: "Lassen Sie Besucher ein Bild auswählen und es mit einer persönlichen Nachricht als E-Card per E-Mail versenden."
sidebar_position: 24
---

# E-Card

Verwenden Sie den Content Part **E-Card**, um ein Grußkarten-Formular zum Auswählen und Versenden anzuzeigen. Ein Besucher wählt ein Bild aus, gibt Absender- und Empfängerdaten sowie eine optionale Nachricht ein, und die Website mailt die Karte an den Empfänger.

![Das Formular des Content Parts E-card](/img/manual/de/ecard/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Subject | Betreffzeile der E-Card-E-Mail. Leer lassen, um die Bildunterschrift zu verwenden. |
| Selector | Wie der Besucher eine Karte auswählt: **Radio Button** zeigt ein Optionsfeld unter jedem Bild; **JavaScript Funktionalität** verwendet Ihren Hover- und Klick-Code auf der Bildunterschrift. |
| onMouseOver | Code, der ausgeführt wird, wenn der Besucher auf eine Kartenunterschrift zeigt. Wird nur im JavaScript-Modus verwendet. |
| onClick | Code, der ausgeführt wird, wenn der Besucher auf eine Kartenunterschrift klickt. Wird nur im JavaScript-Modus verwendet. |
| onMouseOut | Code, der ausgeführt wird, wenn der Besucher eine Kartenunterschrift verlässt. Wird nur im JavaScript-Modus verwendet. |
| Image | Bilder, die als Karten angeboten werden. Wählen Sie sie im Bildbrowser aus und ordnen Sie sie dann mit **Nach oben** und **Nach unten**. |
| Alignment | Ausrichtung der Kartenauswahl: **Links (Standard)**, **Zentriert** oder **Rechts**. |
| Size | Größe des Kartenbilds. Legen Sie **Max. Breite** und **Max. Höhe** in Pixeln fest. Lassen Sie einen Wert auf 0, um das Bild proportional zu halten. |
| Column | Anzahl der Kartenbilder pro Zeile, von 1 bis 25. |
| Image space | Horizontaler Abstand zwischen Kartenbildern in Pixeln. |
| Click enlarge | Wird mit dem Content Part gespeichert, aber der E-Card-Renderer verwendet sie nicht; die Option hat keine Wirkung. |
| Title/e-card | Eine Bildunterschriftenzeile pro Bild, in derselben Reihenfolge wie die Bilder. Eine Zeile, die mit `~` beginnt, wird nur als Bildunterschrift verwendet und das Bild nicht als Karte angeboten. Fügen Sie einen zweiten Teil nach `\|` hinzu, um die erste Zeile für die Auswahlliste zu behalten. |
| Form tmpl | HTML-Layout des Formulars. |
| Sent tmpl | HTML-Layout der Nachricht, die nach erfolgreichem Versand angezeigt wird. |
| Mail tmpl | HTML-Layout der E-Mail, die der Empfänger erhält. Leer lassen, um das integrierte Layout zu verwenden. |

## E-Card konfigurieren {/* #configure-the-e-card */}
1. Optional: Geben Sie den E-Mail-**Betreff** ein. Lassen Sie ihn leer, um die Bildunterschrift als Betreff zu verwenden.
2. Wählen Sie den **Auswahlart**: **Radio Button** oder **JavaScript Funktionalität**. Füllen Sie **onMouseOver**, **onClick** und **onMouseOut** nur für den JavaScript-Modus aus.
3. Wählen Sie die Kartenbilder mit dem Bildbrowser aus und ordnen Sie sie dann mit **Nach oben** und **Nach unten**.
4. Legen Sie **Ausrichtung**, **Grösse** (**Max. Breite** und **Max. Höhe**), **Spalten** und **Bildabstand** fest.
5. **Klick vergrößern** hat keine Wirkung auf E-Cards; lassen Sie die Option aus.
6. Geben Sie eine Bildunterschriftenzeile pro Bild in **Titel/E-Card** ein. Eine Zeile, die mit `~` beginnt, wird nur als Bildunterschrift angezeigt und nicht als Karte angeboten.
7. Optional: Bearbeiten Sie die Layouts **Formular**, **Gesendet** und **E-Mail**.
8. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
Ein erfolgreicher Versand zeigt den Bestätigungstext und mailt die Karte sofort. Im Backend wird nichts gespeichert.
:::

:::note
Die Layouts für Formular, Bestätigung und E-Mail verwenden Platzhalter wie `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###` und `###ECARD_SUBJECT###`. Die Auswahlliste ersetzt `###ECARD_CHOOSER###`; ein form-Tag wird automatisch um Ihr Layout gelegt, lassen Sie also `<form>`-Tags weg.
:::

:::note
Die Karte wird mit den E-Mail-Einstellungen der Website versendet.
:::

:::warning
Der Besucher muss gültige E-Mail-Adressen für Absender und Empfänger eingeben. Wenn eine Adresse fehlt oder ungültig ist, zeigt das Formular einen Fehler und behält die eingegebenen Werte.
:::

## Siehe auch {/* #see-also */}
- [Formular](25-form.md)
- [Bilder](09-images.md)
- [Dateizentrum](../files-images/01-file-center.md)
