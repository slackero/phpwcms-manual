---
title: Formular
description: "Erstellen Sie ein Formular aus konfigurierbaren Feldern und mailen oder speichern Sie die übermittelten Werte."
sidebar_position: 25
---

# Formular

Verwenden Sie den Content Part **Formular**, um ein Formular aus konfigurierbaren Feldern zu erstellen. phpwcms prüft die Eingaben, mailt die Werte an einen oder mehrere Empfänger und kann jede Übermittlung zum Download speichern.

![Das Formular des Content Parts Form](/img/manual/de/form/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
Das Formular hat fünf Registerkarten.

### Recipient & New message {/* #recipient--new-message */}
| Feld | Zweck |
| --- | --- |
| Subject | Betreffzeile der E-Mail. Fügen Sie ein Formularfeld hinzu, um seinen Wert in den Betreff zu setzen. Leer lassen, um den Standardbetreff zu verwenden. |
| Recipient | E-Mail-Adresse oder Adressen, getrennt durch `;`, oder ein E-Mail-Formularfeld, dessen Wert zum Empfänger wird. |
| From email | Als Absender verwendete Adresse: eine Adresse, die Systemadresse oder ein E-Mail-Formularfeld. |
| From name | Als Absender verwendeter Name: Ihr Text, der Systemname oder ein Formularfeld. |
| Copy to | Senden Sie auch eine Kopie. Wählen Sie ein Formularfeld, das die Kopie erhält, oder geben Sie feste Adressen getrennt durch `;` ein. Ein Feld **Checkbox (E-Mail Kopie an/aus)** lässt den Besucher die Kopie ablehnen. |
| Email of recipient must be different from sender | Lehnen Sie die Übermittlung ab, wenn die Kopieadresse einer Empfängeradresse entspricht. |

### Texts {/* #texts */}
| Feld | Zweck |
| --- | --- |
| Startup text (Default) | Text, der über dem Formular angezeigt wird, bis es abgeschickt wird. Wählen Sie Text oder HTML. |
| On success | Nachricht, die nach einer gültigen Übermittlung angezeigt wird, oder ein Weiterleitungsziel. Wählen Sie Text, HTML oder Redirect. |
| On error | Nachricht, die nach einer fehlgeschlagenen Prüfung angezeigt wird, oder ein Weiterleitungsziel. Wählen Sie Text, HTML oder Redirect. |

### Form {/* #form-1 */}
| Feld | Zweck |
| --- | --- |
| Alignment | Layout der Beschriftungen: Beschriftungen links in Tabellenzeilen, Beschriftungen über den Feldern, das moderne Layout oder ein benutzerdefiniertes HTML-Layout. |
| Form class | Optionale CSS-Klasse für das Formular. |
| Label wrap | Zeichen, die den Beschriftungstext umschließen. |
| Required mark | Zeichen, das neben Pflichtfeldern angezeigt wird. |
| Error class | CSS-Klasse für Feldfehlermeldungen. |
| Novalidate | Schalten Sie die integrierten Formularprüfungen des Browsers aus. |
| PHP validation | Name einer benutzerdefinierten Validierungsfunktion. |
| Form fields | Ihre Felder. Verwenden Sie **Feld hinzufügen**, um eine Feldkarte hinzuzufügen, und **Alle aufklappen** oder **Alle zuklappen**, um alle Karten zu öffnen oder zu schließen. |

Jede Feldkarte hat **Typ**, **Name**, **Label**, Größen- und Max-Einstellungen, **Zwingend**, **Löschen**, **Wert**, **Platzhalter**, **Fehlertext**, **CSS Klasse**, **CSS Stil** und einen Sortiergriff.

Verfügbare Feldtypen sind **Text (einzeilig)**, **E-Mail**, **Telefon**, **URL (Webadresse)**, **Nummer**, **Datum**, **Uhrzeit**, **Farbauswahl**, **Schieberegler**, **Text (mehrzeilig)**, **Text (spezial)**, **Versteckt**, **Passwort**, **E-Mail Ausklappmenü**, **Ausklappmenü**, **Länder-Ausklappmenü**, **Liste**, **Newsletter**, **Checkbox**, **Checkbox (E-Mail Kopie an/aus)**, **Radio Button**, **Datei**, **ReCAPTCHA**, **Unsichtbares reCAPTCHA**, **Captcha Code**, **Captcha Bild**, **Mathe Spam Schutz**, **Sende-Taste**, **Zurücksetzen**, **Trenner** und **Zwischentext**.

Geben Sie bei Menü-, Kontrollkästchen-, Options- und Listenfeldern eine Option pro Zeile als `label-|-value` ein. Der Wert ist optional und standardmäßig die Beschriftung.

### Template {/* #template */}
| Feld | Zweck |
| --- | --- |
| Custom HTML | Vollständiges Layout für den Ausrichtungsmodus **Eigener**. Das Platzhaltermenü fügt die Tags `{Field}`, `{ERROR:Field}` und `{LABEL:Field}` ein. |
| Recipient template | Text der E-Mail an den Empfänger. Wählen Sie Text oder HTML. |
| Copy template | Text der Kopie-E-Mail. Aktivieren Sie das Kontrollkästchen, um die Empfänger-E-Mail wiederzuverwenden. |

### Result {/* #result */}
| Feld | Zweck |
| --- | --- |
| Save form results | Speichern Sie jede erfolgreiche Übermittlung, damit Sie sie herunterladen können. |
| Save user profile data | Zeigen Sie die Auswahl **Sichern im Feld** auf Feldern an und speichern Sie Werte in Frontend-Benutzerprofilen. |
| Disable form tracking | Lassen Sie das Formular-Tracking-Token weg. Empfohlen für „Freund empfehlen“-Formulare. |
| Download | Laden Sie alle gespeicherten Übermittlungen dieses Formulars herunter. Die Schaltfläche zeigt die Anzahl der gespeicherten Zeilen. |
| Delete all results of this form | Löschen Sie alle gespeicherten Übermittlungen. Nur für Administratoren. |
| Allow download / API key | Erlauben Sie einen öffentlichen Download-Link mit dem API-Schlüssel. |

## Hinweise {/* #notes */}
:::note
Pflichtfelder zeigen die Pflichtmarkierung und müssen ausgefüllt werden. Ungültige E-Mail-Adressen werden abgelehnt.
:::

:::note
Upload-Felder akzeptieren Dateien bis zur angegebenen Größe und speichern sie privat. Die E-Mail verlinkt die Datei, statt sie anzuhängen, sofern Sie nicht das Anhängen wählen.
:::

:::note
Captcha-Felder, **Mathe Spam Schutz** und reCAPTCHA-Felder sind jeweils einmal pro Formular erlaubt.
:::

:::note
Im Text **Bei Erfolg** können Sie den Wert eines beliebigen Formularfelds mit `{Field}`, die anonymisierte Adresse des Besuchers mit `{REMOTE_IP}` und einen Kopieadressblock mit `[EMAIL_COPY]…[/EMAIL_COPY]` einfügen. Unbekannte Platzhalter werden entfernt. Der Text **Bei Fehler** ersetzt keine Formularfeldwerte.
:::

:::note
In den E-Mail-Texten **Recipient template** und **Vorlage kopieren** können Sie den Wert eines beliebigen Formularfelds mit `{Field}`, die anonymisierte Adresse des Besuchers mit `{REMOTE_IP}`, die Seitenadresse mit `{FORM_URL}` und das Datum mit `{DATE:format}` einfügen. Unbekannte Platzhalter werden entfernt.
:::

:::note
Im benutzerdefinierten HTML-Layout fügen die Tags `{Field}`, `{LABEL:Field}` und `{ERROR:Field}` ein Feldsteuerelement, seine Beschriftung und seinen Fehlertext ein. Blöcke zwischen `[IF_ERROR:Field]` und `[/IF_ERROR]` werden nur angezeigt, wenn dieses Feld die Prüfung nicht besteht; verwenden Sie `[ELSE_ERROR:Field]` und `[/ELSE_ERROR]` für den bestandenen Fall.
:::

:::tip
Fügen Sie am Ende des Formulars ein Feld **Sende-Taste** hinzu, damit Besucher es absenden können.
:::

:::tip
Bei aktiviertem **Formularergebnis speichern** verwenden Sie **Download** auf der Registerkarte **Ergebnis**, um die gespeicherten Übermittlungen zu exportieren.
:::

:::tip
**Download gestatten** erstellt einen öffentlichen Link mit dem API-Schlüssel. Verwenden Sie **Zurücksetzen**, um einen neuen Schlüssel zu erstellen, und kopieren Sie dann den Link.
:::

## Siehe auch {/* #see-also */}
- [E-Mail-Formulargenerator [alt]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [E-Card](24-ecard.md)
