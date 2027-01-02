---
title: Artikelmenü
description: "Listen Sie die Artikel einer Strukturebene als einfaches Menü mit optionalen Zusammenfassungen auf."
sidebar_position: 18
---

# Artikelmenü

Verwenden Sie den Content Part **Artikelmenü**, um die Artikel einer Strukturebene als einfaches Menü aufzulisten. Sie können optionalen Zusammenfassungstext unter jedem Eintrag anzeigen und den gerade geöffneten Artikel markieren.

![Das Formular des Content Parts Article menu](/img/manual/de/article-menu/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Site level | Wählen Sie **Aktuelle Seitenebene**, um die Artikel der Ebene aufzulisten, in der dieser Content Part liegt, oder wählen Sie eine andere Ebene aus der Strukturliste. |
| Display | Wählen Sie das Ausgabeformat der Liste: `ul`, `div`, `dl`, `span` oder **Tabelle**. |
| CSS class | Name einer CSS-Klasse für den Listen-Wrapper. Der aktive Eintrag erhält den Klassennamen mit angehängtem `-active`. |
| Numbered instead of article titles | Zeigen Sie die Positionsnummer jedes Eintrags statt seines Titels an. |
| Label | Optionaler Text, der einmal in der Liste vor den Einträgen angezeigt wird. |
| Break | Optionaler Text, der zwischen zwei Einträgen eingefügt wird. |
| Summary | Zeigen Sie die Artikelzusammenfassung unter jedem Menüeintrag an. |
| Max. Chars | Begrenzen Sie die Zusammenfassung auf diese Anzahl Zeichen. |
| [More…] link | Linktext, der an eine gekürzte Zusammenfassung angehängt wird und auf den Artikel zeigt. |
| Wrap article title | Umschließen Sie jeden Link mit einem HTML-Tag wie `p`, `div`, `span`, einer Überschrift, `pre`, `blockquote` oder `em`. |
| Hide active article in article menu | Lassen Sie den aktuell angezeigten Artikel aus der Liste weg. |

## Menü konfigurieren {/* #configure-the-menu */}
1. Wählen Sie die **Seitenebene**. **Aktuelle Seitenebene** listet die Artikel der Ebene auf, die diesen Content Part enthält.
2. Wählen Sie das Format **Anzeigen**. Wählen Sie `ul` oder `div` für ein einfaches Menü, `dl` für Definitionslisten, `span` für ein Inline-Menü oder **Tabelle** für ein Tabellenlayout.
3. Optional: Geben Sie eine **CSS Klasse** ein, um die Liste und den aktiven Eintrag zu gestalten.
4. Optional: Aktivieren Sie **Schlagtext** und legen Sie dann **Max. Zeichen** und den Text **[More…] link** fest, um lange Zusammenfassungen zu kürzen.
5. Optional: Geben Sie einen Text für **Label** und **Trenner** ein, um Einträge zu trennen.
6. Optional: Aktivieren Sie **Aktiven Artikel im Artikelmenü ausblenden**, um den geöffneten Artikel aus der Liste herauszuhalten.
7. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
Die Einträge folgen der Artikelreihenfolge, die Sie für die Strukturebene festgelegt haben. Artikel mit Priorität werden zuerst aufgeführt.
:::

:::note
Der Link des geöffneten Artikels erhält den Klassennamen `-active`, zum Beispiel `menu-active`, wenn Ihre CSS-Klasse `menu` lautet. Ohne CSS-Klasse ist das Suffix `alink-active`.
:::

:::warning
Nur aktive, sichtbare Artikel erscheinen. Versteckte Einträge und Einträge außerhalb ihres Datumsbereichs werden übersprungen.
:::

## Siehe auch {/* #see-also */}
- [Teaser/Link-Artikel](17-teaser-link-article.md)
- [News](19-news.md)
- [Sitemap](21-sitemap.md)
