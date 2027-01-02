---
title: Whitelabel
description: Aktivieren Sie eine signierte Whitelabel-Lizenz und versehen Sie das phpwcms-Backend mit Ihrer eigenen Marke.
sidebar_position: 1
---

# Whitelabel

Der Whitelabel-Modus ersetzt den Namen und die Identität von phpwcms im Backend durch Ihre eigene Marke. Er erfordert einen gültigen, signierten Lizenzschlüssel. Ohne gültigen Schlüssel behält die Installation das standardmäßige phpwcms-Branding.

![Die Einstellungsgruppe White Label Branding auf der Seite Configuration](/img/manual/de/whitelabel/01-whitelabel.webp)

## Voraussetzungen {/* #requirements */}
- Ein Whitelabel-Lizenzschlüssel, der für Ihre Installation ausgestellt wurde.
- Eine gültige Signatur auf dem Schlüssel. phpwcms prüft die Signatur, bevor es den Whitelabel-Modus aktiviert.
- Die PHP-Erweiterung `sodium`. Sie ist für phpwcms selbst optional, aber Whitelabel wird ohne sie niemals aktiviert.
- Ein Hostname, der dem Domänenmuster im Lizenzschlüssel entspricht.

Der Lizenzschlüssel enthält den Namen des Lizenznehmers, das Domänenmuster, den Markennamen und ein optionales Ablaufdatum. Ein abgelaufener Schlüssel deaktiviert den Whitelabel-Modus. Das Domänenmuster akzeptiert jeden Host, eine exakte Domain oder eine Wildcard-Domain.

## Lizenz aktivieren {/* #activate-a-license */}
1. Öffnen Sie **System → Konfiguration**.
2. Klappen Sie **White-Label-Branding** auf.
3. Geben Sie den Lizenzschlüssel in `whitelabel_key` ein.
4. Klicken Sie auf **Werte speichern**.

Die Seite speichert den Schlüssel, prüft ihn und zeigt eine Warnung an, wenn der Schlüssel für diese Installation nicht gültig ist. Der Schlüssel wird als Geheimnis gespeichert. Lassen Sie das Feld leer, um den aktuellen Schlüssel zu behalten.

Um einen gespeicherten Schlüssel zu entfernen, wählen Sie **Lizenz entfernen**, bestätigen Sie den Dialog und klicken Sie auf **Werte speichern**.

Der Einrichtungsassistent validiert einen eingefügten Schlüssel vor der Installation und zeigt Lizenznehmer, Domain und Ablaufdatum an.

## Brand-Einstellungen {/* #brand-settings */}
Brand-Felder erscheinen in der Gruppe **White-Label-Branding**, sobald eine gültige Lizenz aktiv ist. Konfigurationswerte haben Vorrang vor Werten aus dem Lizenzinhalt, wenn beide gesetzt sind.

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `whitelabel_key` | leer | Signierter Lizenzschlüssel. Leer oder ungültig bedeutet standardmäßiges phpwcms-Branding. |
| `brand_name` | leer | Produktname, der phpwcms in der Backend-Oberfläche, in Seitentiteln, Bezeichnungen und Meldungen ersetzt. |
| `brand_logo_light` | leer | Logo-URL oder -Pfad für das helle Theme in der Backend-Kopfzeile und auf der Anmeldeseite. |
| `brand_logo_dark` | leer | Logo für das dunkle Theme. Fällt auf `brand_logo_light` zurück. |
| `brand_logo_email` | leer | E-Mail-Logo als URL oder eingebettetes Rasterbild. PNG, JPG, WebP und GIF werden akzeptiert. |
| `brand_custom_css` | leer | Stylesheet-URL oder -Pfad, der im Backend als Link eingebunden wird. |
| `brand_support_url` | leer | URL für Support oder Dokumentation. |
| `brand_url` | leer | URL der Produktwebsite, die im Footer verwendet wird. |
| `brand_copyright` | leer | Copyright-Text im Footer. |

## Was der Whitelabel-Modus ändert {/* #what-whitelabel-mode-changes */}
- Sprachtexte und Oberflächentexte im Backend, die den Namen phpwcms enthalten, verwenden Ihren Markennamen.
- Der Backend-Footer, der Footer der Anmeldeseite und der Dialog Info zeigen Ihren Markennamen, Ihr Logo, Ihre URL und Ihr Copyright.
- Versionshinweise im Panel System Update verwenden den Markennamen.
- Das Generator-Meta-Tag und die phpwcms-Antwort-Header werden entfernt.

:::note
- Das Tabellenpräfix der Datenbank ist unabhängig von der Whitelabel-Lizenz. Ein Lizenzschlüssel ändert niemals das Tabellenpräfix.
- Eine veraltete Einstellung für das Brand-Tabellenpräfix in einem alten Lizenzschlüssel wird ignoriert. Das Tabellenpräfix kommt ausschließlich aus der Konfiguration.
:::

:::warning
Bewahren Sie den Lizenzschlüssel an einem sicheren Ort auf. Die Seite zeigt den Schlüssel nach dem Speichern als leeres Passwortfeld an.
:::

:::tip
Wenn der Whitelabel-Modus nicht aktiviert wird, prüfen Sie die Erweiterung `sodium` und bestätigen Sie, dass der Hostname der Website dem Domänenmuster der Lizenz entspricht.
:::

## Siehe auch {/* #see-also */}
- [Admin-Panel](../admin-panel/01-admin-panel.md)
- [Updates](../updates/01-updates.md)
- [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md)
