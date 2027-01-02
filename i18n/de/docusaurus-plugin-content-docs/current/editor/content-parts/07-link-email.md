---
title: "Link & E-Mail"
description: "Geben Sie einen einzelnen direkten Link oder eine mailto-Adresse als einzelnes Anchor-Element aus."
sidebar_position: 7
---

# Link & E-Mail

Verwenden Sie den Content Part **Link & E-Mail**, um einen Link auf der Seite auszugeben. Der Link kann eine externe URL oder eine E-Mail-Adresse sein, und Linktext und Linkziel sind derselbe Wert, sodass eine externe URL als ihre eigene Adresse angezeigt wird.

![Das Formular des Content Parts Link & email mit den Feldern Direct link und Target](/img/manual/de/link-email/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. Dieser Content Part verwendet festes Ausgabe-Markup, daher ändert die Auswahl das Ergebnis nicht. |
| Direct link | Geben Sie die URL oder die `mailto:`-E-Mail-Adresse ein. |
| Target | Wählen Sie, wo der Link geöffnet wird: in einem neuen Fenster, im übergeordneten Frame, im selben Fenster ohne Frames oder im selben Frame oder Fenster. Lassen Sie das Feld leer für die Standardeinstellung. |

## Beispiele {/* #examples */}
Geben Sie eine E-Mail-Adresse mit dem Präfix `mailto:` ein:

```text
mailto:name@example.com
```

Die Seite zeigt die Adresse ohne Präfix, und der Link öffnet ein E-Mail-Programm.

Geben Sie eine externe URL ein:

```text
https://www.phpwcms.org/
```

Die vollständige Adresse wird als Linktext angezeigt.

## Hinweise {/* #notes */}
:::note
Geben Sie bei einer E-Mail-Adresse `mailto:` gefolgt von der Adresse ein. Die Seite zeigt die Adresse ohne das Präfix `mailto:`.
:::

:::note
Bei einer externen URL dient die Adresse zugleich als sichtbarer Linktext.
:::

:::note
Das Attribut target wird nur hinzugefügt, wenn Sie ein Ziel auswählen.
:::

:::note
Die Ausgabe wird von den Layout-Standardwerten Ihres Templates umschlossen, sodass der Link in einem eigenen Block erscheint.
:::

:::note
Die Auswahl **Vorlage** hat keinen Einfluss auf diesen Content Part, da sein Markup fest ist.
:::

:::tip
Der Link wird so gespeichert, wie Sie ihn eingeben. Prüfen Sie das Ergebnis nach dem Speichern auf der Seite.
:::

## Siehe auch {/* #see-also */}
- [Linkliste](08-linklist.md) für mehrere Links
- [Teaser/Link-Artikel](17-teaser-link-article.md) für einen Teaser, der auf einen Artikel verlinkt
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
