---
title: "Feed zu Artikel"
description: "Importieren Sie Einträge aus einem RSS- oder Atom-Feed als Artikel in eine Strukturebene."
sidebar_position: 1
---

# Feed zu Artikel

Das Modul Feed zu Artikel importiert Einträge aus einem RSS- oder Atom-Feed als Artikel. Sie erstellen eine Feed-Quelle, wählen Ziel-Strukturebene und Templates und führen Importe durch, indem Sie die Import-Trigger-URL aufrufen. Das Modul plant Importe nicht selbst.

![Auflistung des Moduls Feed zu Artikel (leeres Suchergebnis)](/img/manual/de/feedimport/01-feedimport.webp)

## Bevor Sie beginnen {/* #before-you-start */}
- Eine gültige und erreichbare RSS- oder Atom-Feed-URL.
- Eine Ziel-Strukturebene, Templates für die importierten Artikel und einen Dateiordner für Enclosure-Bilder.

## Feed-Quelle erstellen {/* #create-a-feed-source */}
1. Öffnen Sie **Module** im Hauptmenü und wählen Sie **Feed zu Artikel**.
2. Klicken Sie auf **Neue Feedquelle anlegen**.
3. Geben Sie einen **Titel** für die Feed-Quelle und die **Feedquelle URL** ein.
4. Wählen Sie die **Kategorie**, in der importierte Artikel landen.
5. Wählen Sie die Templates **Artikeldetail** und **Artikellisting**, den Bildordner und den Autor aus.
6. Legen Sie das Update-Intervall und die Importoptionen fest.
7. Klicken Sie auf **Erstellen**, um zu speichern und weiter zu bearbeiten, oder auf **Sichern**, um zur Auflistung zurückzukehren. Bestehende Feed-Quellen zeigen **Aktualisieren** statt **Erstellen**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Title | Name der Feed-Quelle in der Auflistung. |
| Feed source URL | Adresse des RSS- oder Atom-Feeds. Die URL muss gültig und erreichbar sein. |
| Category | Strukturebene, in der importierte Artikel erstellt werden. |
| Article detail | Detail-Template für importierte Artikel. **Standard** verwendet das Template des aktiven Template-Satzes. |
| Article listing | Listen-Template für importierte Artikel. **Standard** verwendet das Template des aktiven Template-Satzes. |
| Import image to folder | Dateiordner, in dem Bilder aus Feed-Enclosures gespeichert werden. |
| Image-URL replace search string | Such-/Ersetzungspaar im Format `search>replace` für Enclosure-Bild-URLs. |
| Enable custom update intervals | Aktiviert die Intervallprüfung für diese Feed-Quelle. |
| Update interval | Zeit zwischen zwei Importen. Sie können von 1 Minute bis 1 Monat wählen. Standard sind 4 Stunden. |
| Set new articles visible by default | Zeigt importierte Artikel sofort im Frontend an. Lassen Sie dies aus, um sie verborgen zu importieren. |
| Article owner | Backend-Benutzer, der als Eigentümer importierter Artikel eingetragen wird. |
| Fallback Author | Autorenname, der verwendet wird, wenn ein Feed-Eintrag keinen Autor hat. Der Artikel-Eigentümer wird separat gesetzt. |
| Add feed item source link | Hängt einen Link zum ursprünglichen Feed-Eintrag an den Artikeltext an. |
| Source link text | Bezeichnung des Quelllinks. Der Standardtext ist `@@Source@@`. |
| Import status email | E-Mail-Adresse, die nach jedem Lauf das Importprotokoll erhält. |
| Activate | Lässt die Feed-Quelle an Importen teilnehmen. |
| Import trigger URL | Schreibgeschützte URL, die den Import startet. Sie erscheint, nachdem Sie die Feed-Quelle gespeichert haben. |

## Import ausführen {/* #run-an-import */}
1. Öffnen Sie die Feed-Quelle und kopieren Sie die **Import Trigger URL**.
2. Rufen Sie die URL in einem Browser auf oder verweisen Sie einen externen Scheduler in regelmäßigen Abständen darauf.
3. Der Import läuft nur, wenn seit dem letzten Import das Update-Intervall verstrichen ist.
4. Hängen Sie `-now` an das Ende der Trigger-URL an, um den Import sofort auszuführen und das Intervall zu ignorieren.
5. Prüfen Sie den Artikel in der ausgewählten **Kategorie** oder lesen Sie das Protokoll in der Adresse aus **Import-Status E-Mail**.

## Feed-Quellen verwalten {/* #manage-feed-sources */}
- Klicken Sie auf den Feed-Namen oder die Stift-Schaltfläche, um eine Feed-Quelle zu bearbeiten.
- Klicken Sie auf die Augenschaltfläche, um **Aktivieren** ein- oder auszuschalten.
- Klicken Sie auf die Papierkorb-Schaltfläche, um eine Feed-Quelle zu löschen. Bestätigen Sie die Meldung, um sie zu löschen.
- Die Auflistung zeigt den **Name**, den **Source Host** und die verfügbaren Aktionen.

:::note
- Die Feed-Quell-URL wird beim Speichern des Formulars geprüft. Ungültige oder nicht erreichbare URLs zeigen einen Fehler.
- Jeder Import überspringt Einträge, die zuvor importiert wurden. Feed-URL, Eintragstitel und Eintragsdatum identifizieren einen Eintrag.
- Das Eintragsdatum wird zum Startdatum des Artikels, und die Zusammenfassung des Eintrags wird zur Artikel-Zusammenfassung.
- Der bereinigte Inhalt des Eintrags wird im ersten Content Part des neuen Artikels gespeichert.
- Enclosure-Bilder werden in den unter **Bildimport in Ordner** eingestellten Ordner heruntergeladen.
- Das Update-Intervall gilt nur, wenn **Benutzerdefiniertes Updateintervall definieren** eingeschaltet ist. Andernfalls laufen Importe bei jeder Anfrage an die Trigger-URL.
- Der Zugriff auf das Modul folgt den Moduleinstellungen der Modulgruppe im Benutzergruppen-Editor.
:::

:::warning
Inaktive Feed-Quellen werden nicht importiert und ihre Trigger-URLs bewirken nichts.
:::

## Siehe auch {/* #see-also */}
- [SEO-Log](02-seolog.md)
- [Statistik](03-statistic.md)
- [Content Part RSS-Feed](../../editor/content-parts/22-rss-feed.md)
