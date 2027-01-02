---
title: Dateikategorien
description: Definieren Sie Schlüsselwortkategorien und auswählbare Schlüssel für Dateien im Menü Admin und weisen Sie sie beim Hochladen oder Übernehmen von Dateien zu.
sidebar_position: 1
---

# Dateikategorien

**Einstellungen → Dateikategorien** definiert die Schlüsselwortkategorien und Schlüssel, die im Datei-Uploadformular, im Formular zum Bearbeiten von Dateien und im Formular für die FTP-Übernahme als Auswahlfelder **Schlüsselwörter** erscheinen. Jede Kategorie enthält beliebig viele Schlüssel; Redakteure wählen pro Kategorie einen Schlüssel für eine Datei.

![Die Seite File categories mit Kategoriebaum und einem Kategorieformular](/img/manual/de/file-categories/01-file-categories.webp)

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind mit einem Konto angemeldet, das die Berechtigung **Dateikategorien** besitzt. Siehe [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md).
- Sie arbeiten nicht mit **Tag/Schlagwort**. Freie Tags werden pro Datei eingegeben und teilen sich ihren Pool mit Artikel-Schlüsselwörtern. Siehe [Dateien hochladen](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Kategorie erstellen {/* #create-a-category */}
1. Öffnen Sie **Einstellungen → Dateikategorien**.
2. Klicken Sie auf **Neue Dateikategorie erstellen**.
3. Füllen Sie die Felder aus:

   | Feld | Zweck |
   | --- | --- |
   | Category name | Name, der in Dateiformularen als Bezeichnung der Auswahl **Schlüsselwörter** angezeigt wird. Erforderlich |
   | Sorting | Sortierwert der Kategorie in der Liste |
   | Active | Inaktive Kategorien und Schlüssel werden nicht zur Auswahl angeboten |
   | Needed | Macht die Kategorie erforderlich: Ein Dateiformular weist das Speichern ab, bis ein Schlüssel dieser Kategorie ausgewählt ist |

4. Klicken Sie auf **Aktualisieren** oder **Erstellen**.

## Schlüssel zu einer Kategorie hinzufügen {/* #add-a-key-to-a-category */}
1. Klicken Sie in der Kategorieübersicht auf die Schlüssel-Schaltfläche in der Kategoriezeile. Die Schaltflächen zeigen einen Tooltip mit der Aktion an.
2. Wählen Sie **Dateikategorie**, wenn sich das Schlüsselformular für einen neuen Schlüssel öffnet.
3. Geben Sie den **Dateischlüssel** und einen optionalen **Sortierung**-Wert ein.
4. Lassen Sie **Aktiv** eingeschaltet, um den Schlüssel zur Auswahl anzubieten.
5. Klicken Sie auf **Aktualisieren** oder **Erstellen**.

Schlüssel erscheinen eingerückt unter ihrer Kategorie mit einer Sortierkennzeichnung. Verwenden Sie die Augenschaltfläche, um den aktiven Zustand einer Kategorie oder eines Schlüssels umzuschalten, und die Papierkorb-Schaltfläche, um eine oder einen nach einer Bestätigung zu löschen.

## Aktionen im Kategoriebaum {/* #category-tree-actions */}
| Aktion | Wirkung |
| --- | --- |
| Expand triangle | Zeigt die Schlüssel einer Kategorie an oder blendet sie aus |
| Key button | Fügt einen Schlüssel zu dieser Kategorie hinzu |
| Pencil button | Bearbeitet Kategoriename, Sortierwert und Schalter |
| Eye button | Schaltet den aktiven Zustand um |
| Trash button | Löscht die Kategorie |
| **Neue Dateikategorie erstellen** | Öffnet das leere Kategorieformular |

:::note
Das Löschen einer Kategorie oder eines Schlüssels entfernt sie aus den Auswahllisten. Dateien, die den Schlüssel bereits speichern, behalten ihren gespeicherten Wert.
:::

:::warning
Ein Dateiformular mit einer Kategorie, die als **Benötigt** markiert ist, weist Upload oder Speichern ab, wenn kein Schlüssel dieser Kategorie ausgewählt ist. Halten Sie die Kategorie mit mindestens einem aktiven Schlüssel aktiv oder schalten Sie **Benötigt** aus, bevor Redakteure Dateien hochladen.
:::

## Wo Schlüsselwörter erscheinen {/* #where-keywords-appear */}
Die Kategorien und Schlüssel, die Sie hier definieren, erscheinen in diesen Formularen:

- **Datei hochladen** und **Datei-Info bearbeiten** im Dateizentrum (Zeile `Keywords`, eine Auswahl pro aktiver Kategorie). Siehe [Dateien hochladen](../../editor/files-images/02-upload-files.md).
- **FTP Übernahme** unter **Dateiverwaltung → Mehrfach-Dateiupload**, wo die Zeile **Schlüsselwörter** dieselben Kategorien für jede markierte Datei anbietet. Siehe [Mehrfach-Upload von Dateien](../../editor/files-images/03-multiple-upload.md).

Redakteure wählen pro Kategorie einen Schlüssel. Der Kategoriename beschriftet die Auswahl und die Schlüsselnamen erscheinen als Optionsbezeichnungen; wählen Sie daher selbsterklärende Schlüsselnamen.

## Siehe auch {/* #see-also */}
- [Dateien hochladen](../../editor/files-images/02-upload-files.md)
- [Mehrfach-Upload von Dateien](../../editor/files-images/03-multiple-upload.md)
- [Dateizentrum](../../editor/files-images/01-file-center.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
