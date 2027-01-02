---
title: "E-Mail-Formulargenerator [alt]"
description: "Erstellen Sie ein einfaches Kontaktformular aus einem Textblock mit Feldcodes und mailen Sie die Werte."
sidebar_position: 26
---

# E-Mail-Formulargenerator [alt]

Verwenden Sie den Content Part **Email form generator [old]**, um ein einfaches Formular aus einem Textblock mit Feldcodes zu erstellen und die übermittelten Werte zu mailen.

:::warning
Dieser Content Part ist veraltet. Verwenden Sie für neue Formulare [Formular](25-form.md).
:::

![Das Formular des Content Parts Email form generator (old)](/img/manual/de/email-form-old/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Subject | Betreffzeile der E-Mail. |
| Recipient | Gespeicherte Empfängeradresse. Die E-Mail wird immer an den globalen Formular-Empfänger zugestellt, den der Administrator festgelegt hat. |
| Button text | Text auf der Absenden-Schaltfläche. Standard ist **Send**. |
| Send as | E-Mail-Format: **Text** oder **HTML**. |
| Form fields | Felddefinitionen, ein Feld pro Zeile, im Format `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Feldcodes {/* #field-codes */}
| Code | Bedeutung |
| --- | --- |
| `IT` | Einzeiliges Textfeld. |
| `IN` | Einzeiliges Textfeld, das nur Zahlen akzeptiert. |
| `IP` | Passwortfeld. |
| `IH` | Verstecktes Feld. |
| `TA` | Mehrzeiliger Textbereich. |
| `SM` | Auswahlmenü. Trennen Sie Optionen mit `#` als `value%text`-Paare. |
| `SL` | Auswahlliste mit mehreren Auswahlmöglichkeiten. |
| `IC` | Kontrollkästchengruppe. |
| `IR` | Optionsfeldgruppe. |
| `SC` | Länderauswahlmenü. |
| `CA` | Captcha-Code mit Bild. Immer erforderlich. |

## Hinweise {/* #notes */}
:::note
Ein `required`-Wert von `1` markiert das Feld als Pflichtfeld. Das Captcha-Feld ist immer erforderlich.
:::

:::note
Zeilen, die nicht mit einem bekannten Feldcode beginnen, werden ignoriert.
:::

:::note
Der Content Part verwendet ein festes Layout ohne Templates. Er hat keine Fehlermeldungen pro Feld, keine Ergebnisspeicherung und kein Double Opt-in.
:::

:::note
Die Formular-E-Mail wird als einfache Texttabelle an den globalen Formular-Empfänger gesendet, der vom Administrator konfiguriert wurde.
:::

:::note
Das Formular prüft den Referrer, begrenzt die Anzahl der Übermittlungen pro Minute von derselben Adresse und beantwortet fehlgeschlagene Prüfungen mit einer übersetzten Fehlerseite.
:::

:::note
Manuell hinzugefügte versteckte Felder können Formularsprache, Zeichensatz, Empfängername, Fehlerbeschriftungen und Weiterleitungsziele festlegen.
:::

:::tip
Verwenden Sie stattdessen den aktuellen Content Part [Formular](25-form.md). Er bietet Templates, Feldprüfungen, Ergebnisspeicherung, Uploads und Newsletter-Opt-in.
:::

## Siehe auch {/* #see-also */}
- [Formular](25-form.md)
- [Newsletter](27-newsletter-cp.md)
- [Gästebuch/Kommentar](28-guestbook.md)
