---
title: Glossar
description: Verwalten Sie Glossarbegriffe und zeigen Sie sie im Frontend als hervorgehobene Schlüsselwörter und als Glossar-Content-Part an.
sidebar_position: 13
---

# Glossar

Das Modul Glossar speichert Begriffserklärungen und verwandelt explizite Glossar-Tags in Frontend-Inhalten in Tooltips. Es stellt außerdem einen Content Part **Plug-in** bereit, der Glossarbegriffe mit einem Alphabet-Filter auflistet. Öffnen Sie **Module** im Hauptmenü und wählen Sie **Glossar**.

![Backend von Glossar mit der Schaltfläche Create glossary entry, Suche und den Spalten Title, Keyword, Tag und Actions](/img/manual/de/glossary/01-glossary.webp)

## Glossareintrag erstellen {/* #create-a-glossary-entry */}
1. Öffnen Sie **Module** > **Glossar**.
2. Klicken Sie auf **Neuer Glossareintrag**.
3. Geben Sie den Begriff in **Glossartitel** ein.
4. Geben Sie die kommagetrennten Schlüsselwörter in **Glossarstichwort** ein.
5. Füllen Sie **Glossartag** aus, wenn Sie Einträge nach Tag filtern.
6. Schreiben Sie die Definition in **Glossarbeschreibung**.
7. Schalten Sie **Glossarstichwort im Frontend markieren** ein, damit der Eintrag für Glossar-Tags auf Seiten verfügbar ist.
8. Schalten Sie **Aktiviert** ein und speichern Sie den Eintrag.

## Listenansicht {/* #list-view */}
Die Liste zeigt **Titel**, **Schlüsselwort**, **Tag** und **Aktionen**.

- Geben Sie einen Begriff in das Suchfeld ein und klicken Sie auf die Such-Schaltfläche, um Einträge zu filtern.
- Verwenden Sie die Status-Schaltflächen, um zwischen aktiven und inaktiven Einträgen umzuschalten.
- Wählen Sie die Anzahl der Zeilen pro Seite in der Listenauswahl.
- Verwenden Sie die Aktionen, um einen Eintrag zu bearbeiten oder zu löschen.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Glossary title | Begriffname, der in Listen und Tooltips angezeigt wird. |
| Glossary keyword | Kommagetrennte Schlüsselwörter, die den Tooltip auslösen. |
| Glossary tag | Tag zum Filtern im Glossar-Content-Part. |
| Glossary description | Definitionstext, der im Tooltip und in Listen angezeigt wird. |
| Tag glossary keyword in frontend | Erforderlich für Glossar-Tags: Nur Einträge mit aktiviertem Flag werden zu Tooltips aufgelöst. |
| Activated | Status des Eintrags. Inaktive Einträge erscheinen nicht im Frontend. |

## Content Part Glossar verwenden {/* #use-the-glossary-content-part */}
1. Öffnen Sie **Artikelverwaltung** und bearbeiten Sie den Artikel, der das Glossar anzeigen soll.
2. Fügen Sie den Content Part **Plug-in** hinzu und wählen Sie das Modul **Glossar**.
3. Füllen Sie die Felder aus.
4. Klicken Sie auf **Sichern**.

| Einstellung | Zweck |
| --- | --- |
| Template | Template-Datei für die Schlüsselwortliste. Leer lassen für das Standard-Template. |
| Glossary filter | Gruppen der Alphabet-Navigation, zum Beispiel `A B C D E ... Z` oder `A-D E-H ... W-Z`. |
| List view | **Max. Anzahl Worte aus der Beschreibung** begrenzt die Definitionslänge in der Liste. |
| Glossary tag | Zeigt nur Einträge mit diesem Tag. |
| No entry found text | Meldung, die angezeigt wird, wenn der Filter keine Einträge liefert. |

## Frontend-Tooltips {/* #frontend-tooltips */}
Markieren Sie einen Begriff im Inhalt mit dem Glossar-Tag:

```text
[glossary CMS]content management system[/glossary]
```

Das Modul verwandelt dieses Markup in einen Tooltip. Das Schlüsselwort zwischen `[glossary ` und `]` muss mit einem Schlüsselwort eines aktiven Eintrags übereinstimmen, bei dem **Glossarstichwort im Frontend markieren** eingeschaltet ist. Der passende Eintrag liefert Titel und Beschreibung für den Tooltip. Der sichtbare Text zwischen den Tags wird in ein Element mit der CSS-Klasse `glossary` eingeschlossen. Das Modul durchsucht Seitentexte nicht automatisch nach Schlüsselwörtern; nur explizite Glossar-Tags erzeugen Tooltips.

:::note
Ein Tooltip benötigt einen aktiven Eintrag mit eingeschaltetem **Glossarstichwort im Frontend markieren**.
:::

:::note
Die Schlüsselwortübereinstimmung ist pro kommagetrenntem Schlüsselwort exakt. Das Glossar-Tag muss die exakte Schlüsselwortform des Eintrags verwenden.
:::

:::note
Der Glossar-Content-Part listet Einträge auf und unterstützt den Alphabet-Filter. Er fügt Seitentexten keine Glossar-Tags hinzu.
:::

:::note
Glossartexte nehmen auch an der Frontend-Suche teil.
:::

:::tip
Fügen Sie für das Content-Part-Formular den Content Part **Plug-in** hinzu und wählen Sie das Glossar-Modul. Siehe [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
:::

## Siehe auch {/* #see-also */}
- Den Glossar-Content-Part zu einer Seite hinzufügen: [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
- Replacement Tags nachschlagen: [Replacement Tags](../../integrator/replacement-tags/01-overview.md).
