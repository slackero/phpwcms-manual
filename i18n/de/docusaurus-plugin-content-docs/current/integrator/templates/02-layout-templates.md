---
title: Seitenlayout
description: Seitenlayouts anlegen und bearbeiten, die steuern, wie Header-, Main-, Left-, Right- und Footer-Blöcke im Frontend zusammengesetzt werden.
sidebar_position: 2
---

# Seitenlayout

Ein Seitenlayout steuert, wie das Frontend die Blöcke einer Seite zusammensetzt. Es speichert den Render-Modus, den Spaltenstil sowie Breite, Farbe, Hintergrund und Klasse jedes Blocks.

![Seitenlayout-Liste im phpwcms-Backend](/img/manual/de/layout-templates/01-page-layout.webp)

## Liste der Seitenlayouts öffnen {/* #open-the-page-layout-list */}
1. Öffnen Sie im Backend **Design** → **Page layout**.
2. Die Liste zeigt die vorhandenen Seitenlayouts. Eine Standardinstallation liefert **Default Pagelayout (Default)**.
3. Klicken Sie auf **Create new pagelayout**, um ein Layout hinzuzufügen, oder klicken Sie auf einen Layoutnamen, um es zu bearbeiten.

## Seitenlayout anlegen {/* #create-a-page-layout */}
1. Klicken Sie auf **Create new pagelayout**.
2. Geben Sie einen **Layout name** ein.
3. Wählen Sie den **Rendering**-Modus: **Table**, **CSS div** oder **Custom**.
4. Wählen Sie den Spaltenstil für die Darstellung Table oder Div.
5. Setzen Sie das Standard-Flag, wenn dieses Layout für Layout-Templates ohne Seitenlayout verwendet werden soll. Nur ein Seitenlayout trägt das Standard-Flag.
6. Definieren Sie eigene Blöcke im Feld **Custom**, wenn Sie Blocknamen über die vordefinierten Blöcke hinaus benötigen.
7. Füllen Sie Blockabmessungen, Farben, Hintergründe und Klassen für die Blöcke, die Sie verwenden.
8. Klicken Sie auf **Save page layout**.

## Render-Modi {/* #rendering-modes */}
| Modus | Verhalten |
| --- | --- |
| **Table** | Umschließt Header, Left, Content, Right und Footer mit einer klassischen Tabellenstruktur |
| **CSS div** | Umschließt dieselben Blöcke mit einer Div-basierten Spaltenstruktur |
| **Custom** | Verwendet die Blocktexte des Layout-Templates unverändert; das Layout-Template steuert das Markup |

Die Modi Table und Div fügen die klassischen Seitenfelder hinzu: Ausrichtung, Außenabstände, Hintergrund, Text- und Linkfarben, Spaltenstil und Blockabmessungen. Der Modus Custom blendet diese Felder aus.

## Blöcke {/* #blocks */}
Alle Seitenlayouts bieten die festen Blöcke Header, Main, Left, Right, Footer sowie Top space, Left space, Right space und Bottom space für die klassischen Render-Modi.

| Blockfeld | Zweck |
| --- | --- |
| **Width** / **Height** | Blockabmessung in Pixeln oder Prozent |
| **Color** | Hintergrundfarbe des Blocks |
| **Background** | Hintergrundbild des Blocks |
| **Class** | CSS-Klasse, die auf den Block-Wrapper angewendet wird |
| **Header** | Header-Block |
| **Footer** | Footer-Block |
| **Main** | Hauptinhalt-Block |
| **Left** / **Right** | Seitenblöcke |
| **Left space** / **Right space** | Abstandsblöcke in klassischen Render-Modi |
| **Top space** / **Bottom space** | Abstandsblöcke oben und unten in klassischen Render-Modi |

Die klassischen Spaltenstile sind **3 Column layout**, **2 Column layout (main column right, nav column left)**, **2 Column layout (main column left, nav column right)** und **1 Column layout**.

## Eigene Blöcke {/* #custom-blocks */}
Geben Sie kommagetrennte Blocknamen im Feld **Custom** ein, um zusätzliche Blöcke für Content Parts zu erstellen.

- Blocknamen werden in Großbuchstaben umgewandelt und Leerzeichen normalisiert.
- Jeder Name ist auf 20 Zeichen begrenzt.
- Die reservierten Namen `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` und `SYSTEM` werden abgelehnt.

Ein Content Part, der einem eigenen Block zugewiesen ist, wird am passenden Tag wie `{SIDEBAR}` gerendert.

## Einstellungen des Seitentitels {/* #page-title-settings */}
| Feld | Zweck |
| --- | --- |
| **Page title** | Basistitel, der verwendet wird, wenn kein Ebenen- oder Artikeltitel ihn überschreibt |
| **Add to title** | Reihenfolge von Seitentitel, Ebenenname und Artikelname im zusammengesetzten Titel |
| **Break** | Trennzeichen zwischen den Titelbestandteilen, Standard: Leerzeichen, Pipe, Leerzeichen |

Der Titel wird automatisch zusammengesetzt. Es gibt kein Layout-Tag `{TITLE}`.

## Layout-Template-Tags in Seitenlayouts {/* #layout-template-tags-in-page-layouts */}
Die Blocktexte des Layout-Templates verwenden Layout-Tags. Die wichtigsten sind:

| Tag | Inhalt |
| --- | --- |
| `{HEADER}` | Content Parts, die dem Header-Block zugewiesen sind |
| `{LEFT}` | Content Parts, die dem Left-Block zugewiesen sind |
| `{CONTENT}` | Gerenderter Artikel-Stack |
| `{RIGHT}` | Content Parts, die dem Right-Block zugewiesen sind |
| `{FOOTER}` | Content Parts, die dem Footer-Block zugewiesen sind |
| `{<CUSTOMBLOCK>}` | Content Parts, die einem eigenen Block zugewiesen sind |

Jeder Block unterstützt außerdem die bedingten Abschnitte `[BLOCK]…[/BLOCK]` und `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Tags wie `{CONTENT_LEFT}` oder `{CONTENT_TOP}` existieren nicht. Verwenden Sie stattdessen die einfachen Blocknamen. Die vollständige Tag-Referenz finden Sie auf der Seite [Layout-Tags](../layout-tags/01-layout-tags.md).

## Beispiel-Blocktext {/* #example-block-text */}
```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Seitenlayout zuweisen {/* #assign-a-page-layout */}
1. Öffnen Sie **Design** → **Templates**.
2. Bearbeiten Sie das Layout-Template, das das Seitenlayout verwenden soll.
3. Wählen Sie das Seitenlayout im Feld **Layout** aus.
4. Speichern Sie das Template.

Ein Layout-Template speichert ein Seitenlayout. Mehrere Layout-Templates können dasselbe Seitenlayout teilen.

## Siehe auch {/* #see-also */}
- [Template-System](01-template-system.md)
- [Template-Sets](03-template-sets.md)
- [Template-Editor](../template-editor/01-template-editor.md)
- [Layout-Tags](../layout-tags/01-layout-tags.md)
