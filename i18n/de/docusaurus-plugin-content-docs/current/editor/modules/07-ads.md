---
title: Banner-Anzeigen
description: Erstellen Sie Banner-Kampagnen und Anzeigenplätze und zeigen Sie Banner dann mit dem Banner-Code im Frontend an.
sidebar_position: 7
---

# Banner-Anzeigen

Das Modul Banner-Anzeigen verwaltet Banner-Kampagnen und Anzeigenplätze. Ein Anzeigenplatz ist der Slot auf einer Seite. Eine Kampagne liefert die Banner-Medien und die Ziel-URL. Öffnen Sie **Modules** im Hauptmenü und wählen Sie **Banner ads**.

![Backend von Banner-Anzeigen mit Create new campaign, Create ad place und den Tabs Campaign und Banner ads format](/img/manual/de/ads/01-ads.webp)

## Anzeigenplatz erstellen {/* #create-an-ad-place */}
1. Öffnen Sie **Modules** > **Banner ads**.
2. Klicken Sie auf **Create ad place**.
3. Geben Sie den **Ad place title** ein.
4. Wählen Sie ein **Banner ads format**, zum Beispiel Leaderboard oder Banner. Die Größe in Pixeln stammt aus dem Format.
5. Füllen Sie **HTML prefix** und **HTML suffix** aus, wenn die Ausgabe Wrapper-Markup benötigt.
6. Lassen Sie **Activated** eingeschaltet und klicken Sie auf **Save & close**.
7. Kopieren Sie den **banner code** und fügen Sie ihn in einen Artikel oder ein Template ein, wo das Banner erscheinen soll.

:::tip
Fügen Sie den Banner-Code an derselben Stelle ein, an der die Anzeige erscheinen soll.
:::

## Kampagne erstellen {/* #create-a-campaign */}
1. Öffnen Sie **Modules** > **Banner ads** und klicken Sie auf **Create new campaign**.
2. Geben Sie den **Title of campaign** ein und wählen Sie den **Ad place**.
3. Geben Sie die **Target URL** ein und wählen Sie das **Target**-Fenster, zum Beispiel `_blank`.
4. Legen Sie den Start in **When** und das Ende in **To** fest.
5. Geben Sie **Max. views**, **Max. clicks** und **Max. views/visitor** ein, um die Auslieferung zu begrenzen.
6. Wählen Sie den **Ad type** und laden Sie die Medien hoch oder geben Sie sie ein.
7. Füllen Sie bei Bedarf **ALT text**, **TITLE text**, **Background color** und **Border color** aus.
8. Lassen Sie **Activated** eingeschaltet und klicken Sie auf **Save & close**.

:::warning
Das Hochladen und Auswählen von Mediendateien ist nur beim Erstellen einer neuen Kampagne möglich.
:::

Das Formular speichert außerdem eine **Annotations**-Notiz und eine Kopieroption **Save entry as duplicate**.

## Kampagnenfelder {/* #campaign-fields */}
| Feld | Zweck |
| --- | --- |
| Title of campaign | Interner Kampagnenname. |
| Ad place | Slot, an dem die Kampagne ausgeliefert wird. Die Platzgröße wird schreibgeschützt angezeigt. |
| Target URL | Linkziel des Banners. |
| Target | Fenster, in dem sich der Link öffnet: `_blank`, `_top`, `_self` oder `_parent`. |
| When / To | Start- und Enddatum sowie Uhrzeit der Auslieferung. |
| Limit to | Auslieferungsgrenzen: **Max. views**, **Max. clicks** und **Max. views/visitor** mit **Unique (cookie)**-Zählung. |
| Ad type | **Image**, **Video**, **HTML**, **HTML5 Package** oder **Remote HTML**. |
| Media | Bild (`gif`, `jpg`, `jpeg`, `png`, `webp`), Video (`mp4`, `webm`) oder HTML5-Zip-Paket mit optionaler CSS-Datei. |
| HTML | Roh-HTML für **HTML**- und **Remote HTML**-Kampagnen. |
| ALT text / TITLE text | Bildattribute. |
| Background color / Border color | Wrapper-Box-Farben. |
| Annotations | Interne Notiz. |
| Activated | Kampagnenstatus. |
| Save entry as duplicate | Speichert beim Speichern eine Kopie. |

## Anzeigenplatz-Felder {/* #ad-place-fields */}
| Feld | Zweck |
| --- | --- |
| Ad place title | Name des Slots. |
| Banner ads format | Format mit fester Breite und Höhe. |
| HTML prefix / HTML suffix | Optionales Markup um die Banner-Ausgabe. |
| banner code | Fertig zu kopierender Platzhalter in der Form `{ADS_<id>}`. |
| Activated | Status des Anzeigenplatzes. |

## Tabs {/* #tabs */}
- **Campaign** listet alle Kampagnen mit Kampagnentitel, `from–to`-Datumsbereich, Anzeigenplatz und Aktionen auf.
- **Banner ads format** listet alle Anzeigenplätze mit Titel, Format, Größe, Banner-Code und Aktionen auf.
- Verwenden Sie das Suchfeld und die Status-Schaltflächen, um Einträge zu filtern.
- Das Duplizieren einer Kampagne kopiert ihre Einstellungen und Medienreferenzen.
- Das Löschen einer Kampagne blendet sie aus und benennt ihre Mediendateien mit einem Präfix für gelöschte Dateien um.

:::note
Der Platzhalter `{ADS_<id>}` löst die Banner-Auslieferung im Frontend aus. Jeder Anzeigenplatz hat seine eigene ID, die im **banner code** angezeigt wird.
:::

:::note
Die Auslieferung wählt eine zufällige passende Kampagne, die aktiv ist, innerhalb ihres Datumsfensters liegt und unter allen Grenzen bleibt.
:::

:::note
Bots und unbekannte Browser erhalten kein Banner.
:::

:::note
Aufruf- und Klickzähler werden pro Besucher und Kampagne gespeichert.
:::

:::note
Das Klick-Tracking leitet den Besucher zur **Target URL** weiter.
:::

:::note
Hochgeladene Kampagnen-Medien werden im Inhaltsverzeichnis gespeichert und können keine PHP-Skripte ausführen.
:::

## Siehe auch {/* #see-also */}
- Den Banner-Code zu einer Seite hinzufügen: [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
- Replacement Tags nachschlagen: [Replacement Tags](../../integrator/replacement-tags/01-overview.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
