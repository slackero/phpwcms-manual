---
title: "Rezepte für Frontend-Skripte"
description: "Verwenden Sie die mit phpwcms 2.x gelieferten Frontend-Skripte: Aktivieren Sie die fertigen Beispiele, schreiben Sie eigene Replacement Tags und Content-Part-Trigger."
sidebar_position: 4
---

# Rezepte für Frontend-Skripte

phpwcms 2.x liefert eine Reihe fertiger Frontend-Skripte in den Ordnern `disabled/` der Hook-Verzeichnisse. Viele Funktionen, die in phpwcms 1.x Community-Add-ons benötigten, sind jetzt nur eine verschobene Datei entfernt. Diese Seite listet die mitgelieferten Skripte auf, zeigt, wie Sie sie aktivieren und wie Sie eigene schreiben.

## Was Sie tun werden {/* #what-you-will-do */}
- Ein mitgeliefertes Skript aktivieren, indem Sie es aus `disabled/` verschieben.
- Das passende Beispiel für eine Aufgabe auswählen.
- Ein eigenes Render-Skript mit einem benutzerdefinierten Replacement Tag oder Content-Part-Trigger schreiben.

## So laden Frontend-Skripte {/* #how-frontend-scripts-load */}
Die Mechanismen sind unter [Frontend-Skripte](../integrator/frontend-scripts/01-frontend-scripts.md) beschrieben. Die Kurzfassung:

- `template/inc_script/frontend_init/` läuft vor dem Rendern des Artikels. Verwenden Sie es für Weiterleitungen, Sprache und Kontext.
- `template/inc_script/frontend_render/` läuft auf dem fertigen Seiten-Markup in `$content['all']`. Verwenden Sie es für Ersetzungen und hinzugefügtes Markup.
- Nur `.php`-Dateien direkt im Verzeichnis werden geladen, in alphabetischer Reihenfolge. Unterverzeichnisse wie `disabled/` werden ignoriert.
- Die Schalter `allow_ext_init` und `allow_ext_render` in `include/config/conf.inc.php` sind standardmäßig aktiv.

Um ein Beispiel zu aktivieren, verschieben Sie die Datei eine Ebene nach oben:

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Jedes Skript läuft bei jeder Frontend-Anfrage. Zwei Skripte, die denselben Tag ersetzen oder `$content['all']` umschreiben, können sich gegenseitig stören. Aktivieren Sie nur, was Sie brauchen, und prüfen Sie die Seite nach jedem neuen Skript.
:::

## Mitgelieferte Init-Skripte {/* #shipped-init-scripts */}
Alle Beispiele liegen in `template/inc_script/frontend_init/disabled/`.

| Skript | Was es tut |
| --- | --- |
| `lang_redirect.php` | Ordnet Domains Sprachbäumen zu und leitet mit 301 weiter; optionale Spracherkennung im Browser. Bearbeiten Sie das Array `$_DOMAIN_REDIRECT` oben. |
| `domaincheck.php` | Leitet Anfragen, deren Host nicht zur Domain der Ebene passt, auf die richtige Domain weiter. |
| `lang.init.php` | Definiert die Zuordnung `$phpwcms['id_lang']` von Ebene zu Sprache und setzt die Frontend-Sprache aus dem aktuellen Baum. |
| `inject_body_id.php` | Setzt die Struktur-ID der ersten Ebene als `<body id>`, praktisch für CSS pro Abschnitt. |
| `trigger_test.php` | Beispiel-Content-Part-Trigger, der `{CPDATE}` durch das Erstellungsdatum des Content Parts ersetzt. |
| `felogin.init.php` | Init-Teil des optionalen Frontend-Login-Skriptsets; siehe `template/inc_script/felogin/README.txt`. |

## Mitgelieferte Render-Skripte {/* #shipped-render-scripts */}
Alle Beispiele liegen in `template/inc_script/frontend_render/disabled/`.

| Skript | Was es tut |
| --- | --- |
| `h3_menu.php` | Ersetzt `{H3_MENU}` durch ein Footer- oder Seitenleistenmenü: jede oberste Ebene als `<h3>` plus ihr Untermenü. |
| `customPageTitle.php` | Setzt den Seitentitel aus Ebenenname, Layout-Titel und Artikeltitel zusammen. Bearbeiten Sie Reihenfolge und Trennzeichen im Array oben. |
| `keywords.php` | Beispiel für `set_meta()`: erweitert Schlüsselwörter und setzt description-, robots- und http-equiv-Tags. |
| `email_subject.php` | Ersetzt den Wert des versteckten Formularfelds `[%GLOBAL_FORM_SUBJECT%]` durch `web form: <page title>`. |
| `makeEmailSpamSave.php` | Verschleiert E-Mail-Adressen und `mailto:`-Links auf der fertigen Seite. |
| `logged_in.php` | Beispiel für bedingte Inhalte `[LOGGED_IN]…[/LOGGED_IN]` über `render_cnt_template()`. |
| `switchCSS.php` | Cookie-basierter Stylesheet-Umschalter: `?switchCSS=<name>` wählt `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Cookie-basierter Schriftgrößen-Umschalter für Templates, die die passenden Links bereitstellen. |
| `breadcrumb.php` | Alternativer Breadcrumb `{BREADCRUMB_ARTICLE}`, der den Artikeltitel einschließt. |
| `list_form_entries.php` | Rendert gespeicherte Formulareinträge in `{FORM_RESULT_LISTING}` mit eigenem Kopf-, Eintrags- und Fuß-Markup. Legen Sie `FORM_ID` und `FIELDS` fest. |
| `fe_user.php` | Registrierungs- und Verwaltungshilfe für Frontend-Benutzer (verwendet `feuser_regkey`). |
| `grouped-accordion.php` | Vanilla-JavaScript-Akkordeon für Content-Part-Gruppen. |
| `gallery.php` | Ordnerbasierte Bildergalerie-Klasse `phpwcmsImageGallery`. |
| `calendar.php` | Ersetzt `{CALENDAR}` durch einen dynamischen Kalender, der aus `template/calendar/calendar.ini` aufgebaut wird. |
| `vgwort.php` | Zählpixel für VG Wort: liest `VGW:<code>` aus Artikel-Schlüsselwörtern und ersetzt `{VGWort}`. |
| `memory_usage.php` | Hängt die PHP-Speichernutzung an die Seite an; nur zum Debuggen. |
| `menuStructure.php` | Gibt `$LEVEL_ID` und Strukturen mit `dumpVar()` aus; nur zum Debuggen. |
| `felogin.render.php` | Render-Teil des optionalen Frontend-Login-Skriptsets. |
| `lang.render.php`, `lang_replace.php` | Sprachwechsel-Tags `{SWITCH_LANG}`, `{LANG}` und Blockfilterung `[en]…[/en]`. Siehe die Kommentare in den Dateien und [Sprachen](../editor/languages/01-languages.md). |

:::note
`email_subject.php` funktioniert mit dem aktuellen Content Part Form: Fügen Sie ein verstecktes Feld hinzu, dessen Wert `[%GLOBAL_FORM_SUBJECT%]` ist, und verwenden Sie dann dieses Feld als E-Mail-Betreff oder als Teil davon.
:::

## Eigenes Render-Skript schreiben {/* #write-your-own-render-script */}
Beginnen Sie mit demselben Muster, das jedes mitgelieferte Skript verwendet:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Faustregeln:

- Geben Sie niemals direkt aus (print/echo). Eine Ausgabe vor dem Rendern des Templates bricht Weiterleitungen und Cookies (`headers already sent`).
- Maskieren Sie dynamische Werte mit `html_specialchars()`, wenn Sie Markup aufbauen.
- Schützen Sie teure Arbeit mit `str_contains()`, damit Seiten ohne den Platzhalter nichts kosten.
- Halten Sie Datenbankabfragen selten; `_dbQuery()` steht zur Verfügung, wenn Sie Daten brauchen.
- Löschen Sie die Datei oder benennen Sie sie in `*.php.off` um, um ein Skript zu deaktivieren.

## Einen Content-Part-Trigger hinzufügen {/* #add-a-content-part-trigger */}
Ein Content-Part-Trigger erhält jeden gerenderten Content Part und seinen Datenbankdatensatz. Verwenden Sie ihn, wenn ein Platzhalter Datensatzwerte braucht, etwa das Erstellungsdatum, den Kommentar oder das Freigabe-Flag.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Nützliche Datensatzfelder sind `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` und `acontent_granted`. Die Trigger-Registrierung unterstützt Reihenfolgemodi (`FIRST`, `LAST`, `RFIRST`, `RLAST`) und läuft aus einem Init- oder Render-Skript.

## Werte debuggen {/* #debugging-values */}
- `dumpVar($value)` gibt einen lesbaren Dump eines beliebigen Werts aus; verwenden Sie es vorübergehend nur auf einer Entwicklungskopie.
- `memory_usage.php` zeigt, wie viel Speicher ein Rendern verbraucht.
- `menuStructure.php` gibt `$LEVEL_ID` und Strukturdaten aus.
- Für schnelle Prüfungen fügen Sie ein temporäres Render-Skript hinzu, das einen Kommentar an `$content['all']` anhängt, und entfernen es danach.

Aktivieren Sie Inline-PHP in Content Parts niemals zum Debuggen auf einer Website mit mehreren Redakteuren. Siehe [Umstieg von phpwcms 1.x](migrating-from-1x.md).

## Was Sie gelernt haben {/* #what-you-learned */}
- Wie Sie mitgelieferte Skripte aktivieren, ohne Kerndateien zu berühren.
- Welches Beispiel welche gängige Aufgabe abdeckt.
- Wie Sie ein sicheres Render-Skript und einen Content-Part-Trigger schreiben.

## Nächste Schritte {/* #next-steps */}
- [Tipps für Integratoren](integrator-tips.md)
- [Frontend-Skripte-Referenz](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Fehlerbehebung](troubleshooting.md)
