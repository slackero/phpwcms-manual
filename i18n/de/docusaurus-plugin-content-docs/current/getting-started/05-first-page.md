---
title: "Erste Seite erstellen"
description: "Erstellen Sie Schritt für Schritt eine Strukturebene, einen Artikel und Inhalte, sehen Sie sich die Seite in der Vorschau an und veröffentlichen Sie sie."
sidebar_position: 5
---

# Erste Seite erstellen

Dieses Tutorial führt Sie am kleinen Beispiel durch den vollständigen Redakteurs-Workflow: Sie fügen der Website einen neuen Bereich hinzu, schreiben einen Artikel, veröffentlichen ihn und prüfen das Ergebnis im Frontend.

## Was Sie tun werden {/* #what-you-will-do */}
- Erstellen Sie eine Strukturebene namens **Newsverwaltung**.
- Erstellen Sie einen Artikel darin.
- Fügen Sie einen Content Part mit Text hinzu.
- Sehen Sie sich die Seite in der Vorschau an und veröffentlichen Sie sie.

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind mit einem Benutzerkonto, das Artikel bearbeiten darf, am Backend angemeldet. Siehe [Am Backend anmelden](02-login.md).
- Das Konto verfügt über die Berechtigungen für Artikel und Strukturebenen.

## 1. Strukturebene erstellen {/* #1-create-a-structure-level */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klicken Sie in der Zeile **Home** auf **Aktionen** und wählen Sie **Strukturebene einsetzen**.
3. Tragen Sie in **Seitenebene Name** den Wert `News` ein.
4. Klicken Sie auf **Sichern**.

Die neue Strukturebene erscheint im Strukturbaum unterhalb der Startseite.

![Strukturbaum mit der neuen Strukturebene News unter Home](/img/manual/de/structure-tree/01-structure-tree.webp)

## 2. Artikel erstellen {/* #2-create-an-article */}
1. Klicken Sie in der Zeile **Newsverwaltung** auf **Aktionen** und wählen Sie **Neuen Artikel erstellen**.
2. Das Formular **Artikel Basisinformation** öffnet sich auf dem Tab **Inhalt**.
3. Tragen Sie in **Artikeltitel** den Wert `Welcome to our news` ein.
4. Optional: Tragen Sie **Untertitel** und **Artikelalias** ein.
5. Klicken Sie auf **Erstellen**, um den Artikel zu speichern und im Formular zu bleiben.

![Neues Artikelformular auf dem Tab Content mit vorausgewählter Strukturebene News](/img/manual/de/create-article/01-article-basis.webp)

## 3. Inhalte hinzufügen {/* #3-add-content */}
1. Schließen Sie das Artikelformular mit **Sichern** und öffnen Sie den Artikel im **Artikelübersicht** erneut über die Stift-Schaltfläche in seiner Zeile.
2. Wählen Sie bei **Neuen Inhaltsabschnitt hinzufügen** einen Content-Typ aus der Drop-down-Liste, zum Beispiel **Einfacher Text** oder **Text mit Bild**, und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
3. Geben Sie Ihren Text in das Formular des Content Parts ein.
4. Klicken Sie auf **Sichern**.

Der Content Part erscheint nun im Content-Part-Stapel des Artikels.

![Artikel mit einem Content Part im Block Main column](/img/manual/de/edit-and-publish/01-article-stack.webp)

## 4. Vorschau und Veröffentlichen {/* #4-preview-and-publish */}
1. Klicken Sie in der Artikel-Kopfzeile auf **Voransicht**, um den Artikel im Frontend zu öffnen.
2. Klicken Sie zum Veröffentlichen auf die Stift-Schaltfläche neben dem Artikel-Titel, um die Basisdetails erneut zu öffnen.
3. Wechseln Sie zum Tab **Einstellungen** und stellen Sie sicher, dass **Aktiv** eingeschaltet ist.
4. Optional: Legen Sie ein Datum für **Von** fest, um den Start zu planen, oder ein Datum für **Bis**, um den Artikel später auszublenden.
5. Klicken Sie auf **Sichern**.

Die Seite ist nun für Besucher unter der Strukturebene **Newsverwaltung** sichtbar.

:::tip
Öffnen Sie erneut den Strukturbaum und klicken Sie auf den Namen der Strukturebene, um die Strukturebene im Frontend zu prüfen. Die Strukturebene und ihre Artikel erscheinen, sobald die Strukturebene aktiv ist.
:::

## Was Sie gelernt haben {/* #what-you-learned */}
- Strukturebenen organisieren die Website und enthalten Artikel.
- Ein Artikel hat Basisdetails, Bilder, Meta-Daten und Einstellungen sowie einen Stapel von Content Parts.
- Der Schalter **Aktiv** in den Artikel-Einstellungen steuert, ob Besucher den Artikel sehen.
- **Voransicht** zeigt das Ergebnis, ohne das Backend zu verlassen.

## Nächste Schritte {/* #next-steps */}
- Lernen Sie die Begriffe im Detail kennen: [So funktioniert phpwcms](04-concepts.md).
- Fügen Sie Bilder und Dateien hinzu: [Dateien hochladen](../editor/files-images/02-upload-files.md).
- Alle Content-Part-Typen kennenlernen: [Content Parts](../editor/content-parts/index.md).
- Artikel bearbeiten, verschieben und sortieren: [Einen Artikel bearbeiten und veröffentlichen](../editor/articles/02-edit-and-publish.md), [Verschieben und sortieren](../editor/articles/03-move-and-sort.md).
