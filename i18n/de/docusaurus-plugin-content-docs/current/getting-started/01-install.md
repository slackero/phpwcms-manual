---
title: phpwcms installieren
description: "Bereiten Sie den Server vor, laden Sie die Dateien hoch und starten Sie den Einrichtungsassistenten für eine frische phpwcms-2.x-Installation."
sidebar_position: 1
---

# phpwcms installieren

Diese Seite bereitet eine frische phpwcms-2.x-Installation vor: Serveranforderungen, Dateien, Berechtigungen und Webserver-Einstellungen. Sobald die Dateien vorhanden sind, fahren Sie mit der [bebilderten Schritt-für-Schritt-Anleitung für den Einrichtungsassistenten](06-install-wizard.md) fort.

## Was Sie tun werden {/* #what-you-will-do */}
1. Prüfen Sie die Serverumgebung.
2. Laden Sie die phpwcms-Dateien herunter und hoch.
3. Konfigurieren Sie den Webserver und die Verzeichnisberechtigungen.
4. Öffnen Sie den Einrichtungsassistenten und schließen Sie die Installation ab.
5. Entfernen Sie das Verzeichnis `setup`.

## Bevor Sie beginnen {/* #before-you-start */}
phpwcms 2.x läuft nur auf aktueller Infrastruktur. Prüfen Sie mit Ihrem Host, bevor Sie Dateien hochladen.

| Bereich | Anforderung |
| --- | --- |
| Webserver | Apache 2.4, Nginx oder IIS mit PHP-Unterstützung |
| PHP | 8.5 oder neuer |
| Datenbank | MySQL 5.5+ oder MariaDB 10.4+, eingerichtete Datenbank und eingerichteter Benutzer |
| Bildverarbeitung | Mindestens eine der Optionen Imagick, ImageMagick CLI, GraphicsMagick, GD2 oder NetPBM |
| Speicherplatz | Genug Platz für Uploads plus ein privates Speicherverzeichnis außerhalb des Web-Roots |
| HTTPS | Empfohlen; führen Sie den Einrichtungsassistenten über direktes HTTPS aus |

Die benötigten PHP-Erweiterungen sind `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` und `ctype`; `curl` und `bcmath` werden für externe APIs und den optionalen PDF-Export benötigt. Der Einrichtungsassistent prüft alle davon auf seiner zweiten Seite für Sie.

:::tip
Docker-Benutzer können die Einrichtung von PHP und Datenbank überspringen und stattdessen den mitgelieferten Stack starten. Siehe [Mitgelieferten Docker-Stack ausführen](#run-the-bundled-docker-stack).
:::

## Mitgelieferten Docker-Stack ausführen {/* #run-the-bundled-docker-stack */}
Das phpwcms-Quell-Repository enthält einen vollständigen lokalen Entwicklungs-Stack in `docker-compose.yml`. Es ist eine Entwicklungsumgebung: Setzen Sie sie nicht unverändert in der Produktion ein.

1. Klonen Sie das Repository und wechseln Sie in das Verzeichnis.
2. Starten Sie den Stack:

   ```bash
   docker compose up -d
   ```

3. Öffnen Sie den Einrichtungsassistenten unter `http://localhost:8080/setup/index.php`.
4. Geben Sie im Datenbank-Schritt den Host `db`, den Port `3306`, die Datenbank `phpwcms`, den Benutzer `phpwcms` und das Passwort `phpwcmspassword` ein.
5. Schließen Sie den Assistenten ab und melden Sie sich unter `http://localhost:8080/` an.

| Dienst | Port auf dem Host | Zweck |
| --- | --- | --- |
| `web` | `8080` | phpwcms auf Apache mit dem Repository als Bind-Mount unter `/var/www/html` |
| `nginx` | `8082` | Dieselbe Codebasis über nginx und PHP-FPM, um die mitgelieferten nginx-Regeln zu prüfen |
| `db` | `3307` | MariaDB 10.11 mit Standardzeichensatz `utf8mb4` |
| `phpmyadmin` | `8081` | Datenbank-Oberfläche; Host `db`, Port `3306` |
| `mailpit` | `8026` Web, `1026` SMTP | Fängt jede ausgehende E-Mail ab; der Stack leitet PHP `mail()` dorthin um |

Die benannten Volumes `db_data` und `phpwcms_storage` speichern die Datenbank und das private Speicherverzeichnis. Das Web-Verzeichnis ist Ihre Arbeitskopie, daher werden Änderungen am Quellcode sofort sichtbar. `docker compose down` stoppt den Stack und behält die Volumes; fügen Sie `-v` hinzu, um sie zu entfernen und mit einer sauberen Installation zu beginnen.

:::note
Die Docker-Images liefern PHP 8.5 mit den benötigten Erweiterungen, Imagick mit schreibgeschützter PDF/EPS/PS/XPS-Unterstützung, die Bild-Kommandozeilenwerkzeuge und Mail, das an Mailpit geleitet wird. Ausgehende E-Mails landen daher in der Mailpit-Weboberfläche unter `http://localhost:8026` statt im Internet.
:::

:::warning
Diese Werte (`rootpassword`, `phpwcmspassword`, Mailpit ohne Authentifizierung) sind Entwicklungs-Standardwerte. Verwenden Sie sie niemals auf einem aus dem Internet erreichbaren Server erneut.
:::

## Dateien herunterladen und hochladen {/* #download-and-upload-the-files */}
1. Laden Sie ein phpwcms-2.x-Release-Archiv von den [phpwcms-Releases](https://github.com/slackero/phpwcms/releases) herunter. Release-Archive enthalten das Composer-Vendor-Verzeichnis, daher ist kein Build-Schritt nötig.
2. Entpacken Sie das Archiv und laden Sie den vollständigen Verzeichnisbaum in Ihren Webspace hoch, entweder in das Dokumenten-Stammverzeichnis oder in ein Unterverzeichnis wie `www.example.com/phpwcms/`.
3. Behalten Sie die Verzeichnisnamen bei. Dateinamen unterscheiden auf Linux-Servern zwischen Groß- und Kleinschreibung.

Die Installation aus einem Git-Checkout statt aus einem Release-Archiv erfordert einen zusätzlichen Schritt. Führen Sie im Checkout-Verzeichnis `composer install --no-dev --optimize-autoloader` mit PHP 8.5 aus, bevor Sie den Assistenten ausführen.

Der Aufbau des Pakets ist unter [Verzeichnisstruktur](08-directory-structure.md) beschrieben.

## Webserver konfigurieren {/* #configure-the-web-server */}
phpwcms liefert fertige Server-Konfigurationsdateien im Paket-Stammverzeichnis mit:

| Server | Datei im Paket | Verwendung |
| --- | --- | --- |
| Apache | `_.htaccess` | In `.htaccess` umbenennen oder dorthin kopieren. Der Einrichtungsassistent erstellt `.htaccess` daraus, wenn keine existiert. |
| Nginx | `nginx.conf` | Die Regeln für Ihren Server-Block anpassen. |
| IIS | `web.config` | Als Site-Konfiguration verwenden. |

Rewrite-Regeln für sprechende URLs sind Teil dieser Dateien. Wenn Sie eine eigene `.htaccess` betreiben, behalten Sie die Verzeichnis-Ausnahmen für `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` und `picture/` bei. Ohne sie brechen umgeschriebene URLs Backend-Aktionen und Assets.

Die mitgelieferten Regeln blockieren außerdem den direkten Zugriff auf Konfigurationsdateien, `include/`-Interna, private Template-Verzeichnisse und die PHP-Ausführung in Upload-Ordnern. Entfernen Sie sie nicht. Lassen Sie die Regeln bestehen und passen Sie nur an, was Ihr Server benötigt.

## Verzeichnisberechtigungen setzen {/* #set-directory-permissions */}
Der PHP-Benutzer muss in diese Orte schreiben können. Eigentümerschaft durch den Webserver-Benutzer ist besser als weit offene Berechtigungen; `chmod 777` ist nicht nötig.

| Pfad | Zweck |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Öffentliche Frontend-Assets und generierte Vorschaubilder |
| `filearchive/` | Privater Dateispeicher, der über Downloads bereitgestellt wird |
| `upload/` | FTP-Upload-Bereich |
| `template/` und `template/template_lang/` | Site-Templates und Übersetzungen |
| `include/config/` | Der Assistent schreibt `conf.inc.php` und die Installations-Konfigurationsdateien |
| `include/` | Nur wenn das optionale PDF-Addon während der Einrichtung installiert wird |
| `setup/setup.conf.inc.php` | Arbeitszustandsdatei des Assistenten |
| Privates Speicherverzeichnis | Standard `../phpwcms-storage` neben dem Dokumenten-Stammverzeichnis; der Assistent erstellt es mit restriktiven Berechtigungen |

Der private Speicher liegt außerhalb des Dokumenten-Stammverzeichnisses, damit temporäre Dateien, Caches, Logs, Backups und hochgeladene Formulardateien niemals direkt ausgeliefert werden. Wenn das übergeordnete Verzeichnis Ihres Dokumenten-Stammverzeichnisses nicht beschreibbar ist, geben Sie im Schritt für Pfade des Assistenten einen absoluten Pfad für den privaten Speicher ein.

## Einrichtungsassistenten ausführen {/* #run-the-setup-wizard */}
1. Öffnen Sie `https://<your-site>/setup/index.php` in einem Browser.
2. Wenn `/setup/` auf das Site-Stammverzeichnis umleitet, hat die mitgelieferte `setup/index.html` Vorrang vor `setup/index.php` in der Verzeichnisindex-Reihenfolge des Servers; öffnen Sie stattdessen den vollständigen Pfad `setup/index.php`.
3. Folgen Sie den acht Seiten des Assistenten. Jeder Schritt ist mit Screenshots in der [Schritt-für-Schritt-Anleitung für den Einrichtungsassistenten](06-install-wizard.md) dokumentiert.
4. Halten Sie die Datenbank-Zugangsdaten und das Administrator-Passwort bereit. Der Assistent erstellt die Datenbank, wenn sie nicht existiert, und legt die ersten Tabellen an.

![Der phpwcms-Einrichtungsassistent beginnt mit dem Lizenzschritt](/img/manual/install/01-license.webp)

## Nach der Installation {/* #after-installation */}
1. Löschen Sie das gesamte Verzeichnis `setup` vom Server oder blockieren Sie den Zugriff darauf auf Webserver-Ebene. Die letzte Seite des Assistenten erinnert Sie daran.
2. Stellen Sie sicher, dass `include/config/conf.inc.php` nicht aus dem Browser lesbar ist. Die mitgelieferten Server-Regeln blockieren dies; öffnen Sie die URL einmal zur Kontrolle.
3. Öffnen Sie `https://<your-site>/login.php` und melden Sie sich mit dem von Ihnen erstellten Administratorkonto an.
4. Führen Sie **System → Sicherheitsprüfung** aus und beheben Sie alle dort angebotenen sicheren Funde.
5. Fahren Sie fort mit [Am Backend anmelden](02-login.md) und der [Backend-Tour](03-backend-tour.md).

:::warning
Lassen Sie niemals ein erreichbares `setup`-Verzeichnis auf einem öffentlichen Server. Ein Besucher könnte den Installer erneut gegen eine laufende Installation ausführen.
:::

## Was Sie gelernt haben {/* #what-you-learned */}
- Welche Umgebung eine phpwcms-2.x-Installation benötigt.
- Welche Dateien und Verzeichnisse beschreibbar sein müssen und welche Teile des Pakets unverändert bleiben.
- Wo das private Speicherverzeichnis liegt und warum es außerhalb des Web-Roots ist.
- Wie Sie den Einrichtungsassistenten starten und was Sie danach aufräumen müssen.

## Nächste Schritte {/* #next-steps */}
- [Schritt-für-Schritt-Anleitung für den Einrichtungsassistenten](06-install-wizard.md) — jede Assistenten-Seite mit Screenshots und Felderklärungen.
- [Konfiguration und Umgebung](07-configuration.md) — was der Assistent schreibt und wo Einstellungen liegen.
- [Updates](../administrator/updates/01-updates.md) — halten Sie die Installation aktuell.
