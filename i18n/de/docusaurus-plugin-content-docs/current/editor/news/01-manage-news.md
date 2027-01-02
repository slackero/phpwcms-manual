---
title: News-Einträge verwalten
description: Erstellen, bearbeiten, filtern und sortieren Sie News-Datensätze auf der Backend-Seite News und zeigen Sie sie mit dem Content Part News an.
sidebar_position: 1
---

# News-Einträge verwalten

News-Einträge sind Datensätze, die getrennt von Artikeln bestehen. Sie erstellen und bearbeiten sie auf der Backend-Seite **Newsverwaltung**, und ein **Newsverwaltung**-Content-Part auf einem Artikel listet sie auf und öffnet sie als Detailseiten. Dieselben Datensätze speisen die Suche, Teaser-Tag-Filter und RSS-Feeds.

![Die Seite News mit Eintragsliste, Filtern und der Schaltfläche Create news entry](/img/manual/de/news-backend/01-news-list.webp)

## Bevor Sie beginnen {/* #before-you-start */}
- Ihr Konto hat die Berechtigung **Newsverwaltung**. Fragen Sie einen Administrator, wenn der Eintrag im Menü **Artikelverwaltung** fehlt. Siehe [Benutzer und Benutzergruppen](../../administrator/users-usergroups/01-users-and-usergroups.md).
- Sie wissen, welcher Artikel die Liste enthält. Der Content Part **Newsverwaltung** erstellt die Listen- und Detailansicht. Siehe [News](../content-parts/19-news.md).

## Seite News öffnen {/* #open-the-news-page */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü.
2. Wählen Sie **Newsverwaltung** im Untermenü.

Die Seite listet jeden News-Eintrag mit Titel, Startdatum, Enddatum, Sortierdatum, Priorität und Zeilenaktionen auf. Die Symbolleiste über der Liste filtert sie:

| Steuerelement | Wirkung |
| --- | --- |
| Augen- und durchgestrichene Augenschaltflächen | Schaltet um, ob aktive Einträge, inaktive Einträge oder beide gelistet werden. Standardmäßig sind beide aktiv |
| **Sortierwert** drop-down | Sortiert nach Priorisierung, Titel, Startdatum, Enddatum oder Sortierdatum, auf- oder absteigend |
| **Tag** drop-down | Begrenzt die Liste auf Einträge, die ein News-Tag tragen |
| Search field and **Filter** button | Begrenzt die Liste auf Einträge, deren Titel oder Text den Begriff enthält |
| Items-per-page drop-down | Anzahl der Einträge pro Listenseite |
| **Neue News erstellen** | Öffnet das leere News-Formular |

![Formular für einen News-Eintrag mit Titel, Textformat, Datumsangaben, Tags und Status-Schaltern](/img/manual/de/news-backend/02-news-form.webp)

## News-Eintrag erstellen oder bearbeiten {/* #create-or-edit-a-news-entry */}
1. Klicken Sie auf **Neue News erstellen** oder auf die Bearbeiten-Schaltfläche einer Listenzeile.
2. Füllen Sie die Formularfelder aus, siehe Tabelle unten.
3. Klicken Sie auf **Erstellen** (bestehender Eintrag: **Aktualisieren**), um im Formular zu bleiben, oder auf **Sichern**, um zur Liste zurückzukehren.

| Feld | Zweck |
| --- | --- |
| Content title | Überschrift des Eintrags. Erforderlich; das Speichern wird abgelehnt, wenn es leer ist |
| Subtitle | Optionale zweite Zeile unter dem Titel |
| Text format | Format des Teaser-Texts: **Einfacher Text**, **Markdown**, **Textile** oder **Line breaks** (`br`) |
| Teaser text | Zusammenfassung, die in der Liste angezeigt und in der Detailansicht als Seitenbeschreibung verwendet wird |
| Start date and time | Datum, ab dem der Eintrag erscheint; Einträge mit einem Startdatum in der Zukunft bleiben ausgeblendet |
| End date and time | Datum, nach dem der Eintrag als archiviert gilt |
| Sorting date and time | Datum, das die Sortierung nach **Sortierdatum** des Content Parts News verwendet |
| Title | URL-Titel für Alias und Links |
| Alias | URL-Name der Detailansicht. Klicken Sie auf das Alias-Label, um es aus dem Titel zu füllen |
| Author | Name, der als Autor angezeigt wird |
| Place | Ortszeile für den Eintrag; verfügbar als Sortierfeld im Content Part |
| Tags | Kommagetrennte News-Tags. Vorhandene Tags werden vorgeschlagen; bestätigen Sie jedes mit der Tabulatortaste |
| Language | Sprache des Eintrags. Wird angezeigt, wenn die Installation mehr als eine Sprache verwendet |
| Prioritization | Prioritätswert; **Priorisierung anwenden** im Content Part listet höhere Werte zuerst auf |
| Template | Content-Part-Template für Listen- und Detail-Markup. **Standard** verwendet das aktive Template-Set |
| More URL/ID | Ziel des Weiterlesen-Links, zum Beispiel eine externe URL oder ein Artikel |
| Template image, file and caption | Optionales Bild und Download-Datei mit Titel, Beschreibung, Urheberrecht und Alternativtext für den Eintrag |
| [More…] link | Schaltet den Detail-Link ein. Detail-Links funktionieren nur für Einträge mit diesem eingeschalteten Schalter |
| No search | Hält den Eintrag aus dem Suchindex und der Website-Suche heraus |
| Allow Social Sharing | Fügt OpenGraph-Metadaten für den Eintrag hinzu |
| Available after end date (archive) | Hält den Eintrag nach seinem Enddatum verfügbar, statt ihn auszublenden |
| Save entry as duplicate | Speichert das Formular als neuen Eintrag, statt den aktuellen zu überschreiben |
| Publish | Macht den Eintrag im Frontend und in der Liste aktiv |

Das Formular bietet außerdem die Schaltflächen **Bildbrowser öffnen** und **Dateibrowser öffnen**, um Template-Bild und -Datei aus dem Dateizentrum zu wählen, sowie die Felder **Beschreibung** und **Website** für die Metadaten des Eintrags.

## Kopieren, umschalten und löschen {/* #copy-toggle-and-delete */}
Jede Listenzeile bietet vier Schaltflächen: Die Augenschaltfläche schaltet den Eintrag zwischen aktiv und inaktiv um, die Stift-Schaltfläche öffnet das Bearbeitungsformular, die Kopier-Schaltfläche öffnet das Formular mit denselben Daten vorausgefüllt, sodass Sie es als neuen Eintrag speichern können, und die Papierkorb-Schaltfläche löscht den Eintrag nach einer Bestätigung. Der Veröffentlichungsschalter ist auch im Bearbeitungsformular als **Veröffentlichen** verfügbar; der Schalter **Eintrag als Duplikat speichern** dort erstellt einen doppelten Eintrag.

:::note
News-Tags werden in einem eigenen Kategorietyp `news` gespeichert und sind nicht die Datei-Tags oder Artikel-Schlüsselwörter. Das News-Formular schlägt nur News-Tag-Namen vor. Die Felder für Artikel-Schlüsselwörter und Datei-Tags schlagen aus dem gesamten Kategorienpool vor, sodass News-Tag-Namen auch dort erscheinen können. Glossar-Schlüsselwörter sind ein separates System. Geben Sie die Tags, nach denen Sie filtern möchten, im Content Part News ein.
:::

:::warning
Ein News-Eintrag erscheint im Frontend nur, wenn sein Startdatum verstrichen ist und die Archiveinstellung es zulässt. Das Feld **Mehr URL/ID** steuert, wohin der Detail-Link führt; ohne **Read more** hat der Eintrag keinen Detail-Link.
:::

## Wie der Content Part News Einträge anzeigt {/* #how-the-news-content-part-shows-entries */}
Der Content Part **Newsverwaltung** auf einem Artikel listet die Einträge auf und öffnet **Mehr URL/ID** oder die integrierte Detailansicht. Sortierung, Tag-Filter, Sprachfilter, Archivierung, Elementgrenzen, Überspringen-Zähler und Seitennummerierung werden pro Content Part konfiguriert, nicht global. Siehe [News](../content-parts/19-news.md).

Verwandte Content Parts lesen dieselben Datensätze:

- **Suche** kann News-Ergebnisse einbeziehen und sie nach Tags filtern.
- **Teaser/Artikellink** sammelt News-Datensätze, die ausgewählte Tags tragen.
- **RSS Feed** kann News-Einträge als Feed-Elemente veröffentlichen.

## Siehe auch {/* #see-also */}
- [News](../content-parts/19-news.md)
- [Such-Content-Part](../content-parts/20-search.md)
- [Teaser/Link-Artikel](../content-parts/17-teaser-link-article.md)
- [Benutzer und Benutzergruppen](../../administrator/users-usergroups/01-users-and-usergroups.md)
