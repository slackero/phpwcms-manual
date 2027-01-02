---
title: Ebenenaktionen
description: Fügen Sie Strukturebenen mit dem Menü Actions und dem Ebenenformular hinzu, kopieren, verschieben und bearbeiten Sie sie.
sidebar_position: 2
---

# Ebenenaktionen

Jede Ebenenzeile im Strukturbaum hat ein Menü **Actions**. Verwenden Sie es, um Ebenen und Artikel hinzuzufügen, Ebenen neu anzuordnen oder zu kopieren und sie zu löschen.

![Menü Actions einer Strukturebene](/img/manual/de/level-actions/01-actions-menu.webp)

1. Öffnen Sie **Articles** im Hauptmenü und wählen Sie **Article center**.
2. Klicken Sie auf **Actions** in der Zeile der Ebene, mit der Sie arbeiten möchten.
3. Wählen Sie eine Aktion:

   | Aktion | Was sie tut |
   | ------ | ------------ |
   | **Insert structure level** | Öffnet das Ebenenformular. Die neue Ebene wird innerhalb der aktuellen Ebene platziert. |
   | **Create new article** | Öffnet das Artikelformular mit bereits ausgewählter Ebene. |
   | **Copy structure level** | Markiert die Ebene zum Kopieren. Danach erscheint in den anderen Ebenenzeilen eine Einfügen-Schaltfläche. Klicken Sie auf die Einfügen-Schaltfläche in der Zeile der Zielebene. Ihr Tooltip lautet **Paste in structure level**. Dadurch wird die Ebene dort zusammen mit ihren Artikeln und Kindebenen kopiert. |
   | **Cut structure level** | Markiert die Ebene zum Verschieben. Danach erscheint in den anderen Ebenenzeilen eine Einfügen-Schaltfläche. Klicken Sie auf die Einfügen-Schaltfläche in der Zeile der Zielebene. Ihr Tooltip lautet **Paste in structure level**. Dadurch wird die Ebene dorthin verschoben. |
   | **Sort up** | Verschiebt die Ebene um eine Position nach oben unter ihren Nachbarn. |
   | **Sort down** | Verschiebt die Ebene um eine Position nach unten unter ihren Nachbarn. |
   | **Delete structure level** | Markiert die Ebene und alles innerhalb davon als gelöscht. |

:::note
Sortierbefehle funktionieren nur, wenn die Ebene einen Nachbarn in dieser Richtung hat. Eine Ebene kann nicht in sich selbst verschoben werden.
:::

## Strukturebene bearbeiten {/* #edit-a-structure-level */}
Klicken Sie auf die Stift-Schaltfläche, um das Ebenenformular zu öffnen.

![Formular der Strukturebene](/img/manual/de/level-actions/02-level-form.webp)

Die Kopfzeile des Formulars zeigt die übergeordnete Ebene, zum Beispiel **Site structure (Child of): Home**. Die häufigsten Felder:

| Feld | Verwendung |
| ----- | --- |
| **Category title** | Der Name, der in Menüs und im Strukturbaum angezeigt wird. Erforderlich. |
| **Category alternative title** | Ein zweiter Name für die Ebene, falls Sie einen benötigen. |
| **Alias this category** | Der Teil der Webadresse für diese Ebene. Die Schaltflächen daneben füllen den Alias aus dem Titel und dem übergeordneten Element. |
| **Page title** | Überschreibt den Seitentitel im Browser-Tab. |
| **Keywords** | Schlüsselwörter für Suchmaschinen. |
| **Category infotext** | Freier Beschreibungstext für die Ebene. |
| **Template** | Das Layout-Template für Seiten dieser Ebene. |
| **Settings** | Optionale Einstellungsdatei, die die Standardeinstellungen für diese Ebene überschreibt. |
| **Sort value** | Manuelle Position unter gleichrangigen Ebenen. |
| **Ordering of assigned articles** | Wie Artikel dieser Ebene gelistet werden: manuell, nach Datum oder nach Titel, auf- oder absteigend. |

Weitere Schalter für Sichtbarkeit, Cache, Suche und Social Sharing folgen weiter unten im Formular. Verwenden Sie **Update**, um zu speichern und im Formular zu bleiben, **Save & close**, um zu speichern und zum Strukturbaum zurückzukehren, oder **Cancel**, um ohne Speichern zu verlassen.

Der Abschnitt **Frontend menu status** enthält die Sichtbarkeitsschalter:

| Schalter | Wirkung |
| --- | --- |
| **Hidden** | Die Ebene bleibt per URL erreichbar, wird aber aus Menüs ausgelassen |
| **Visible when active** | Zeigt die Ebene nur in Menüs an, solange sie aktiv ist |
| **Visible for users logged on only** | Sperrt die Ebene und jede Ebene darunter für anonyme Besucher; sie werden zum Frontend-Anmeldeformular geschickt |

Siehe [Inhalt mit Frontend-Login schützen](../protect-content/01-protect-content.md) für die Einrichtung des Anmeldeformulars und die zugehörigen Content-Part- und Dateischalter.

:::tip
Wenn `usergroup_support` in `include/config/conf.inc.php` aktiviert ist, zeigt das Formular einen zusätzlichen Selektor **Access (User groups)**. Die Einstellung ist experimentell und das Frontend wertet die gespeicherten Gruppen noch nicht aus.
:::

## Nächste Schritte {/* #next-steps */}
- Erfahren Sie, wie der Baum organisiert ist: [Strukturbaum](01-structure-tree.md).
- Einen Artikel innerhalb einer Ebene erstellen: [Einen Artikel erstellen](../articles/01-create-article.md).
- Ebenen und Artikel neu anordnen: [Verschieben und sortieren](../articles/03-move-and-sort.md).
