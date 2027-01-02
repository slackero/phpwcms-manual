---
title: Textformatierung
description: Text mit Klartext, MarkDown, Textile, BBCode, Render-Modi für eigene Felder, Sprachblöcken und Übersetzungs-Tokens formatieren.
sidebar_position: 1
---

# Textformatierung

phpwcms formatiert Text mit Klartextregeln, MarkDown oder Textile. Klartext unterstützt einfache BBCode-Tags. Eigene Felder wählen ihren eigenen Render-Modus, und die Sprachverarbeitung behandelt mehrsprachige Texte.

![Klartext-Content-Part-Editor im phpwcms-Backend](/img/manual/de/text-formatting/01-plaintext-editor.webp)

## Klartext-Content-Part {/* #plain-text-content-part */}
1. Fügen Sie einem Artikel einen **Einfacher Text**-Content-Part hinzu.
2. Wählen Sie ein Content-Part-Template aus, oder lassen Sie es leer, um den Standard des Sets zu verwenden.
3. Wählen Sie eine der Formatoptionen: **Einfacher Text**, **MarkDown** oder **Textile**.
4. Geben Sie den Text im Editor ein.
5. Speichern Sie den Content Part.

Der Syntaxmodus des Editors folgt dem ausgewählten Format: Klartext, Markdown oder Textile.

| Format | Ergebnis |
| --- | --- |
| **Einfacher Text** | Escaped HTML, wandelt einzelne Zeilenumbrüche in `<br />` um, bildet Absätze aus Leerzeilen und rendert einfaches BBCode |
| **MarkDown** | Wandelt Markdown-Markup in HTML um |
| **Textile** | Wandelt Textile-Markup in HTML um |

Der verschachtelte **Aufzählung**-Content-Part (CP 100) formatiert seine Einträge ebenfalls als Klartext. Der flache, templategesteuerte **Aufzählung**-Content-Part (CP 4, ebenfalls List genannt) wendet sein ausgewähltes Template an und escaped seine Einträge nur als HTML; er rendert kein BBCode.

## Einfaches BBCode in Klartext {/* #basic-bbcode-in-plain-text */}
Klartext und Einträge des verschachtelten **Aufzählung** (CP 100) rendern diese BBCode-Tags:

| Tag | Ergebnis |
| --- | --- |
| `[b]…[/b]` | Fetter Text |
| `[strong]…[/strong]` | Stark betonter Text |
| `[i]…[/i]` | Kursiver Text |
| `[em]…[/em]` | Betonung |
| `[u]…[/u]` | Unterstrichener Text |
| `[s]…[/s]` | Durchgestrichener Text |
| `[p]…[/p]` | Absatz |
| `[br]` | Zeilenumbruch |
| `[nowrap]` | Verhindert den Zeilenumbruch |

Beispiel:

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

Die BBCode-Tags funktionieren ohne MarkDown oder Textile. Im MarkDown- oder Textile-Modus verarbeitet der ausgewählte Formatierer die Ausgabe.

## Verschachtelte Listen {/* #nested-lists */}
Der **Aufzählung**-Content-Part erstellt eine verschachtelte Liste aus Klartext. Wählen Sie den Listentyp `<ul>`, `<ol>` oder `<dl>`, und geben Sie dann einen Eintrag pro Zeile ein. Führende Tilden legen die Verschachtelungstiefe fest.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| Listentyp | Ergebnis |
| --- | --- |
| **Unordered list** | `<ul>` mit einem `<li>` pro Zeile |
| **Numbered list** | `<ol>` mit einem `<li>` pro Zeile |
| **Definition list** | `<dl>` mit einem Pipe, das Begriff und Beschreibung trennt |

Einträge akzeptieren die einfachen BBCode-Tags. Schreiben Sie in einer Definitionsliste `Term|Description` in einer Zeile.

## WYSIWYG-HTML-Content-Part {/* #wysiwyg-html-content-part */}
Der **WYSIWYG HTML**-Content-Part bearbeitet Rich Text im konfigurierten Editor und speichert das resultierende HTML so, wie es eingegeben wurde. Das ausgewählte Template steuert das Markup um den Text und kann eigene Felder hinzufügen. Eigene Felder werden in der Template-Konfiguration definiert und an ein Content-Part-Template gebunden.

## Render-Modi für eigene Felder {/* #custom-field-render-modes */}
Eigene Felder in den Content Parts WYSIWYG HTML, Tabs, Images `<div>`, Images special und Custom CP akzeptieren einen Render-Modus. Der Render-Modus entscheidet, wie der gespeicherte Wert im Frontend erscheint.

| Render-Modus | Ausgabe |
| --- | --- |
| `html` | Gespeichertes Markup unverändert |
| `markdown` | Gespeicherter Wert aus Markdown konvertiert |
| `plain` | Gespeicherter Wert als Klartext escaped, mit umgewandelten Zeilenumbrüchen |
| `wysiwyg` | Im Backend in einem Rich-Text-Editor bearbeitet und so gespeichert ausgegeben |

WYSIWYG HTML, Images `<div>` und Images special unterstützen `html`, `markdown`, `plain` und `wysiwyg`. Tabs unterstützt `html`, `markdown` und `plain`, nicht `wysiwyg`. Custom CP unterstützt `markdown`, `plain`, `html` und `wysiwyg`.

Eine Felddefinition legt den Render-Modus fest, zum Beispiel an einem Textarea-Feld. Felder ohne Render-Modus geben ihren Wert HTML-escaped mit umgewandelten Zeilenumbrüchen aus. Option- und Select-Felder geben den ausgewählten Wert/Schlüssel aus und füllen die optionsspezifischen bedingten Blöcke.

| Feldtyp | Verhalten |
| --- | --- |
| Boolean | Schaltet den bedingten Block um |
| Integer, float | Gibt die Zahl aus |
| Textarea | Verwendet den Render-Modus |
| Option, select | Gibt den ausgewählten Wert/Schlüssel aus und füllt den Block für die ausgewählte Option |

## Textfelder in Custom CP {/* #custom-cp-text-fields */}
Der **Custom CP**-Content-Part rendert Feldwerte über eine Template-Datei. Textarea-Felder berücksichtigen die Render-Modi `markdown`, `plain`, `html` und `wysiwyg`. Andere Feldtypen geben ihren bereinigten Wert aus:

| Feldtyp | Ausgabe |
| --- | --- |
| Text | HTML-escaped Text |
| Color, date, URL | HTML-escaped Text |
| WYSIWYG- oder HTML-Textarea | Markup wie gespeichert |
| File, image | Download-Link oder gecachte Bild-URL |

Verwenden Sie ein Textarea-Feld mit Render-Modus, wenn Redakteure formatierten Text innerhalb eines strukturierten Content Parts schreiben sollen.

## Sprachverarbeitung im Backend {/* #backend-language-parsing */}
Die Einstellung `be_lang_parse` in **System** → **Konfiguration**, Gruppe **Sprache & Zeichensatz**, legt fest, wie Sprachblöcke im Backend verarbeitet werden:

| Wert | Bedeutung |
| --- | --- |
| `false` | Die Verarbeitung von Sprachblöcken im Backend ist aus; dies ist der Standard |
| `BBCode` | Verarbeitung von Sprachblöcken im Backend mit Sprach-Markup im BBCode-Stil |
| `BraceCode` | Verarbeitung von Sprachblöcken im Backend mit Sprach-Markup im Klammerstil |

Im aktuellen phpwcms-2.x-Code wird die Einstellung gespeichert und in **Konfiguration** angezeigt, aber kein Backend-Textrenderer liest sie; der Standard `false` hält die Verarbeitung von Sprachblöcken im Backend aus. Lassen Sie sie auf `false`, sofern Sie keinen Code ausführen, der die Einstellung liest.

## Siehe auch {/* #see-also */}
- [Klartext-Content-Part](../../editor/content-parts/00-plaintext.md)
- [WYSIWYG-HTML-Content-Part](../../editor/content-parts/03-wysiwyg-html.md)
- [List-Content-Part](../../editor/content-parts/05-list.md)
- [Funktionen und sonstige Tags](../replacement-tags/11-functions-misc.md)
