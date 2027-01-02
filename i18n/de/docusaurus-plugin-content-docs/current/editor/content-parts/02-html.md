---
title: "HTML"
description: "Geben Sie einen rohen HTML-Block aus, der in einem Quellcode-Editor bearbeitet wird."
sidebar_position: 2
---

# HTML

Verwenden Sie den Content Part **HTML**, um eigenes HTML-Markup auf einer Seite zu platzieren. Sie bearbeiten das Markup in einem Quell-Editor, und das Frontend gibt es unverändert aus, ohne Bereinigung, Umformatierung oder Maskierung.

![Das Formular des Content Parts HTML mit dem Quell-Editor Plain html](/img/manual/de/html/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| Plain html | Geben Sie das HTML-Markup ein. Das Feld öffnet einen Code-Editor mit HTML-Syntaxhervorhebung. |

## Beispiel {/* #example */}
Geben Sie das Markup direkt in das Feld **Reines HTML** ein:

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

Das Markup wird so, wie es eingegeben wurde, auf der Seite platziert, ohne Editor-Bereinigung.

## Hinweise {/* #notes */}
:::note
Das Markup wird genau so gespeichert, wie Sie es eingeben. Zeilenumbrüche, Einrückungen und nachfolgendes Markup bleiben erhalten.
:::

:::note
Dieser Content Part hat keinen Rich-Text-Editor, daher läuft beim Speichern keine Editor-Bereinigung.
:::

:::note
Markup-Tags im Text werden so ausgegeben, wie sie eingegeben wurden. Globale Replacement Tags wie `{SITE}` werden weiterhin vom Replacement-Durchlauf aufgelöst.
:::

:::note
Wenn ein Template ausgewählt ist, werden dessen Titel und Untertitel um das Markup herum angezeigt, sofern das Template sie definiert.
:::

:::note
Der Editor wendet beim Tippen HTML-Syntaxhervorhebung an. Die Hervorhebung ist nur eine Bearbeitungshilfe und ändert das gespeicherte Markup nicht.
:::

:::warning
Die Ausgabe wird nicht bereinigt. Geben Sie nur Markup ein, dem Sie vertrauen, und prüfen Sie die Seite nach dem Speichern.
:::

:::warning
Prüfen Sie die Seite nach dem Speichern, denn fehlerhafte oder nicht ausbalancierte Tags können das umgebende Layout beeinflussen.
:::

## Siehe auch {/* #see-also */}
- [WYSIWYG HTML](03-wysiwyg-html.md), um formatierten Text mit einem Rich-Text-Editor zu bearbeiten
- [Code](04-code.md), um Code als Code anzuzeigen, statt ihn zu rendern
- [Plaintext](00-plaintext.md) für einfachen Text ohne Markup
- [Replacement Tags](../../integrator/replacement-tags/01-overview.md)
