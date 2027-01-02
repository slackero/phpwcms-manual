---
title: Datum und Uhrzeit
description: Dokumentiert die festen und parametrischen Replacement Tags für Datum und Uhrzeit und ihre Formatierungsoptionen.
sidebar_position: 8
---

# Datum und Uhrzeit

Es gibt zwei Gruppen von Datums-Tags: feste Tags, die ihr Format aus der Konfiguration übernehmen, und parametrische Tags, die das PHP-`date()`-Format direkt im Tag nennen.

## Syntax {/* #syntax */}
```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Feste Tags {/* #fixed-tags */}
| Tag | Standardformat | Beschreibung |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Aktuelles Datum, ausführlich (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Aktuelles Datum, mittel (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Aktuelles Datum. |
| `{DATE_ARTICLE}` | `Y/m/d` | Datum des angezeigten Artikels, formatiert mit dem Template-Standardwert für das Artikeldatum. |
| `{TIME_LONG}` | `H:i:s` | Aktuelle Uhrzeit mit Sekunden. |
| `{TIME_SHORT}` | `H:i` | Aktuelle Uhrzeit. |
| `{TIME_ARTICLE}` | `H:i` (kurzes Zeitformat) | Uhrzeit des angezeigten Artikels. |

Die festen Datums-Tags formatieren mit den Datums-Template-Standardwerten, sodass die Datumssprache Monats- und Tagesnamen lokalisiert. Alle Werte sind standardmäßig in der Konfiguration festgelegt; in den Template-Standardwerten konfigurieren Sie den Sprachschlüssel und die Format-Strings.

## Parametrische Tags {/* #parametric-tags */}
Der parametrische Datums-Durchlauf läuft über die zusammengesetzte Seite nach dem Rendern des Artikels und pro Eintrag innerhalb von Artikellisten-Templates und ersetzt:

| Tag | Verwendetes Datum |
| --- | --------- |
| `{DATE:format}` | Artikeldatum in der Artikelansicht, sonst aktuelle Zeit. |
| `{NOW:format}` | Immer die aktuelle Zeit. |
| `{LIVEDATE:format}` | Live-Datum des Artikels. Der Inhalt von `[LIVEDATE]…[/LIVEDATE]` bleibt nur, wenn es gesetzt ist. |
| `{KILLDATE:format}` | Kill-Datum des Artikels. Der Inhalt von `[KILLDATE]…[/KILLDATE]` bleibt nur, wenn es gesetzt ist. |

Außerhalb der Artikeldetailansicht verwendet der Durchlauf die aktuelle Zeit für alle vier Werte, sodass `{LIVEDATE:…}` und `{KILLDATE:…}` dort die aktuelle Zeit rendern.

Das Format folgt den Codes von PHP `date()`.

### Parameter lang {/* #lang-parameter */}
```
{DATE:j. F Y lang=de}
```

Wenn das Tag mit ` lang=<two letters>` endet, wechselt der Renderer zu lokalisierten Wochentags- und Monatsnamen für diese Sprache. Mitgelieferte Datumssprachdateien decken die phpwcms-Sprachen ab, mit den Aliasen `cz` für `cs`, `se` für `sv`, `vn` für `vi`, `el` für `gr`, `uk` für `ua`, `zh` für `zh-cn` und `in` für `id`. Eine leere Sprache verwendet `{DOCTYPE_LANG}`.

Ohne Parameter `lang` werden Wochentags- und Monats-Formatbuchstaben automatisch lokalisiert, wenn die Dokumentsprache nicht `en` ist und das Format `M`, `F`, `D` oder `l` enthält; andernfalls läuft das einfache `date()`-Format.

### Option set {/* #set-option */}
```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

Die Datums-Callbacks akzeptieren ein abschließendes ` set=` im Formatteil: Ein numerischer Wert ist direkt der Zeitstempel, ein String wird zu einem Zeitstempel geparst. Ohne es verwendet das Tag das Artikeldatum.

## GMDATE-Variante {/* #gmdate-variant */}
Ein weiteres parametrisches Paar gilt nur für Newsletter-Mailtext und Frontend-Bestätigung, nicht für normale Seiten:

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` akzeptiert einen Zeitstempel oder einen Datumsstring; `{GMDATE:…}` rendert UTC. Verwenden Sie die obige `{DATE:…}`-Familie auf normalen Seiten.

## SORTDATE {/* #sortdate */}
Der News-Content-Part fügt in seinen Eintrags-Templates `{SORTDATE:format}` hinzu, gebunden an das Sortierdatum des Eintrags — ein Tag im Kontext des Content Parts. Das Tag wird über dieselben Datums-Callbacks wie oben aufgelöst.

## Beispiele {/* #examples */}
```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- Ältere Dokumentation nennt `{DATE_M_<format>}` und ähnliche Monatsvarianten; einen solchen Handler gibt es in phpwcms 2.x nicht. Verwenden Sie `{DATE:format lang=xx}`, um lokalisierte Ausgabe zu erhalten.
- `{DOCTYPE_LANG}` legt die Standard-Dokumentsprache für die Datumslokalisierung fest; siehe [Meta- und Head-Tags](07-meta.md).
- Die Artikeldaten, die die parametrischen Tags speisen, sind unter [Artikel-Tags](05-article.md) beschrieben.
:::

## Siehe auch {/* #see-also */}
- [Artikel-Tags](05-article.md)
- [Meta- und Head-Tags](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
