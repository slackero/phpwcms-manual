---
title: Template-Sets
description: Ein integriertes Template-Set auswählen, einem Layout-Template zuweisen und die bereitgestellten CSS- und JavaScript-Assets verwalten.
sidebar_position: 3
---

# Template-Sets

Ein Template-Set bündelt Fallback-Templates, Template-Standardwerte und Framework-Assets für ein CSS-Framework. Jedes Layout-Template wählt ein Template-Set.

Template-Sets sind der Weg, auf dem phpwcms 2.x fertige Frontends ausliefert. Ein Set enthält vollständige Fallback-Templates für jeden Content Part, die CSS- und JavaScript-Dateien des Frameworks mit ihren Lizenzen sowie optionale Seitenlayout-Presets. Bei einer Neuinstallation erstellt der Einrichtungsassistent die Layout-Templates aus den Presets der ausgewählten Sets, sodass eine neue Website gestaltete Seiten ohne Bearbeitung eines Templates rendert. Ihre eigenen Templates haben immer Vorrang vor Set-Dateien, was Anpassungen von mitgelieferten Dateien trennt und über Updates hinweg absichert.

![Template-Set-Auswahl im Template-Editor](/img/manual/de/template-sets/01-template-sets.webp)

## Eingebaute Template-Sets {/* #built-in-template-sets */}
| Set | Gebündeltes Framework | Hinweise |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Standard-Set mit vollständigen Fallback-Templates |
| **Bootstrap 6** | Bootstrap 6.0 Alpha, Bootstrap Icons | Vorschau-Set, solange Bootstrap 6 Alpha bleibt |
| **Tailwind CSS** | Tailwind CSS 4 | Vorkompilierte Utility-Styles |
| **UIkit** | UIkit 3, Icons | UIkit-Templates mit `uk-*`-Klassen |
| **Bulma** | Bulma 1.0 | Bulma-Templates für Spalten, Karten und Formulare |
| **Pico CSS** | Pico CSS 2 | Semantische Templates im Pico-Stil |
| **Plain** | keines | Framework-freie semantische Templates |
| **Legacy** | keines | Ursprüngliche Fallback-Templates für bestehende Layouts |

Das Standard-Set ist Bootstrap 5. Das Set Legacy hat keine Framework-Assets und wird im Einrichtungsassistenten nicht angeboten.

## Mitgelieferte Layout-Templates {/* #shipped-layout-templates */}
Bei einer Neuinstallation erstellt der Einrichtungsassistent Layout-Templates aus den Seitenlayout-Presets jedes modernen Sets. Mit dem Standard-Set erhalten Sie diese Einträge unter **Design** → **Templates**:

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

Das Template **Full width** rendert nur Inhalt. **Left sidebar** fügt eine linke Seitenleiste mit `{LEFT}` hinzu. **Right sidebar** fügt eine rechte Seitenleiste mit `{RIGHT}` hinzu.

## Template-Set zuweisen {/* #assign-a-template-set */}
1. Öffnen Sie **Design** → **Templates**.
2. Klicken Sie auf ein Layout-Template, um es zu bearbeiten.
3. Wählen Sie das Set im Feld **Template set** aus.
4. Speichern Sie das Template.

Das ausgewählte Set gilt für das gesamte Layout-Template, einschließlich ausdrücklicher Content-Part-Templates sowie Druck- und PDF-Ausgabe. Das Set steuert außerdem die Template-Standardwerte und Fallback-Templates, die alle Seiten des Templates verwenden.

Bestehende Layout-Templates ohne gespeichertes Set werden zu `legacy` aufgelöst.

## Template-Assets und Bibliotheken {/* #template-assets-and-libraries */}
Jedes Set liegt in einem eigenen Verzeichnis unter `template/sets/<slug>/`:

| Verzeichnis | Inhalt |
| --- | --- |
| `tmpl/` | Fallback-Templates für Content Parts und Funktionen |
| `custom/` | Set-Overlay mit auswählbaren Content-Part-Varianten und Einstellungen |
| `css/` | Set-spezifisches CSS |
| `js/` | Set-spezifisches JavaScript |
| `img/` | Set-spezifische Bilder |
| `vendor/` | Gebündelte Framework-Dateien und Lizenzen |
| `module/` | Template-Overrides für Module |

Das Set-Manifest listet die CSS- und JS-Assets auf, die phpwcms in den Seiten-Head ausgibt. Set-Assets werden vor dem Template-CSS aus dem Feld **CSS file** des Layout-Templates geladen. Die Verzeichnisse `css/`, `js/`, `img/` und `vendor/` sind öffentlich. Die Verzeichnisse `tmpl/`, `custom/`, `module/` und die PHP-Manifestdateien sind vom direkten Webzugriff gesperrt.

Templates referenzieren set-lokale Dateien mit `{SET}`. Es wird zum Pfad des aktiven Sets unter `template/sets/<slug>/` aufgelöst. Für das Set `legacy` ist der Platzhalter leer.

Sets sind eigenständig. Sie laden keine Dateien aus `template/lib/` oder von einem CDN.

## Content-Part-Varianten aus Sets {/* #content-part-variants-from-sets */}
Jedes Set bietet auswählbare Content-Part-Varianten. Die Template-Auswahl des Content Parts listet sie mit dem Set-Präfix auf, zum Beispiel `bootstrap-5:gallery-cards.tmpl`.

| Content Part | Varianten | Sets |
| --- | --- | --- |
| Images | `gallery-cards.tmpl`, `gallery-grid.tmpl` | Alle Sets |
| Images special | `gallery-cards.tmpl` | Alle Sets |
| File list | `cards.tmpl`, `singleline.tmpl` | Alle Sets |
| FAQ | `cards.tmpl`, `accordion.tmpl` | Alle Sets |
| Tabs | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Tabs | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Die Auswahl einer Variante speichert den set-qualifizierten Templatenamen im Content Part.

## Template-Verzeichnis der Installation {/* #site-template-directory */}
Das Verzeichnis `template/lib/` enthält Bibliotheken für Template-Markup außerhalb der Sets:

| Bibliothek | Zweck |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | Bootstrap-CSS und Bundle-JS für Legacy-Layouts |
| `jquery/` | jQuery-Versionen und Plugins |
| `glightbox/` | Lightbox für Bildergalerien |
| `cookieconsent2/`, `cookieconsent3/` | Skripte und Themes für Cookie-Einwilligung |
| `splide/` | Slider |
| `simplegmaps/` | Google-Maps-Wrapper |
| `video-js/` | Videoplayer |
| `swfobject/` | Alte Flash-Inhalte |

Referenzieren Sie `template/lib/` nicht aus einem Set. Verwenden Sie für ein modernes Layout die Assets, die das Set bereitstellt.

## Template-Set wechseln {/* #switch-the-template-set */}
1. Öffnen Sie **Design** → **Templates**.
2. Öffnen Sie das Layout-Template.
3. Wählen Sie das neue Set in **Template set** aus.
4. Speichern Sie das Template.
5. Prüfen Sie die Frontend-Ausgabe auf doppelte Framework-Links im Feld **HTML head**.

Wenn Ihr Layout-Template Bootstrap oder Bootstrap Icons noch manuell im Feld **HTML head** einbindet, entfernen Sie diese Links, nachdem Sie das Set Bootstrap 5 ausgewählt haben. Andernfalls enthält die Seite die Assets doppelt.

## Verwandte Projekte {/* #related-projects */}
Die gebündelten Frameworks und Bibliotheken sind Open-Source-Projekte. Ihre Dateien werden unter `template/sets/<slug>/vendor/` zusammen mit ihren Lizenzdateien ausgeliefert.

| Set oder Bibliothek | Projekt |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 und Bootstrap 6 Preview |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — Lightbox für Galerien |
| **jQuery** | [jquery.com](https://jquery.com/) — verwendet von `template/lib/jquery/` und Plugins |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — Einwilligungsbanner |
| **Splide** | [splidejs.com](https://splidejs.com/) — Slider-Bibliothek |
| **Video.js** | [videojs.com](https://videojs.com/) — Videoplayer |
| **SimpleGmaps** | [subzane.github.io/simplegmaps](https://subzane.github.io/simplegmaps/) — Google-Maps-Wrapper |

Die vollständige Liste mit Lizenzen finden Sie auf der Backend-Seite **About** und im README des phpwcms-Repositorys. Siehe auch [Verzeichnisstruktur](../../getting-started/08-directory-structure.md) für die Ordnerstruktur von `template/sets/` und `template/lib/`.

## Verwandte Seiten {/* #related-pages */}
- [Template-System](01-template-system.md)
- [Template-Editor](../template-editor/01-template-editor.md)
- [Verzeichnisstruktur](../../getting-started/08-directory-structure.md)
- [Integrator-Tipps](../../tips/integrator-tips.md)
