---
title: Adressen
description: Verwalten Sie Adress- und Kontaktdatensätze im Backend und zeigen Sie sie in einem Adress-Finder im Frontend an.
sidebar_position: 8
---

# Adressen

Das Modul Adressen verwaltet Firmen- und Kontaktdatensätze im Backend. Öffentliche, aktive Datensätze erscheinen in einem filterbaren Adress-Finder im Frontend. Öffnen Sie **Module** im Hauptmenü und wählen Sie **phpwcms Adressen**.

![phpwcms-Adressverwaltung mit der Schaltfläche Add entry, Länderfilter und Adressliste](/img/manual/de/addresses/01-addresses.webp)

## Adresse hinzufügen {/* #add-an-address */}
1. Öffnen Sie **Module** > **phpwcms Adressen**.
2. Klicken Sie auf **Neuer Eintrag**.
3. Füllen Sie **Firma** oder **Name** aus. Firma oder Nachname ist erforderlich.
4. Geben Sie die Postanschrift und Kontaktdaten ein.
5. Wählen Sie **Land** und bei Bedarf die Länder in **Auch für**.
6. Schalten Sie **Öffentlich** ein, um den Eintrag im Frontend-Finder anzuzeigen.
7. Lassen Sie **Aktiv** eingeschaltet und speichern Sie den Eintrag.

## Listenansicht {/* #list-view */}
Die Seitenüberschrift lautet **phpwcms Adressverwaltung**. Die Liste zeigt **Company/Name**, **Stadt**, **C**, **S** und **Aktionen**.

- Geben Sie einen Begriff in das Suchfeld ein, um nach Vorname, Nachname, Firma, Stadt, Postleitzahl, Straße, Zusatz oder E-Mail zu filtern.
- Wählen Sie ein Land im Filter **Land**, um die Liste einzuschränken.
- Verwenden Sie die Status-Schaltflächen, um zwischen aktiven und inaktiven Einträgen umzuschalten.
- Wählen Sie die Anzahl der Zeilen pro Seite in der Listenauswahl.
- Verwenden Sie die Aktionen, um einen Eintrag zu bearbeiten, zu verifizieren oder zu löschen.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Representation office | Markiert den Eintrag als Vertretung. |
| Company | Firmenname. Firma oder **Name** ist erforderlich. |
| Location | Ortsname für den Eintrag. |
| Title / Forename / Name | Personenfelder. |
| Street / Addition / City / Zip code / Region | Postanschrift. |
| Country | Hauptland des Eintrags. |
| Also for | Zusätzliche Länder, in denen der Eintrag im Finder erscheint. |
| Phone / Fax / Mobile / Website / Email | Kontaktfelder. Das E-Mail-Format wird validiert. |
| Language | Sprache des Eintrags. |
| Files | Angehängte Dateien mit Beschreibungen. |
| Annotation | Freie Textnotiz. |
| Zip code area | Gruppierungswert für den Finder. |
| Geo latitude / Geo longitude | Koordinaten für die Kartenausgabe. |
| Get coordinates | Füllt Breiten- und Längengrad aus der Postanschrift. |
| Show map | Öffnet einen Google-Maps-Link zu den Koordinaten. |
| Sort | Sortierreihenfolge im Frontend-Finder. |
| Public | Nur öffentliche Einträge erscheinen im Frontend-Finder. |
| Active | Status des Datensatzes. |

## Frontend-Finder {/* #frontend-locator */}
1. Erstellen oder bearbeiten Sie den Artikel, der die Adressliste anzeigen soll.
2. Fügen Sie den Platzhalter `{PHPWCMS-ADDRESS-LOCATOR}` in den Artikeltext oder das Template ein.
3. Speichern und veröffentlichen Sie den Artikel.

Der Finder zeigt nur Datensätze mit eingeschaltetem **Öffentlich** und **Aktiv** an. Besucher können nach Kontinent, Land, Stadt, Postleitzahl und Freitext filtern. Jede Karte zeigt die Kontaktdaten, und optionale Ansprechpartner sowie angehängte Dateien werden in der Karte ausgeklappt.

:::note
Das Layout des Finders ist fest und folgt den Bootstrap-Stilen der Website. Es hat keine Template-Auswahl.
:::

:::note
Einträge werden nach **Sortierwert**, Postleitzahl und Firma sortiert.
:::

:::tip
**Koordinaten holen** benötigt Straße, Postleitzahl und Stadt.
:::

:::note
Das Löschen eines Eintrags blendet ihn aus. Es entfernt den Datensatz nicht aus der Datenbank.
:::

:::note
Es gibt keinen CSV-Import und -Export für Adressdatensätze.
:::

:::note
Newsletter-Abonnenten sind von diesem Modul getrennt. Sie befinden sich unter **Newsletter**, siehe [Newsletter-Abonnenten](../messaging/02-subscribers.md).
:::

## Siehe auch {/* #see-also */}
- Den Platzhalter zu einer Seite hinzufügen: [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
- Replacement Tags nachschlagen: [Replacement Tags](../../integrator/replacement-tags/01-overview.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
