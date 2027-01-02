---
title: Schritt-für-Schritt-Anleitung für den Einrichtungsassistenten
description: "Folgen Sie dem phpwcms-Einrichtungsassistenten Seite für Seite – von der Lizenz und der Systemprüfung bis zur fertigen Konfiguration."
sidebar_position: 2
---

# Schritt-für-Schritt-Anleitung für den Einrichtungsassistenten

Der Einrichtungsassistent installiert phpwcms im Browser. Er prüft die Serverumgebung, legt die Datenbanktabellen an, richtet Ihr Administratorkonto ein und schreibt die Konfigurationsdatei. Diese Seite führt mit Screenshots durch alle acht Seiten.

## Was Sie tun werden {/* #what-you-will-do */}
1. Akzeptieren Sie die Lizenz und prüfen Sie die Umgebungsprüfung.
2. Wählen Sie die Edition und geben Sie die Datenbankverbindung ein.
3. Legen Sie das Administratorkonto an und konfigurieren Sie Site-URL und E-Mail.
4. Bestätigen Sie Pfade, Inhalts-Standardwerte und Template-Sets.
5. Schließen Sie mit der Berechtigungsprüfung ab und entfernen Sie das Verzeichnis `setup`.

## Bevor Sie beginnen {/* #before-you-start */}
- Die phpwcms-Dateien sind hochgeladen und die Webserver-Konfiguration ist vorhanden. Siehe [phpwcms installieren](01-install.md).
- Sie haben Datenbank-Host, Datenbankname, Benutzer und Passwort.
- Der Datenbankbenutzer darf Tabellen anlegen, und die Datenbank selbst darf vom Assistenten erstellt werden, wenn sie fehlt.
- Die Seiten werden über HTTPS erreicht. Die Fortschrittsleiste oben zeigt die acht Schritte und hebt den aktuellen hervor.

## 1. Lizenz {/* #1-license */}
Öffnen Sie `https://<your-site>/setup/index.php`. Die erste Seite zeigt die GNU General Public License. Scrollen Sie das Lizenzfeld bis zum Ende; erst dann wird das Kontrollkästchen aktiv.

1. Scrollen Sie den Lizenztext bis zum Ende.
2. Haken Sie **I have read and accept the GNU General Public License** an.
3. Klicken Sie auf **I Agree & Continue**.

![Die Lizenzseite mit angehaktem GPL-Kontrollkästchen und der Schaltfläche zum Fortfahren](/img/manual/install/01-license.webp)

:::note
phpwcms verweigert das Ausführen des Assistenten, solange `include/config/conf.inc.php` existiert. Eine Installation wird dann auf dieser Seite als blockiert gemeldet. Entfernen Sie die Datei, um die Einrichtung erneut auszuführen, oder gehen Sie zur Anmeldeseite.
:::

## 2. Systemprüfung {/* #2-system-check */}
Der Assistent prüft den Server und zeigt grüne Abzeichen für jede Anforderung, die er erfüllt. Er prüft den Webserver, die PHP-Version (8.5 oder neuer), die MySQLi-Erweiterung und den Client-Treiber sowie die sodium-Bibliothek.

![Die Kern-Umgebungsprüfungen mit grünen Status-Abzeichen](/img/manual/install/02-system-check.webp)

Unter den Kernprüfungen listet der Assistent Bildverarbeitungswerkzeuge und ihre unterstützten Formate auf. Mindestens eine Engine wird für Vorschaubilder benötigt. Imagick, die ImageMagick-Kommandozeile, GraphicsMagick, GD und NetPBM werden separat erkannt.

![Die erkannten Bildwerkzeuge und ihre unterstützten Formate](/img/manual/install/02b-system-check-tools.webp)

Prüfen Sie die übrigen Empfehlungen: PHP-Erweiterungen wie curl, mbstring, intl, openssl, zip und fileinfo sowie Speicherlimit und Upload-Größen. Warnungen blockieren die Installation nicht. Der Assistent stoppt nur, wenn `setup/setup.conf.inc.php` nicht beschreibbar ist; folgen Sie dem Hinweis auf der Seite, um die Berechtigungen zu korrigieren.

Klicken Sie auf **Continue**.

## 3. Edition {/* #3-edition */}
Wählen Sie die Edition:

- **Standard Edition** — die kostenlose GPL-Edition. Lassen Sie den Lizenzschlüssel leer. Dies ist die normale Wahl.
- **Whitelabel Edition** — geben Sie den signierten Whitelabel-Lizenzschlüssel ein, den Sie erhalten haben. Der Assistent validiert den Schlüssel und zeigt Lizenznehmer, Domain und Ablaufdatum an.

Klicken Sie auf **Start Setup**.

![Die Editionsauswahl mit Standard Edition und dem optionalen Feld für den Whitelabel-Schlüssel](/img/manual/install/03-edition.webp)

## 4. Datenbank {/* #4-database */}
Geben Sie die Datenbankverbindungsdaten ein. Der Assistent hält die Seite offen und blendet nach jedem **Save & Continue** den nächsten Abschnitt ein.

| Feld | Was einzugeben ist |
| --- | --- |
| **Host & Port** | Host und Port des Datenbankservers; lokale Server verwenden üblicherweise `localhost` und `3306`. |
| **DB Username** | Datenbankbenutzer. |
| **DB Password** | Passwort für diesen Benutzer. |
| **Database Name** | Name der Datenbank. Sie wird automatisch erstellt, wenn sie nicht existiert. |
| **Table Prefix** | Präfix für alle phpwcms-Tabellen; der Standard `phpwcms` ist in Ordnung. |
| **Persistent Connection** | Ausgeschaltet lassen, es sei denn, Ihr Host empfiehlt persistente MySQL-Verbindungen. |

![Das ausgefüllte Datenbankverbindungsformular](/img/manual/install/04-database.webp)

1. Füllen Sie die Verbindungsdaten aus und klicken Sie auf **Save & Continue**. Der Assistent verbindet sich und zeigt die erkannte MySQL- oder MariaDB-Version an.
2. Wählen Sie in **Language & Charset Settings** die Standard-Frontend-Sprache und haken Sie alle Sprachen an, die Ihre Website unterstützen soll. Die Sortierung (Collation) wird auf `utf8mb4_unicode_ci` gesetzt; neue Installationen verwenden immer UTF-8 mit `utf8mb4`. Klicken Sie auf **Save & Continue**.

![Sprach- und Zeichensatz-Einstellungen mit Englisch als ausgewählter Standardsprache](/img/manual/install/05-database-language.webp)

3. Behalten Sie in **Database Schema Initialization** die Option **Create initial phpwcms database tables** aktiviert und klicken Sie auf **Save & Continue**. Der Assistent meldet die erfolgreiche Erstellung der Tabellen.

Nun erscheint der Abschnitt **Superuser Administrator Settings**. Erstellen Sie Ihr Backend-Administratorkonto:

| Feld | Was einzugeben ist |
| --- | --- |
| **Admin Full Name** | Anzeigename, zum Beispiel `Webmaster`. |
| **Admin Username** | Anmeldename. |
| **Password**, **Repeat Password** | Ein starkes Passwort; beide müssen übereinstimmen. |
| **Admin Email** | Adresse, die Systemmails und Links zur Passwortwiederherstellung erhält. |

![Die erstellten Tabellen und das Formular für das Administratorkonto](/img/manual/install/06-admin-account.webp)

4. Füllen Sie das Konto aus und klicken Sie auf **Save & Continue**. Der Assistent bestätigt den gespeicherten Administrator und ändert die Schaltfläche in **Continue to Step 3**.
5. Klicken Sie auf **Continue to Step 3**.

:::tip
Behalten Sie Datenbankname und Tabellenpräfix. Sie benötigen beides nur, wenn Sie später ein Backup wiederherstellen oder Tabellen bearbeiten.
:::

## 5. Site-URL und E-Mail {/* #5-site-url-and-email */}
Der Assistent erkennt Ihre Site-URL und Zeitzone. Übernehmen Sie die erkannten Werte, es sei denn, die Site läuft hinter einem Proxy oder verwendet eine kanonische öffentliche URL; in diesem Fall geben Sie die öffentliche URL ein.

| Feld | Was einzugeben ist |
| --- | --- |
| **Site Basis URL** | Öffentliche Adresse der Site. Leer lassen, um die erkannte URL zu verwenden. |
| **PHP Timezone** | Server-Zeitzone für Datum und Uhrzeit. |
| **From / Reply-To Email** | Absenderadresse für Systemmails; verwenden Sie eine Adresse Ihrer Domain. |
| **From / Reply-To Name** | Absendername. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** oder `UNIX sendmail`. SMTP ist für die meisten Hosts die zuverlässige Wahl. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Wird angezeigt, wenn SMTP gewählt ist. Aktivieren Sie **Use SMTP Authentication**, wenn der Server eine Anmeldung erfordert. |

Klicken Sie auf **Save & Continue**.

![Die Einstellungen für Site-URL, Zeitzone und Mail-Transport](/img/manual/install/07-site-email.webp)

:::note
Die meisten Mailprobleme kommen vom Mail-Transport. Lassen Sie im Zweifel `PHP mail()` ausgewählt und wechseln Sie später unter **System → Konfiguration** im Abschnitt **E-Mail** zu SMTP. Die Konfigurationsseite hat eine Aktion **Test-E-Mail senden**.
:::

## 6. Interne Pfade und Speicher {/* #6-internal-paths-and-storage */}
Die Pfadnamen sind vorausgefüllt und müssen nur bei ungewöhnlichen Servern oder einer Unterverzeichnis-Installation geändert werden. Pfadwerte dürfen nicht mit einem Schrägstrich beginnen oder enden.

| Feld | Standard | Zweck |
| --- | --- | --- |
| **Document Root** | Erkannter Serverpfad | Serverpfad des Dokumenten-Stammverzeichnisses. |
| **phpwcms Subdirectory** | leer | Name des Installationsordners, wenn phpwcms nicht im Dokumenten-Stammverzeichnis liegt. |
| **File Archive Directory** | `filearchive` | Privater Dateispeicher. |
| **Template Directory** | `template` | Site-Templates. |
| **FTP Upload Directory** | `upload` | FTP-Upload-Bereich. |
| **Private Storage Directory** | `../phpwcms-storage` | Ordner außerhalb des Dokumenten-Stammverzeichnisses für temporäre Dateien, Cache, Logs, Backups und Formular-Uploads. |
| **CDN Image URL** | leer | Optionale CDN-Domain für gerenderte Bilder. |

![Die Einstellungen für interne Pfade und privaten Speicher](/img/manual/install/08-paths.webp)

Klicken Sie auf **Save & Continue**. Der Assistent erstellt die Baumstruktur des privaten Speichers, wenn sie fehlt, und stoppt, wenn das Verzeichnis nicht erstellt werden kann oder nicht beschreibbar ist.

## 7. Inhalts- und Medien-Standardwerte {/* #7-content-and-media-defaults */}
Legen Sie die grundlegenden Limits fest und wählen Sie die Template-Sets:

| Feld | Bedeutung |
| --- | --- |
| **Max File Upload Size** | Maximale Upload-Größe in Bytes. |
| **Content Column Width** | Basisbreite der Inhaltsspalte in Pixeln. |
| **Thumbnail Dimensions** | Größe der Listen-Vorschaubilder. |
| **Preview Dimensions** | Größe von Vorschau- und Popup-Bildern. |
| **Session Timeout** | Lebensdauer der Backend-Sitzung in Sekunden. |
| **Template Sets & Page Layouts** | Angehakte Seiten-Layouts, die als Layout-Templates installiert werden; jedes moderne Set bietet **Full width**, **Left sidebar** und **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Optional; lädt das mPDF-Addon aus dem passenden GitHub-Release herunter und aktiviert die PDF-Ausgabe. Ein fehlgeschlagener Download stoppt die Einrichtung nicht. |
| **Graphics Engine** | Bild-Engine für Vorschaubilder. Die Liste kennzeichnet installierte und empfohlene Engines. |
| **CLI Library Path** | Verzeichnis der ImageMagick- oder GraphicsMagick-Binärdateien, wenn eine Kommandozeilen-Engine gewählt ist. |
| **JPEG Quality**, **WebP Quality** | Ausgabequalität zwischen 25 und 100. |
| **Sharpen Level** | Schärfungsstärke für die Engines ImageMagick und GraphicsMagick. |

![Die Inhalts-Limits und die Template-Set-Auswahl](/img/manual/install/09-media-defaults.webp)

Alle drei **Bootstrap 5**-Layouts sind standardmäßig angehakt. Das zuerst ausgewählte Layout wird das Standard-Template. Sie können Layouts aus anderen Template-Sets später installieren, indem Sie das Set im Layout-Template auswählen; die Auswahl in der Einrichtung legt nur die Layout-Templates an.

![Die übrigen Template-Sets, die PDF-Export-Option und die Einstellungen der Grafik-Engine](/img/manual/install/09b-media-template-sets.webp)

Klicken Sie auf **Save & Continue**.

## 8. Abschluss und Berechtigungsprüfung {/* #8-finalization-and-permissions-check */}
Die letzte Seite prüft die öffentlichen Verzeichnisse und die Baumstruktur des privaten Speichers und zeigt für jedes ein grünes Abzeichen **Writable (OK)**. Klicken Sie sich durch, um abzuschließen. Der Assistent schreibt `include/config/conf.inc.php`, legt die Installations-Konfigurationsdateien aus ihren `dist.*`-Templates an und installiert die ausgewählten Layout-Templates.

![Die Abschlussseite mit allen beschreibbaren Verzeichnissen und dem Konfigurationsstatus](/img/manual/install/10b-finalize-status.webp)

Der **Configuration Status** bestätigt, dass `conf.inc.php` nach `include/config/` geschrieben wurde. Das Banner **ATTENTION** erinnert Sie daran, das Verzeichnis `setup` zu löschen oder abzusichern. Verwenden Sie **Go to Login**, um sich anzumelden.

## Was der Assistent schreibt {/* #what-the-wizard-writes */}
| Ziel | Inhalt |
| --- | --- |
| `include/config/conf.inc.php` | Die vollständige Konfiguration auf Basis Ihrer Eingaben. Sie wird nur geschrieben, wenn sie nicht existiert. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Installationskopien, angelegt aus ihren `dist.*`-Templates. Bestehende Dateien werden niemals überschrieben. |
| `.htaccess` | Aus `_.htaccess` erstellt, wenn das Dokumenten-Stammverzeichnis keine `.htaccess` hat. |
| `setup/setup.conf.inc.php` | Arbeitszustand des Assistenten; nach dem Abschluss entfernt. |
| `include/vendor-mpdf/` | Optionales mPDF-Addon, wenn ausgewählt. |
| Datenbank | Die ersten Tabellen, das Administratorkonto und die ausgewählten Layout-Templates. |

## Assistenten erneut ausführen {/* #re-running-the-wizard */}
- Der Zustand des Assistenten liegt in `setup/setup.conf.inc.php`, daher können Sie den Assistenten verlassen und später fortsetzen.
- Um auf einem Live-Server von vorn zu beginnen, löschen Sie `include/config/conf.inc.php`. Bestehende Datenbanktabellen werden dann erkannt und wiederverwendet; der Assistent löscht sie nicht.
- Wenn der Browser die Konfigurationsdatei nicht schreiben kann, bietet die Abschlussseite an, sie herunterzuladen. Legen Sie sie selbst unter `include/config/conf.inc.php` ab. Der Download der Datei sperrt den Assistenten; entfernen Sie die Zeile `$NO_ACCESS = true;` aus `setup/setup.conf.inc.php`, um ihn wieder zu aktivieren.

## Was Sie gelernt haben {/* #what-you-learned */}
- Was jede Assistenten-Seite prüft und festhält.
- Welche Assistenten-Felder für eine öffentliche Site wichtig sind: URL, Zeitzone, Mail-Transport, Pfad des privaten Speichers und Template-Sets.
- Welche Dateien der Assistent schreibt und was er unberührt lässt.
- Wie Sie den Assistenten sicher neu starten.

## Nächste Schritte {/* #next-steps */}
- [Konfiguration und Umgebung](07-configuration.md) — Konfigurationsdateien, privater Speicher und Grundlagen der Umgebung.
- [Am Backend anmelden](02-login.md) — melden Sie sich mit dem neuen Administratorkonto an.
- [Verzeichnisstruktur](08-directory-structure.md) — wo jede installierte Datei liegt.
