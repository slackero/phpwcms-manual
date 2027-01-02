---
title: Custom Content Parts erstellen und gestalten
description: Erstellen Sie Definitionen für Custom Content Parts mit Feldern, Modi, Voreinstellungen und Starter-Templates und gestalten Sie deren Ausgabe-Markup in template/inc_cntpart/custom/.
sidebar_position: 1
---

# Custom Content Parts erstellen und gestalten

Ein Custom Content Part ist eine wiederverwendbare Datenstruktur, die Redakteure über den Content Part **Custom CP** ausfüllen. Als Administrator erstellen Sie die Definition in **Design → Custom Content Parts**: Sie benennen sie, wählen, ob sie einen Datensatz oder eine Liste anzeigt, und definieren die Felder. Als Integrator gestalten Sie die Ausgabe in einer Template-Datei oder beginnen mit dem generierten Boilerplate.

![Die Liste der Custom Content Parts im Menü Design](/img/manual/de/custom-content-parts/01-list.webp)

## Bevor Sie beginnen {/* #before-you-start */}
- Sie sind mit einem Konto angemeldet, das die Berechtigung **Custom Content Parts** besitzt. Siehe [Benutzer und Benutzergruppen](../users-usergroups/01-users-and-usergroups.md).
- Sie wissen, welche Daten Redakteure eingeben müssen. Definitionen werden geteilt: Eine Änderung wirkt sich auf jeden Content Part aus, der sie verwendet.

## Builder öffnen {/* #open-the-builder */}
1. Öffnen Sie im Backend **Design** → **Custom Content Parts**.
2. Die Liste zeigt jede konfigurierte Definition mit den Spalten **Status**, **Titel**, **Identifier Key**, **Modus**, **Fields** und **Aktionen**.
3. Klicken Sie auf **Neuer Custom Content Part**, um eine Definition anzulegen, oder auf die Stift-Schaltfläche in einer Zeile, um eine zu bearbeiten.

Die Liste zeigt außerdem Definitionen, die von anderer Stelle stammen und im Backend nicht bearbeitet werden können:

| Kennzeichnung | Bedeutung |
| --- | --- |
| **Preset** | Eine JSON-Datei als Voreinstellung, mitgeliefert oder in den Voreinstellungsordner abgelegt; zur Verwendung gelistet, schreibgeschützt |
| **Legacy** | Eine über ein Legacy-Konfigurationsarray registrierte Definition; zur Verwendung gelistet, schreibgeschützt |

Schreibgeschützte Einträge zeigen **Schreibgeschützt (Datei)** statt Aktionsschaltflächen.

## Einstellungen der Definition {/* #definition-settings */}
![Bearbeiten der Definition Team Members mit Feldtabelle und Schalter für Starter-Template](/img/manual/de/custom-content-parts/02-edit.webp)

| Feld | Zweck |
| --- | --- |
| Title / Display Name | Name, der Redakteuren in der Liste der Content-Part-Typen als `Custom CP: <title>` angezeigt wird. Unterstützt Sprach-Tokens nach dem Muster `@@…@@` |
| Identifier Key / Alias | Schlüssel in Kleinbuchstaben für URLs, Templates und JSON. Erlaubte Zeichen: `a-z`, `0-9`, `-` und `_`. Muss eindeutig sein |
| Mode | **Repeater (Liste)** zeigt einen oder mehrere sortierbare Datensätze (Standard); **Einzelnes Element** zeigt genau einen Datensatz |
| Description | Kurze Hinweiszeile, die unter dem Titel in der Admin-Liste **Custom Content Parts** angezeigt wird |
| Icon | FontAwesome-Klasse, die in der Admin-Liste neben dem Titel angezeigt wird, zum Beispiel `fa-cube` oder `fa-star` |
| Active | Inaktive Definitionen bleiben in der Liste, werden Redakteuren aber nicht angeboten |

:::note
Beim Speichern wird der Schlüssel in Kleinbuchstaben umgewandelt und von anderen Zeichen befreit. Sobald mindestens ein Content Part den Schlüssel verwendet, ist das Feld gesperrt und zeigt eine Sperrkennzeichnung mit der Anzahl der Verwendungen. Erstellen Sie eine neue Definition, statt einen Schlüssel umzubenennen, den Inhalte bereits verwenden.
:::

:::note
Bei einem Titel ohne Schlüssel wird der Schlüssel vom Titel abgeleitet. Zwei Definitionen können keinen Schlüssel gemeinsam nutzen.
:::

## Felddefinitionen {/* #field-definitions */}
Die Karte **Felddefinitionen** enthält die Feldtabelle. Klicken Sie auf **Feld hinzufügen**, um eine Zeile hinzuzufügen, ziehen Sie den Griff, um Zeilen umzusortieren, und klicken Sie auf die Papierkorb-Schaltfläche, um eine zu entfernen. Die Reihenfolge der Zeilen ist die Reihenfolge, die Redakteure sehen.

| Spalte | Zweck |
| --- | --- |
| Key (Tag) | Feldschlüssel in Kleinbuchstaben. Die Tabelle zeigt eine Vorschau des Template-Tags als `{FIELD_KEY}` |
| Label / Title | Feldbezeichnung im Editorformular. Die zweite Zeile enthält den optionalen Platzhaltertext |
| Type | Feldtyp, siehe Tabelle unten |
| Divider | Rendert vor diesem Feld im Editorformular einen `<hr>`-Trenner |
| Options / Config | Werte für **Dropdown** und **Radio** sowie der optionale Standardwert für jeden Typ |
| Action | Löscht die Zeile nach einer Bestätigung |

### Feldtypen {/* #field-types */}
| Typ | Wert des Template-Tags |
| --- | --- |
| Text (Single line) | Einfacher Text |
| Textarea | Mehrzeiliger Text, optional als HTML oder Markdown gerendert |
| WYSIWYG Editor | Rich-Text-HTML aus dem konfigurierten Editor |
| Dropdown (Select) | Gespeicherter Optionsschlüssel; optionale Bedingungen pro Option, siehe unten |
| Radio (Option) | Gespeicherter Optionsschlüssel; optionale Bedingungen pro Option, siehe unten |
| Checkbox / Toggle | Ein Leerzeichen, wenn aktiv, leer, wenn inaktiv; verwenden Sie die Bedingung `[FIELD]` für festen Text |
| Integer Number | Ganzzahl |
| Decimal / Float | Zahl mit Dezimalstellen |
| Color Picker | Farbwert |
| Date | Datumswert |
| File Download | Datei-URL, aufgelöst aus der Auswahl im Dateizentrum |
| Image Picker | Bild-URL, aufgelöst aus der Auswahl im Dateizentrum |
| URL / Link | Web-Adresse oder Link |

Das Formular zeigt nur die Optionswerte und den Standardwert. Importierte JSON-Definitionen können für ein Feld zusätzlich `class`, `attributes`, `wrapper_class` und `label_class` enthalten; `attributes` werden unverändert eingefügt und dürfen nur aus vertrauenswürdiger Konfiguration stammen.

Füllen Sie für **Dropdown** und **Radio** das Feld **Optionen / Konfiguration** mit einer Option pro Zeile im Format `key:Label`. Das Trennzeichen `=` wird ebenfalls akzeptiert, und eine Zeile ohne Trennzeichen verwendet denselben Text als Schlüssel und Bezeichnung. Ein Textwert mit einem Doppelpunkt wird nur am ersten Doppelpunkt getrennt.

`{FIELD_KEY}` rendert den gespeicherten Options-**Schlüssel**, nicht dessen Bezeichnung. Für jede Option füllt der Renderer außerdem ein bedingtes Tag namens `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, wobei `OPTKEY` der Optionsschlüssel in Großbuchstaben ist. Verwenden Sie diese Blöcke, um Bezeichnungen oder Markup pro Auswahl auszugeben:

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

Der innere Text des Blocks wird nur für die passende Option eingefügt. `{STYLE_STYLE1}` funktioniert auch als einfacher Platzhalter: Er rendert den Optionsschlüssel, wenn er passt, und bleibt andernfalls leer.

### Reservierte Schlüssel {/* #reserved-keys */}
Feldschlüssel dürfen keine standardmäßigen phpwcms-Content-Part-Tagnamen sein. Diese Schlüssel werden abgelehnt:

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Wählen Sie stattdessen einen domänenspezifischen Schlüssel wie `headline`, `subline` oder `cta_label`. Das Speichern wird mit einer Meldung abgelehnt, die den betroffenen Schlüssel nennt.

:::warning
Das Ändern eines Feldschlüssels bricht vorhandene Daten: Gespeicherte Datensätze behalten den alten Schlüssel und der neue Schlüssel bleibt leer. Fügen Sie lieber ein neues Feld hinzu, statt eines umzubenennen, das Redakteure bereits gefüllt haben.
:::

## Starter-Template und Template-Dateien {/* #starter-template-and-template-files */}
phpwcms rendert einen Custom Content Part über eine Template-Datei. Eine Template-Datei ist erforderlich: Ohne sie gibt der Content Part keine Ausgabe aus. phpwcms sucht in dieser Reihenfolge nach folgenden Dateien und verwendet die erste Übereinstimmung:

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` des aktiven Template-Satzes als letzter Rückfall

Die Ordnervariante hat Vorrang, wenn sowohl `default.tmpl` als auch eine flache Datei existieren. Der Schalter für das Starter-Template schreibt immer die Ordnervariante.

### Starter-Template erstellen {/* #create-a-starter-template */}
1. Speichern Sie die Definition, damit der Schlüssel existiert.
2. Lassen Sie im Bearbeitungsformular den Schalter **Automatisch Vorlagendatei anlegen:** eingeschaltet, um das Boilerplate beim Speichern zu schreiben. Existiert die Datei bereits, heißt der Schalter **Vorlagendatei überschreiben:** und ist standardmäßig ausgeschaltet.
3. Alternativ kopieren Sie das Textfeld **Template-Vorlage** mit **In Zwischenablage kopieren** und speichern es manuell unter dem oben angegebenen Pfad.

Das Formular zeigt eine grüne Kennzeichnung mit dem Pfad an, sobald die Template-Datei existiert.

### Template-Syntax {/* #template-syntax */}
Das generierte Boilerplate zeigt die Tags, die der Renderer unterstützt. Jedes Abschnitts-Tag hat ein Gegenstück mit `_ELSE` (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`), das gerendert wird, wenn das Tag leer ist:

| Tag | Wert |
| --- | --- |
| `{FIELD_KEY}` | Wert des Felds `field_key`, Schlüssel in Großbuchstaben |
| `[FIELD_KEY]…[/FIELD_KEY]` | Abschnitt, der nur gerendert wird, wenn das Feld einen Wert hat |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Formen derselben Tags mit Präfix; verwenden Sie sie, wenn ein Feldschlüssel mit einem Standard-Content-Part-Tag kollidieren würde |
| `[TITLE]…[/TITLE]` | Abschnitt um den Titel des Content Parts |
| `{TITLE}`, `{SUBTITLE}` | Titel und Untertitel des Content Parts |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Abschnitt um den Wert des Attributs `class`, damit eine leere Attributklasse kein überflüssiges Markup hinterlässt |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Attributklasse und ID aus den Einstellungen des Content Parts |
| `{TEXT}`, `{HTML}` | Inhalt aus den Feldern für einfachen Text und HTML des Content-Part-Formulars |
| `{BEFORE}`, `{AFTER}` | Abstandswerte des Content Parts |
| `{ANCHOR}`, `{ID}` | Anchor-Schalter und ID des Content Parts |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Schlüssel, Titel und Beschreibung der Definition des Content Parts |

Im Modus **Repeater (Liste)** verwendet das Template außerdem Datensatzabschnitte:

| Abschnitt | Umschließt |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Markup vor dem ersten Datensatz |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | Einen Datensatz; wird für jeden Eintrag wiederholt |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Markup nach dem letzten Datensatz |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Optionales Markup, das zwischen zwei Datensätzen eingefügt wird; ohne Angabe ein Zeilenumbruch |

Im Eintrags-Template stehen diese Schleifentags zur Verfügung:

| Tag | Wert |
| --- | --- |
| `{ITEM_INDEX}` | Nullbasierter Index des aktuellen Datensatzes |
| `{ITEM_NUM}` | Einsbasierte Nummer des aktuellen Datensatzes |
| `{ITEM_TOTAL}` | Gesamtzahl der Datensätze |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Rendern nur für den ersten Datensatz bzw. für alle anderen |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Rendern nur für den letzten Datensatz bzw. für alle anderen |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Wird pro Datensatz gesammelt; `[DATA]…[/DATA]` in Header oder Footer erhält alle gesammelten Eintragsdaten |

Der Modus Single Item rendert das Template einmal ohne die drei Datensatzabschnitte.

:::tip
Das Boilerplate wählt das Markup pro Feldtyp: Checkboxen rendern eine Kennzeichnung, Bilder ein `<img>`-Tag und URLs einen Link. Ersetzen Sie das Beispiel-Markup und die Beispielklassen durch das Markup, das Ihre Website benötigt, und behalten Sie die Abschnitts-Tags darum.
:::

:::note
Benutzerdefinierte Templates in `template/inc_cntpart/custom/` sind Installationsdateien. Sie bleiben über Updates hinweg erhalten. Bewahren Sie eine Kopie mit Ihren Template-Sicherungen auf.
:::

## Import und Export {/* #import-and-export */}
- **JSON exportieren** in einer Listenzeile lädt die Definition als `custom_cpt_<key>.json` herunter.
- **JSON importieren** auf der Listenseite akzeptiert eine hochgeladene Datei oder eingefügtes JSON. Der Import erstellt eine neue Definition und ignoriert die gespeicherte ID; eine Definition mit demselben Schlüssel wird nicht überschrieben.
- Ungültiges JSON wird mit einer Meldung abgelehnt und nichts gespeichert.

Verwenden Sie Export und Import, um eine Definition zwischen Installationen zu übertragen. Liefern Sie die Template-Datei mit und prüfen Sie Feldschlüssel und Optionen in der importierten Kopie.

## Definition löschen {/* #delete-a-definition */}
Verwenden Sie die Papierkorb-Schaltfläche in der Listenzeile und bestätigen Sie. Das Löschen entfernt die Definitionszeile aus **Custom Content Parts** und aus der Liste der Content-Part-Typen. Content Parts, die den Schlüssel bereits verwenden, behalten ihre gespeicherten Datensätze, und bestehende Seiten rendern weiterhin über die Template-Datei unter `template/inc_cntpart/custom/<key>/`. Redakteure können keine neuen Content Parts dieses Typs mehr hinzufügen. Erstellen Sie eine Definition mit demselben Schlüssel erneut, um die gespeicherten Werte im Formular zu bearbeiten.

:::warning
Das Löschen einer Definition ist im Backend nicht rückgängig zu machen. Exportieren Sie sie zuerst, wenn Content Parts sie verwenden.
:::

## Sicht der Redakteure {/* #editor-view */}
Redakteure fügen den Content Part Custom CP hinzu und wählen die Definition anhand ihres Titels und Symbols aus. Das Formular und die Behandlung der Datensätze werden unter [Custom CP](../../editor/content-parts/36-custom-cp.md) beschrieben.

## Siehe auch {/* #see-also */}
- [Content Part Custom CP](../../editor/content-parts/36-custom-cp.md)
- [Template-System](../../integrator/templates/01-template-system.md)
- [Admin-Panel](../admin-panel/01-admin-panel.md)
