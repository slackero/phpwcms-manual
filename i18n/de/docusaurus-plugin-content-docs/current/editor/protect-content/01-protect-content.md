---
title: Inhalt mit Frontend-Login schützen
description: Beschränken Sie Strukturebenen, einzelne Content Parts und Datei-Downloads auf Besucher, die als Frontend-Benutzer angemeldet sind.
sidebar_position: 1
---

# Inhalt mit Frontend-Login schützen

phpwcms kann Teile der Website vor anonymen Besuchern verbergen. Der Schutz verwendet die **frontend user**-Konten, beschrieben in [Benutzer und Benutzergruppen](../../administrator/users-usergroups/01-users-and-usergroups.md), und den Content Part **Frontend Login**, beschrieben in [Frontend-Login](../content-parts/34-frontend-login.md). Diese Seite erklärt die drei Schalter, die festlegen, was geschützt wird, und wie Besucher zum Anmeldeformular gelangen.

## Bevor Sie beginnen {/* #before-you-start */}
- Eine Strukturebene enthält den Content Part **Frontend Login**, damit Besucher sich anmelden und registrieren können.
- Sie wissen, welche Ebenen, Content Parts oder Dateien geschützt werden müssen. Der Schutz gilt nur, wenn ein Frontend-Benutzer angemeldet oder abgemeldet ist; Backend-Konten sind getrennt, es sei denn, der Anmelde-Content-Part akzeptiert sie.

## Die drei Schutzschalter {/* #the-three-protection-switches */}
| Schalter | Wo | Schützt |
| --- | --- | --- |
| **Sichtbar nur für angemeldete Benutzer** | Formular der Strukturebene, **Frontend Menüstatus** | Die Ebene und jede Ebene darunter |
| **Nur sichtbar für angemeldete Frontend Benutzer** | Content-Part-Formular, Zeile **Status** | Diesen einzelnen Content Part |
| **Geschützter Download im Frontend** | Datei-Upload- und Datei-Bearbeitungsformular, Zeile **Status** | Downloads und Datei-Abfragen dieser Datei |

Alle drei Schalter sind standardmäßig ausgeschaltet. Anonyme Besucher überspringen geschützte Inhalte; angemeldete Frontend-Benutzer sehen sie.

![Content-Part-Formular mit dem Schalter Only visible for logged-in frontend users](/img/manual/de/protect-content/01-content-part-switch.webp)

## Strukturebene und ihre Kinder schützen {/* #protect-a-structure-level-and-its-children */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie die Strukturebene.
2. Bearbeiten Sie die Ebene im Strukturformular.
3. Schalten Sie **Sichtbar nur für angemeldete Benutzer** im Abschnitt **Frontend Menüstatus** ein.
4. Klicken Sie auf **Aktualisieren** (neue Ebene: **Erstellen**), um im Formular zu bleiben, oder auf **Sichern**, um zum Strukturbaum zurückzukehren.

Das Flag sperrt die Ebene und jede Ebene darunter. Wenn ein anonymer Besucher eine geschützte Seite anfordert:

1. phpwcms speichert die angeforderte URL in der Sitzung.
2. Der Besucher wird mit HTTP 401 auf die URL des Anmeldeformulars umgeleitet.
3. Nach einer erfolgreichen Frontend-Login kehrt der Besucher zur gespeicherten URL zurück.

Die URL des Anmeldeformulars stammt aus dem Feld **FE LoginURL** des Layout-Templates. Wenn dieses Feld leer ist, wird der Template-Standardwert für die URL des Anmeldeformulars verwendet.

:::warning
Der Schutz wird vererbt: Eine geschützte Ebene schützt alle ihre Kinder. Entfernen Sie das Flag auf der geschützten Ebene, um den gesamten Teilbaum wieder zu öffnen.
:::

:::note
Geschützte Ebenen werden in der Sitemap übersprungen. Siehe [Sitemap](../content-parts/21-sitemap.md).
:::

## Einen einzelnen Content Part schützen {/* #protect-a-single-content-part */}
1. Öffnen Sie den Artikel im Artikel-Editor (siehe [Artikel bearbeiten und veröffentlichen](../articles/02-edit-and-publish.md)).
2. Klicken Sie auf den Content Part, um ihn zu bearbeiten.
3. Schalten Sie in der Zeile **Status** **Nur sichtbar für angemeldete Frontend Benutzer** ein.
4. Klicken Sie auf **Sichern**.

Der Content Part bleibt im Backend und im Artikel, aber anonyme Besucher sehen ihn nicht auf der Seite. Angemeldete Frontend-Benutzer sehen ihn normal. Verwenden Sie diesen Schalter für einen nur für Mitglieder bestimmten Block in einem ansonsten öffentlichen Artikel, zum Beispiel einen Download-Link oder einen Hinweis für Mitglieder.

:::note
Content-Part-Listen und der Content Part zum Anzeigen von Inhalten berücksichtigen dasselbe Flag für Content Parts. Ein geschützter Content Part wird dort ebenfalls nicht für anonyme Besucher angezeigt.
:::

## Datei-Downloads schützen {/* #protect-file-downloads */}
1. Laden Sie die Datei hoch oder öffnen Sie ihr Formular **Datei-Info bearbeiten** im Dateizentrum. Siehe [Dateien hochladen](../files-images/02-upload-files.md).
2. Schalten Sie in der Zeile **Status** **Geschützter Download im Frontend** ein.
3. Lassen Sie **Aktiv** und **Öffentlich** eingeschaltet, wenn die Datei auf der Website angeboten werden soll.
4. Speichern Sie.

Mit **Geschützter Download im Frontend** markierte Dateien werden bei Frontend-Dateiabfragen für anonyme Besucher ausgelassen. Angemeldete Frontend-Benutzer erhalten die Datei normal. Content Parts, die die Datei einbetten, zum Beispiel Download-Listen und Galerien, erhalten für anonyme Besucher keine Dateidaten. Was ein Besucher dann sieht, hängt vom Content-Part-Template ab.

:::note
Der Schalter funktioniert nur zusammen mit dem Content Part **Frontend Login**. Wenn kein Frontend-Benutzer sich anmelden kann, kann niemand die geschützte Datei erreichen.
:::

## Anmelden, Abmelden und der Rückweg {/* #login-logout-and-the-way-back */}
- Besucher melden sich über den Content Part **Frontend Login** an. **Remember** hält die Anmeldung für die konfigurierte Cookie-Lebensdauer aktiv.
- Passwort-Erinnerungs- und Registrierungslinks erscheinen in diesem Content Part, wenn Sie sie in seinen Einstellungen aktivieren.
- Die Abmeldung läuft über eine Seiten-URL mit dem Parameter `feLogout`. Die Abmeldung beendet die Frontend-Sitzung für die gesamte Website und löscht eine gespeicherte Remember-Anmeldung für diesen Browser.
- Template-Abschnitte wie `LOGGED_IN` und `LOGGED_OUT` zeigen unterschiedliches Markup für angemeldete und anonyme Besucher. Siehe [Anmeldefunktionen](../../integrator/replacement-tags/09-login-functions.md).

## Gruppen-Zugriff (experimentell) {/* #group-access-experimental */}
Die Konfigurationsdatei enthält den experimentellen Schalter `usergroup_support`. Er ist standardmäßig ausgeschaltet. Wenn er aktiviert ist, zeigt das Strukturebenen-Formular einen zusätzlichen Selektor **Zugriff (Benutzergruppen)**, in dem Sie Mitgliedergruppen in die Zugriffsliste der Ebene verschieben.

:::warning
In phpwcms 2.x speichert der Selektor die gewählten Gruppen mit der Ebene, aber das Frontend wertet die Gruppenmitgliedschaft noch nicht aus. Verwenden Sie **Sichtbar nur für angemeldete Benutzer** für einen durchgesetzten Schutz. Behandeln Sie den Gruppen-Zugriff als Vorbereitung auf eine zukünftige Funktion, nicht als Sicherheitsgrenze.
:::

## Siehe auch {/* #see-also */}
- [Frontend-login-Content-Part](../content-parts/34-frontend-login.md)
- [Anmeldefunktionen](../../integrator/replacement-tags/09-login-functions.md)
- [Benutzer und Benutzergruppen](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Strukturbaum](../structure/01-structure-tree.md)
