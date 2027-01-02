---
title: SEO-Einstellungen
description: Konfigurieren Sie URL-Rewriting, Aliasse, kanonische Links, Social Sharing und Sitemap-Einstellungen in phpwcms.
sidebar_position: 1
---

# SEO-Einstellungen

Die Suchmaschineneinstellungen verbinden websiteweite Konfigurationswerte mit Seitenfeldern auf Strukturebenen und Artikeln. Bearbeiten Sie websiteweite Werte in **System → Konfiguration** in der Gruppe **URLs & Aliase**. Bearbeiten Sie Werte pro Seite im Formular der Strukturebene und im Artikelformular.

![Die Einstellungsgruppe URLs & aliases auf der Seite Configuration](/img/manual/de/seo-settings/01-urls-aliases.webp)

## URLs und Aliasse {/* #urls-and-aliases */}
Öffnen Sie **System → Konfiguration** und klappen Sie **URLs & Aliase** auf:

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `rewrite_url` | `1` | Aktiviert umgeschriebene URLs. Erfordert passende Rewrite-Regeln des Webservers. |
| `rewrite_ext` | `.html` | URL-Suffix. Der Wert `/` erzeugt URLs mit abschließendem Schrägstrich. Wird nur verwendet, solange `rewrite_url` aktiviert ist. |
| `alias_allow_slash` | `1` | Erlaubt `/` innerhalb von Struktur- und Artikelalissen. |
| `alias_allow_utf8` | `1` | Behält UTF-8-Sonderzeichen in Alissen. Der Zeichensatz muss UTF-8 sein. |
| `alias_auto_path` | `0` | Bildet Aliasse aus dem Strukturpfad, zum Beispiel `folder/folder/article`. Erfordert `alias_allow_slash`. |
| `allow_empty_alias` | `false` | Lässt den Alias leer, wenn das Feld leer bleibt, wenn `true`. |
| `force301_id2alias` | `false` | Leitet Anfragen per Artikel- oder Struktur-ID auf den Alias um. |
| `force301_2struct` | `false` | Leitet auf die Strukturebene um, wenn die Ebene genau einen Artikel enthält. |
| `remove_empty_get_vars` | `true` | Entfernt leere GET-Parameter aus URLs. |
| `disable_next_prev` | `false` | Unterdrückt die Tags für vorherigen und nächsten Link aus der Blätterung von Content Parts. |

Ändern Sie die Werte und klicken Sie auf **Werte speichern**. URL-Rewriting benötigt Rewrite-Regeln auf dem Webserver. Fragen Sie Ihren Hosting-Anbieter, wenn umgeschriebene URLs nicht aufgelöst werden.

`log_404error` (Standard `false`) protokolliert 404-Treffer, damit Sie daraus Weiterleitungen erstellen können. Sie liegt in der Gruppe **Inhaltsvorgaben**, nicht in **URLs & Aliase**. `reserved_alias` (Standard leer) listet Aliasnamen auf, die niemals verwendet werden dürfen, und gehört zur Gruppe **Weitere Einstellungen**.

## So funktioniert URL-Rewriting {/* #how-url-rewriting-works */}
Mit `rewrite_url = 1` bildet phpwcms Frontend-Links aus dem Alias der Strukturebene oder des Artikels statt aus `index.php?alias`:

| `rewrite_ext` | Erzeugte URL für den Alias `my/structure/article` |
| --- | --- |
| `.html` (Standard) | `/my/structure/article.html` |
| `/` | `/my/structure/article/` |
| ein anderes Suffix wie `.htm` | `/my/structure/article.htm`; die mitgelieferten Serverregeln schreiben nur `.html`/`.phtml` um, fügen Sie also eine passende Rewrite-Regel für das Suffix hinzu |
| leer | Pfad `my/structure/article` ohne Suffix; vermeiden Sie diesen Wert und setzen Sie `rewrite_url = 0`, um das Rewriting auszuschalten |

Mit `rewrite_url = 0` gibt phpwcms einfache Links `index.php?my/structure/article` aus und `rewrite_ext` hat keine Wirkung. Fehlt der Schlüssel `rewrite_ext` in `conf.inc.php`, fällt phpwcms auf `.html` zurück (`default.inc.php:214`).

Nur die Seitenidentität (der Alias) wird zum Pfad. Zusätzliche Parameter wie Blätterung oder Filterwerte bleiben als normale Query-Zeichenkette dahinter, zum Beispiel `/my/structure/article/?page=2` oder `/my/structure/article.html?page=2`.

Der Webserver gibt den Pfad an phpwcms zurück: Die Catch-all-Regel `RewriteRule ^(.+)/?$ ./index.php?$1` (Apache), die passende Regel `rewrite ^/(.+)/?$ /index.php?$1` (Nginx) und die Catch-all-Regel `<rule>` in `web.config` (IIS) machen aus `/my/structure/article/` das Ziel `index.php?my/structure/article`. phpwcms entfernt führende und abschließende Schrägstriche und sucht den Alias in den Tabellen für Struktur und Artikel nach. Die mitgelieferten Serverkonfigurationen enthalten die Regel bereits, sodass ein korrekter Alias ohne weitere Serveränderungen aufgelöst wird.

Der Pfad in der URL ist der Alias. Ein einzelner Alias `article` ergibt `/article/`; eine mehrteilige URL wie `/my/structure/article/` benötigt einen Alias mit Schrägstrichen.

## Verzeichnisartige URLs ohne .html {/* #directory-style-urls-without-html */}
Um `/my/structure/article.html` in `/my/structure/article/` umzuwandeln:

1. Öffnen Sie **System → Konfiguration** und klappen Sie **URLs & Aliase** auf.
2. Setzen Sie `rewrite_ext` auf `/`.
3. Lassen Sie `alias_allow_slash` eingeschaltet. Der Standard ist `1`.
4. Gestalten Sie Aliasse pfadartig, mit einer von zwei Möglichkeiten:
   - Schalten Sie `alias_auto_path` ein. phpwcms stellt jedem Alias seinen Strukturpfad voran, sodass die Ebene `my`, die Unterebene `structure` und der Artikel `article` den Alias `my/structure/article` erhalten. Führen Sie danach **Einstellungen → Alias** aus, um bestehende Aliasse neu zu erstellen; lassen Sie **301-Weiterleitungen von den alten Aliasen speichern** eingeschaltet.
   - Oder geben Sie den vollständigen Pfad manuell in den Feldern **Alias der Seitenebene** und **Alias** des Artikels ein, zum Beispiel `my/structure/article`.
5. Speichern Sie die Konfiguration und laden Sie eine Seite im Frontend neu.

Das Frontend verlinkt danach `/my/structure/article/`. Die mitgelieferten Regeln für Apache, Nginx und IIS lösen sowohl die `.html`- als auch die Schrägstrich-Variante ohne Änderungen auf. Für den abschließenden Schrägstrich ist keine zusätzliche Serverregel erforderlich.

### Was sich nach der Umstellung ändert {/* #what-changes-after-switching */}
- **Alte `.html`-Links:** Die generische `.html`-Rewrite-Regel entfernt das Suffix und findet den Alias noch, sodass alte Links weiter funktionieren, aber eine zweite URL für dieselbe Seite anzeigen. Um sie per 301 umzuleiten, fügen Sie eine Serverregel vor der generischen `.html`-Regel hinzu. Beispiel für Apache:

  ```apache
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)\.html$ /$1/ [R=301,L,QSA]
  ```

  Nginx und IIS benötigen die passende Weiterleitung vor ihrem generischen `.html`-Rewriting. **Einstellungen → Verlinkung & Umleitung** behandelt nur Anfragen, die nicht auf eine Seite aufgelöst werden, und kann daher eine weiterhin auflösbare `.html`-URL nicht umleiten. Der kanonische Link im Seitenkopf zeigt bereits auf die URL mit Schrägstrich.
- **Gemischte Links:** Seiten, deren Alias nicht neu erstellt wurde, behalten ihren einteiligen Alias, sodass ihre Links `/old-alias/` statt `/my/structure/article/` ausgeben. Erstellen Sie Aliasse in **Einstellungen → Alias** neu und prüfen Sie die Vorschau, bevor Sie bestätigen.
- **Alias mit Punkten:** Halten Sie Erweiterung und Alias getrennt. Bei `rewrite_ext = '/'` ist ein abschließender Punkt im Alias Teil des Alias, keine Datei-Erweiterung.
- **Erzwungene URLs:** `force301_id2alias` und `force301_2struct` leiten auf die Alias-URL in der von `rewrite_ext` festgelegten Form um und folgen daher der Umstellung.

:::tip
Testen Sie zuerst eine Seite mit der neuen Einstellung, führen Sie dann **Einstellungen → Alias** aus und fügen Sie die 301-Weiterleitungen für die alten `.html`-URLs hinzu.
:::

## Aliasse neu erstellen {/* #rebuild-aliases */}
1. Öffnen Sie **Einstellungen → Alias**.
2. Wählen Sie, ob das aktuelle Aliassegment beibehalten oder aus dem Kategorienamen bzw. Artikeltitel neu erzeugt werden soll.
3. Lassen Sie **301-Weiterleitungen von den alten Aliasen speichern** aktiviert, damit alte URLs weiter funktionieren.
4. Senden Sie das Formular ab.
5. Prüfen Sie das Vorschaufenster.
6. Bestätigen Sie die Vorschau innerhalb von 15 Minuten.

Die Vorschau wird erneuert, wenn sich Aliasse in der Zwischenzeit geändert haben. Alte Weiterleitungseinträge werden niemals überschrieben. In den Papierkorb verschobene Einträge und die Startseite werden übersprungen.

## SEO-Felder pro Seite {/* #per-page-seo-fields */}
Strukturebenen und Artikel tragen eigene SEO-Felder. Öffnen Sie das Formular der Ebene oder das Artikelformular im Backend, um sie zu bearbeiten.

| Seite | Felder | Ergebnis |
| --- | --- | --- |
| Strukturebene | Kategorietitel, alternativer Titel, Infotext, Schlüsselwörter, Seitentitel, Alias, kanonische URL | Meta-Beschreibung, Schlüsselwörter, Seitentitel, kanonischer Link und URL für die Ebene. |
| Artikel | Artikeltitel, Beschreibung, Schlüsselwörter, Alias, kanonische URL, OpenGraph-Schalter | Meta-Beschreibung, Schlüsselwörter, kanonischer Link, Social-Daten und URL für den Artikel. |

Setzen Sie eine ausdrückliche kanonische URL auf der Ebene oder dem Artikel, um den erzeugten kanonischen Link zu überschreiben. Ein Wert am Artikel überschreibt den Wert der Ebene. Aktivieren Sie den websiteweiten kanonischen Schalter in der Gruppe **URLs & Aliase**, um kanonische Tags auszuschalten.

## Social Sharing {/* #social-sharing */}
| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `set_sociallink` | pro Typ | Legt den Standardzustand für Social Sharing für Artikel, Strukturebenen, News und Shop-Einträge fest. Der Render-Schalter schaltet die OpenGraph-Ausgabe ein oder aus. |
| `opengraph_imagesize` | `1200x630x0` | Größe des erzeugten Share-Bilds. |
| `twitter_site` | leer | Account-Handle der Website für das Twitter-Site-Tag. |

Der OpenGraph-Schalter pro Artikel und pro Ebene überschreibt die Standardwerte. Das Share-Bild verwendet das erste Social-Bild des Artikels oder der Ebene.

## Sitemap und Crawler-Dateien {/* #sitemap-and-crawler-files */}
- Die Sitemap wird als `sitemap.php` im Document Root erzeugt. Fügen Sie ihre URL zu Ihrer robots.txt oder Ihrer Search Console hinzu.
- Eine Ebene oder ein Artikel wird nur in der Sitemap aufgeführt, wenn ihr Kontrollkästchen **Sitemap** gesetzt ist.
- Die Sitemap-Ausgabe wird 12 Stunden im Cache-Ordner des privaten Speichers zwischengespeichert. Löschen Sie diese Datei, um sie sofort neu zu erzeugen.
- Benutzerdefinierte Sitemap-Einträge verwenden die bereitgestellten Sitemap-Templates im Konfigurationsverzeichnis.
- Die mitgelieferten Crawler-Dateien im Document Root sind einfache Dateien. `example.robots.txt` ist ein Beispiel zum Kopieren als `robots.txt`, während `ai.txt` und `llms.txt` aktive Dateien sind. Passen Sie sie an Ihre Domain an.

:::warning
`alias_auto_path` erstellt Unterbaum-Aliasse neu, wenn Sie eine Ebene umbenennen oder verschieben.
:::

:::note
- Verwenden Sie **Einstellungen → Verlinkung & Umleitung**, um Weiterleitungseinträge und 404-Weiterleitungen zu verwalten.
- Die Protokollierung von Suchmaschinen-Referrern ist ein separater Konfigurationsschalter. Bot-User-Agents starten keine Sitzungen.
:::

:::tip
Testen Sie eine Rewrite-Änderung an einer URL, bevor Sie alle Aliasse neu erstellen.
:::

## Siehe auch {/* #see-also */}
- [SEO-Log](../modules/02-seolog.md)
- [Einen Artikel erstellen](../../editor/articles/01-create-article.md)
- [Strukturbaum](../../editor/structure/01-structure-tree.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
