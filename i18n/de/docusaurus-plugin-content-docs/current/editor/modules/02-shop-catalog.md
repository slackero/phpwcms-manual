---
title: Produkte und Kategorien
description: Fügen Sie Produkte hinzu und bauen Sie den Produktkategorienbaum im Modul Shop/Produkte auf.
sidebar_position: 2
---

# Produkte und Kategorien

Der Tab **Produkte** listet alle Shop-Produkte auf, und der Tab **Kategorien** baut den Kategorienbaum auf. Beide Tabs befinden sich unter **Module** > **Shop/Produkte**.

![Tab Products mit der Schaltfläche Add product, Filtern, Suche und Produktliste](/img/manual/de/shop-catalog/01-products.webp)

## Produkt hinzufügen {/* #add-a-product */}
1. Öffnen Sie **Module** > **Shop/Produkte** und wählen Sie den Tab **Produkte**.
2. Klicken Sie auf **Neues Produkt anlegen**.
3. Füllen Sie die Produktfelder aus. **Bestell-Nr.** und **Produkt** sind erforderlich.
4. Wählen Sie mindestens eine Kategorie in **Produktkategorie** aus.
5. Wählen Sie Bilder und Dateien aus dem Dateizentrum.
6. Klicken Sie auf **Sichern**.

## Produktliste {/* #product-list */}
- Verwenden Sie die beiden Status-Schaltflächen, um aktive Produkte, inaktive Produkte oder beide anzuzeigen.
- Geben Sie einen Begriff in das Suchfeld ein und klicken Sie auf die Such-Schaltfläche, um nach Bestellnummer, Modell, Produktname, Tag, Preis oder Beschreibung zu filtern.
- Wählen Sie die Anzahl der Produkte pro Seite in der Listenauswahl.
- Verwenden Sie die Stift-Schaltfläche zum Bearbeiten eines Produkts, die Augenschaltfläche zum Umschalten seiner Sichtbarkeit und die Löschen-Schaltfläche zum Entfernen.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Order number | Erforderliche Produktnummer, eindeutig unter Produkten derselben Sprache. |
| Model/type | Optionaler Modell- oder Typname. |
| Language | Sprache des Produkts, wenn **Frontend Sprachunterstützung** aktiv ist. |
| Product | Erforderlicher Produktname, der in Listen, Seitentitel und E-Mails angezeigt wird. |
| Additional | Optionale zweite Namenszeile. |
| Weight | Produktgewicht in der im Tab **Einstellungen** festgelegten Einheit. |
| Inventory | Bestandsmenge. Bestellungen verringern sie, sofern die Bestandsreduzierung in den Einstellungen nicht ausgeschaltet ist. |
| Unit | Verkaufseinheit, die mit dem Preis angezeigt wird. |
| Price | Produktpreis. |
| Gross | Aus: Geben Sie den Preis ohne Mehrwertsteuer ein. An: Geben Sie den Preis mit Mehrwertsteuer ein. |
| VAT | Mehrwertsteuersatz für das Produkt. |
| e.g. size | Textbereich für Option 1. Die erste Zeile ist der Dropdown-Titel. |
| e.g. color | Textbereich für Option 2. Verwendet dasselbe Zeilenformat wie Option 1. |
| Short description | Teaser-Text für Produktlisten und Fallback-Metabeschreibung. |
| Description | Vollständiger Produkttext im WYSIWYG-Editor. |
| Product info 1 | Zusätzliches Klartextfeld. |
| Product info 2 | Zusätzliches Klartextfeld. |
| Image | Produktbilder aus dem Dateizentrum. Das erste Bild ist das Listenbild. |
| Caption | Bildunterschriften für die ausgewählten Bilder. |
| Files | Herunterladbare Dateien, ausgewählt aus dem Dateizentrum. |
| Description | Beschriftungen für die ausgewählten Dateien. |
| Product link | Optionale externe Produkt-URL. |
| Product category | Eine oder mehrere Shop-Kategorien für das Produkt. |
| Tag (*,*) | Kommagetrennte Tags. |
| Order on request | Ersetzt die Warenkorb-Schaltfläche durch einen Anfrage-Link. Geben Sie den Link in **Anfrage-URL** ein. |
| Status | **Aktiviert** schaltet das Produkt ein. |
| List under "All products" | Zeigt das Produkt ohne aktiven Kategoriefilter an. |
| Product detail overwrites metadata | Produktdaten ersetzen die Artikel-Metadaten auf der Detailseite. |
| Allow Social Sharing | Fügt OpenGraph-Produktdaten zur Detailseite hinzu. |
| Save entry as duplicate | Speichert eine Kopie des Produkts. Wird nur beim Bearbeiten angezeigt. |

## Kategorie hinzufügen {/* #add-a-category */}
1. Wählen Sie den Tab **Kategorien** und klicken Sie auf **Neue Kategorie anlegen**.
2. Geben Sie den Kategorienamen in **Kategorie** ein.
3. Wählen Sie das übergeordnete Element in **Subkategorie von**, oder lassen Sie es leer für eine Kategorie der obersten Ebene.
4. Füllen Sie **Infotext** und **Sortierung** aus.
5. Lassen Sie **Aktiviert** eingeschaltet und klicken Sie auf **Sichern**.

Kategorien unterstützen eine Verschachtelungsebene. Eine Kategorie kann nur Kind einer Kategorie der obersten Ebene sein. Kategorienamen müssen eindeutig sein.

:::warning
Das Löschen einer Kategorie löscht auch ihre Unterkategorien.
:::

:::note
Inaktive und gelöschte Kategorien verschwinden aus der Produktauswahl und den Frontend-Listen.
:::

:::tip
Optionszeilen verwenden das Format `Description|price|suffix`. Siehe [Shop-Einstellungen](04-shop-options.md) für die Optionsregeln.
:::

:::note
Produkte ohne aktive Kategorie werden weiterhin angezeigt, wenn **Unter "Alle Produkte" listen** eingeschaltet ist.
:::

:::note
Die Größen von Produktbildern stammen aus dem Shop-Template, nicht aus Produktfeldern.
:::

:::note
Nur das erste Bild erscheint in Produktlisten. Die Detailansicht zeigt alle Bilder.
:::

:::note
Die Löschaktion blendet ein Produkt aus. Sie entfernt den Datensatz nicht aus der Datenbank.
:::

## Nächste Schritte {/* #next-steps */}
- Die Modulübersicht lesen: [Shop/Produkte](01-shop.md).
- Eingehende Bestellungen prüfen: [Bestellungen](03-shop-ordering.md).
- Währung, Mehrwertsteuer und Versand festlegen: [Shop-Einstellungen](04-shop-options.md).
