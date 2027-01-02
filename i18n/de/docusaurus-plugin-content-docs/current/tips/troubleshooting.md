---
title: Fehlerbehebung
description: "Diagnostizieren Sie die häufigsten Probleme mit phpwcms 2.x: leere Seiten, headers already sent, Speicherfehler, Update-Fehler, fehlende Bilder, Anmeldeschleifen und verschwundene Artikel."
sidebar_position: 5
---

# Fehlerbehebung

Die meisten phpwcms-Probleme haben eine kleine Zahl von Ursachen. Diese Seite sammelt die wiederkehrenden aus dem Supportforum und zeigt, wie Sie sie mit phpwcms-2.x-Pfaden und -Werkzeugen diagnostizieren.

## Leere Frontend- oder Backend-Seite {/* #blank-frontend-or-backend-page */}
Arbeiten Sie diese Prüfungen der Reihe nach durch:

1. **Ein Platzhalter `index.html` im Dokumentenverzeichnis.** Webserver laden `index.html` vor `index.php`. Löschen Sie eine vom Host bereitgestellte `index.html` im Webroot und laden Sie die Website neu.
2. **PHP-Version.** phpwcms 2.x erfordert PHP 8.5 oder neuer. Prüfen Sie die PHP-Version, die Ihr Host ausliefert.
3. **PHP-Fehleranzeige.** Ein fataler PHP-Fehler mit verborgener Anzeige erzeugt eine weiße Seite. Aktivieren Sie die Fehleranzeige vorübergehend, indem Sie diese Zeilen am Ende von `include/config/conf.inc.php` hinzufügen:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Laden Sie die Seite neu, notieren Sie den Fehler und entfernen Sie die Zeilen danach. Das PHP-Fehlerprotokoll des Servers funktioniert genauso und bleibt aktiv.

4. **Syntaxfehler in der Konfiguration.** Ein fehlendes Semikolon oder Anführungszeichen in `include/config/conf.inc.php` erzeugt eine leere Seite. Vergleichen Sie mit Ihrer Sicherung oder stellen Sie sie wieder her.
5. **Fehlende Dateien.** Wenn das Backend lädt, aber das Frontend leer ist, prüfen Sie, ob das der Startseite zugewiesene Layout-Template existiert und ob das Verzeichnis des ausgewählten Template-Sets vorhanden ist.

## „Headers already sent“ oder kaputte Weiterleitungen {/* #headers-already-sent-or-broken-redirects */}
`Cannot modify header information – headers already sent` bedeutet, dass Ausgabe erfolgte, bevor phpwcms Header senden konnte.

- Prüfen Sie die zuletzt bearbeiteten Dateien: `include/config/conf.inc.php`, Template-Override-Dateien, Skripte in `template/inc_script/frontend_init/` und `frontend_render/`.
- Speichern Sie PHP-Dateien als reines UTF-8 ohne BOM. Ein BOM vor `<?php` zählt als Ausgabe.
- Keine Leerzeilen oder Leerzeichen vor `<?php` oder nach einem schließenden `?>`.
- Eigene Skripte dürfen nichts ausgeben (echo/print); sie bearbeiten stattdessen `$content['all']`.

## Speicher voll beim Skalieren von Bildern {/* #out-of-memory-while-resizing-images */}
Die Meldung erscheint meist, wenn GD2 ein großes Quellbild skaliert.

1. Erhöhen Sie das `memory_limit` von PHP auf dem Server oder in Ihrem Hosting-Panel.
2. Bevorzugen Sie die Imagick-Engine in **System → Konfiguration** unter **Bilder & Medien**.
3. Leeren Sie den Bild-Cache nach dem Wechsel der Engine.
4. Setzen Sie `gd_memcheck_off` nur, wenn Sie wissen, dass der Server genug Speicher hat; es überspringt die Speichervorprüfung von phpwcms vor dem Skalieren.

## Backend-Aktionen schlagen still fehl, Login leitet zurück ins Frontend {/* #backend-actions-fail-silently-login-redirects-back-to-the-frontend */}
Datenbankfehler werden standardmäßig vor dem Frontend verborgen.

1. Setzen Sie `$phpwcms['db_errorlog'] = true;` in `include/config/conf.inc.php`.
2. Reproduzieren Sie das Problem: anmelden, eine Strukturebene speichern oder einen Benutzer löschen.
3. Lesen Sie die Protokolldatei `phpwcms_db_error.log` im Ordner `log/` des privaten Speicherverzeichnisses.
4. Beheben Sie den gemeldeten SQL-Fehler, zum Beispiel ein fehlendes `AUTO_INCREMENT` oder eine Tabelle mit der falschen Engine, und schalten Sie die Protokollierung danach wieder aus.

Prüfen Sie außerdem, ob das private Speicherverzeichnis beschreibbar ist und das Tabellenpräfix in `conf.inc.php` zu den vorhandenen Tabellen passt.

## Update schlägt fehl oder das Backend liefert nach einem Update Fehler 500 {/* #update-fails-or-the-backend-returns-error-500-after-an-update */}
1. Prüfen Sie auf ausstehende Datenbankrevisionen. Sie laufen bei der nächsten Backend-Anmeldung; melden Sie sich vollständig ab und wieder an.
2. Wenn die Anmeldung weiterhin fehlschlägt, löschen Sie die veralteten Revisions-Markerdateien `r*.checked.tmp` im Ordner `tmp/` des privaten Speicherverzeichnisses und melden Sie sich dann erneut an. Sie liegen unter `storage_path`, nicht in `content/tmp`.
3. Aktivieren Sie `$phpwcms['db_errorlog'] = true;` und lesen Sie das Protokoll im privaten Ordner `log/`.
4. Importieren Sie keinen alten Datenbank-Dump in eine neuere Installation; das Schema passt nicht mehr.
5. Bei größeren Problemen verwenden Sie die Wiederherstellung der vorherigen Version in **System → System-Update** oder stellen Sie Ihre eigene Sicherung wieder her. Siehe [Updates](../administrator/updates/01-updates.md).

## Mit „CSRF check failed“ hinausgeworfen {/* #kicked-out-with-csrf-check-failed */}
Das Sicherheitstoken stimmte nicht überein, meist wegen Unterschieden bei Schema oder Host.

- Melden Sie sich über genau die konfigurierte URL an, konsistent mit `https://`.
- Lassen Sie `$phpwcms['site']` leer, damit phpwcms die Website-URL erkennt, oder geben Sie die echte HTTPS-URL ein.
- Wenn mehrere Hostnamen die Installation erreichen, listen Sie die kanonischen in `$phpwcms['trusted_hosts']` auf.
- Prüfen Sie Cookies: Das Backend braucht funktionierende Sitzungscookies. Stellen Sie sicher, dass Ihr Browser sie für die Domain akzeptiert.
- Kaputte Bilderzeugung kann eine Backend-Seite abbrechen, bevor das Token-Feld gerendert wird; beheben Sie auch Bildfehler.

## Ein Artikel oder eine Seite ist verschwunden oder liefert 404 {/* #an-article-or-page-disappeared-or-returns-404 */}
1. **Artikeldaten:** Öffnen Sie den Artikel und prüfen Sie seine Felder für Start- und Enddatum. Ein Artikel außerhalb des Datumsfensters ist verborgen; ein vergangenes Enddatum lässt die Seite verschwinden. Ältere phpwcms-1.x-Versionen setzten ein Standard-Enddatum zehn Jahre nach der Erstellung, was genau dies verursachte. Neue 2.x-Artikel haben standardmäßig kein Enddatum.
2. **Sichtbarkeit:** Prüfen Sie, ob Ebene und Artikel im Strukturbaum aktiv und öffentlich sind.
3. **Weiterleitungseinträge:** Prüfen Sie **Einstellungen → Verlinkung & Umleitung** auf eine Weiterleitung, die zur URL passt.
4. **Browser-Cache:** Wenn Sie Weiterleitungen oder URLs geändert haben, testen Sie in einem anderen Browser oder leeren Sie den Cache; Browser merken sich 301-Weiterleitungen.
5. **Regeln für sprechende URLs:** Prüfen Sie, ob Ihre `.htaccess`-Ausschlüsse für echte Verzeichnisse intakt sind.

## Vorschaubilder fehlen {/* #thumbnails-are-missing */}
1. Öffnen Sie eine Test-URL direkt: `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. Keine Bildausgabe bedeutet, dass die Grafik-Engine nicht verfügbar ist, die Größe nicht durch `cmsimage_settings` erlaubt ist oder Dateiberechtigungen falsch sind.
3. Prüfen Sie, ob `content/images/` beschreibbar ist.
4. Leeren Sie den Bild-Cache nach Änderungen an Engine, Qualität oder Größeneinstellungen.
5. Alte `image_resized.php`-URLs werden bei der Ausgabe umgeschrieben; verwenden Sie `cmsimage.php`-Links für neue Inhalte.

## Eigenes CSS oder Assets liefern nach Verschieben oder Update 404 {/* #custom-css-or-assets-return-404-after-moving-or-updating */}
- Prüfen Sie Dateiberechtigungen und Besitz; ohne Leserecht kopierte Dateien werden nicht ausgeliefert.
- Prüfen Sie den genauen Dateinamen unter Linux: Dateinamen unterscheiden zwischen Groß- und Kleinschreibung.
- Im Layout-Template ausgewählte Stylesheets werden in `template/inc_css/` gesucht. Template-Set-Assets liegen in `template/sets/<slug>/`.
- Leeren Sie den Browser-Cache; `cache_timeout` kann langlebige Cache-Header senden.

## Frontend-Login-Schleife oder „session not writable“ {/* #frontend-login-loop-or-session-not-writable */}
- PHP muss Sitzungsdateien schreiben können; prüfen Sie `session.save_path` von PHP in Ihrem Hosting-Panel.
- Lassen Sie den Sitzungsnamen in `conf.inc.php` ungesetzt; phpwcms leitet einen Cookie-Namen pro Installation ab.
- Der [Content Part Frontend login](../editor/content-parts/34-frontend-login.md) verwendet PHP-Sitzungen. Prüfen Sie, ob PHP Sitzungen starten und Sitzungsdateien schreiben kann.
- Bedienen Sie die Website über ein einziges Schema und einen Host, damit das Sitzungscookie gültig bleibt.

## Änderungen sind im Browser nicht sichtbar {/* #changes-are-not-visible-in-the-browser */}
phpwcms rendert jede Seite frisch, sichtbare alte Inhalte stammen also meist aus Browser- oder Proxy-Caching.

- Prüfen Sie die Antwortheader: `cache_timeout` sendet `Cache-Control: public, max-age=…`.
- Setzen Sie `cache_timeout` in **System → Konfiguration** unter **Cache** auf `0`, sofern Sie keine gecachten Seiten wünschen.
- Alte Bildgrößen bleiben bestehen, bis Sie **System → Bildcache leeren** ausführen.

## E-Mail kommt nicht an {/* #mail-does-not-arrive */}
Siehe den E-Mail-Abschnitt in den [Tipps für Administratoren](administrator-tips.md#mail-delivery-and-smtp): Prüfen Sie Absenderadresse und SPF/DKIM, testen Sie mit **Test-E-Mail senden**, probieren Sie zuerst Port 25 ohne Verschlüsselung, dann 587 mit STARTTLS oder 465 mit SSL, und aktivieren Sie `SMTP_DEBUG` für Protokollausgaben.

## Weiterhin festgefahren {/* #still-stuck */}
- Aktivieren Sie Debug-Schalter vorübergehend: `db_errorlog`, `log_404error`, Fehleranzeige. Schalten Sie sie alle nach der Diagnose wieder aus.
- Vergleichen Sie mit den [Referenzseiten](../index.md) für die betroffene Funktion.
- Fragen Sie im [phpwcms-Supportforum](https://forum.phpwcms.org/) mit phpwcms-Version, PHP-Version, Schritten zur Reproduktion und der genauen Fehlermeldung.

## Siehe auch {/* #see-also */}
- [Tipps für Administratoren](administrator-tips.md)
- [Umstieg von phpwcms 1.x](migrating-from-1x.md)
- [Cache und Leistung](../administrator/cache-performance/01-cache-performance.md)
- [Updates](../administrator/updates/01-updates.md)
