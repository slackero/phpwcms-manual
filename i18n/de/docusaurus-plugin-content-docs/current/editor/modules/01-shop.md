---
title: Shop/Produkte
description: Verwalten Sie Produkte, Kategorien, Bestellungen und Shop-Einstellungen im Modul Shop/Produkte.
sidebar_position: 1
---

# Shop/Produkte

Das Modul Shop/Produkte fügt phpwcms einen kleinen Online-Shop hinzu. Es enthält Produkte und Kategorien, einen Warenkorb und eine Kasse, Bestell-E-Mails und ein Bestell-Backend. Öffnen Sie **Modules** im Hauptmenü und wählen Sie **Shop/Products**. Das Modul ist verfügbar, wenn Ihre Benutzergruppe Zugriff auf den Shop hat.

![Backend von Shop/Produkte mit den Tabs Orders, Products, Categories und Preferences](/img/manual/de/shop/01-shop.webp)

## Backend-Tabs {/* #backend-tabs */}
Die Modulseite trägt den Titel **Shop/Products** und hat vier Tabs. Der Tab **Orders** öffnet sich zuerst.

| Tab | Zweck |
| --- | --- |
| Orders | Eingehende Bestellungen anzeigen, Bestelldetails öffnen, den Bestellstatus ändern, dem Kunden schreiben und Bestellungen löschen. |
| Products | Produkte erstellen und bearbeiten, einschließlich Preisen, Bestand, Beschreibungen, Bildern, Dateien und Optionen. |
| Categories | Den Kategorienbaum der Produkte aufbauen. |
| Preferences | Währung, Mehrwertsteuersätze, E-Mail-Adressen, Versand, Rabatte, Zahlungsmethoden, Bedingungen und API-Zugriff festlegen. |

:::note
Produkte, Kategorien, Bestellungen und Einstellungen bleiben auf derselben Modulseite.
:::

## Frontend-Grundlagen {/* #frontend-basics */}
1. Erstellen Sie die Seiten für den Shop, die Produktliste und den Warenkorb.
2. Öffnen Sie **Articles** und bearbeiten Sie den Artikel, der den Shop anzeigt.
3. Fügen Sie den Content Part **Plug-in** hinzu und wählen Sie das Shop-Modul aus.
4. Wählen Sie die **Shop action** für die Seite: **Category list**, **Single category**, **Product list**, **Cart / order** oder **Small cart**.
5. Legen Sie **Shop target** und **Cart target** im Tab **Preferences** auf die Seiten-IDs oder URLs Ihrer Shop- und Warenkorb-Seiten fest.

Eine Shop-Seite zeigt das Kategorienmenü, eine Produktliste oder Produktdetail, oder den Warenkorb und die Kasse. Mehrere Shop-Content-Parts auf derselben Seite verwenden das Template und die Einstellungen des ersten.

:::note
Kategorie- und Produkt-Links verwenden die Seite **Shop target**. Warenkorb-Links verwenden die Seite **Cart target**.
:::

:::note
Der Warenkorb wird in der Besuchersitzung gehalten und geleert, wenn die Sitzung endet.
:::

## Zahlungsmethoden {/* #payment-methods */}
Die Kasse bietet die im Tab **Preferences** aktivierten Zahlungsmethoden an. Standardmäßig sind alle sechs Methoden aktiviert:

- **PayPal**
- **Credit card**
- **Advance payment**
- **Cash on delivery**
- **On account**
- **Cash**

Das Modul hat kein Zahlungs-Gateway. Es speichert die ausgewählte Methode in der Bestellung und fügt sie den Bestell-E-Mails hinzu. Jede Online-Karten- oder PayPal-Zahlung benötigt eine separate Integration.

:::note
Bestellnummern und Statuswerte werden beim Anlegen einer Bestellung gesetzt und im Tab **Orders** geändert.
:::

## Nächste Schritte {/* #next-steps */}
- Produkte hinzufügen und den Kategorienbaum aufbauen: [Produkte und Kategorien](02-shop-catalog.md).
- Bestellungen prüfen und bearbeiten: [Bestellungen](03-shop-ordering.md).
- Shop-Einstellungen und Content-Part-Optionen festlegen: [Shop-Einstellungen](04-shop-options.md).
