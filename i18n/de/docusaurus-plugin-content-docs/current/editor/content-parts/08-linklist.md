---
title: "Linkliste"
description: "Rendern Sie einen Eintrag pro Zeile als templategesteuerte Liste von Links mit Zielen und Titeln."
sidebar_position: 8
---

# Linkliste

Verwenden Sie den Content Part **Linkliste**, um eine Liste von Links hinzuzufügen. Sie geben einen Eintrag pro Zeile in einfachem Text ein, mit einem Namen, einer URL und einem optionalen Tooltip-Titel; das gewählte Template definiert, wie jeder Link gerendert wird.

![Das Formular des Content Parts Link list mit dem Textbereich Link list](/img/manual/de/linklist/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Wählen Sie ein Content-Part-Template aus der Liste oder lassen Sie das Feld leer, um das Standard-Template zu verwenden. |
| Link list | Geben Sie einen Eintrag pro Zeile im Format `name \| link \| title` ein. Der Titel ist optional. |

## Zeilensyntax {/* #line-syntax */}
Trennen Sie die Felder mit einem senkrechten Strich `|`. Das dritte Feld, der Titel, ist optional.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- Eine Zeile mit Name, Link und Titel zeigt den Namen als Linktext und den Titel als Tooltip.
- Eine Zeile mit nur einer URL verwendet die URL sowohl als Linkziel als auch als Linktext.
- Um ein Frame-Ziel hinzuzufügen, schreiben Sie es als zweites Wort des Linkfelds, zum Beispiel `https://example.org/ _blank`.

## Hinweise {/* #notes */}
:::note
Wenn der Titel leer ist, hat der Link keinen Tooltip.
:::

:::note
Mehrere Leerzeichen in einer Zeile werden vor dem Speichern zu einem zusammengefasst.
:::

:::note
Das Frame-Ziel wird aus dem zweiten durch Leerzeichen getrennten Wort des Linkfelds übernommen.
:::

:::note
Das Template steuert den Listen-Wrapper und das Markup jedes Eintrags. Die mitgelieferten Templates rendern eine ungeordnete Liste von Links.
:::

:::note
Titel und Untertitel des Content Parts erscheinen über der Liste, wenn das Template sie anzeigt.
:::

:::warning
Ohne Einträge wird der Listenblock gar nicht ausgegeben.
:::

## Siehe auch {/* #see-also */}
- [Link & E-Mail](07-link-email.md) für einen einzelnen direkten Link oder eine E-Mail-Adresse
- [Dateiliste](16-filelist.md) für eine Liste von Downloads
- [Teaser/Link-Artikel](17-teaser-link-article.md)
