---
title: Suche
description: "Zeigen Sie ein Suchformular und eine gewichtete Ergebnisliste für Artikel, News-Datensätze und Module."
sidebar_position: 20
---

# Suche

Verwenden Sie den Content Part **Search**, um ein Suchformular und die passende Ergebnisliste anzuzeigen. Derselbe Content Part bedient beide Zustände: Er zeigt zuerst das Formular und nach dem Absenden einer Suche die Ergebnisse.

![Das Formular des Content Parts Search](/img/manual/de/search/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Add new content part**.
4. Füllen Sie das Formular aus und klicken Sie auf **Save & close**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout für das Formular und die Ergebnisliste. **Default** verwendet das Template des aktiven Template-Sets. |
| Per page (if empty show max. 25) | Anzahl Ergebnisse auf einer Seite. Lassen Sie das Feld leer für 25 Ergebnisse. |
| Open new window | Öffnen Sie Ergebnislinks in einem neuen Browserfenster. |
| Max. words for summary | Länge der für jedes Ergebnis angezeigten Zusammenfassung. |
| Highlight | Markieren Sie die gesuchten Wörter in der Ergebniszusammenfassung und auf der Zielseite. |
| Minimum number of chars of search input | Wörter, die kürzer als diese Länge sind, werden nicht für die Hervorhebung verwendet. Standard ist 3. |
| Hide search teaser text | Zeigen Sie die Zusammenfassungszeile unter jedem Ergebnis nicht an. |
| Search start | Beschränken Sie die Suche auf die ausgewählten Strukturebenen. |
| Search type | Wählen Sie **Or**, um jedes Suchwort zu finden, oder **AND**, um jedes Suchwort zu verlangen. |
| No search for | Lassen Sie Übereinstimmungen in **Filename**, **Author**, **Caption** oder **Keywords** aus. |
| Search also | Beziehen Sie Ergebnisse aus aktivierten Modulen in die Suche ein. |
| News | Durchsuchen Sie auch News-Datensätze. |
| Language | Beschränken Sie die News-Suche auf die ausgewählten Sprachen. |
| Tags | Beschränken Sie die News-Suche auf Datensätze mit diesen News-Tags. |
| Not | Wählen Sie, wie mehrere News-Tags kombiniert werden: **Or**, **AND** oder **Not**. |
| Target | Artikel, der die News-Detailansicht öffnet. Geben Sie einen Alias ein oder verwenden Sie den Artikelbrowser. |
| Input | Beschriftungstext für das Suchfeld. |
| CSS class | CSS-Klasse für das Suchfeld. |
| Button text | Text auf der Absenden-Schaltfläche. Standardmäßig das Wort für Search. |
| CSS class | CSS-Klasse für die Absenden-Schaltfläche. |
| Result | Beschriftungstext für die Ergebnisliste. |
| CSS class | CSS-Klasse für die Ergebnisliste. |
| Search navi | Aktivieren Sie **Show always**, **Top**, **Bottom**, **Previous (also if no link)** oder **Next (also if no link)**, um die Seitenlinks zu steuern. |
| Search navi text | Benutzerdefinierte Zeile für die Seitenlinks. Lassen Sie das Feld leer, um die integrierte Zeile zu verwenden. |
| Align | Ausrichtung des Suchformulars: **Left (default)**, **Right** oder **Center**. |
| Text / HTML | Zeigen Sie die Texte für Einleitung, Ergebnis und kein Ergebnis als HTML oder als einfachen Text an. |
| Intro | Text, der angezeigt wird, solange das Formular offen ist und keine Suche gelaufen ist. |
| Result | Text, der nach einer erfolgreichen Suche über der Ergebnisliste angezeigt wird. |
| No result | Text, der angezeigt wird, wenn kein Eintrag zur Suche passt. |

## Suche konfigurieren {/* #configure-the-search */}
1. Wählen Sie das **Template** für Formular und Ergebnisliste. Lassen Sie **Default** stehen, um das Template des aktiven Template-Sets zu verwenden.
2. Optional: Ändern Sie **Per page (if empty show max. 25)** und **Max. words for summary**.
3. Optional: Aktivieren Sie **Open new window** und **Highlight** und legen Sie **Minimum number of chars of search input** fest.
4. Optional: Beschränken Sie die Suche mit **Search start**, wählen Sie **Search type** und schließen Sie Daten unter **No search for** aus.
5. Optional: Aktivieren Sie **News** und legen Sie die Felder **Language**, **Tags**, **Not** und **Target** für News-Datensätze fest.
6. Optional: Wählen Sie in **Search also** die Module aus, deren Ergebnisse in der Liste erscheinen sollen.
7. Geben Sie die Beschriftungen **Input** und **Button text** sowie ihre CSS-Klassen und die Texte **Intro**, **Result** und **No result** ein.
8. Konfigurieren Sie die Schalter **Search navi** und die optionale benutzerdefinierte Seitenzeile und klicken Sie dann auf **Save & close**.

## Hinweise {/* #notes */}
:::note
Ergebnisse werden danach sortiert, wie oft die Suchwörter vorkommen. Bei **Search type** auf **AND** werden nur Ergebnisse angezeigt, die jedes Wort enthalten.
:::

:::note
Besucher können `?` und `*` als Platzhalter in einem Suchwort verwenden.
:::

:::tip
Die Paginierungszeile unterstützt die Platzhalter `{PREV:Back}`, `{NEXT:Next}`, `#` für die aktuelle Seite, `##` für die Gesamtseitenzahl, `{NAVI:123}` für nummerierte Seitenlinks und `{NAVI:1-3}` für Ergebnisbereiche, zum Beispiel `{PREV:Back} page #/##`.
:::

:::warning
Artikel mit dem Flag **No search** und Strukturebenen mit dem Flag **No search** werden nie gefunden.
:::

## Siehe auch {/* #see-also */}
- [Sitemap](21-sitemap.md)
- [News](19-news.md)
- [Teaser/Link-Artikel](17-teaser-link-article.md)
