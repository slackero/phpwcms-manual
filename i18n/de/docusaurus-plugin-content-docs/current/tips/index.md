---
title: "Tipps und Tricks"
description: "Praxisnahe Rezepte, Stolperfallen und Fehlerbehebung aus der phpwcms-Community, aktualisiert für phpwcms 2.x."
sidebar_position: 0
---

# Tipps und Tricks

Dieser Abschnitt sammelt praxisnahe Rezepte, die über die Referenzseiten hinausgehen. Das Material stammt aus dem früheren phpwcms-Community-Wiki, der wiederhergestellten Dokumentationsseite und wiederkehrenden Antworten im Supportforum, neu geschrieben und gegen phpwcms 2.x geprüft.

:::note[Über diesen Abschnitt]

Älteres Community-Material wurde für phpwcms 1.x geschrieben: Pfade wie `content/tmp` oder `include/inc_conf`, MooTools-Skripte und Inline-PHP sind veraltet. Alles hier verwendet das Dateilayout von 2.x, TinyMCE 8, Template-Sets und das private Speicherverzeichnis. Die [Migrationstabelle](migrating-from-1x.md) ordnet die alten Orte und Funktionen ihren aktuellen Gegenstücken zu.

:::

## Die richtige Seite finden {/* #find-the-right-page */}
| Seite | Für | Typische Fragen |
| --- | --- | --- |
| [Tipps für Redakteure](editor-tips.md) | Redakteure | Deeplinks zu Content Parts, Paginierung und Gruppierung von Inhalten, Bilder aus dem Dateizentrum, Formulare, mehrsprachige Inhalte |
| [Tipps für Administratoren](administrator-tips.md) | Administratoren | Ausgesperrte Konten, Weiterleitungen und 404-Seiten, Caching, E-Mail und SMTP, Bildwartung, robots und Sitemap |
| [Tipps für Integratoren](integrator-tips.md) | Integratoren und Template-Entwickler | Bedingte Layout-Abschnitte, dateibasierte Template-Abschnitte, Head-Einträge, Meta-Steuerung, benutzerdefinierte Tags, Navigation und Sprachen |
| [Rezepte für Frontend-Skripte](frontend-scripts.md) | Integratoren | Die mitgelieferten Skripte in `disabled/` verwenden, benutzerdefinierte Tags und Content-Part-Trigger schreiben |
| [Fehlerbehebung](troubleshooting.md) | Alle | Leere Seiten, „Headers already sent“-Fehler, Speicherfehler, Update-Probleme, fehlende Bilder, Anmeldeschleifen |
| [Umstieg von phpwcms 1.x](migrating-from-1x.md) | Upgrader | Alte Pfade und Funktionen den 2.x-Gegenstücken zugeordnet, veraltete Tags, Inline-PHP, Editor-Änderungen |

## Aufbau der Tipps {/* #how-the-tips-are-organized */}
- Jedes Rezept nennt den Backend-Ort oder die Datei, die es betrifft.
- Code-Ausschnitte sind vollständig für phpwcms 2.x: PHP 8.5, `PHPWCMS_ROOT`-Guard und Output-Escaping.
- Wo eine Referenzseite einen Mechanismus bereits ausführlich erklärt, verlinkt der Tipp darauf, statt ihn zu wiederholen.

## Nächste Schritte {/* #next-steps */}
- [Tipps für Redakteure](editor-tips.md)
- [Tipps für Administratoren](administrator-tips.md)
- [Tipps für Integratoren](integrator-tips.md)
- [Fehlerbehebung](troubleshooting.md)
