---
title: Admin-Panel
description: Verwenden Sie die Menüs Admin und System, um Benutzer, Konfiguration und Wartungsaufgaben im phpwcms-Backend zu verwalten.
sidebar_position: 1
---

# Admin-Panel

Das Admin-Panel ist der Verwaltungsbereich des phpwcms-Backends. Es ist in Menüs gegliedert. Das Menü **Einstellungen** enthält die Seiten für Benutzer- und Inhaltsverwaltung. Das Menü **Design** enthält die Seiten für Seitenlayout und Templates. Das Menü **System** enthält Wartungsaktionen und den Konfigurationseditor.

Ein Menüeintrag erscheint nur, wenn Ihr Konto über die passende Berechtigung verfügt. Das Menü **System** ist nur für Super-Admins sichtbar.

![Die Seite Configuration unter System mit Einstellungsgruppen und fehlenden Parametern](/img/manual/de/admin-panel/01-configuration.webp)

## Admin-Menü {/* #admin-menu */}
| Eintrag | Zweck |
| --- | --- |
| Email Templates | Bearbeiten Sie Betreffzeilen, Texte und Platzhalter transaktionaler E-Mails. |
| User administration | Erstellen, bearbeiten, aktivieren und entfernen Sie Backend- und Frontend-Benutzerkonten. |
| User groups | Verwalten Sie Gruppen und deren Mitglieder oder Berechtigungen. |
| Pictures Alias | Erzeugen Sie Dateialiasse für Bilder. |
| File categories | Verwalten Sie Dateikategorien und Kategorieschlüssel. |
| Alias | Erstellen Sie Struktur- und Artikelaliasse neu. |
| Link & Redirect | Verwalten Sie Link- und Weiterleitungseinträge sowie 404-Weiterleitungen. |

Das Menü **Design** bietet **Seitenlayout**, **Vorlagen**, **Template-Übersetzungen** und **Custom Content Parts**.

## System-Menü {/* #system-menu */}
Das Menü **System** enthält diese Einträge:

| Eintrag | Aktion |
| --- | --- |
| Flush image cache | Löscht jede erzeugte Bildgröße im Bild-Cache. Die Quellbilder bleiben unberührt. |
| Remove delete files | Verschiebt als gelöscht markierte Dateien in den Löschordner oder löscht sie, je nach Ihrer Speichereinstellung. |
| System Update | Prüft auf eine neue Version und führt das Update aus. Siehe [Updates](../updates/01-updates.md). |
| Security Check | Durchsucht Speicherverzeichnisse, Sperrdateien und Serverregeln und listet Befunde als OK, Warning oder Problem auf. |
| Configuration | Vergleicht die Konfiguration mit dem mitgelieferten Standard und bearbeitet Werte. |
| phpinfo() | Zeigt PHP-Version, geladene Erweiterungen und Umgebungswerte schreibgeschützt an. |

Verwenden Sie **Sichere Befunde beheben** auf der Seite Security Check, um fehlende private Verzeichnisse und Sperrdateien zu erstellen. Die Aktion löscht oder verschiebt niemals Benutzerdaten.

## Konfiguration {/* #configuration */}
**System → Konfiguration** zeigt die aktuelle Konfiguration neben dem mitgelieferten Standard. Die Seite meldet Änderungen vor dem Schreiben, prüft die Syntax und bewahrt von jedem Schreibvorgang eine Sicherung auf.

### Wert bearbeiten {/* #edit-a-value */}
1. Öffnen Sie **System → Konfiguration**.
2. Klappen Sie die Einstellungsgruppe auf, die den Wert enthält.
3. Ändern Sie das Feld oder schalten Sie den Schalter um.
4. Klicken Sie auf **Werte speichern**.

Die Seite weist das Speichern ab, wenn die Konfiguration seit dem Öffnen von jemand anderem geändert wurde. Laden Sie die Seite neu, prüfen Sie den Vergleich erneut und senden Sie noch einmal ab.

### Einstellungsvergleich {/* #settings-comparison */}
| Abschnitt | Aktion |
| --- | --- |
| Missing parameters | Listet Einstellungen, die in der Standardkonfiguration vorhanden sind, aber nicht in Ihrer. Klicken Sie auf **Zu conf.inc.php hinzufügen**, um sie einzufügen. |
| No longer in the default file | Listet Einstellungen, die nur in Ihrer Konfiguration vorhanden sind. Wählen Sie Einträge aus und klicken Sie auf **Ausgewählte entfernen**. |
| Values | Zeigt alle bearbeitbaren Einstellungen in aufklappbaren Gruppen. Klicken Sie auf **Werte speichern**, um Änderungen zu schreiben. |

### Einstellungsgruppen {/* #setting-groups */}
| Gruppe | Typische Einstellungen |
| --- | --- |
| Database | Datenbankverbindungswerte. Vor Bearbeitung geschützt. |
| Site | Website-Name, Domain und Schalter auf Website-Ebene. |
| Paths | Document Root, Dateispeicher, Template-Verzeichnis und Speicherpfad. |
| Content | Standardwerte für Inhalte und Schalter für die Inhaltsverarbeitung. |
| URLs & aliases | URL-Rewriting, Alias-Regeln und Weiterleitungen. Siehe [SEO-Einstellungen](../seo-settings/01-seo-settings.md). |
| Language & charset | Frontend-Sprache und Zeichensatz. |
| Images & media | Grafik-Engine, Qualität, WebP, Lazy Loading und Multimedia-Erweiterungen. Siehe [Bildverarbeitung](../image-processing/01-image-processing.md). |
| Editor | WYSIWYG-Editor und Editoroptionen. |
| Cache | Cache-Timeout und Legacy-Cache-Schalter. Siehe [Cache und Leistung](../cache-performance/01-cache-performance.md). |
| Security & sessions | Sitzungs- und Sicherheitsoptionen. |
| Content defaults | Standard-Templates und Inhaltseinstellungen. |
| Output & rendering | Ausgabemodus und Rendering-Schalter. |
| Backend | Anzeige- und Sprachoptionen des Backends. |
| Email | Mail-Transport und Mail-Adressen. |
| Backend dashboard support/contact | Support- und Kontaktdaten für das Backend-Dashboard. |
| Other settings | Übrige Einstellungen auf oberster Ebene. |
| White Label Branding | Lizenzschlüssel und Brand-Einstellungen. Siehe [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Datenbankeinstellungen, Admin-Anmeldung und geschützte Schlüssel können auf dieser Seite nicht bearbeitet, umgeschaltet oder entfernt werden.
- Ein fehlendes oder nicht beschreibbares Sicherungsverzeichnis verhindert das Speichern. Prüfen Sie die Meldung oberhalb der Seite.
:::

:::note
- Geheime Felder sind leer, wenn die Seite geladen wird. Lassen Sie ein geheimes Feld leer, um den gespeicherten Wert zu behalten.
- Wählen Sie **Lizenz entfernen** und speichern Sie, um den gespeicherten Whitelabel-Lizenzschlüssel zu löschen.
- Der Abschnitt **Test-E-Mail senden** sendet eine Testnachricht über die gespeicherten Mail-Einstellungen. Zwischen Testsendungen gilt eine kurze Wartezeit.
- **Bildcache leeren** und **Dateien final löschen** fragen vor der Ausführung nach einer Bestätigung.
:::

:::tip
Nachdem Sie Bildeinstellungen geändert haben, leeren Sie den Bild-Cache, damit erzeugte Bilder mit den neuen Werten neu erstellt werden.
:::

## Siehe auch {/* #see-also */}
- [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md)
- [Updates](../updates/01-updates.md)
- [Cache und Leistung](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
