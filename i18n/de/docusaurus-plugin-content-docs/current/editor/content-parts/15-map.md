---
title: Karte
description: "Zeigen Sie eine Standortkarte auf einer hochgeladenen Grafik mit anklickbaren Markern und Infoeinträgen."
sidebar_position: 15
---

# Karte

Verwenden Sie den Content Part **Landkarte**, um eine Standortkarte auf einem statischen Kartenbild anzuzeigen, das vom Template bereitgestellt wird, wobei jeder Standort als Punkt auf diesem Bild platziert wird. Besucher sehen Marker und können einen anklicken, um Titel, PLZ, Stadt und Infotext des Standorts zu lesen; der Content Part ist dateibasiert und verbindet sich nicht mit Google Maps oder OpenStreetMap.

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

![Das Formular des Content Parts Map mit Kartenbildauswahl und Standortliste](/img/manual/de/map/01-editor.webp)

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie eine Karten-Template-Datei aus der Liste, zum Beispiel `default_map.html`. Die Liste zeigt die im Template-Set verfügbaren Karten-Template-Dateien und bietet keine Standardoption. |
| Map | Wählen Sie das Kartenbild aus den verfügbaren JPG-, GIF- und PNG-Bildern. Standorte können erst hinzugefügt werden, nachdem Sie ein Bild ausgewählt haben. |
| X | Legen Sie die horizontale Pixelposition des neuen Standorts auf dem Kartenbild fest. |
| Y | Legen Sie die vertikale Pixelposition des neuen Standorts auf dem Kartenbild fest. |
| Location title | Geben Sie den Namen des Standorts ein. Dieses Feld ist erforderlich. |
| Zip, postal code | Geben Sie die PLZ oder Postleitzahl des Standorts ein. |
| City | Geben Sie die Stadt des Standorts ein. |
| Entry/info | Fügen Sie die Beschreibung des Standorts hinzu. |
| Location list | Zeigt die vorhandenen Standorte mit ihren X- und Y-Positionen und ihrem Titel. Verwenden Sie die Bearbeiten- oder Löschen-Schaltfläche, um einen Standort zu ändern. |
| Text | Fügen Sie einen Einleitungstext hinzu, der mit der Karte erscheint. |

## Hinweise {/* #notes */}
:::note
Klicken Sie auf **open map** neben den Feldern **X** und **Y**, um die Position mit einem Klick auf das Kartenbild zu wählen. Dadurch werden beide Felder gefüllt.
:::

:::note
Die **Lage-Liste** wird mit der Schaltfläche **Speichern** des Content Parts gespeichert. Klicken Sie auf **Sichern**, nachdem Sie Standorte hinzugefügt oder bearbeitet haben.
:::

:::note
Jeder Standortmarker auf der Karte ist anklickbar. Er öffnet den Infoeintrag dieses Standorts.
:::

:::note
Die Standortliste ist nach PLZ und Stadt sortiert.
:::

:::note
Verwenden Sie das Feld **Text** für eine Einleitung über oder neben der Karte, je nach Template.
:::

:::note
Die Werte **X** und **Y** sind Pixelpositionen auf dem Kartenbild. Die Position 0 ist die obere linke Ecke des Bildes.
:::

:::note
Die Karte und ihre Marker werden aus dem ausgewählten Bild und den gespeicherten Koordinaten gezeichnet. Der Marker wird als kleines Rechteck gezeichnet, das auf der von Ihnen gesetzten Position zentriert ist. Das Kartenbild selbst bleibt unverändert.
:::

:::note
Ein Marker öffnet den Infoeintrag seines Standorts auf derselben Seite. Die Seite zeigt Titel, PLZ, Stadt und den Text von **Eintrag/Info** für diesen Standort.
:::

:::note
Klicken Sie erneut auf einen Marker, um einen anderen Standort anzuzeigen. Die Karte behält den ausgewählten Standort in der Adresse der Seite.
:::

:::note
Die Einstellung **Vorlage** steuert den Rahmen und die Infobox um die Karte. Die Liste zeigt die im Template-Set verfügbaren Karten-Template-Dateien.
:::

:::note
Wenn das Template-Set kein Karten-Template hat, verwendet der Content Part sein integriertes Layout.
:::

:::tip
Kartenbilder liegen im Kartenordner des Templates. Bitten Sie den Administrator, das Kartenbild dem Template hinzuzufügen, bevor Sie den Content Part erstellen.
:::

:::warning
Sie müssen ein **Landkarte**-Bild auswählen, bevor Sie Standorte hinzufügen können.
:::

:::warning
Geben Sie einen **Lage-Titel** ein. Das Speichern eines Standorts ohne Titel schlägt mit einem Fehler fehl.
:::

:::warning
**Löschen** in der Standortliste entfernt einen Standort von der Karte. Der Standort wird danach nicht mehr auf der Website angezeigt.
:::

## Siehe auch {/* #see-also */}
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
- [Einen Artikel erstellen](../articles/01-create-article.md)
- [Content Parts](index.md)
