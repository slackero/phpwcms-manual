---
title: Sprachen
description: Legen Sie die Sprache von Strukturebenen und Artikeln fest, schreiben Sie mehrsprachige Inhalte und übersetzen Sie Texte mit Sprachblöcken und Übersetzungs-Tokens.
sidebar_position: 1
---

# Sprachen

Eine phpwcms-Website kann Inhalte in mehreren Sprachen bereitstellen. Sie ordnen Strukturebenen und Artikeln eine Sprache zu, schreiben sprachspezifische Inhalte mit Sprachblöcken und übersetzen wiederkehrende Texte mit Übersetzungs-Tokens.

![Spracheinstellung im Formular der Strukturebene](/img/manual/de/languages/01-language-setting.webp)

## Sprache von Strukturebenen und Artikeln {/* #language-of-structure-levels-and-articles */}
1. Öffnen Sie eine Strukturebene oder einen Artikel zur Bearbeitung.
2. Suchen Sie das Feld **Sprache**. Es erscheint, wenn die Website mehr als eine Sprache aktiviert.
3. Wählen Sie die Sprache der Ebene oder des Artikels aus.
4. Verknüpfen Sie den Eintrag mit dem Auswahlfeld mit seinem Gegenstück in der Standardsprache: Wählen Sie eine Ebene oder einen Artikel der Standardsprache.
5. Bei einem Artikel werden die Schwesterübersetzungen des verknüpften Eintrags als Links unterhalb des Feldes aufgeführt.

Die Indexseite ist immer in der Standardsprache und hat keine Spracheinstellung.

## Frontend-Sprache {/* #frontend-language */}
Die aktive Frontend-Sprache wird in dieser Reihenfolge bestimmt:

1. Der URL-Parameter `?lang=xx` schaltet den Besucher auf diese Sprache um und speichert die Auswahl in der Sitzung und in einem Cookie.
2. Die Sprache der Strukturebene, wenn die Behandlung von Inhaltssprachen aktiviert ist.
3. Die gespeicherte Sitzungsauswahl.
4. Die gespeicherte Cookie-Auswahl.
5. Die Sprache, die der Browser in seinem `Accept-Language`-Header sendet.
6. Die Standardsprache der Website.

Eine Sprache, die nicht in der Liste der erlaubten Sprachen steht, fällt auf die Standardsprache zurück. Die zweibuchstabige Form passt zu einer vollständigen Form: Zum Beispiel passt `en-gb` zu `en`.

## Besucher auf ihre Sprache umleiten {/* #redirect-visitors-to-their-language */}
Zwei mitgelieferte Init-Skripte leiten Besucher auf eine Sprach-Startseite um: `lang.init.php` für eine Domain mit einer Ebene pro Sprache (`/de/`, `/en/`) und `lang_redirect.php`, wenn Sie Domains zuordnen oder explizite Start-URLs möchten. Beide sind Init-Skripte in `template/inc_script/frontend_init/disabled/`; verschieben Sie das benötigte eine Ebene nach oben, um es zu aktivieren. Siehe [Frontend-Skript-Rezepte](../../tips/frontend-scripts.md) für die Grundlagen der Aktivierung.

### Eine Domain, eine Ebene pro Sprache {/* #one-domain-one-level-per-language */}
Verwenden Sie `lang.init.php`, wenn jede Sprache eine Strukturebene der obersten Ebene ist:

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Erstellen Sie eine Ebene der obersten Ebene pro Sprache und setzen Sie ihren Alias, zum Beispiel `de` und `en`.
2. Kopieren Sie `template/inc_script/frontend_init/disabled/lang.init.php` nach `template/inc_script/frontend_init/lang.init.php`.
3. Bearbeiten Sie die Zuordnung `$phpwcms['id_lang']` im Skript, damit jede Struktur-ID auf ihre Sprache zeigt:

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Laden Sie das Website-Stammverzeichnis neu.

Wenn ein Besucher das Stammverzeichnis oder eine beliebige Seite außerhalb der Sprachebenen öffnet, liest das Skript den `Accept-Language`-Header des Browsers, nimmt die ersten zwei Buchstaben und leitet mit HTTP 301 auf die passende Sprachebene um. Ein Besucher mit `de-DE` gelangt auf Ebene 1, `en-US` auf Ebene 2. Eine unbekannte oder fehlende Sprache fällt auf die Standardsprache der Website zurück.

Die Umleitung verwendet den Ebenen-Alias und die von der Konfiguration festgelegte Rewrite-Form: Mit `rewrite_ext = '/'` landet der Besucher auf `/de/` oder `/en/`; mit dem Standardwert `.html` auf `/de.html` oder `/en.html`; ohne URL-Rewriting auf `index.php?de`. Eine Ebene ohne Alias wird über `id=<structure ID>` erreicht.

Auf einer Sprachebene setzt das Skript außerdem die Dokumentsprache und die Standardsprache auf die Sprache der Ebene und schaltet die Navigationswurzel auf diese Ebene um. Andere Ebenen behalten die Standardsprache der Website.

:::note
Die Stammverzeichnis-Anfrage wird immer umgeleitet; das Website-Stammverzeichnis rendert keine eigenen Inhalte, solange `lang.init.php` aktiv ist. Verlinken Sie das Website-Stammverzeichnis auf die Sprachebenen und lassen Sie das Skript den Einstieg wählen.
:::

:::tip
Aktivieren Sie immer nur eine Browser-Sprachumleitung gleichzeitig. `lang.init.php` und die Browser-Erkennung in `lang_redirect.php` wirken beide auf die Stammverzeichnis-Anfrage und werden beide in alphabetischer Reihenfolge geladen.
:::

### Domain-spezifische Umleitung mit expliziten Start-URLs {/* #per-domain-redirect-with-explicit-home-urls */}
Verwenden Sie `lang_redirect.php`, wenn jede Sprache eine eigene Domain hat oder wenn die Sprach-Startseiten vollständige URLs benötigen, die der Ebenen-Alias nicht ausdrücken kann:

1. Kopieren Sie `template/inc_script/frontend_init/disabled/lang_redirect.php` nach `template/inc_script/frontend_init/lang_redirect.php`.
2. Bearbeiten Sie `$_DOMAIN_REDIRECT` am Anfang des Skripts. Jeder Eintrag ordnet einen Hostnamen der Struktur-ID der ersten Ebene, ihrer Sprache und der vollständigen Start-URL zu:

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Lassen Sie `$_DOMAIN_DETECT_BROWSER_LANG = true` stehen, um Stammverzeichnis-Anfragen nach Browsersprache umzuleiten. Mit `false` lässt das Skript Stammverzeichnis-Anfragen unverändert.
4. Laden Sie die Websites neu.

Das Skript sendet HTTP-301-Umleitungen:

- Ein Besucher auf einer Sprachebene, deren Host nicht zum Eintrag der Ebene passt, wird auf die `HOME_URL` dieses Eintrags umgeleitet.
- Ein Besucher auf einer Sprachebene, deren Struktur-ID nicht in `$_DOMAIN_REDIRECT` aufgeführt ist, wird auf die `HOME_URL` des ersten Eintrags umgeleitet, der als Standard dient.
- Im Stammverzeichnis wird der Besucher bei aktivierter Browser-Erkennung auf die `HOME_URL` umgeleitet, deren `LANG` zur Browsersprache passt; eine unbekannte Sprache verwendet den ersten Eintrag. Bei deaktivierter Erkennung rendert das Stammverzeichnis normal.

Die Werte von `HOME_URL` sind frei: Richten Sie sie auf `/de/`, `/en/`, eine Subdomain oder eine separate Domain. Das Skript leitet nur um. Um auch die Website-Sprache aus dem Strukturbaum zu setzen, kombinieren Sie es mit `lang.init.php` (mit `$_DOMAIN_DETECT_BROWSER_LANG = false`, damit nur ein Skript die Stammverzeichnis-Umleitung entscheidet).

### Unterschiedliche Domains pro Sprache {/* #different-domains-per-language */}
`domaincheck.php` ist die minimale Variante: Es vergleicht den Host der aktuellen Ebene der ersten Ebene mit einer fest codierten Domain und leitet mit dem aktuellen Seitenpfad über `rel_url()` auf diese Domain um. Kopieren Sie es nach `template/inc_script/frontend_init/domaincheck.php` und passen Sie Hostnamen und Ebenen-IDs an. Es enthält keine Browser-Spracherkennung.

## Sprachblöcke {/* #language-blocks */}
Schreiben Sie Text für eine bestimmte Sprache in einen Sprachblock:

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

Die Legacy-Syntax funktioniert auf dieselbe Weise:

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

Das schließende Tag wiederholt den Sprachcode, sodass `[LANG:de]…[/LANG:de]` mit `[/LANG:de]` schließt und `[de]…[/de]` mit `[/de]`. Tags sind unabhängig von der Groß-/Kleinschreibung. Der Sprachblock behält seinen Inhalt, wenn die Blocksprache zur aktiven Frontend-Sprache passt, und entfernt ihn andernfalls. Ein Block für `en` bleibt auch sichtbar, wenn die aktive Sprache `en-gb` ist. Sprachblöcke funktionieren im Seiteninhalt und im Seitentitel, und nur für Sprachen in der Liste der erlaubten Sprachen.

## Übersetzungs-Tokens {/* #translation-tokens */}
Schreiben Sie `@@custom_text@@` um einen Text, den Sie pro Frontend-Sprache übersetzen möchten. Wenn die Übersetzung aktiviert ist, ersetzt phpwcms das Token durch die Übersetzung der aktiven Frontend-Sprache. Der Token-Text wird vor seiner Verwendung getrimmt.

Die Übersetzungen werden pro Frontend-Sprache gespeichert und in **Design** → **Template-Übersetzungen** bearbeitet. Das erste Rendern eines neuen Tokens erstellt einen Eintrag für die aktive Sprache mit dem Token-Text als Standardübersetzung. In der Liste:

- Die Liste zeigt die Spalten **Token / Standardtext** und **Übersetzung**.
- Verwenden Sie **Filter**, um **Alle**-Tokens, **Fehlende Übersetzung** oder **Übersetzt**-Einträge anzuzeigen.
- Geben Sie eine Übersetzung ein und speichern Sie sie, oder klicken Sie auf **Token hinzufügen**, um einen Token-Eintrag von Hand zu erstellen.
- Löschen Sie ein Token mit seiner Löschaktion.

Grenzen schützen die erzeugten Sprachdateien:

- Wenn ein Token länger als die konfigurierte maximale Token-Länge ist, wird es als reiner Text gerendert und nicht in die Sprachdatei geschrieben. Der Standardwert für das Maximum ist 1024 Zeichen.
- Wenn ein Token Steuerzeichen enthält, wird es als reiner Text gerendert und nicht in die Sprachdatei geschrieben.
- Wenn eine Sprachdatei über die konfigurierte maximale Dateigröße hinauswächst, erhält sie keine neuen Einträge mehr. Vorhandene Übersetzungen werden weiterhin gerendert, und neue Tokens werden als ihr reiner Text gerendert. Der Standardwert für das Maximum ist 1 MiB.
- Beide Grenzen können in der Konfiguration auf unbegrenzt gesetzt werden.

:::warning
Ein Übersetzungs-Token ist nur reiner Text. Platzieren Sie keinen Code, kein HTML und keine Binärdaten in einem Token-Text.
:::

:::note
Die Analyse von Sprachblöcken und Übersetzungs-Tokens ist standardmäßig aktiviert. Ein Administrator kann sie in **System** → **Konfiguration** ausschalten.
:::

:::note
Sprachblock-Tags und Übersetzungs-Tokens werden spät im Seiten-Rendering verarbeitet, nachdem Content Parts gerendert wurden.
:::

:::note
Wenn die Behandlung von Inhaltssprachen aktiviert ist, verwendet phpwcms die Sprache der Strukturebene oder des Artikels, um Inhalte aufzulösen.
:::

## Nächste Schritte {/* #next-steps */}
- Die Sprache einer Ebene festlegen: [Ebenenaktionen](../structure/02-level-actions.md).
- Die Sprache eines Artikels festlegen: [Einen Artikel erstellen](../articles/01-create-article.md).
- Dateimetadaten übersetzen: [Dateien hochladen](../files-images/02-upload-files.md).
- Die Content-Part-Typen durchsuchen: [Content Parts](../content-parts/index.md).
