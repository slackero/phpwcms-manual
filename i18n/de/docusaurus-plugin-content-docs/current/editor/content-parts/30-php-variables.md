---
title: "PHP-Variablen"
description: "Legen Sie benutzerdefinierte Werte für einen Artikel fest, die Website-Skripte und Replacement Tags lesen können."
sidebar_position: 30
---

# PHP-Variablen

Verwenden Sie den Content Part **PHP Variablen**, um benutzerdefinierte Werte für die Seite zu speichern. Er zeigt nichts auf der Seite an; Website-Skripte und Replacement Tags lesen die Werte, sodass Sie Optionen für jeden Artikel festlegen können, ohne Code zu ändern.

![PHP-Variablen-Block im Artikelersteller](/img/manual/de/php-variables/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Variables | Benutzerdefinierte Werte im Format `key = value`, ein Paar pro Zeile. Setzen Sie Textwerte in Anführungszeichen. Zahlen und `true`- oder `false`-Werte werden akzeptiert. |

Beispiel:

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Werte schreiben {/* #writing-values */}
- Setzen Sie jedes `key = value`-Paar in eine eigene Zeile.
- Setzen Sie Textwerte in doppelte Anführungszeichen, besonders Text mit Leerzeichen oder Satzzeichen.
- Schreiben Sie Zahlen ohne Anführungszeichen und Schalter als `true` oder `false`.
- Lassen Sie einen Schlüssel weg, wenn der Artikel keinen Wert dafür liefern soll.

## Hinweise {/* #notes */}
:::note
Der Content Part hat keine Frontend-Ausgabe. Er führt seine Werte in das globale Array benutzerdefinierter Werte für die aktuelle Seite zusammen.
:::

:::note
Ein leeres Feld fügt keine Werte hinzu.
:::

:::note
Schlüsselnamen hängen vom Website-Setup ab.
:::

:::note
Verwenden Sie Schlüsselnamen aus anderen Artikeln wieder, die mit demselben Website-Skript arbeiten.
:::

:::note
Der Content Part selbst fügt keinen sichtbaren Titel und keinen Inhalt hinzu. Die allgemeinen Einstellungen **Space before** und **Space after** gelten weiterhin.
:::

:::note
Wenn Sie den Content Part entfernen, werden die Werte für die Seite nicht mehr bereitgestellt.
:::

:::note
Die Werte können von Website-Skripten und Replacement Tags gelesen werden. Änderungen am Skriptverhalten erfolgen außerhalb des Artikelerstellers.
:::

:::tip
Fragen Sie den Website-Integrator, welche Schlüssel verfügbar sind.
:::

:::warning
Wenn zwei Content Parts auf derselben Seite denselben Schlüssel verwenden, gewinnt der Content Part, der später auf der Seite erscheint.
:::

:::warning
Werte stehen für die gesamte Seite zur Verfügung, nicht nur für den Artikel, in dem dieser Content Part erscheint.
:::

## Siehe auch {/* #see-also */}
- [Replacement Tags](../../integrator/replacement-tags/01-overview.md)
- [Frontend-Skripte](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Content-Part-Alias](29-contentpart-alias.md)
