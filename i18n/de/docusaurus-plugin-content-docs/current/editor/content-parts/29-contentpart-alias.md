---
title: "Content-Part-Alias"
description: "Zeigen Sie einen anderen Content Part auf dieser Seite an, ohne dessen Inhalt zu duplizieren."
sidebar_position: 29
---

# Content-Part-Alias

Verwenden Sie den Content Part **Contentpart-Alias**, um einen vorhandenen Content Part in einem anderen Artikel anzuzeigen. Er verwendet denselben Inhalt, sodass Änderungen am ursprünglichen Content Part überall erscheinen, wo der Alias verwendet wird.

![Content-Part-Alias-Einstellungen im Artikelersteller](/img/manual/de/contentpart-alias/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Alias ID | Nummer des anzuzeigenden Content Parts. Geben Sie die Nummer ein oder verwenden Sie die Sitemap-Schaltfläche, um den Content Part auszuwählen. |
| Display (block) setting of contentpart alias | Aktiviert: Der ursprüngliche Content Part behält seinen eigenen Anzeigebereich. Deaktiviert: Der Anzeigebereich dieses Alias-Content-Parts gilt. |
| Spaces of contentpart alias | Aktiviert: Der ursprüngliche Content Part behält seine eigenen Abstände. Deaktiviert: Die Abstände dieses Alias-Content-Parts gelten. |
| Titles of contentpart alias | Aktiviert: Der ursprüngliche Content Part behält seinen eigenen Titel und Untertitel. Deaktiviert: Titel und Untertitel dieses Alias-Content-Parts gelten. |
| Top link setting of contentpart alias | Aktiviert: Der ursprüngliche Content Part behält seine eigene Top-Link-Einstellung. Deaktiviert: Die Top-Link-Einstellung dieses Alias-Content-Parts gilt. |
| Visibility of contentpart alias | Aktiviert: Der ursprüngliche Content Part muss sichtbar sein. Wenn er verborgen ist, zeigt dieser Alias-Content-Part nichts an. |

### Übernahme-Kontrollkästchen {/* #take-over-checkboxes */}
Jedes Übernahme-Kontrollkästchen folgt derselben Regel:

- Aktiviert: Der ursprüngliche Content Part behält seinen eigenen Wert.
- Deaktiviert: Der Wert dieses Alias-Content-Parts gilt.

Für **Sichtbarkeit des Contentpart-Alias** fügt die Aktivierung eine Prüfung hinzu: Der ursprüngliche Content Part muss sichtbar sein, sonst zeigt der Alias nichts an.

## Hinweise {/* #notes */}
:::note
Der Alias-Content-Part erzeugt keinen eigenen Inhalt. Bearbeiten Sie den ursprünglichen Content Part, um seinen Text oder seine Einstellungen zu ändern.
:::

:::note
Wenn der Alias ein gültiges Ziel hat, öffnet eine Bearbeiten-Schaltfläche neben **Alias ID** den ursprünglichen Content Part.
:::

:::note
Der Typ des ursprünglichen Content Parts wird neben der Bearbeiten-Schaltfläche angezeigt.
:::

:::note
Der Alias verwendet Layout und Einstellungen des ursprünglichen Content Parts, außer bei deaktivierten Übernahmewerten.
:::

:::note
Die Alias ID wählt einen Content Part aus, nicht einen ganzen Artikel. Verwenden Sie Teaser/Link-Artikel, um einen Artikel anzuzeigen.
:::

:::note
Das Löschen oder Ändern eines Alias ändert den ursprünglichen Content Part nicht.
:::

:::warning
Ein fehlendes, gelöschtes oder im Papierkorb liegendes Ziel zeigt nichts an. Eine gespeicherte ID, die nicht mehr existiert, wird beim Speichern des Alias geleert.
:::

:::warning
Richten Sie einen Alias nicht auf einen anderen Alias. Eine Kette von Aliasen zeigt keinen Inhalt.
:::

:::warning
Wenn der ursprüngliche Content Part ein Modul-Content-Part ist und das Modul nicht installiert ist, zeigt das Formular eine Warnung.
:::

## Siehe auch {/* #see-also */}
- [Teaser/Link-Artikel](17-teaser-link-article.md)
- [Einen Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)
- [Content Parts](index.md)
