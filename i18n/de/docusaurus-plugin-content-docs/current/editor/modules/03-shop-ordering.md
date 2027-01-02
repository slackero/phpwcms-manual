---
title: Bestellungen
description: Prüfen Sie eingehende Bestellungen, öffnen Sie Bestelldetails und ändern Sie den Bestellstatus im Modul Shop/Produkte.
sidebar_position: 3
---

# Bestellungen

Der Tab **Bestellungen** listet alle offenen Bestellungen des Moduls Shop/Produkte auf. Öffnen Sie eine Bestellung, um die Kundenadresse, die bestellten Produkte, die Summen, die ausgewählte Zahlungsmethode und beide gespeicherten Bestell-E-Mails zu sehen. Der Tab öffnet sich zuerst, wenn Sie **Module** > **Shop/Produkte** auswählen.

![Seite Shop/Produkte mit geöffnetem Tab Orders und leerer Bestellliste](/img/manual/de/shop-ordering/01-orders.webp)

## Bestellungen anzeigen und bearbeiten {/* #view-and-handle-orders */}
1. Öffnen Sie **Module** > **Shop/Produkte**. Der Tab **Bestellungen** ist aktiv.
2. Lesen Sie die Bestellliste. Bestellungen sind nach Datum sortiert, die neueste zuerst.
3. Klicken Sie auf die Stift-Schaltfläche in einer Bestellzeile, um **Bestelldetails** zu öffnen.
4. Prüfen Sie die Adresse, die Bestellpositionen, die Summen und die gespeicherten E-Mails.
5. Verwenden Sie die Status-Schaltflächen, um die Bestellung zu aktualisieren.

## Spalten der Bestellliste {/* #order-list-columns */}
| Spalte | Inhalt |
| --- | --- |
| ord# | Bestellnummer. Ein Sprach-Flag erscheint, wenn die Sprachunterstützung aktiv ist. |
| date | Datum und Uhrzeit der Bestellung. |
| customer | Kundenname. |
| net total | Bestellsumme ohne Mehrwertsteuer. |
| gross total | Bestellsumme mit Mehrwertsteuer. |
| pay by | Bei der Kasse gewählte Zahlungsmethode. |

## Zeilenaktionen {/* #row-actions */}
| Aktion | Zweck |
| --- | --- |
| Edit order | Öffnet die Bestelldetailseite. |
| Mail to customer | Öffnet Ihr E-Mail-Programm mit der Kundenadresse und der Bestellnummer als Betreff. |
| Delete | Schließt die Bestellung. Die Bestellzeile bleibt in der Datenbank erhalten. |

## Bestelldetail {/* #order-detail */}
Das Bestelldetail zeigt die Rechnungsadresse einschließlich benutzerdefinierter Kassenfelder, die Positionstabelle mit Preisen, die Summenzeilen und die beiden Bestell-E-Mails. Die E-Mails bleiben nach dem Versand lesbar.

Verwenden Sie die Status-Schaltflächen, um die Bestellung zu markieren:

| Status-Schaltfläche | Bedeutung |
| --- | --- |
| Paid | Zahlung ist eingegangen. |
| Sent/Picked up | Ware wurde versendet oder abgeholt. |
| Completed | Bestellung ist abgeschlossen. |
| Return | Ware ist zurückgekommen. |

Eine neue Bestellung beginnt mit dem Status **NEW-ORDER**. Status-Schaltflächen kombinieren ihre Flags, sodass eine Bestellung gleichzeitig bezahlt und versendet sein kann. Die Meldung **Der Status der Bestellung wurde geändert.** bestätigt die Aktualisierung.

## Kassen-Schritte {/* #checkout-steps */}
Der Content Part **Warenkorb / Bestellung** durchläuft drei Schritte:

1. Der Besucher prüft den Warenkorb und öffnet die Kasse.
2. Der Besucher füllt Rechnungsadresse, E-Mail, Telefon und Zahlungsmethode aus.
3. Der Besucher akzeptiert die **AGB** und sendet die Bestellung ab.

Nach erfolgreichem Absenden sieht der Kunde die Bestätigung, und beide Bestell-E-Mails werden erstellt. Bei einem Fehler sieht der Kunde einen Fehlerbereich mit einer E-Mail-Ausweichlösung.

:::note
Der Warenkorb lebt in der Besuchersitzung. Er hat keine Backend-Ansicht.
:::

:::note
Die Bestellnummer ist zufällig oder folgt dem im Warenkorb-Content-Part festgelegten **Bestellnummernformat**, zum Beispiel `EN%05s`.
:::

:::note
Geschlossene und archivierte Bestellungen erscheinen nicht in der Liste.
:::

:::note
Bestandszahlen sinken bei einer erfolgreichen Bestellung, sofern **Bei Bestellung NICHT um die Bestellmenge verringern** in den Einstellungen nicht aktiv ist.
:::

:::note
Versandkosten, Rabatte und der Zuschlag für kleine Bestellungen stammen aus dem Tab **Einstellungen**.
:::

:::note
Die Kasse bietet alle im Tab **Einstellungen** aktivierten Zahlungsmethoden an. Standardmäßig sind alle sechs aktiviert: **PayPal**, **Kreditkarte**, **Vorauskasse**, **Nachnahme**, **Rechnung** und **Bar**. Das Modul hat kein Zahlungs-Gateway.
:::

:::note
Die Bestell-E-Mails verwenden die im Shop-Template festgelegten Betreffzeilen und senden von der Adresse **E-Mail Absender** in den Einstellungen.
:::

## Nächste Schritte {/* #next-steps */}
- Die Modulübersicht lesen: [Shop/Produkte](01-shop.md).
- Produkte und Kategorien verwalten: [Produkte und Kategorien](02-shop-catalog.md).
- Versand, Rabatte und Zahlungsmethoden ändern: [Shop-Einstellungen](04-shop-options.md).
