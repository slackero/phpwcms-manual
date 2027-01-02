---
title: Kalender
description: Verwalten Sie datierte Termine und Wiederholungsregeln im Kalendermodul und zeigen Sie sie im Frontend an.
sidebar_position: 5
---

# Kalender

Das Kalendermodul speichert Termine mit Datum, Uhrzeit, Ort, Beschreibung und Bild. Das Backend zeigt Termine in einer Monatsansicht. Öffnen Sie **Module** im Hauptmenü und wählen Sie **Kalender/Termine**.

![Kalenderübersicht mit Monatsnavigation, Kalenderwochen, Tageszeilen und Hinzufügen-Schaltflächen pro Tag](/img/manual/de/calendar/01-calendar.webp)

## Backend-Übersicht {/* #backend-overview */}
Die Seitenüberschrift lautet **Kalender** und das Hauptpanel heißt **Kalenderübersicht**. Es zeigt den aktuellen Monat mit einer Zeile pro Tag und Kalenderwochen in der linken Spalte.

- Klicken Sie auf den linken oder rechten Pfeil, um den Monat zu wechseln.
- Klicken Sie auf **Heute**, um zum aktuellen Monat zurückzukehren.
- Klicken Sie auf die Kalender-Plus-Schaltfläche in einer Tageszeile, um an diesem Tag einen Termin zu erstellen.
- Klicken Sie auf die Stift-Schaltfläche bei einem Termin, um ihn zu bearbeiten, und auf die Löschen-Schaltfläche, um ihn zu entfernen.

## Termin erstellen {/* #create-an-event */}
1. Öffnen Sie **Module** > **Kalender/Termine**.
2. Klicken Sie auf die Kalender-Plus-Schaltfläche in der Tageszeile.
3. Füllen Sie **Was** und das Datum in **Wann** aus.
4. Legen Sie **Bis** für Enddatum und -uhrzeit fest.
5. Schalten Sie **ganztägig** ein, wenn der Termin keine Uhrzeit hat.
6. Wählen Sie die Wiederholungsregel in **Wiederholung** und legen Sie **Zeitraum** und **bis** fest, wenn er sich wiederholt.
7. Füllen Sie **Wo**, **Kalender** und den optionalen Link aus.
8. Fügen Sie **Teasertext**, **Beschreibung** und ein **Bild** hinzu.
9. Schalten Sie **Aktiviert** ein und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| what | Erforderlicher Termintitel. |
| when | Startdatum und -uhrzeit. |
| to | Enddatum und -uhrzeit. Standardmäßig eine Stunde nach dem Start. |
| all day | Blendet die Uhrzeitfelder aus und markiert den Termin als ganztägig. |
| repeats | Wiederholungsregel. Wählen Sie **Wiederholt sich nicht**, **Täglich**, **Wöchentlich**, **Monatlich**, **Jährlich** oder eine Wochentagsregel. |
| time period / till | Start- und Enddatum des Wiederholungszeitraums. Wird angezeigt, wenn eine Wiederholungsregel ausgewählt ist. |
| where | Ort des Termins. Wird auch als Ortsfilterwert im Frontend verwendet. |
| calendar | Kommagetrennte Tags zum Filtern von Terminen. |
| AID/alias/url | Frontend-Ziel für den Termin-Link. Erzeugt den folgenden Link im Frontend. |
| teaser text | Kurzer Text für Listenansichten. |
| description | Vollständiger Termintext im WYSIWYG-Editor. |
| Image | Terminbild mit den Optionen **Enlarge**, **Lightbox**, **Bildunterzeile** und Link. |
| Status | **Aktiviert** zeigt den Termin im Frontend an. |
| Save entry as duplicate | Speichert den Termin erneut als neue Kopie. |

:::note
Das Modul hat keinen Content Part. Zeigen Sie Termine auf einer Seite mit dem Replacement Tag `{CALENDAR}` in einem Artikel oder Template an.
:::

:::note
Tag-Einträge werden im Terminformular verwaltet. Es gibt keine separate Tag-Verwaltungsseite.
:::

:::note
Wiederholungsregeln umfassen täglich, nur Werktage, Montag bis Freitag, einzelne Wochentage, wöchentlich, monatlich, jährlich, Mittwoch bis Sonntag und Wochenenden.
:::

:::note
Wiederholungsdaten gelten nur innerhalb von **Zeitraum** und **bis**.
:::

:::note
**AID/Alias/URL** akzeptiert eine Seiten-ID, einen Artikel-Alias oder eine vollständige URL.
:::

:::note
Termine benötigen einen aktiven Status und ein Datum innerhalb des ausgewählten Bereichs, um in Frontend-Abfragen zu erscheinen.
:::

:::note
Besucher können den Datumsbereich und den Ortsfilter im Frontend ändern, wenn das Template diese Steuerelemente bietet.
:::

## Siehe auch {/* #see-also */}
- Den Replacement Tag zu einer Seite hinzufügen: [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
- Replacement Tags nachschlagen: [Replacement Tags](../../integrator/replacement-tags/01-overview.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
