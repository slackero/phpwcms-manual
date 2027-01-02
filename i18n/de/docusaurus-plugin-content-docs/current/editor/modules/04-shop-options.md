---
title: Shop-Einstellungen
description: Legen Sie Währung, Mehrwertsteuer, Versand, Rabatte, Zahlungsmethoden und Produktoptionen für den Shop fest.
sidebar_position: 4
---

# Shop-Einstellungen

Der Tab **Einstellungen** enthält alle gemeinsamen Einstellungen des Moduls Shop/Produkte: Währung, Mehrwertsteuersätze, E-Mail-Adressen, Versandstufen, Zuschläge, Rabatte, Zahlungsmethoden, Bedingungen und API-Zugriff. Öffnen Sie **Module** > **Shop/Produkte** und wählen Sie den Tab **Einstellungen**.

![Tab Preferences mit Einstellungen für Währung, Mehrwertsteuer, Versand, Rabatte, Zahlungsmethoden und Bedingungen](/img/manual/de/shop-options/01-preferences.webp)

## Einstellungen bearbeiten {/* #edit-preferences */}
1. Öffnen Sie **Module** > **Shop/Produkte** und wählen Sie **Einstellungen**.
2. Ändern Sie die benötigten Einstellungen.
3. Klicken Sie auf **Sichern**. Die Schaltfläche wird nach der ersten Änderung aktiv.
4. Klicken Sie auf **Zurücksetzen**, um ungespeicherte Änderungen zu verwerfen.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Frontend language support | Erstellt Produktdatensätze pro Sprache und hält einen separaten Warenkorb pro Sprache. |
| Currency | Währungssymbol für Preise und Zusammenfassungen. |
| Unit - Weight | Gewichtseinheit-Suffix. Beispiele: `kg`, `oz`, `g`. |
| VAT rates | Mehrwertsteuersätze, die für Produkte angeboten werden, ein Satz pro Zeile. `0.00`, `7.00` und `19.00` sind als Standard enthalten. |
| Email new order (To) | Empfänger von E-Mails für neue Bestellungen. Trennen Sie mehrere Adressen mit `;`. |
| Email sender (From) | Absenderadresse der Bestell-E-Mails. |
| Shop target | Seiten-ID oder URL der Shop-Startseite für Kategorie- und Produkt-Links. |
| Cart target | Seiten-ID oder URL der Warenkorb-Seite. |
| Shipping | Versandmodus und Gebührenstufen. Siehe **Shipping modes** unten. |
| Self pickup | Ermöglicht die Selbstabholung in der Kasse. Schalten Sie **Versandkostenfrei** ein, um die Versandkosten für Abholbestellungen fallen zu lassen. |
| Starting address | Basisadresse für den Entfernungsversand. |
| Low order | Fügt Bestellungen unterhalb des angegebenen Nettobetrags einen Zuschlag hinzu. Legen Sie Schwelle, Zuschlag und Mehrwertsteuer fest. |
| Inventory | **Bei Bestellung NICHT um die Bestellmenge verringern** stoppt den Bestandsabzug nach einer Bestellung. |
| Discount | Bis zu drei Stufen, jeweils mit Prozent, Mindestnettobetrag und **Versandkostenfrei**. Die höchste passende Stufe gilt. |
| Payment method | Aktiviert Zahlungsmethoden in der Kasse. Siehe **Payment methods** unten. |
| Terms & conditions | Bedingungstext für die Kasse. Wählen Sie **Text** oder **HTML** als Format. |
| API | **Zugriff gestatten** schaltet die JSON-Bestell-API ein. Der **API-Schlüssel** schützt Anfragen. |

## Versandmodi {/* #shipping-modes */}
Wählen Sie ein Optionsfeld. Jeder Modus hat fünf Stufenzeilen:

- **Weight, max.** legt Gebühren nach Warenkorbgewicht in Kilogramm fest.
- **Price, Net** legt Gebühren nach der Bestellzwischensumme fest.
- **Entfernung (km)** legt Gebühren nach der Entfernung von der **Ausgangsadresse** zur Lieferadresse fest. Geben Sie einen Titel pro Stufe ein. Dieser Modus benötigt eine Internetverbindung, um Adressen nachzuschlagen.

## Zahlungsmethoden {/* #payment-methods */}
Aktivieren Sie die in der Kasse angebotenen Methoden:

- **Vorauskasse**
- **Nachnahme**
- **Rechnung**
- **Bar**

Das Formular listet außerdem **PayPal** und **Kreditkarte** mit **PayPal E-Mail** und unterstützten Kartenmarken auf. Das Modul speichert diese Auswahlen und zeichnet die Auswahl in der Bestellung auf, hat aber kein Zahlungs-Gateway. Es wird keine Karten- oder PayPal-Zahlung belastet.

## Produktoptionen {/* #product-options */}
Geben Sie Optionen in den Textbereich für Option 1 oder Option 2 im Produktformular ein. Jeder Textbereich enthält eine Option pro Zeile:

- Die erste Zeile ist der Dropdown-Titel, zum Beispiel `Size`.
- Jede folgende Zeile verwendet `Description|price|suffix`.

Beispiele:

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` ist die Dropdown-Beschriftung.
- `price` ist optional. `-50.00` zieht vom Basispreis ab, `=99.00` ersetzt den Basispreis, und jeder andere Wert addiert ihn.
- `suffix` ist optional und wird der Produktbestellnummer im Warenkorb angehängt.
- Ohne Optionszeile überspringt das Produkt das Dropdown.
- Wenn ein Produkt Optionen hat, muss der Besucher einen Wert wählen, bevor er es in den Warenkorb legt.

## Einstellungen des Shop-Content-Parts {/* #shop-content-part-settings */}
Wählen Sie im Content Part **Plug-in** das Shop-Modul und füllen Sie aus:

| Einstellung | Zweck |
| --- | --- |
| Shop template | Template-Datei für die Shop-Ausgabe. Leer lassen für das Standard-Template. |
| Shop action | **Kategorieliste**, **Einzelne Kategorie**, **Produktliste**, **Warenkorb / Bestellung** oder **Kleiner Warenkorb**. |
| Action settings | Optionen für die ausgewählte Aktion. |
| Configuration | **Eigene INI-Überschreibungen** für das gewählte Template. |

Das Panel **Aktionseinstellungen** ändert sich mit der ausgewählten Aktion:

- Kategorie-Aktionen: **Bezeichnung „Alle Produkte“**, Position, **Produktanzahl anzeigen**, **Produkte unter der Kategorie auflisten** und **Produkte sortieren nach**.
- **Einzelne Kategorie** fügt **Kategorie-ID** für die Menüwurzel hinzu.
- **Produktliste** fügt **Vorschaubildgröße**, **Vorschau auf Grösse schneiden** und **Vorschaubild-Lightbox** hinzu.
- **Warenkorb / Bestellung** fügt **Bestellnummernformat** hinzu, zum Beispiel `EN%05s` oder `RANDOM`.
- **Kleiner Warenkorb** fügt **Eigene Warenkorb-URL** hinzu.

## Nächste Schritte {/* #next-steps */}
- Die Modulübersicht lesen: [Shop/Produkte](01-shop.md).
- Produkte und Kategorien verwalten: [Produkte und Kategorien](02-shop-catalog.md).
- Eingehende Bestellungen prüfen: [Bestellungen](03-shop-ordering.md).
