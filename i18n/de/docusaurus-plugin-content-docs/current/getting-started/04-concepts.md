---
title: "So funktioniert phpwcms"
description: "Lernen Sie die Bausteine einer phpwcms-Website kennen: Strukturebenen, Artikel, Content Parts, Templates, Dateien, Sprachen und Benutzer."
sidebar_position: 4
---

# So funktioniert phpwcms

Eine phpwcms-Website besteht aus wenigen einfachen Teilen. Sobald Sie sie kennen, ergeben jede Seite und jeder Menüeintrag im Backend Sinn. Diese Seite erklärt die Teile und wie sie zusammenpassen.

## Die Bausteine {/* #the-building-blocks */}
| Teil | Was es ist | Wo Sie daran arbeiten |
| ---- | ---------- | -------------------- |
| **Strukturebene** | Eine Seite oder ein Abschnitt der Navigation. Strukturebenen bilden einen Baum; die Startseite ist die oberste Ebene. | [Strukturbaum](../editor/structure/01-structure-tree.md) |
| **Artikel** | Der Inhalt einer Seite. Jeder Artikel gehört zu genau einer Strukturebene. Eine Strukturebene kann mehrere Artikel enthalten. | [Artikel](../editor/articles/01-create-article.md) |
| **Content Part** | Ein Block innerhalb eines Artikels: ein Text mit Bild, ein Rich-Text-Block, eine Galerie, ein Formular, eine Shop-Produktliste und so weiter. Artikel stapeln Content Parts von oben nach unten. | [Content Parts](../editor/content-parts/index.md) |
| **Datei** | Ein Bild, ein Dokument oder ein anderer Upload. Content Parts verweisen auf Dateien im Dateizentrum. | [Dateien und Bilder](../editor/files-images/01-file-center.md) |
| **Vorlage** | Das Layout der Seite und das Markup der Content Parts. Templates entscheiden, wo Content Parts auf der Seite erscheinen. | [Templates](../integrator/templates/01-template-system.md) |
| **Benutzer und Benutzergruppe** | Backend-Konten und ihre Berechtigungen. Die Berechtigungsgruppen entscheiden, welche Menüs und Aktionen ein Benutzer sieht. | [Benutzer und Benutzergruppen](../administrator/users-usergroups/01-users-and-usergroups.md) |
| **Modul** | Optionale Funktionalität wie Shop, Kalender, Newsletter, Glossar, Banner-Werbung oder Statistiken. | [Module](../editor/modules/01-shop.md) |

## Von der Strukturebene zur Seite {/* #from-level-to-page */}
1. Ein Besucher öffnet eine Webadresse, zum Beispiel die Adresse der Strukturebene **Newsverwaltung**.
2. phpwcms sucht die Strukturebene und zeigt ihre Artikel an. Welche Artikel erscheinen und in welcher Reihenfolge, ergibt sich aus den Einstellungen der Strukturebene oder aus dem [Strukturbaum](../editor/structure/01-structure-tree.md).
3. Für einen Artikel sammelt phpwcms die Artikeldetails (Titel, Untertitel, Alias, Datum, Status) und seine [Content Parts](../editor/content-parts/index.md) in der richtigen Reihenfolge.
4. Ein Seiten-Layout und ein Template-Set geben der Seite ihren Rahmen: Header, Navigation, Hauptspalte, Seitenspalten und Footer. Die Hauptspalte zeigt üblicherweise die Haupt-Content-Parts des Artikels.
5. Replacement Tags und Sprach-Markup werden aufgelöst, und die fertige Seite wird an den Browser gesendet.

:::tip
Sie müssen Templates nicht verstehen, um Inhalte zu erstellen. Als Redakteur arbeiten Sie mit Strukturebenen, Artikeln und Content Parts; das Template entscheidet, wie das Ergebnis aussieht.
:::

## Rollen und das Backend {/* #roles-and-the-backend */}
Das Backend-Menü ist für jeden Benutzer gleich, aber was Sie sehen, hängt von Ihrer Benutzergruppe ab:

- **Redakteure** erstellen und bearbeiten Strukturebenen, Artikel, Content Parts, Dateien und Moduleinträge.
- **Administratoren** verwalten Benutzer, Benutzergruppen, Dateispeicher, Bildverarbeitung, SEO, Cache-Einstellungen, Whitelabel-Branding, Updates und die Backend-Module.
- **Integratoren** erstellen und passen Templates, Layouts, Replacement Tags und Frontend-Skripte an.

## Wie es weitergeht {/* #where-next */}
- Folgen Sie der praktischen Schritt-für-Schritt-Anleitung: [Erste Seite erstellen](05-first-page.md).
- Machen Sie sich mit der Oberfläche vertraut: [Backend-Tour](03-backend-tour.md).
- Springen Sie zu Ihrer Rolle: [Redakteur](../editor/index.md), [Administrator](../administrator/index.md), [Integrator](../integrator/index.md).
