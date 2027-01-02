---
title: "RSS-Feed"
description: "Importieren Sie einen externen RSS- oder Atom-Feed und zeigen Sie seine Einträge auf einer Artikelseite an."
sidebar_position: 22
---

# RSS-Feed

Verwenden Sie den Content Part **RSS Feed**, um einen externen RSS- oder Atom-Feed zu laden und Feed-Titel, Beschreibung und seine Einträge anzuzeigen. Der Content Part bleibt leer, wenn der Feed nicht gelesen werden kann.

![Das Formular des Content Parts RSS feed](/img/manual/de/rss-feed/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Template | Layout für die Feed-Informationen und die Eintragsliste. **Standard** verwendet das Template des aktiven Template-Sets. |
| RSS url | Webadresse des zu importierenden Feeds. Ohne URL zeigt der Content Part nichts an. |
| Items | Maximale Anzahl anzuzeigender Feed-Einträge. Lassen Sie das Feld leer, um alle Einträge anzuzeigen, oder setzen Sie einen Wert für **Max.**. |
| Source Content-type | Zeichensatz des Feeds, verwendet, wenn der Feed keinen angibt. **Automatisch** ist die Standardeinstellung. |
| Cache | Lassen Sie **Aus** deaktiviert, um den abgerufenen Feed zur Wiederverwendung zu speichern. Aktivieren Sie **Aus**, um den Feed bei jeder Anfrage abzurufen. |
| Timeout | Wie lange der gecachte Feed gültig bleibt, von **Minute** bis **Monat**. Der Standardwert ist eine Stunde. Das Auswählen eines Werts aktiviert das Caching wieder. |

## Feed konfigurieren {/* #configure-the-feed */}
1. Wählen Sie das **Vorlage** für die Feed-Informationen und die Eintragsliste. Lassen Sie **Standard** stehen, um das Template des aktiven Template-Sets zu verwenden.
2. Geben Sie die **RSS URL** des Feeds ein, zum Beispiel `https://example.com/feed.xml`.
3. Optional: Geben Sie die maximale Anzahl **Einträge** ein. Lassen Sie das Feld leer, um alle Einträge anzuzeigen.
4. Optional: Wählen Sie den Zeichensatz **Source Content-type**, wenn der Feed keinen angibt. Lassen Sie **Automatisch** stehen, wenn Sie unsicher sind.
5. Lassen Sie das Kontrollkästchen **Cache** deaktiviert, um abgerufene Einträge wiederzuverwenden. Geben Sie einen **Verfallszeit** für den Cache ein oder aktivieren Sie **Aus**, um den Feed bei jeder Anfrage abzurufen.
6. Klicken Sie auf **Sichern**.

## Hinweise {/* #notes */}
:::note
Der Feed wird beim Anzeigen der Seite vom Remote-Server abgerufen, sofern keine gecachte Kopie noch gültig ist.
:::

:::note
HTML-Tags in Feed-Titeln, Beschreibungen und Eintragsinhalten werden vor der Ausgabe entfernt. Feed-Text erscheint als einfacher Text.
:::

:::note
Das Auswählen eines Cache-Timeouts deaktiviert das Kontrollkästchen **Aus** automatisch; Sie müssen nicht beide Felder ändern.
:::

:::note
Feed-Logos und Eintragsvorschaubilder werden nur angezeigt, wenn der Feed Bilder im Format JPG, JPEG, PNG oder GIF bereitstellt.
:::

:::note
Der Content Part zeigt Einträge in der Reihenfolge, in der der Feed sie liefert. Er sortiert, filtert oder speichert keine Einträge.
:::

:::note
Eintragsdaten werden in der Sprache der Website angezeigt, wenn das Template sie darstellt.
:::

:::note
Feed-Text wird vor der Ausgabe in den Zeichensatz der Website umgewandelt.
:::

:::note
Der Content Part zeigt Feed-Titel, Beschreibung und ein Feed-Bild oben an, wenn das Template sie enthält.
:::

:::warning
Ein Feed, der nicht erreichbar oder nicht lesbar ist, zeigt nichts auf der Seite an. Prüfen Sie die **RSS URL** in einem Browser, wenn der Content Part leer bleibt.
:::

## Siehe auch {/* #see-also */}
- [News](19-news.md) für Datensätze, die Sie im Backend schreiben
- [Feed zu Artikel](../../administrator/modules/01-feedimport.md)
- [Suche](20-search.md)
