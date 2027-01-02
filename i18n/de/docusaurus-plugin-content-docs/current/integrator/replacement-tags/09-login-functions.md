---
title: Login-Funktionen
description: Dokumentiert die Template-Abschnitte und Tags für Frontend-Login-Status und Zugriffskontrolle.
sidebar_position: 9
---

# Login-Funktionen

phpwcms unterscheidet die Backend-Sitzung (Redakteure, Administratoren) von einer Frontend-Sitzung. Die Template-Ebene reagiert auf beide mit Abschnitts-Markup und, bei aktiviertem optionalen felogin-Skript, mit Login-Replacement-Tags.

## Syntax {/* #syntax */}
```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## Abschnitte LOGGED_IN und LOGGED_OUT {/* #logged_in-and-logged_out-sections */}
Schreiben Sie die beiden Kommentarabschnitte an eine beliebige Stelle im Layout-Template, im Content-Part-Template oder im Admin-Header-/Footer-Code. Während die Seite gerendert wird, prüft phpwcms den Frontend-Benutzerstatus:

- Benutzer ist angemeldet: Der Inhalt des Abschnitts `LOGGED_IN` bleibt erhalten (Kommentar-Marker werden entfernt), der gesamte Abschnitt `LOGGED_OUT` wird entfernt.
- Benutzer ist nicht angemeldet: Der Inhalt von `LOGGED_OUT` bleibt erhalten, der Abschnitt `LOGGED_IN` wird entfernt.

Die Prüfung liefert nur dann wahr, wenn eine Sitzung existiert und die Sitzung den Login-Namen eines aktivierten Benutzers enthält, mit Schutz gegen GET-/POST-Injection auf den Sitzungsschlüssel. Ohne Sitzung liefert sie falsch.

Beide Kommentarabschnitte werden im Kern-Replacement-Durchlauf aufgelöst. Die Klammerform `[LOGGED_IN]…[/LOGGED_IN]` — Inhalt behalten, solange angemeldet, ansonsten Standardsemantik für Schutzabschnitte — wird als optionales Frontend-Render-Skript im Ordner der deaktivierten Skripte mitgeliefert und benötigt die Aktivierung dieses Skripts.

Eine erfolgreiche Frontend-Abmeldung läuft über den GET- oder POST-Wert `feLogout`; Abmeldelinks verweisen daher auf die aktuelle Seite, erweitert um `feLogout`.

## PERMIT_ACCESS und geschützte Ebenen {/* #permit_access-and-protected-levels */}
Eine Strukturebene mit dem Flag „nur für angemeldete Benutzer“ sperrt jede Ebene unter ihr. Das Flag durchläuft den Ebenenpfad der aktuellen Anfrage; ein Treffer setzt `PERMIT_ACCESS` auf falsch. Wenn es falsch ist und kein Frontend-Benutzer angemeldet ist:

1. Die aktuelle URL wird für den Rückweg in der Sitzung gespeichert.
2. Die Anfrage leitet mit HTTP 401 auf die URL des Login-Formulars um — das Feld für die fe-login-URL des Templates, wenn gesetzt (ein führendes `{SITE}` wird erweitert), andernfalls der Template-Standardwert für die URL des Login-Formulars.

Content Parts tragen ihr eigenes Grant-Flag; bei angemeldetem Frontend-Benutzer werden Parts mit Berechtigungsstufe 2 sichtbar, ohne Anmeldung werden sie übersprungen. Die Artikelauswahl respektiert dasselbe Flag.

Das Remember-me-Cookie wird vor dem Zusammensetzen der Seite gelesen, sodass eine gemerkte Anmeldung ohne neuen POST gilt.

## Frontend-Login-Content-Part {/* #frontend-login-content-part */}
Der eingebaute Content-Part „Frontend login“ rendert das Standard-Login-Formular aus seinem Template. Er verwendet die Template-Abschnitte `LOGIN_FORM` (Formular bei abgemeldetem Benutzer) und `LOGIN_IS` (Status bei angemeldetem Benutzer) sowie Profil- und Erinnerungsabschnitte und füllt:

| Feld | Wert |
| ----- | ----- |
| `{LOGIN_URL}` und `{FORM_TARGET}` | die Aktions-URL des Formulars; nach der Anmeldung kehrt der Leser zur gespeicherten Weiterleitungs-URL oder zur aktuellen Seite zurück |
| `{LOGIN}` | aktueller Login-Name im Abschnitt für angemeldete Benutzer |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | Links, wenn der Content Part Registrierung, Profilverwaltung oder Passworterinnerung aktiviert |

Das zugehörige Beispielskript im Ordner der deaktivierten Skripte fügt `{FE_USER_REGISTER}`- und `{FE_USER_MANAGE}`-Markup für ein angepasstes Registrierungsformular hinzu.

## Tags des felogin-Skripts {/* #felogin-script-tags */}
Der mitgelieferte Beispiel-Login arbeitet mit zwei Skripten, die standardmäßig deaktiviert sind — kopieren Sie die Init- und Render-Skripte aus den Ordnern der deaktivierten Skripte in die aktiven Ordner. Die Benutzer und Passwörter liegen in der Login-INI-Datei; Login-Ebenen entsprechen IDs von Strukturebenen.

| Tag | Wert |
| --- | ----- |
| `{FELOGIN}` | Vollständiges Login- oder Abmeldeformular aus dem Login- oder Abmeldetemplate. |
| `{FELOGIN_USER}` | Login-Name des aktuell angemeldeten Benutzers, HTML-escaped. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML um den Benutzernamen im Abmeldelink, aus den Einstellungen für Präfix und Suffix des Abmeldelinks. |
| `{FELOGIN_ERROR}` | Fehlerliste, umschlossen von den Einstellungen für Fehlerpräfix und -suffix, leer, wenn kein Fehler vorliegt. |
| `{FELOGIN_ACTION}` | Innerhalb des Login-Templates: Formularaktion, die auf die Login-Ebene zeigt. |
| `{FELOGIN_LOGOUT_URL}` | Innerhalb des Abmeldetemplates: Abmelde-URL mit dem konfigurierten `logout`-GET-Wert. |

Die Tags auf Seitenebene (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) werden nur gerendert, solange das felogin-Init-Skript aktiv ist. Die Marker `@@Text@@` in den mitgelieferten Templates werden über den Sprachdurchlauf aufgelöst.

Der felogin-Abmeldelink erscheint in der Navigation als virtuelle letzte Ebene, wenn die Einstellung für den Abmeldelink in der INI-Datei gesetzt ist; die Navigations-Renderer übernehmen ihn als normalen Eintrag.

## Backend-Login {/* #backend-login */}
Das Backend-Login-Formular bedient Redakteure und Administratoren. Die gespeicherte Weiterleitungs-URL gilt stattdessen für den Frontend-Login-Content-Part: Nach erfolgreicher Anmeldung sendet er den Leser zur gespeicherten URL (gesetzt durch die `PERMIT_ACCESS`-Weiterleitung) oder zurück zur aktuellen Seite.

## Beispiele {/* #examples */}
Zeigt einen Abmeldelink nur an, solange angemeldet:

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Platziert das felogin-Formular in einem Layout-Template:

```
{FELOGIN}
```

:::note
- Tags wie `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` und `{PERMIT_ACCESS…}` aus älterer Dokumentation haben in phpwcms 2.x keinen Handler. Verwenden Sie das obige Abschnitts-Markup und das Verhalten von `PERMIT_ACCESS` oder ein Frontend-Render-Skript.
- Die Login-Weiterleitung verwendet HTTP 401; die Weiterleitung geht zur fe-login-URL des Templates oder zum Standardwert für die URL des Login-Formulars.
:::

## Siehe auch {/* #see-also */}
- [Website- und Server-Tags](03-site.md)
- [Meta- und Head-Tags](07-meta.md)
- [Funktionen und sonstige Tags](11-functions-misc.md)
