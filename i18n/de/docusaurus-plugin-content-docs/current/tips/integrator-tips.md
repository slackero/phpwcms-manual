---
title: "Tipps für Integratoren"
description: "Template- und Layout-Rezepte für phpwcms 2.x: bedingte Layout-Blöcke, dateibasierte Template-Abschnitte, Head-Einträge, Meta-Steuerung, benutzerdefinierte Tags, Navigation und Sprachen."
sidebar_position: 3
---

# Tipps für Integratoren

Rezepte für Template-Entwickler: leere Spalten ausblenden, Layout-Markup in Dateien auslagern, CSS und JavaScript einfügen, Titel und Metadaten steuern, benutzerdefinierte Tags hinzufügen und mehrsprachige Navigation aufbauen.

## Eine Spalte nur bei Inhalt anzeigen {/* #show-a-column-only-when-it-has-content */}
Jeder Block im Layout-Template ist ein bedingter Abschnitt. Der Inhalt zwischen `[LEFT]` und `[/LEFT]` wird nur gerendert, wenn der linke Block Inhalt enthält; `[LEFT_ELSE]…[/LEFT_ELSE]` wird gerendert, wenn er leer ist.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

Dasselbe funktioniert für `{HEADER}`, `{RIGHT}`, `{FOOTER}` und jeden benutzerdefinierten Block: Verwenden Sie den Blocknamen in Großbuchstaben als Tag- und Abschnittsnamen. Kombinieren Sie ihn mit `[IF_CAT:id,id]` oder `[LEVEL1_ID]`, um Markup auf bestimmte Ebenen zu beschränken.

Siehe [Layout-Tags](../integrator/layout-tags/01-layout-tags.md) für die vollständige Referenz zu Blöcken und Abschnitten.

## Benutzerdefinierte Blöcke und verschachtelte Blöcke {/* #custom-blocks-and-nested-blocks */}
Ein benutzerdefinierter Block wird pro Seitenlayout definiert und von Content Parts gefüllt, die ihm zugewiesen sind.

1. Fügen Sie den Blocknamen im Feld für benutzerdefinierte Blöcke des Seitenlayouts hinzu.
2. Verwenden Sie `{BLOCKNAME}` im Layout-Template-Abschnitt für diesen Block.
3. Wählen Sie in jedem Content Part den Block im Feld **Anzeigen** aus.

Content Parts, die einem benutzerdefinierten Block zugewiesen sind, werden nur in einem Seitenlayout gerendert, das den Block definiert. Ein Blockname, der im Seitenlayout fehlt, zeigt daher keine Ausgabe und erscheint nicht in der Anzeigeliste des Content Parts.

Für aufklappbare Blöcke wie FAQs oder Akkordeons bevorzugen Sie die Content Parts [FAQ](../editor/content-parts/33-faq.md) oder [Tabs](../editor/content-parts/35-tabs.md) mit ihren Template-Set-Varianten. Sie verwenden native `<details>`-Elemente oder das JavaScript des Frameworks und benötigen kein MooTools oder eigene Skripte.

## Layout-Markup in Dateien halten {/* #keep-layout-markup-in-files */}
Layout-Template-Blöcke können ihren Inhalt aus Dateien statt aus der Datenbank laden. Das macht große Layouts leichter versionierbar.

1. Legen Sie das Markup in eine Datei unter `template/inc_cntpart/template-sections/<section>/`, zum Beispiel `template/inc_cntpart/template-sections/main/default.html`.
2. Öffnen Sie **Design → Vorlagen** und bearbeiten Sie das Layout-Template.
3. Wählen Sie die Datei im Dateiauswähler neben dem Block-Textbereich, zum Beispiel **Haupt**.
4. Speichern Sie das Template.

Die verfügbaren Abschnitte sind `head`, `header`, `main`, `footer`, `left`, `right` und `error`. Dateien im `template-sections/` des aktiven Template-Sets werden als Fallback aufgelöst; Website-Dateien haben Vorrang. Ein Block mit ausgewählter Datei ignoriert den Text im Datenbankfeld, lassen Sie den Textbereich daher leer, um Verwirrung zu vermeiden.

## Template-Abschnitte und Kommentarmarker {/* #template-sections-and-comment-markers */}
Neben den Klammer-Abschnitten versteht phpwcms HTML-Kommentarmarker für Template-Bereiche:

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

Die Druckausgabe wechselt zu `print_layout.css`; das Druck-Layout-Template ist das mit dem Druck-Flag. Die Abschnitte `[LOGGED_IN]…[/LOGGED_IN]` und `[LOGGED_OUT]…[/LOGGED_OUT]` zeigen Inhalte je nach Frontend-Anmeldestatus.

Bevorzugen Sie die Klammerformen `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]`, wo sie existieren; die Kommentarform zählt vor allem dann, wenn der Marker einen HTML-Editor überstehen muss.

## CSS und JavaScript aus dem Template hinzufügen {/* #add-css-and-javascript-from-the-template */}
Head-Kommentare platzieren Dateien und Ausschnitte im Seitenkopf:

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- Ein reiner `.css`-Name wird unter `template/inc_css/` aufgelöst.
- Pfade mit `{TEMPLATE}` oder ein wurzelrelativer Pfad werden so ausgegeben, wie sie geschrieben sind.
- Jeder andere JS-Wert ohne Dateiendung wird als Plugin-Name aus `template/lib/jquery/plugin/` behandelt.
- Inline-JS mit `;`, `//` oder `/*` wird einmal ausgegeben; versehen Sie es mit `ready`, `domready` oder `onload`, um es in einen DOM-Ready-Handler zu verpacken.
- Remote-URLs sind mit optionalem `|sha384-…`-Integritätshash erlaubt.

Die [Layout-Tags-Referenz](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks) listet die Details auf.

## Metadaten und Seitentitel {/* #meta-data-and-page-titles */}
phpwcms erzeugt Titel-, Description-, Keywords-, Canonical-URL-, Open-Graph- und Twitter-Card-Tags automatisch.

- Füllen Sie die Felder Titel, Beschreibung und Schlüsselwörter auf Strukturebenen und Artikeln. Artikelwerte überschreiben Ebenenwerte.
- Entfernen Sie fest codierte `<title>`, `description`- oder `keywords`-Tags aus dem Feld **HTML Kopf** des Layout-Templates. Automatische Tags werden nur hinzugefügt, wenn das Template sie nicht bereits definiert.
- Überschreiben oder ergänzen Sie Meta-Tags aus einem Render-Skript mit `set_meta()`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

Um das Titelformat zu ändern, aktivieren Sie das mitgelieferte Beispiel `customPageTitle.php`: Es setzt den Titel aus Ebenenname, Layout-Titel und Artikeltitel zusammen.

Details: [SEO-Einstellungen](../administrator/seo-settings/01-seo-settings.md) und [Meta- und Head-Tags](../integrator/replacement-tags/07-meta.md).

## Body-Klasse pro Artikel aus Schlüsselwörtern {/* #per-article-body-class-from-keywords */}
Artikel können eine CSS-Klasse zum Element `<body>` hinzufügen, indem sie ein `*CSS-…*`-Token in den Artikel-Schlüsselwörtern speichern. phpwcms entfernt das Token automatisch aus den generierten Meta-Schlüsselwörtern.

1. Setzen Sie `*CSS-dark*` in das Schlüsselwörter-Feld des Artikels.
2. Aktivieren Sie dieses Render-Skript in `template/inc_script/frontend_render/`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

Das body-Tag lautet dann `<body class="theme-dark">`. Um auch die Ebenen-ID hinzuzufügen, aktivieren Sie das mitgelieferte Init-Skript `inject_body_id.php`: Es füllt `$content['body_id']` mit der Struktur-ID der ersten Ebene, und das body-Tag hängt sie an die ID und das class-Attribut an, wenn sie gesetzt sind. Beenden Sie den Klassenwert in diesem Fall mit einem Leerzeichen, zum Beispiel `'theme-dark level-'`, um `<body class="theme-dark level-2">` zu erhalten. Für reine Abschnittsgestaltung ist `inject_body_id.php` allein einfacher — es setzt die Ebenen-ID als Body-ID.

## Benutzerdefinierte Replacement Tags {/* #custom-replacement-tags */}
Ein Render-Skript ersetzt seine eigenen Platzhalter. Der zuverlässige Weg ist eine direkte Ersetzung auf der fertigen Seite:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Das Registrieren von Tags in `$content['globalRT']` funktioniert ebenfalls, aber nur, wenn `parse_html_mode` auf `after` oder `before+after` gesetzt ist. Bei der Standardeinstellung `before` läuft der Replacement-Durchlauf vor den Render-Skripten und der Tag bleibt auf der Seite. Siehe [Frontend-Skripte](../integrator/frontend-scripts/01-frontend-scripts.md).

## Navigation ab der aktuellen Ebene {/* #navigation-starting-at-the-current-level */}
Fest codierte Ebenen-IDs in `{NAV_LIST_UL:F,5,…}` brechen, wenn sich der Baum ändert. Schützen Sie das Tag stattdessen mit dem Ebenen-Tag:

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

Die Navigation beginnt dann auf der ersten Ebene des aktuellen Pfads, was für jeden Abschnitt der obersten Ebene funktioniert. Die beiden abschließenden Parameter fügen den Listeneinträgen die Klassen für aktiven Pfad und aktiv hinzu. Die vollständige Parameterliste steht bei [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

Aktivieren Sie keine veralteten Tags, um alte Navigations-Tags wie `{NAV_TABLE_COLUMN}` zum Laufen zu bringen. Ersetzen Sie sie durch `{NAV_LIST_UL}` plus CSS.

## Mehrsprachige Templates und mehrere Domains {/* #multilingual-templates-and-multiple-domains */}
- Geben Sie jedem Sprachbaum eine eigene Ebene und wählen Sie die Sprache für Ebenen und Artikel aus. Blöcke `[LANG:de]…[/LANG:de]` in Templates zeigen Text nur für diese Frontend-Sprache.
- `@@Text@@`-Tokens werden über **Design → Template-Übersetzungen** aufgelöst; siehe [Sprachen](../editor/languages/01-languages.md).
- Die Sprache einer Ebene setzt automatisch das Attribut `lang` der Seite.
- Die Frontend-Sprache wird durch `?lang=de`, die Inhaltssprache, die Sitzung, ein Cookie oder die Browsersprache gewählt.
- Für browser- oder domainbasierte Weiterleitungen aktivieren Sie die mitgelieferten Beispiele `lang.init.php`, `lang_redirect.php` und `domaincheck.php`. Sie ordnen Domains oder IDs der obersten Ebene den Sprach-Start-URLs zu und verwenden 301-Weiterleitungen. Siehe [Besucher auf ihre Sprache umleiten](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- Wenn eine Installation mehrere Domains bedient, listen Sie sie in `$phpwcms['trusted_hosts']` auf, damit generierte Links den kanonischen Host verwenden.

## Gerätespezifisches Markup {/* #device-specific-markup */}
Mit `$phpwcms['render_device'] = 1;` können Templates Gerätebedingungen enthalten:

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Kombinieren Sie dies mit responsiven Template-Sets, statt eine separate mobile Website aufzubauen.

## Was Sie gelernt haben {/* #what-you-learned */}
- Wie bedingte Blockabschnitte leere Spalten ausblenden und Markup beschränken.
- Wie dateibasierte Template-Abschnitte, Kommentarmarker und Head-Kommentare funktionieren.
- Wie Sie Metadaten, benutzerdefinierte Tags und Body-Klassen aus einem Render-Skript steuern.
- Wie Sie ebenenrelative Navigation und mehrsprachige Templates aufbauen.

## Nächste Schritte {/* #next-steps */}
- [Rezepte für Frontend-Skripte](frontend-scripts.md)
- [Template-System](../integrator/templates/01-template-system.md)
- [Replacement Tags](../integrator/replacement-tags/01-overview.md)
