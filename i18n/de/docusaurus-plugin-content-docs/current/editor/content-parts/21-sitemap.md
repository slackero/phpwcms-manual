---
title: Sitemap
description: "Zeigen Sie die Strukturebenen unterhalb einer Startebene als verschachtelte Liste mit optionalen Artikellinks an."
sidebar_position: 21
---

# Sitemap

Verwenden Sie den Content Part **Sitemap**, um die Strukturebenen unterhalb einer Startebene zu durchlaufen und als verschachtelte Liste auszugeben. Sie können die für die Sitemap markierten Artikel jeder Ebene hinzufügen.

![Das Formular des Content Parts Sitemap](/img/manual/de/sitemap/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Add new content part**.
4. Füllen Sie das Formular aus und klicken Sie auf **Save & close**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Before | Optionales HTML, das vor der Sitemap angezeigt wird. |
| After | Optionales HTML, das nach der Sitemap angezeigt wird. |
| Level icon | Bild-URL, die als Aufzählungssymbol jedes Strukturebeneneintrags verwendet wird. |
| Article icon | Bild-URL, die als Aufzählungssymbol jedes Artikeleintrags verwendet wird. |
| Start at | Strukturebene, an der die Liste beginnt. **Index (website start)** beginnt auf der obersten Ebene. |
| Display | Wählen Sie **Structure levels only** oder **Structure levels + articles**. |
| Without start level | Geben Sie die Startebene nicht als ersten Eintrag aus; geben Sie nur ihre Unterebenen aus. |
| Level class | CSS-Klasse für die Liste der Ebenen. |
| Article class | CSS-Klasse für die Liste der Artikel. |
| Counter | Wählen Sie **Add to class name**, um beiden Klassennamen die Verschachtelungstiefe als Zahl anzuhängen. |

## Sitemap konfigurieren {/* #configure-the-sitemap */}
1. Wählen Sie die Ebene **Start at**. **Index (website start)** beginnt auf der obersten Ebene der Struktur.
2. Wählen Sie **Display**: **Structure levels only** oder **Structure levels + articles**.
3. Optional: Aktivieren Sie **Without start level**, um die Startebene wegzulassen und nur ihre Unterebenen auszugeben.
4. Optional: Geben Sie das HTML **Before** und **After** ein, das um die Sitemap angezeigt wird.
5. Optional: Geben Sie die Bild-URLs **Level icon** und **Article icon** ein, die als Aufzählungssymbole verwendet werden.
6. Optional: Geben Sie eine **Level class** und **Article class** ein und wählen Sie **Add to class name** unter **Counter**.
7. Klicken Sie auf **Save & close**.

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
