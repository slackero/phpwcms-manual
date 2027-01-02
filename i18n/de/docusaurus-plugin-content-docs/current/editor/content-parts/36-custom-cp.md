---
title: "Custom CP"
description: "Zeigen Sie strukturierte Datenzeilen mit Feldern und Layouts an, die in Custom Content Parts definiert sind."
sidebar_position: 36
---

# Custom CP

Verwenden Sie den Content Part **Custom CP**, um Datensätze auf Basis einer Definition aus dem Verwaltungsbereich **Custom Content Parts** anzuzeigen. Ein Administrator legt Felder, Modus und Layout fest; Redakteure füllen die Werte für jeden Artikel aus.

![Custom-CP-Einstellungen im Artikelersteller](/img/manual/de/custom-cp/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout für diesen benutzerdefinierten Content Part. Templates für dieselbe Definition erscheinen zuerst. |
| Item | Ein Datensatz. Im Modus **Einzelnes Element** zeigt das Formular einen Datensatz. Im Modus **Repeater (Liste)** klicken Sie auf **Hinzufügen**, um weitere Datensätze zu erstellen, ziehen Sie den Griff, um sie neu zu ordnen, und verwenden Sie die Papierkorb-Schaltfläche, um einen Datensatz zu löschen. |
| Definition fields | Die vom Administrator definierten Felder. Jede Beschriftung, jeder Feldtyp und jede Anweisung stammt aus der Definition. |

### Feldtypen {/* #field-types */}
| Feld | Zweck |
| --- | --- |
| Text (Single line) | Einzeiliger Text. |
| Textarea | Mehrzeiliger Text, optional als HTML oder Markdown gerendert. |
| WYSIWYG Editor | Rich-Text-Inhalt im Editor. |
| Dropdown (Select) | Eine Option aus einem Menü auswählen. |
| Radio (Option) | Eine Option aus Optionsfeldern auswählen. |
| Checkbox / Toggle | Ein-/Aus-Schalter. |
| Integer Number | Ganzzahl. |
| Decimal / Float | Zahl mit Nachkommastellen. |
| Color Picker | Farbwert. |
| Date | Datumswert. |
| File Download | Datei aus dem Dateizentrum. |
| Image Picker | Bild aus dem Dateizentrum. |
| URL / Link | Webadresse oder Link. |

## Hinweise {/* #notes */}
:::note
Definitionen werden in **Design → Custom Content Parts** erstellt und bearbeitet. Administratoren bauen dort die Felder und Modi und gestalten das Ausgabe-Template. Siehe [Benutzerdefinierte Content Parts erstellen und gestalten](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Einzelnes Element** zeigt einen Datensatz mit allen Feldern. **Repeater (Liste)** zeigt einen oder mehrere Datensätze in einer sortierbaren Liste.
:::

:::note
Das Formular zeigt nur die Felder, die für den ausgewählten benutzerdefinierten Content Part definiert sind. Feldbeschriftungen und Anweisungen stammen aus der Definition.
:::

:::note
Textfelder können je nach Felddefinition als einfacher Text, HTML, Markdown oder WYSIWYG gerendert werden. Verwenden Sie das Feld so, wie es der Administrator konfiguriert hat.
:::

:::note
Werte können `@@...@@`-Sprach-Tags verwenden. phpwcms ersetzt jedes Tag durch die Übersetzung für die Sprache des Besuchers.
:::

:::note
Wählen Sie **Vorlage**, um ein für diese Definition vorbereitetes Layout zu verwenden. Das Standardlayout gilt, wenn kein Template ausgewählt ist.
:::

:::warning
Änderungen an einer Definition wirken sich auf alle Content Parts aus, die sie verwenden.
:::

## Siehe auch {/* #see-also */}
- [Benutzerdefinierte Content Parts erstellen und gestalten](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Rezept](32-recipe.md)
- [Tabs](35-tabs.md)
- [Sprachen](../languages/01-languages.md)
