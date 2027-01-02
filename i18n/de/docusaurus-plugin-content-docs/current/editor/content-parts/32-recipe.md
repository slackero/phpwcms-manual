---
title: Rezept
description: "Zeigen Sie ein strukturiertes Rezept mit Zutaten, Zubereitungszeit, Nährwerten und Schwierigkeit an."
sidebar_position: 32
---

# Rezept

Verwenden Sie den Content Part **Kochrezept**, um ein Rezept mit Zutaten, Zeiten, Nährwerten, Schwierigkeit und Zubereitungsschritten zu speichern. Verwenden Sie Schlüsselwörter und Felder, um Rezepte zu filtern oder aufzulisten.

![Rezepteinstellungen im Artikelersteller](/img/manual/de/recipe/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Keywords | Durch Kommas getrennte Schlüsselwörter für Kategorien und Filter. Verwenden Sie Schlüsselwörter aus früheren Rezepten mit dem Schlüsselwortwähler wieder. |
| Template | Layout des Rezepts. |
| Zutaten (Ingredients) | Zutatenzeilen. Eine Zeile, die mit `*` beginnt, startet eine Gruppenüberschrift. Ein `\|` trennt Menge und Zutat. |
| Zuber.Zeit (Preparation time) | Zubereitungszeit in Minuten plus optionaler Text **Zusatz**. |
| Nährwert (Nutritional value) | Energiewert in kJ plus optionaler Text **Zusatz**. |
| Schwierigkeit (Difficulty) | Schwierigkeit von 1 bis 5. |
| Zubereitung (Preparation) | Schritt-für-Schritt-Anweisungen im Rich-Text-Editor. |

Beispiel für Zutatenzeilen:

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Hinweise {/* #notes */}
:::note
Eine Zeile ohne `|` zeigt die ganze Zeile ohne Menge.
:::

:::note
Schreiben Sie eine Zutat pro Zeile. Menge und Zutat werden am ersten `|` getrennt.
:::

:::note
Starten Sie eine neue Zutatengruppe mit `*` gefolgt vom Überschriftentext in derselben Zeile, zum Beispiel `* Dough`. Ein alleinstehendes `*` erzeugt eine leere Überschrift.
:::

:::note
Der Schwierigkeitswert wird als Zahl von 1 bis 5 an das Layout übergeben.
:::

:::note
Titel und Untertitel des Content Parts erscheinen nur, wenn das ausgewählte Layout sie ausgibt.
:::

:::note
Energie wird in kJ gespeichert. Das Layout kann den Wert auch in kcal anzeigen.
:::

:::note
Schlüsselwörter helfen Filtern und Listen, Rezepte zu finden. Trennen Sie mehrere Schlüsselwörter durch Kommas.
:::

:::note
Einige Rezeptfelder verwenden im Formular deutsche Beschriftungen. Die Beschriftungen in der obigen Tabelle entsprechen dem Formulartext.
:::

## Siehe auch {/* #see-also */}
- [FAQ](33-faq.md)
- [Custom CP](36-custom-cp.md)
- [Teaser/Link-Artikel](17-teaser-link-article.md)
