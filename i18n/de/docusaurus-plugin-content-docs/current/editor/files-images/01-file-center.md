---
title: Dateizentrum
description: Durchsuchen, organisieren und verwalten Sie Ihre hochgeladenen Dateien im Dateizentrum des Backends.
sidebar_position: 1
---

# Dateizentrum

Das Dateizentrum enthält alle Dateien und Ordner, die Ihre Website hochlädt. Öffnen Sie **Dateiverwaltung** im Hauptmenü und wählen Sie **Dateiübersicht**, um mit Ihren privaten Dateien, der öffentlichen Dateiliste, der Dateisuche und dem Papierkorb zu arbeiten.

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind im Backend angemeldet und haben Zugriff auf **Dateiverwaltung** im Hauptmenü. Siehe [Am Backend anmelden](../../getting-started/02-login.md).

![Dateizentrum mit den Tabs Private files, Public files, Search und Trash can](/img/manual/de/file-center/01-file-center.webp)

## Tabs {/* #tabs */}
| Tab | Zweck |
| --- | --- |
| Private files | Ihr eigener Ordnerbaum und Ihre Dateien. Ein Benutzer mit vollen Admin-Rechten sieht die Dateien aller Benutzer. |
| Public files | Schreibgeschützte Liste der als öffentlich markierten Dateien. Die Dateien sind nach Benutzer gruppiert. |
| Search | Durchsucht Dateinamen, **Zusätzlich**-Informationen, **Beschreibung** und vordefinierte **Schlüsselwörter**. Wählen Sie **UND** oder **Oder**, wählen Sie **Alle Dateien**, **Eigene** oder **Öffentlich**, geben Sie Ihren Begriff in **Suche** ein und klicken Sie auf **Suchen**. |
| Trash can | Dateien, die Sie in den Papierkorb verschoben haben. Stellen Sie eine Datei mit **Wiederherstellen (aus Papierkorb herausnehmen)** wieder her oder löschen Sie sie mit **Endgültig löschen**. |

Die Symbolleiste rechts neben der Tab-Leiste gehört zum jeweils geöffneten Tab. In **Eigene** bietet sie eine Schaltfläche zum Hochladen einer Datei in das Wurzelverzeichnis und eine Schaltfläche zum Erstellen eines neuen Ordners im Wurzelverzeichnis. Beide Tabs bieten **Alle Verzeichnisse öffnen** und **Alle Verzeichnisse schliessen**, einen Schalter für Miniaturansichten und den Dateihilfe-Dialog, der jedes Symbol erklärt.

## Ordner- und Dateizeilen {/* #folder-and-file-rows */}
- Eine Ordnerzeile beginnt mit einem Ordnersymbol. Klicken Sie auf das kleine Dreieck oder den Ordner, um den Ordner zu öffnen oder zu schließen.
- Eine Dateizeile zeigt den Dateinamen und eine Miniaturansicht, wenn Miniaturansichten in der Liste aktiviert sind.
- Klicken Sie auf die Stift-Schaltfläche bei einer Datei, um ihre Metadaten mit **Datei-Info bearbeiten** zu öffnen. Bei einem Ordner öffnet dieselbe Schaltfläche **Verzeichnis bearbeiten** für Ordnername und Beschreibung.
- Klicken Sie auf das Augensymbol, um eine Zeile zwischen aktiv und inaktiv umzuschalten.
- Klicken Sie auf das Schlosssymbol, um eine Zeile zwischen öffentlich und privat umzuschalten.
- Das Aktionsmenü einer Datei bietet **Ausschneiden**, **Datei herunterladen** und **In Papierkorb legen**. Eine verwendete Datei kann nicht in den Papierkorb verschoben werden.
- Das Aktionsmenü eines Ordners bietet das Hochladen einer Datei in den Ordner, das Erstellen eines Unterordners und **Verzeichnis löschen**, wenn der Ordner leer ist.

## Nutzungspunkt {/* #usage-dot */}
Jede Dateizeile zeigt einen farbigen Punkt, der angibt, ob die Datei verwendet wird:

| Punkt | Bedeutung |
| --- | --- |
| Rot | Ein Content Part oder ein Modul verwendet die Datei derzeit. Sie können sie nicht löschen. |
| Gelb | Die Datei wurde vor weniger als 24 Stunden hochgeladen und wird noch nicht verwendet. |
| Grün | Die Datei wird nicht verwendet und ist älter als 24 Stunden. |
| Schwarz | Die Datei wurde früher verwendet, aber nicht mehr referenziert. |

## Ausschneiden und einfügen {/* #cut-and-paste */}
1. Öffnen Sie das Aktionsmenü einer Datei und wählen Sie **Ausschneiden**, um die Datei in die Zwischenablage zu legen.
2. Suchen Sie die Zeile des Zielordners. In ihrem Aktionsmenü ersetzt **Einfügen** den Eintrag **Neues Verzeichnis erstellen**.
3. Klicken Sie auf **Einfügen**, um die Datei in den Ordner zu verschieben.
4. Um die Datei zurück in die Basis-Ebene zu verschieben, klicken Sie auf die Symbolleisten-Schaltfläche **Datei aus Zwischenablage in das Wurzelverzeichnis verschieben**. Sie ersetzt die Schaltfläche für den neuen Ordner in der Symbolleiste, solange sich eine Datei in der Zwischenablage befindet.

## Papierkorb {/* #trash-can */}
Dateien im Papierkorb bleiben auf dem Server, bis ein Benutzer mit Löschberechtigung für Dateien die endgültige Bereinigung ausführt. Öffnen Sie **Papierkorb**, um eine Datei mit **Wiederherstellen (aus Papierkorb herausnehmen)** wiederherzustellen oder sie mit **Endgültig löschen** zu entfernen. **Alle Dateien im Papierkorb löschen** entfernt jede Datei in der Papierkorb-Liste, und **Eigene Dateien zeigen** kehrt zum Tab für private Dateien zurück.

:::note
Nur der Eigentümer einer Datei oder ein Benutzer mit vollen Admin-Rechten kann die Datei in den Papierkorb verschieben.
:::

:::note
Ein Ordner kann nicht gelöscht werden, solange er Dateien oder Unterordner enthält.
:::

:::note
Dateien, die durch einen neuen Upload mit demselben Namen ersetzt werden, bleiben als ersetzte Dateien erhalten und werden durch dieselbe endgültige Bereinigung entfernt.
:::

## Nächste Schritte {/* #next-steps */}
- Eine einzelne Datei hochladen: [Dateien hochladen](02-upload-files.md).
- Viele Dateien gleichzeitig hochladen: [Mehrere Dateien hochladen](03-multiple-upload.md).
- Bilder in einem Artikel verwenden: [Bilder](../content-parts/09-images.md).
