---
title: Newsletter
description: "Lassen Sie Besucher Newsletter-Listen mit einer Double-Opt-in-Bestätigungsmail abonnieren."
sidebar_position: 27
---

# Newsletter

Verwenden Sie den Content Part **Newsletter**, um ein Anmeldeformular hinzuzufügen. Besucher geben ihre E-Mail-Adresse und optional ihren Namen ein, wählen eine oder mehrere Listen aus und bestätigen das Abonnement über eine Bestätigungsmail; das Newsletter-Modul verwendet bestätigte Adressen für den Versand.

![Die Einstellungen des Newsletter-Anmeldeformulars im Artikelersteller](/img/manual/de/newsletter-cp/01-editor.webp)

## Diesen Content Part hinzufügen {/* #add-this-content-part */}
1. Öffnen Sie **Artikelverwaltung** im Hauptmenü und wählen Sie **Artikelübersicht**.
2. Klappen Sie die Ebene auf und klicken Sie auf die Stift-Schaltfläche in der Artikelzeile.
3. Wählen Sie den Inhaltstyp in der Drop-down-Liste und klicken Sie auf **Neuen Inhaltsabschnitt hinzufügen**.
4. Füllen Sie das Formular aus und klicken Sie auf **Sichern**.

## Felder {/* #fields */}
| Feld | Zweck |
| --- | --- |
| Subscription | Im Formular angebotene Listen. Verschieben Sie Listen von der rechten in die linke Spalte. Wählen Sie **Alle Abonnements**, um alle Listen anzubieten. |
| Label email | Beschriftung für die E-Mail-Eingabe. |
| Table align | Ausrichtung des Formulars: **Standard**, **Links**, **Zentriert** oder **Rechts**. |
| Label name | Beschriftung für die optionale Namenseingabe. |
| Button text | Text auf der Absenden-Schaltfläche. |
| Label subscr. | Legende über den Listen-Kontrollkästchen. |
| All subscr. | Beschriftung des Kontrollkästchens für alle Abonnements. |
| Info text | Absatz über dem Formular. |
| Success text | Nachricht, die nach einer gültigen Übermittlung angezeigt wird. `{NEWSLETTER_EMAIL}` wird durch die Abonnentenadresse ersetzt. |
| URL 1 | Seite, die nach der Bestätigung der Adresse durch den Abonnenten geöffnet wird. |
| URL 2 | Seite, die nach dem Löschen der Adresse durch den Abonnenten geöffnet wird. |
| ReCAPTCHA | Bot-Schutz: **Aus**, **Unsichtbares reCAPTCHA** oder **ReCAPTCHA v2**. |
| Settings | Site-Key, Secret-Key und Anzeigeoptionen für den ausgewählten reCAPTCHA-Typ. |
| Regist.email | Bestätigungsmail für neue Abonnenten. |
| Logoff.email | E-Mail für bestehende Abonnenten, die ihre Adresse aktualisieren. |
| Change.email | Bestätigungsmail für geänderte Adressen. Verwendet die Registrierungsmail, wenn leer. |

## Hinweise {/* #notes */}
:::note
Mail-Texte akzeptieren `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}` und `{DATE:m/d/Y}`. Verwenden Sie `[SUBJECT]...[/SUBJECT]`, um den Betreff der E-Mail festzulegen.
:::

:::note
Lassen Sie ein Mail-Feld leer, um die integrierte Bestätigungsnachricht zu verwenden.
:::

:::note
Beschriftungs- und Schaltflächentext akzeptieren `@@...@@`-Sprach-Tags. Zum Beispiel verwendet `@@Subscribe@@` die Übersetzung für die Sprache des Besuchers.
:::

:::note
Wenn Sie genau eine Liste anbieten, sehen Besucher kein Kontrollkästchen. Das Formular abonniert sie für diese Liste.
:::

:::note
Besucher müssen die Adresse über die E-Mail bestätigen, bevor die Adresse als bestätigt gilt.
:::

:::note
Wenn **URL 1** oder **URL 2** leer ist, bleibt der Abonnent nach der Aktion auf der Bestätigungsseite.
:::

:::note
Die Formularstile folgen dem aktiven Website-Template. Die Ausrichtungsoption gilt, wo das Template sie unterstützt.
:::

:::warning
Ein Abonnent, der eine bestehende Adresse ändert, muss die Listen erneut bestätigen.
:::

## Siehe auch {/* #see-also */}
- [Newsletter-Abonnements](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Sprachen](../languages/01-languages.md)
- [Newsletter-Modul](../modules/06-newsletter.md)
