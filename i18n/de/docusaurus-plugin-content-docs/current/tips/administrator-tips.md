---
title: "Tipps für Administratoren"
description: "Praxisnahe Rezepte für Website-Administratoren: Kontowiederherstellung, Weiterleitungen und 404-Seiten, Cache-Steuerung, E-Mail und SMTP, Bildwartung, Crawler-Dateien und Sicherheit."
sidebar_position: 2
---

# Tipps für Administratoren

Rezepte für den Betrieb einer phpwcms-2.x-Website: ein ausgesperrtes Konto wiederherstellen, 404-Treffer bereinigen, Browser-Caching steuern, E-Mails zustellen, Bilder gesund halten und die Installation schützen.

## Ausgesperrt: Administratorkonto zurücksetzen {/* #locked-out-reset-the-administrator-account */}
Backend-Passwörter werden seit phpwcms 2.x als `password_hash()`-Hashes gespeichert. Anmeldenamen und Passwörter unterscheiden zwischen Groß- und Kleinschreibung.

Wenn Sie sich noch mit einem anderen Administrator anmelden können, öffnen Sie **Users** und setzen Sie das Passwort dort zurück. Wenn sich kein Administrator anmelden kann, setzen Sie das Passwort in der Datenbank zurück:

1. Erzeugen Sie auf dem Server mit PHP 8.5 einen neuen Hash:

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Öffnen Sie die Benutzertabelle, standardmäßig `phpwcms_user` (Ihre Installation kann ein anderes Tabellenpräfix verwenden), in einem Datenbankwerkzeug.
3. Suchen Sie die Administratorzeile und ersetzen Sie `usr_pass` durch den vollständigen Hash einschließlich des Präfixes `$2y$…`.
4. Speichern Sie und melden Sie sich mit dem neuen Passwort an.

:::warning
Fügen Sie niemals einen alten MD5-Wert oder ein Klartext-Passwort in `usr_pass` ein. Nur der gehashte Wert funktioniert. Ersetzen Sie das temporäre Passwort sofort nach der Anmeldung.
:::

Frontend-Benutzerpasswörter sind separat. Benutzer des [Content Parts Frontend login](../editor/content-parts/34-frontend-login.md) setzen ihr Passwort über dessen Ablauf „Passwort vergessen“ zurück.

## Weiterleitungen und 404-Seiten {/* #redirects-and-404-pages */}
phpwcms 2.x hat einen Weiterleitungsmanager, alte PHP-Weiterleitungsskripte sind also nicht mehr nötig.

1. Setzen Sie `$phpwcms['log_404error'] = true;` in `include/config/conf.inc.php`, um fehlende URLs aufzuzeichnen.
2. Lassen Sie Besucher die alten Adressen aufrufen und öffnen Sie dann **Einstellungen → Verlinkung & Umleitung** im Backend.
3. Erstellen Sie Weiterleitungseinträge mit Status `301` für dauerhafte Umzüge, `302` oder `307` für temporäre. Ziele können eine Strukturebene, ein Artikel, ein Alias oder eine freie URL sein.
4. Schalten Sie `log_404error` danach wieder aus.

Für eine benutzerdefinierte Fehlerseite erstellen Sie einen Artikel in einer versteckten Ebene und geben ihm den Alias `r404`. Richten Sie den Webserver darauf:

```apache
ErrorDocument 404 /index.php?r404
```

Passen Sie den Pfad für eine Unterverzeichnis-Installation an. Die Seite rendert den Block `[404]…[/404]` Ihres Templates, sodass sie ein Suchformular oder hilfreiche Links enthalten kann.

Damit phpwcms doppelte URLs kanonisieren kann, verwenden Sie `force301_id2alias` (ID-URLs leiten auf die Alias-URL weiter) und `force301_2struct` (Artikel in Einzelartikel-Ebenen leiten auf die Ebenen-URL weiter). Beide sind in den [SEO-Einstellungen](../administrator/seo-settings/01-seo-settings.md) beschrieben.

## Browser-Caching steuern {/* #control-browser-caching */}
phpwcms 2.x rendert jede Seite bei jeder Anfrage. Es gibt keine Seiten-Cache-Tabelle. Die Cache-Einstellungen steuern nur HTTP-Cache-Header, und mit den Standardwerten wird nichts von Browsern zwischengespeichert.

- **Websiteweit:** `cache_timeout` in **System → Konfiguration** unter **Cache**. `0` sendet keine Cache-Header; ein Wert in Sekunden sendet `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` und `Pragma`.
- **Pro Strukturebene:** Die Cache-Einstellung der Ebene überschreibt den globalen Standard oder schaltet das Caching für diese Ebene aus.
- **Pro Artikel:** Die Cache-Einstellung des Artikels überschreibt erneut.

Seiten mit Frontend-Login, Formularen oder anderen Sitzungsdaten senden automatisch No-Cache-Header.

:::tip
Wenn Besucher nach einer Änderung noch alte Inhalte sehen, halten Browser oder ein Proxy eine zwischengespeicherte Kopie. Prüfen Sie zuerst die Antwortheader; setzen Sie `cache_timeout` auf `0`, sofern Sie nicht bewusst cachebare Seiten veröffentlichen.
:::

Der Bild-Cache ist anders: Generierte Vorschaubilder sind Dateien in `content/images/`. **System → Bildcache leeren** entfernt sie; sie werden bei der nächsten Anfrage neu erzeugt. Siehe [Cache und Leistung](../administrator/cache-performance/01-cache-performance.md).

## E-Mail-Zustellung und SMTP {/* #mail-delivery-and-smtp */}
Öffnen Sie **System → Konfiguration**, Gruppe **E-Mail**, und verwenden Sie nach jeder Änderung **Test-E-Mail senden**.

1. **From / Reply-To Email** muss zu Ihrer Domain gehören, sonst weisen Anbieter die E-Mail zurück oder schreiben sie um. Konfigurieren Sie SPF und DKIM für die Domain.
2. **PHP mail()** funktioniert nur, wenn der Host es erlaubt. **SMTP Server** ist die zuverlässige Wahl.
3. Fragen Sie für SMTP Ihren Anbieter nach dem genauen Host. Gängige Kombinationen:
   - Port `25`, Verschlüsselung **Keines** — zuerst versuchen; funktioniert auf vielen Hosts.
   - Port `587`, Verschlüsselung **STARTTLS (TLS)**
   - Port `465`, Verschlüsselung **SMTPS (SSL)**
4. Aktivieren Sie **Use SMTP Authentication**, wenn der Server eine Anmeldung verlangt, und geben Sie Benutzer und Passwort ein.
5. Wählen Sie für Microsoft 365, Exchange Online oder Google-Konten OAuth2 als Authentifizierungstyp und den Anbieter aus. Erzeugen Sie das Refresh-Token auf dem Server:

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

Verwenden Sie für Google `--provider=google`; geben Sie die Client-ID und das Secret aus Ihrer OAuth2-App an.

Wenn E-Mail immer noch fehlschlägt, setzen Sie `SMTP_DEBUG` in `include/config/conf.inc.php` auf `1`–`4`, um Protokollausgaben zu erhalten, reproduzieren Sie den Versand und entfernen Sie die Einstellung danach. Prüfen Sie auch, ob der Hosting-Anbieter ausgehende E-Mails blockiert.

:::note
Der alte [E-Mail-Formulargenerator (alt)](../editor/content-parts/26-email-form-old.md) ist veraltet. Erstellen Sie neue Formulare mit dem aktuellen [Content Part Form](../editor/content-parts/25-form.md).
:::

## Spam-Schutz {/* #spam-protection */}
- **Formulare:** Fügen Sie jedem Formular ein Schutzfeld hinzu. **Mathe Spam Schutz** und die beiden Captcha-Feldtypen sind lokal und brauchen keinen Drittanbieterdienst; reCAPTCHA benötigt Schlüssel. Siehe [Formular](../editor/content-parts/25-form.md).
- **Formular-Tracking:** bewahrt Absender, Zeit und Dauer in einer separaten Tabelle auf und weist verdächtige Wiederholungen zurück. Es speichert personenbezogene Daten; deaktivieren Sie es pro Formular, wenn Sie es nicht brauchen. `enable_GDPR` ist standardmäßig aktiv und anonymisiert gespeicherte IP-Adressen.
- **E-Mail-Adressen in Inhalten:** Aktivieren Sie das mitgelieferte Render-Skript `makeEmailSpamSave.php`. Es verschleiert `mailto:`-Links und geschriebene E-Mail-Adressen. Der alte Replacement Tag `{NOSPAM_EMAIL}` existiert in 2.x nicht.
- **Gästebuch:** Flood- und Zeitprüfungen sind Teil der Content-Part-Einstellungen; siehe [Gästebuch](../editor/content-parts/28-guestbook.md).

## Bildwartung {/* #image-maintenance */}
**System → Bildcache leeren** löscht jede generierte Bilddatei in `content/images/` und meldet die Anzahl. Originale in `filearchive/` bleiben unberührt; Bilder werden bei der nächsten Anfrage neu erzeugt.

- Das Ändern von JPEG- oder WebP-Qualität, Vorschaubildgrößen oder der Grafik-Engine erfordert ein Leeren des Caches. Andernfalls werden weiterhin alte Dateien mit den vorherigen Einstellungen ausgeliefert.
- Die Qualitätseinstellungen gelten sowohl für GD2 als auch für Imagick und die Kommandozeilenwerkzeuge.
- Eine direkte Test-URL isoliert die Skalierungspipeline: Öffnen Sie `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` im Browser. Kein Bild bedeutet, dass die Engine nicht verfügbar ist, Berechtigungen falsch sind oder die Größe nicht erlaubt ist.
- Administratoren können dynamische Größen mit `cmsimage_settings` einschränken; eine nicht aufgeführte Größe schlägt dann fehl. `cmsimage_redirect` leitet auf die URL des generierten Bildes weiter, statt es zu streamen.

Wenn die Dateizentrum-Liste nach dem Hochladen eines Bildes nicht mehr lädt, schalten Sie die Listen-Vorschaubilder für Ihre Sitzung aus, indem Sie `include/inc_act/act_file.php?thumbnail=0` angemeldet öffnen, löschen Sie das defekte Bild und aktivieren Sie sie dann mit `?thumbnail=1` wieder.

## Crawler-Dateien und Sitemap {/* #crawler-files-and-sitemap */}
- Kopieren Sie `example.robots.txt` nach `robots.txt` und passen Sie sie an. Sie schließt Backend- und interne Pfade aus. Download-URLs unter `download.php` werden absichtlich nicht indexiert; damit Dateien indexiert werden, müssten Sie `filearchive/` freigeben, was nicht empfohlen wird.
- Die XML-Sitemap wird von `sitemap.php` erzeugt. Nur Ebenen und Artikel mit aktiviertem Schalter **Sitemap** erscheinen. Reichen Sie `https://<your-site>/sitemap.php` bei Suchmaschinen ein.
- Die Sitemap wird 12 Stunden lang im Ordner `cache/` des privaten Speichers zwischengespeichert. Löschen Sie die Cache-Datei dort, um nach größeren Änderungen eine Aktualisierung zu erzwingen.
- Statische zusätzliche URLs gehören in `include/config/sitemap.custom.ini` und `sitemap.custom.php`.

Details stehen in den [SEO-Einstellungen](../administrator/seo-settings/01-seo-settings.md).

## Alias-Kollisionen und reservierte Namen {/* #alias-collisions-and-reserved-names */}
Aliase, die mit internen Namen kollidieren (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …), werden nicht abgelehnt: phpwcms hängt ein Suffix wie `-view`, `_20261013` oder `-12` an. Fügen Sie eigene gesperrte Namen mit `$phpwcms['reserved_alias']` hinzu:

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Sicherheitsroutine {/* #security-routine */}
1. Halten Sie phpwcms und PHP aktuell. Siehe [Updates](../administrator/updates/01-updates.md).
2. Öffnen Sie nach jedem Update **System → Sicherheitsprüfung** und führen Sie *Repair safe findings* aus. Updates überspringen `content/`, `upload/`, `filearchive/` und `include/config/`, daher werden Schutzelemente in diesen Ordnern nicht automatisch aktualisiert.
3. Löschen Sie das Verzeichnis `setup/` nach der Installation; siehe [phpwcms installieren](../getting-started/01-install.md).
4. Melden Sie Schwachstellen über die Sicherheitsrichtlinie des Projekts: [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) und die veröffentlichten Advisories.

## Was Sie gelernt haben {/* #what-you-learned */}
- Wie Sie den Administratorzugang wiederherstellen.
- Wie Weiterleitungen, 404-Seiten und Cache-Header in 2.x funktionieren.
- Welche SMTP-Einstellungen und Testwerkzeuge E-Mails zustellen.
- Wie Sie Bilder bereinigen und diagnostizieren und welche Crawler-Dateien wichtig sind.

## Nächste Schritte {/* #next-steps */}
- [Fehlerbehebung](troubleshooting.md)
- [Tipps für Integratoren](integrator-tips.md)
- [Updates](../administrator/updates/01-updates.md)
