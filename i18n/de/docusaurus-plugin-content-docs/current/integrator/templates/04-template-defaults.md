---
title: Template-Standardwerte
description: conf.template_default.inc.php, das Array template_default, seine Lade- und Overwrite-Reihenfolge sowie das Array settings mit Formular-Markup und eigenen Feldgruppen verstehen.
sidebar_position: 4
---

# Template-Standardwerte

`$template_default` ist das Array, das das Markup steuert, das phpwcms um Inhalte legt: Überschriften, Abstandsblöcke, Bildtabellen, Navigationstabellen, Breadcrumbs, Datumsformate und die Einstellungen, die das Verhalten von Formularen oder Content Parts schalten. Es liegt in `include/config/conf.template_default.inc.php` und wird aus der mitgelieferten `include/config/dist.conf.template_default.inc.php` initialisiert.

## Die beiden Dateien {/* #the-two-files */}
| Datei | Rolle |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Mitgeliefertes Template. Dokumentiert jeden Schlüssel und seinen Standardwert. Nie bearbeiten; Updates ersetzen die Datei |
| `include/config/conf.template_default.inc.php` | Installationskopie, die der Einrichtungsassistent aus dem mitgelieferten Template erstellt. Übersteht Updates. Bearbeiten Sie sie für eine websiteweite Änderung |

Die mitgelieferte Datei beginnt mit den Standardwerten der einfachen Navigationstabelle und setzt sich fort durch Artikel-, Bild-, Datums-, News-, Related- und RSS-Markup, endet mit `$template_default['settings']` und `$template_default['tracking']`.

:::tip
Ändern Sie einen Wert in `conf.template_default.inc.php` nur, wenn die Änderung für jede Seite der Website gelten soll. Das aktive Template-Set lädt nach dieser Datei und überschreibt `classes`, `attributes`, `search_highlight` und `settings.form_field_markup` in seiner eigenen `template_default.php`. Wenn das Set den Schlüssel setzt, den Sie ändern möchten, verwenden Sie stattdessen eine Overwrite-Datei für ein Layout-Template oder eine Ebene.
:::

## Ladereihenfolge {/* #load-order */}
phpwcms baut `$template_default` in dieser Reihenfolge; spätere Dateien überschreiben frühere Werte:

1. Ihre `conf.template_default.inc.php` (initialisiert aus `dist.conf.template_default.inc.php`). Fehlt diese Datei, fällt phpwcms auf die mitgelieferte `dist.conf.template_default.inc.php` zurück.
2. Kernklassen und -attribute aus `$phpwcms['default_template_classes']` und `$phpwcms['default_template_attributes']`, zusammengeführt mit allen `$template_default['classes']` und `$template_default['attributes']`, die Sie definieren. `data-gallery` ist standardmäßig `gallery`.
3. Das aktive Template-Set: `template/sets/<slug>/template_default.php`, dann `template/sets/<slug>/custom/template_default.php`, wenn vorhanden.
4. Die im Layout-Template ausgewählte **Einstellungen**-Datei: `template/inc_settings/template_default/<file>`, mit Fallback auf die Einstellungsdatei des Sets.
5. Die auf der Strukturebene ausgewählte **Einstellungen**-Datei, auf dieselbe Weise aufgelöst.

Quellen: `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

Die **Einstellungen**-Auswahllisten des Layout-Templates und der Strukturebene listen nur `.php`-Dateien aus `template/inc_settings/template_default/`; eine Overwrite-Datei muss die Endung `.php` haben, um dort zu erscheinen. Der gespeicherte Wert ist der einfache Dateiname; phpwcms entfernt Schrägstriche aus dem Wert, bevor es ihn auflöst. Eine nicht gefundene Datei wird still übersprungen.

:::warning
Eine Overwrite-Datei ist reines PHP, das zur Render-Zeit eingebunden wird. Sie kann jeden Schlüssel von `$template_default` ändern, einschließlich Schlüssel, auf die sich ein anderes Template verlässt. Halten Sie Overwrite-Dateien auf die Schlüssel fokussiert, die das Layout oder die Ebene benötigt.
:::

## Schlüssel der obersten Ebene {/* #top-level-keys */}
| Schlüssel | Steuert |
| --- | --- |
| `nav_row` | Einfache Textnavigation: Markup davor, danach und dazwischen, Wrapper für aktive und Hover-Links |
| `nav_table_simple_struct` | Einfache Tabellennavigation: Breite, Rahmen, Zellenabstand und -abstand |
| `nav_table_struct` | Vollständige Tabellennavigation: Tabellen-, Zellen-, Zeilen-, Hover- und Aktiv-Markup, Abstandsbilder, `array_struct`-Overrides pro Ebene |
| `top_*` | Auflistung der Top-Artikel: Eintrags-Wrapper, Überschrift, Unterüberschrift, Text- und Weiterlesen-Markup, Abstände, `top_count` |
| `list_*` | Listeneinträge in Strukturebenen: Startbild, Überschriften-Markup |
| `article` | Artikel-Rendering: Wrapper für Titel, Untertitel und Zusammenfassung, Abstandsblöcke, Content-Head und -Subhead, Text- und Code-Klassen, Link- und Aufzählungszeichen, Top-Link, Datei- und Formularzellen, Markup für Bild- und Bildlistentabellen und Standardgrößen |
| `article_order` | Standardreihenfolge von Artikeln in einer Ebene: `0` manuell, `2` Erstellungsdatum, `4` Startdatum, plus `1` für absteigend |
| `article_paginate_navi`, `article_paginate_show` | Markup der Artikelpaginierung und wo sie erscheint (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` rendert den Anker `jumpID` des Artikels |
| `breadcrumb_*` | Wrapper für Abstand, aktive und nicht verlinkte Einträge in Breadcrumbs |
| `date`, `time` | Standard-Sprache und Format-Strings: `date` für lange, mittlere, kurze und Artikel-Daten, `time` für lange und kurze Zeiten |
| `imagegallery_default_*` | Spaltenanzahl, Breite, Höhe und Abstände für Bildergalerien |
| `news` | Wrapper der News-Liste, Link-Markup, Einstellungen zur Titelkürzung, Datumsformat und -sprache, Sortierfeld (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Markup für verwandte Artikel und das RSS-Icon |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Abstands-Platzhalter zwischen Seitenabschnitten |
| `body` | Werte für `id` und `class` des `<body>`-Tags; nützlich in Overwrite-Dateien |
| `search_highlight` | Präfix- und Suffix-Markup um Suchtreffer; Standard `<mark class="highlight">` und `</mark>` |
| `classes`, `attributes` | Klassennamen und Attribute, die mit den Kern-Standardwerten zusammengeführt werden |
| `settings` | Verhaltensschalter und eigene Feldgruppen, siehe unten |

Die mitgelieferte `dist.conf.template_default.inc.php` kommentiert jeden Schlüssel inline. Lesen Sie diese Datei für den genauen Standardwert eines Schlüssels.

## Das Array settings {/* #the-settings-array */}
`$template_default['settings']` enthält Schalter und wiederholende Definitionen, die nicht zu den Markup-Schlüsseln passen. Jeder Schlüssel ist optional; die mitgelieferte Datei liefert die hier gezeigten Standardwerte.

### `force_article_list_mode` {/* #force_article_list_mode */}
Standard `0`. Enthält eine Strukturebene genau einen Artikel, wechselt phpwcms in den Artikeldetailmodus und zeigt den Artikel direkt. Setzen Sie den Wert auf `1`, um in diesem Fall die Listenansicht zu behalten (`content.func.inc.php:710`).

### `form_field_markup` {/* #form_field_markup */}
Standard ist ein leeres Array. Legt Standard-Markup für Formularfelder in allen Formular-Content-Parts fest. Die Schlüssel sind Formularelementtypen plus Schlüssel für Feld-Wrapper (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`):

| Schlüssel | Markup |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Wrapper und Attribute für Checkboxen und Radios mit Bootstrap-Markup (Formular-Layoutwerte B3/B4/B5) |
| `checkbox`, `radio` | Dasselbe für alles andere Markup |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | Standard-`class` und Standard-`attributes` |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | Standard-`class` für Feldbeschriftung, Feld-Wrapper sowie Wrapper für Fehler- und Erfolgsmeldungen und für die Feldgruppe; Kern-Standardwerte sind `form-label`, `form-field`, `form-error`, `form-success` und leer |
| `form` | Standard-`class` für das Formularelement |

Unterschlüssel für Checkbox und Radio: `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (Boolean; `true` lässt den Inline-Wrapper den normalen Wrapper ersetzen, statt ihn anzuhängen), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` und `label_position` (`wrap` legt das Eingabefeld in die Beschriftung, `after` platziert die Beschriftung nach dem Eingabefeld). Werte von `*_attributes` werden unverändert eingefügt, daher müssen sie ausschließlich aus Template-Konfiguration stammen. Eine im einzelnen Feld des Formulars gesetzte Klasse hat immer Vorrang vor dem Standardwert hier.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player` {/* #html5_player */}
Standardmäßig werden die voreingestellten Größen für den **Flashplayer**-Content-Part (HTML5-Player) aufgelistet: `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` plus vier 21:9-Presets (`640x267`, `854x356`, `1280x533`, `1920x800`). Jeder Eintrag ordnet einen Schlüssel `widthxheight` der im Editor angezeigten Bezeichnung zu. Fügen Sie Einträge unter `html5_player` → `sizes` hinzu oder entfernen Sie sie, um die Liste im Größen-Auswahlfeld des Content Parts zu ändern. Ist `sizes` leer, fällt phpwcms auf eine eingebaute Liste zurück, die noch veraltete Größen enthält.

### Eigene Feldgruppen {/* #custom-field-groups */}
Fünf Schlüssel registrieren zusätzliche Formularfelder für Content-Part-Typen. Sie teilen die Felddefinitionssyntax von Custom Content Parts:

| Schlüssel | Content Part | Tag-Präfix |
| --- | --- | --- |
| `tabs_custom_fields` | Tabs | `TAB_` |
| `imagespecial_custom_fields` | Images special | `IMGSPCL_` |
| `wysiwyg_custom_fields` | WYSIWYG HTML | `WYSIWYG_` |
| `customctp_custom_fields` | Custom CP, alte dateibasierte Feldgruppen | `CUSTCTP_` |
| `imgdiv_custom_fields` | Images `<div>` | `IMGDIV_` |

Jeder Schlüssel enthält eine Zuordnung von Gruppennamen zu Gruppendefinitionen:

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Regeln für Gruppen und Felder:

- `legend` ist die Gruppenbezeichnung im Content-Part-Formular; `template` bindet die Gruppe an einen Content-Part-Templatenamen, und `default` ist die Gruppe, die aktiv ist, solange der Content Part das Standardtemplate verwendet (kein Template ausgewählt).
- `fields` verwendet die Felddefinitionssyntax von Custom Content Parts, aber alte Renderer unterstützen weniger Typen. Tabs akzeptiert zum Beispiel `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` und `file`; jeder andere Typ fällt auf `str` zurück (`cnt32.inc.php:122`). Unterstützte Optionen umfassen `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (wählt Option-, Radio- und Checkbox-Werte vor), `class` und `hr` (Trennlinie). Prüfen Sie das Formular-Template des Content Parts, bevor Sie einen Typ außerhalb dieser Liste verwenden.
- Definieren Sie für `select` und `option` `values` als `key => label`-Array. Der ausgewählte Schlüssel wird in `{TAB_OPTIONNAME}` gerendert, und jede Option hat einen passenden Block `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]`.
- Feld-Tags verwenden das Präfix des Content Parts, zum Beispiel `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` für ein Feld namens `string1` in einer Tabs-Gruppe. Die auskommentierten Beispiele in `dist.conf.template_default.inc.php` zeigen die Tags für jeden Content Part.

:::note
Custom Content Parts, die in **Design → Custom Content Parts** erstellt wurden, benötigen `customctp_custom_fields` nicht mehr. Der Schlüssel bleibt für Installationen, die noch dateibasierte Feldgruppen verwenden; `customctp_custom_fields` ist der Fallback, wenn ein Custom CP keine passende Definitionszeile hat.
:::

### `tracking` {/* #tracking */}
Enthält Muster für Tracking-Codes von Google Analytics, Google Tag Manager und Matomo. Die mitgelieferte Datei lässt jedes Muster auskommentiert und warnt davor, sie zu überschreiben. Konfigurieren Sie Tracking stattdessen über den Tab **Tracking & Cookie Consent** des Layout-Templates. Siehe [Template-Editor](../template-editor/01-template-editor.md).

## Praxisbeispiele {/* #practical-examples */}
Ändern Sie die Body-Klasse nur für ein Layout-Template: Erstellen Sie `template/inc_settings/template_default/theme-dark.php`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Geben Sie dann `theme-dark.php` im Feld **Einstellungen** des Layout-Templates ein. Nur Seiten, die dieses Template verwenden, erhalten die Klasse.

Ändern Sie die Standard-Bildgröße für jede Seite in `include/config/conf.template_default.inc.php` (Template-Sets überschreiben die Bild-Standardwerte von `article` nicht):

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Bewahren Sie eine Kopie von `conf.template_default.inc.php` mit Ihren Template-Sicherungen auf. Nach einem Update bleibt sie unverändert, aber eine Wiederherstellung der Website benötigt die Datei zurück.
:::

## Siehe auch {/* #see-also */}
- [Template-System](01-template-system.md)
- [Seitenlayout](02-layout-templates.md)
- [Template-Sets](03-template-sets.md)
- [Template-Editor](../template-editor/01-template-editor.md)
- [Konfiguration und Umgebung](../../getting-started/07-configuration.md)
- [Custom Content Parts erstellen und gestalten](../../administrator/custom-content-parts/01-build-and-design.md)
