---
title: "Tipps für Redakteure"
description: "Praxisnahe Rezepte für die tägliche Bearbeitung: Deeplinks zu Content Parts, Paginierung, Bilder und Dateien aus dem Dateizentrum, Formulare, Suche und mehrsprachige Inhalte."
sidebar_position: 1
---

# Tipps für Redakteure

Kleine Rezepte, die die tägliche Inhaltsarbeit schneller machen: direkt auf einen Absatz verlinken, lange Artikel auf Seiten aufteilen, Bilder aus dem Dateizentrum ohne erneutes Eintippen von URLs verwenden und die üblichen Stolperfallen bei Formularen, Suche und Sprachen vermeiden.

## Zu einem Content Part springen {/* #jump-to-a-content-part */}
Jeder Content Part kann einen Anker tragen. Links auf einen bestimmten Absatz funktionieren dann auch von anderen Seiten aus.

1. Öffnen Sie den Artikel und bearbeiten Sie den Content Part.
2. Aktivieren Sie **Anker** in den Content-Part-Einstellungen und speichern Sie.
3. Der Content Part rendert nun ein Anker-Element mit der ID `cpid<ID>`, zum Beispiel `cpid123`. Die Content-Part-Liste zeigt das passende Ankerziel in ihrem Tooltip.

Verlinken Sie darauf mit dem Alias der Seite gefolgt vom Anker:

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
Ankernamen sind kleingeschrieben (`cpid123`, nicht `CPID123`). Fahren Sie mit der Maus über den Ankerlink, um die genaue ID zu prüfen.
:::

## Content Parts paginieren {/* #paginate-content-parts */}
Lange Artikel können ihre Content Parts auf Seiten verteilen.

1. Öffnen Sie die Artikeleinstellungen und aktivieren Sie **Inhaltsabschnitte paginieren**.
2. Fügen Sie die Paginierungs-Tags zu Ihrem Artikelzusammenfassungs-Template hinzu (Fallback des aktiven Template-Sets, benutzerdefiniertes Zusammenfassungs-Template oder Paginierungsvariante). Eine minimale Version:

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

Der äußere Abschnitt `[CP_PAGINATE]…[/CP_PAGINATE]` entfernt die gesamte Navigation, wenn der Artikel nicht paginiert ist.

Die vollständige Tag-Liste einschließlich des Titelmenüs `[CP_PAGINATE_MENU]` finden Sie unter [Content-Part-Paginierung](../integrator/replacement-tags/06-cp-paginate.md).

## Content Parts als Registerkarten gruppieren {/* #group-content-parts-as-tabs */}
Der [Content Part Tabs](../editor/content-parts/35-tabs.md) rendert mehrere Content Parts als Registerkartenblock. Die Template-Sets liefern passende Varianten mit:

- `bootstrap-5:pills.tmpl` bei den Bootstrap-Sets
- `accordion.tmpl` bei Tailwind, UIkit, Bulma, Pico, Plain und Legacy

Wählen Sie die Variante im Template-Feld des Content Parts. Für FAQs gibt es dieselbe Auswahl mit `cards.tmpl` und `accordion.tmpl`.

## Bilder und Dateien aus dem Dateizentrum in Text platzieren {/* #place-file-center-images-and-files-in-text */}
Bilder und Downloads aus dem Dateizentrum können per ID in Textfeldern und Content-Part-Templates eingebettet werden. Kein Eintippen von URLs, und das Ersetzen der Datei im Dateizentrum hält den Link funktionsfähig.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

Die ID ist die Datei-ID, die im Dateizentrum angezeigt wird. Text zwischen den Tags wird zum Titel oder Linktext. Die älteren `[imgx …]`-Tags sind nicht Teil von phpwcms 2.x.

## Jedes Bild aus dem Dateizentrum per URL skalieren {/* #resize-any-file-center-image-by-url */}
Der Bilddienst `img/cmsimage.php` rendert auf Anfrage eine skalierte, zugeschnittene oder in Graustufen dargestellte Version jedes öffentlichen Bildes aus dem Dateizentrum:

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

Die Segmente sind Breite x Höhe x Zuschnitt x Qualität, plus das optionale `GS` für Graustufen. Nur für die Öffentlichkeit freigegebene Dateien werden ausgeliefert. Mit sprechenden URLs kann der Pfad auch als `/im/100x100x1x90/123.jpg` geschrieben werden.

:::note
Administratoren können erlaubte Größen mit `cmsimage_settings` einschränken. Wenn eine Bildgröße kein Bild zurückgibt, fragen Sie, welche Größen erlaubt sind. Siehe [Tipps für Administratoren](administrator-tips.md#image-maintenance).
:::

## Eine echte Startseite erstellen {/* #create-a-real-start-page */}
Die Startseite ist die Ebene **Home** im Strukturbaum. Ihr Alias, Template und ihre Artikel werden dort bearbeitet.

- Legen Sie den Startartikel in die Home-Ebene oder lassen Sie Home auf eine andere Ebene weiterleiten.
- Bearbeiten Sie `include/config/conf.indexpage.inc.php` nicht. Sie spiegelt die Startseiteneinstellungen und wird vom Backend bei jedem Speichern neu geschrieben.
- Eine Ebene kann in ihren Einstellungen auf eine andere Ebene weiterleiten; die Weiterleitung gilt für jeden Besucher.

## Suche liefert keine Ergebnisse {/* #search-returns-nothing */}
Der [Content Part Search](../editor/content-parts/20-search.md) durchsucht nur die als **Start level** ausgewählten Ebenen.

- Ohne ausgewählte Startebene gibt es keine Ergebnisse.
- Auf einer mehrsprachigen Website geben Sie jedem Sprachbaum eine eigene Suchseite und wählen dessen Wurzel als Startebene.
- Die Suche von einer Seite aus, die keinen Content Part Search enthält, schlägt fehl; verlinken Sie das Suchformular auf die Seite, die es enthält.

## Formulare, die weiterleiten, und E-Mails mit aussagekräftigem Betreff {/* #forms-that-redirect-and-mails-with-a-useful-subject */}
Der [Content Part Form](../editor/content-parts/25-form.md) deckt die gängigen Fälle ohne Code ab:

- **Bei Erfolg** und **Bei Fehler** können einen Text, HTML oder eine Weiterleitung an eine URL anzeigen.
- Spam-Schutz ist ein Feldtyp: **Captcha Code**, **Captcha Bild**, **Mathe Spam Schutz** oder reCAPTCHA. Verwenden Sie ein Schutzfeld pro Formular.
- Formular-Tracking zeichnet Absender, Zeit und Dauer für Anti-Bot-Prüfungen auf; deaktivieren Sie es pro Formular, wenn Sie es nicht verwenden.

Für einen E-Mail-Betreff, der aus dem Seitentitel gebildet wird, fügen Sie ein verstecktes Feld hinzu, dessen Wert `[%GLOBAL_FORM_SUBJECT%]` ist, und aktivieren Sie das mitgelieferte Beispielskript `email_subject.php`, das unter [Rezepte für Frontend-Skripte](frontend-scripts.md) beschrieben ist.

## Mehrsprachige Inhalte {/* #multilingual-content */}
- Geben Sie jeder Sprache einen eigenen Strukturbaum oder verwenden Sie das Sprachfeld auf Ebenen und Artikeln und verlinken Sie dann Übersetzungen im Sprachen-Register. Siehe [Sprachen](../editor/languages/01-languages.md).
- Template-Texte wechseln mit `[LANG:de]…[/LANG:de]`-Blöcken. Wiederkehrende Beschriftungen wie Schaltflächentexte werden zu `@@Edit@@`-Tokens und in **Design → Template-Übersetzungen** übersetzt.
- Besucher wählen die Frontend-Sprache mit `?lang=de` an jeder URL oder über ein Sprachwechselmenü.

## Was Sie gelernt haben {/* #what-you-learned */}
- Wie Anker Deeplinks zu Content Parts erstellen.
- Wie Sie einen Artikel paginieren und Template-Varianten für Tabs und FAQs wählen.
- Wie Sie Bilder und Dateien aus dem Dateizentrum per ID referenzieren und per URL skalieren.
- Wo Startseite und Sucheinstellungen liegen und wie Formulare und Sprachen behandelt werden.

## Nächste Schritte {/* #next-steps */}
- [Tipps für Administratoren](administrator-tips.md)
- [Tipps für Integratoren](integrator-tips.md)
- [Content Parts](../editor/content-parts/index.md)
