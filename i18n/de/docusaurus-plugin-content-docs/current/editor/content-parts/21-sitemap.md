---
title: Sitemap
description: "Zeigen Sie die Strukturebenen unterhalb einer Startebene als verschachtelte Liste mit optionalen Artikellinks an."
sidebar_position: 21
---

# Sitemap

Verwenden Sie den Content Part **Sitemap**, um die Strukturebenen unterhalb einer Startebene zu durchlaufen und als verschachtelte Liste auszugeben. Sie können die für die Sitemap markierten Artikel jeder Ebene hinzufügen.

![Das Formular des Content Parts Sitemap](/img/manual/de/sitemap/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Before | Optionales HTML, das vor der Sitemap angezeigt wird. |
| After | Optionales HTML, das nach der Sitemap angezeigt wird. |
| Level icon | Bild-URL, die als Aufzählungssymbol jedes Strukturebeneneintrags verwendet wird. |
| Article icon | Bild-URL, die als Aufzählungssymbol jedes Artikeleintrags verwendet wird. |
| Start at | Strukturebene, an der die Liste beginnt. **Homepage (Startseite)** beginnt auf der obersten Ebene. |
| Display | Wählen Sie **Nur Seitenebenen** oder **Seiteneben + Artikel**. |
| Without start level | Geben Sie die Startebene nicht als ersten Eintrag aus; geben Sie nur ihre Unterebenen aus. |
| Level class | CSS-Klasse für die Liste der Ebenen. |
| Article class | CSS-Klasse für die Liste der Artikel. |
| Counter | Wählen Sie **Im CSS Class Namen mitführen**, um beiden Klassennamen die Verschachtelungstiefe als Zahl anzuhängen. |

## Sitemap konfigurieren {/* #configure-the-sitemap */}
1. Wählen Sie die Ebene **Startet ab**. **Homepage (Startseite)** beginnt auf der obersten Ebene der Struktur.
2. Wählen Sie **Anzeigen**: **Nur Seitenebenen** oder **Seiteneben + Artikel**.
3. Optional: Aktivieren Sie **Ohne Startebene**, um die Startebene wegzulassen und nur ihre Unterebenen auszugeben.
4. Optional: Geben Sie das HTML **Davor** und **Danach** ein, das um die Sitemap angezeigt wird.
5. Optional: Geben Sie die Bild-URLs **Ebene Icon** und **Artikel Icon** ein, die als Aufzählungssymbole verwendet werden.
6. Optional: Geben Sie eine **Ebene CSS Class** und **Artikel CSS Class** ein und wählen Sie **Im CSS Class Namen mitführen** unter **Zähler**.
7. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
Eine Ebene mit einer Weiterleitung verlinkt direkt auf ihr Weiterleitungsziel.
:::

:::note
Eine Ebene listet ihre Artikel nur, wenn mehr als ein Artikel für die Sitemap markiert ist.
:::

:::note
Artikel folgen der Artikelreihenfolge der Strukturebene. Artikel mit Priorität werden zuerst aufgeführt.
:::

:::warning
Nur Ebenen, die für Besucher sichtbar sind, erscheinen. Versteckte Ebenen, Ebenen, die nur registrierte Benutzer öffnen dürfen, und Ebenen mit dem Flag **No sitemap** werden übersprungen.
:::

:::warning
Artikel erscheinen nur, wenn der Artikel aktiv, sichtbar ist und der Statusschalter **Sitemap** aktiviert ist.
:::

## Siehe auch {/* #see-also */}
- [Artikelmenü](18-article-menu.md)
- [Strukturbaum](../structure/01-structure-tree.md)
- [Verschieben und sortieren](../articles/03-move-and-sort.md)
