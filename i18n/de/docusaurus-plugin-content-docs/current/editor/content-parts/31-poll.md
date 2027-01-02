---
title: Umfrage
description: "Führen Sie eine Einfachauswahl-Umfrage durch und zeigen Sie die Ergebnisse nach der Abstimmung als Prozentbalken an."
sidebar_position: 31
---

# Umfrage

Verwenden Sie den Content Part **Poll**, um eine Einfachauswahl-Abstimmung hinzuzufügen. Besucher wählen eine Option aus und senden sie ab, dann sehen sie die Ergebnisse als Prozentbalken; jeder Besucher kann einmal pro IP-Adresse abstimmen.

![Umfrageeinstellungen im Artikelersteller](/img/manual/de/poll/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| CSS [class] | Optionale CSS-Klasse für den Umfragecontainer. |
| Button text | Text auf der Abstimm-Schaltfläche. |
| Choices | Antwortmöglichkeiten, eine pro Zeile. Jede Zeile ist mit dem Bild an derselben Position gepaart. |
| Image | Optionales Bild für jede Wahl. Wählen Sie Bilder aus dem Dateizentrum und verwenden Sie die Pfeilschaltflächen, um die Reihenfolge festzulegen. |
| Size | **Max. Breite** und **Max. Höhe** begrenzen die Wahlbilder in Pixeln. **Klick vergrößern** legt die Vergrößerungsoption für ausgewählte Bilder fest. |

### Beispielmöglichkeiten {/* #example-choices */}
```text
Yes
No
Not sure
```

## Hinweise {/* #notes */}
:::note
Die Auswahlmöglichkeiten sind einfacher Text. Zeilenumbrüche definieren die Reihenfolge der Antworten.
:::

:::note
Die Bildreihenfolge entspricht der Reihenfolge der Auswahlmöglichkeiten. Das erste Bild gehört zur ersten Auswahlzeile.
:::

:::note
Lassen Sie das Bildfeld leer, um nur Textauswahlmöglichkeiten anzuzeigen.
:::

:::note
Das Ergebnis zeigt jede Wahl, ihr Bild, einen Prozentsatz und einen Balken.
:::

:::note
**Max. Breite** begrenzt die Wahlbilder. Lassen Sie **Max. Höhe** auf 0, um die Bildproportionen zu erhalten.
:::

:::note
Abstimmungsformular und Ergebnis verwenden dieselben Bildgrößenbeschränkungen.
:::

:::note
**Klick vergrößern** wird mit den Bildern gespeichert, ändert aber in dieser Version die Umfragebilder nicht.
:::

:::note
Besucher sehen das Ergebnis sofort nach der Abstimmung. Spätere Besuche von derselben IP-Adresse zeigen die Ergebnistabelle.
:::

:::note
Die Umfrage speichert nur die Stimmsummen. Sie speichert keine einzelnen Stimmendatensätze.
:::

:::warning
Jeder Besucher stimmt einmal pro IP-Adresse ab. Nach der Abstimmung wird das Formular durch die Ergebnistabelle ersetzt.
:::

:::warning
Das Ändern der Reihenfolge der Auswahlzeilen ändert auch, welche gespeicherte Summe zu welchem Text gehört.
:::

## Siehe auch {/* #see-also */}
- [Formular](25-form.md)
- [Gästebuch/Kommentar](28-guestbook.md)
- [Frontend-Login](34-frontend-login.md)
