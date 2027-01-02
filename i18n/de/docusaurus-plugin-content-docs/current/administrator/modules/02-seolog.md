---
title: "SEO-Log"
description: "Prüfen Sie Suchmaschinen-Referrer, Suchbegriffe und Trefferzahlen, die im Frontend erfasst werden."
sidebar_position: 2
---

# SEO-Log

Das Modul SEO-Log listet Besucher auf, die über Suchergebnisse von Suchmaschinen kamen. Jede Zeile fasst wiederholte Treffer für eine Domain und eine Suchanfrage zusammen, sodass Sie sehen können, welche Suchmaschinen Besucher verweisen und welche Suchbegriffe sie verwenden. Das Protokoll wird automatisch gefüllt, wenn Besucher auf ein Suchergebnis klicken.

![Auflistung des Moduls SEO-Log mit Suchfilter und leerer Ergebnistabelle](/img/manual/de/seolog/01-seolog.webp)

## Protokoll anzeigen {/* #view-the-log */}
1. Öffnen Sie **Modules** im Hauptmenü und wählen Sie **SEO Log**.
2. Lesen Sie die Tabelle. Zeilen sind nach Trefferzahl sortiert, die höchste zuerst.
3. Klicken Sie auf eine Domain, um die vollständige Referrer-URL in einem neuen Fenster zu öffnen.
4. Geben Sie einen oder mehrere Suchbegriffe in das Feld **Search...** ein, um die Liste zu filtern.
5. Klicken Sie auf die Filter-Schaltfläche, um den Filter anzuwenden.
6. Verwenden Sie das Seitenfeld und die Pfeilschaltflächen, um zwischen Seiten zu wechseln.
7. Wählen Sie einen Wert in der Liste der Zeilen pro Seite, um die Anzahl der Einträge pro Seite zu ändern.

## Filtern und Blättern {/* #filter-and-paginate */}
1. Geben Sie ein Wort oder eine Wendung, zum Beispiel einen Suchbegriff oder einen Domainnamen, in das Feld **Search...** ein.
2. Klicken Sie auf die Schaltfläche **Filter**. Die Liste zeigt Zeilen, in denen Domain oder Suchanfrage einen der eingegebenen Begriffe enthalten.
3. Geben Sie mehrere Begriffe durch Leerzeichen getrennt ein, um Zeilen mit einem der Begriffe zu finden.
4. Leeren Sie das Feld und klicken Sie erneut auf **Filter**, um alle Zeilen anzuzeigen.
5. Ändern Sie den Wert in der Liste der Zeilen pro Seite, um die Seitengröße anzupassen.
6. Geben Sie eine Seitennummer in das Seitenfeld ein oder klicken Sie auf die Pfeilschaltflächen, um die Seite zu wechseln.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Count | Anzahl der Treffer für dieselbe Domain und Suchanfrage. |
| Domain / Referrer | Domain der Suchmaschine. Der Link öffnet die vollständige Referrer-URL. |
| Query | Suchbegriffe, die der Besucher eingegeben hat. |
| Search... | Filterfeld. Trennen Sie mehrere Begriffe durch Leerzeichen. Die Liste zeigt Zeilen, die einem der Begriffe entsprechen. |
| Page | Aktuelle Seitennummer und Gesamtzahl der Seiten. |
| Rows per page | Anzahl der Zeilen pro Seite: 10, 25, 50, 100, 250 oder All. |

:::note
- Das Protokoll speichert nur Referrer von Suchmaschinen. Direkte Besuche und Referrer ohne erkennbare Suchanfrage werden nicht aufgezeichnet.
- Der Filter gleicht Domain und Suchanfrage gemeinsam ab. Leeren Sie das Feld und wenden Sie den Filter an, um wieder alle Zeilen anzuzeigen.
- Der Filter bleibt aktiv, bis Sie ihn leeren oder Ihre Sitzung beenden.
- Das Protokoll hat keine automatische Bereinigung. Einträge bleiben, bis sie aus der Datenbank entfernt werden.
- Das Modul hat keine Löschschaltfläche für Protokolleinträge.
- Wiederholte Treffer für dieselbe Domain und Suchanfrage werden in einer Zeile gruppiert. Die Spalte **Count** zeigt die Gesamtzahl dieser Treffer.
- Der Tab **SEO Log** des Moduls Statistik zeigt dieselben Daten mit Datum und Positionen.
- Der Zugriff auf das Modul folgt den Moduleinstellungen der Modulgruppe im Benutzergruppen-Editor.
:::

:::tip
Wenn die Liste leer bleibt, prüfen Sie, ob die Protokollierung von Suchmaschinen-Referrern in der Website-Konfiguration aktiviert ist.
:::

## Siehe auch {/* #see-also */}
- [Statistik](03-statistic.md)
- [Feed zu Artikel](01-feedimport.md)
- [SEO-Einstellungen](../seo-settings/01-seo-settings.md)
