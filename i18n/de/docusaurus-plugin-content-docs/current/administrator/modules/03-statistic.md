---
title: "Statistik"
description: "Zeigen Sie Berichte zu Artikelstatus, Downloads, Newsletter-Abonnements, SEO-Log, Umfragen, Gästebucheinträgen und Anmeldungen an."
sidebar_position: 3
---

# Statistik

Das Modul Statistik berichtet über Daten, die andere Teile von phpwcms bereits speichern. Verwenden Sie es, um Artikelstatus, Download-Verkehr, Newsletter-Abonnements, Suchmaschinen-Referrer, Umfragestimmen, Gästebucheinträge und Backend-Anmeldungen zu prüfen. Das Modul erfasst selbst keine Statistiken.

![Übersicht des Moduls Statistik mit Tabs und Artikelstatus-Zahlen](/img/manual/de/statistic/01-statistics.webp)

## Bericht öffnen {/* #open-a-report */}
1. Öffnen Sie **Module** im Hauptmenü und wählen Sie **Statistik**.
2. Der Tab **Übersicht** öffnet sich.
3. Wählen Sie oben auf der Seite einen Tab.
4. Einige Tabs erscheinen nur, wenn passende Daten vorhanden sind. Der Tab **Benutzer** ist nur für Administratoren sichtbar.
5. Verwenden Sie in den Tabs **Downloads** und **SEO-Log** das Feld **Suche** und die Filter-Schaltfläche, um zu suchen.
6. Wählen Sie einen Wert in der Liste der Zeilen pro Seite oder verwenden Sie Seitenfeld und Pfeile, um durch lange Listen zu blättern.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Overview | Artikelstatus-Zahlen, Bildaliasse, verwendete Content Parts und abgelaufene Artikel. |
| Downloads | Dateien aus dem Dateizentrum mit Download-Verkehr. Zeigt Dateinamen, Download-Starts, abgeschlossene Downloads und Upload-Datum. |
| Newsletter | Newsletter-Abonnements mit Abonnentenzahlen, Aktivierungszahlen und dem Protokoll der Abonnentenänderungen. |
| SEO Log | Jeder Suchmaschinen-Treffer mit Datum, Domain, Position und Suchbegriff sowie die Liste **Top 20** der Suchanfragen. |
| Polls | Content Parts für Umfragen mit Teilnehmerzahlen. |
| Guestbook | Content Parts für Gästebücher mit Eintragszahlen. |
| User | Die letzten 100 Backend-Anmeldungen mit Benutzername und Anmeldedatum. Nur für Administratoren. |

## Tab Overview {/* #overview-tab */}
- Die Karte **Übersicht** zeigt aktive Artikel und Artikelstatus-Zahlen: Startdatum nicht erreicht, Enddatum erreicht, fehlender Alias und fehlende Beschreibung.
- Klicken Sie auf **Fehlende Aliase oder Beschreibungen ergänzen**, um die Wartungsseite für fehlende Aliasse und Beschreibungen zu öffnen.
- Die Karte **Bildaliase** zeigt Bilder im Dateizentrum und Bilder ohne Alias.
- Die Karte **Verwendete Contentparts** zählt aktive Content Parts nach Typ. Klicken Sie auf einen Content-Part-Namen, um die Artikel aufzulisten, die ihn verwenden.
- Die Karte **Abgelaufene Artikel** listet Artikel, deren Enddatum abgelaufen ist, und aktive Artikel ohne Enddatum. Klicken Sie auf eine Zeile oder die Stift-Schaltfläche, um den Artikel zu öffnen.

## Tab Newsletter {/* #newsletter-tab */}
- Die Karte **Newsletter** listet Abonnementlisten mit Abonnentenzahlen.
- Die Karte **Freischaltungen** zeigt aktivierte und deaktivierte Abonnenten.
- Die Karte **Abonnenten-Mutationen** listet die letzten Änderungen an Abonnenten. Die Legende erklärt die Aktionsnummern: 1 = Erneut abonniert, 2 = Erstmals abonniert, 3 = Abonnement bestätigt, 4 = Abbestellt.
- Klicken Sie auf die Papierkorb-Schaltfläche, um einen Protokolleintrag zu löschen.
- Klicken Sie auf die Bann-Schaltfläche, um die Abonnentenadresse zur Blacklist hinzuzufügen.
- Klicken Sie auf die Statusschaltfläche, um eine Adresse zwischen verifiziert und unverifiziert umzuschalten.

:::note
- Der Tab **Downloads** erscheint nur, wenn Dateien Download-Verkehr haben.
- Der Tab **Newsletter** erscheint nur, wenn Newsletter-Adressen vorhanden sind.
- Der Tab **Umfragen** erscheint nur, wenn aktive Content Parts für Umfragen vorhanden sind.
- Der Tab **Gästebuch** erscheint nur, wenn aktive Content Parts für Gästebücher vorhanden sind.
- Der Tab **SEO-Log** verwendet einen eigenen Filter, getrennt vom Modul SEO-Log.
- Die Liste **Downloads** kann nach Dateiname, Download-Starts, abgeschlossenen Downloads oder Upload-Datum sortiert werden.
- Berichtsansichten ändern keine Inhaltsdaten. Aktionen im Tab **Newsletter** ändern Newsletter-Adressdaten.
- Der Zugriff auf das Modul folgt den Moduleinstellungen der Modulgruppe im Benutzergruppen-Editor.
:::

## Siehe auch {/* #see-also */}
- [SEO-Log](02-seolog.md)
- [Feed zu Artikel](01-feedimport.md)
- [SEO-Einstellungen](../seo-settings/01-seo-settings.md)
