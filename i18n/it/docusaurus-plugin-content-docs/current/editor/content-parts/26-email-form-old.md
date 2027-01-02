---
title: "Generatore di moduli email [vecchio]"
description: Costruisci un semplice modulo di contatto da un blocco di testo di codici di campo e invia i valori via email.
sidebar_position: 26
---

# Generatore di moduli email [vecchio]

Usa il content part **Email form generator [old]** per costruire un semplice modulo da un blocco di testo di codici di campo e inviare via email i valori inviati.

:::warning
Questo content part è deprecato. Usa [Modulo](25-form.md) per i nuovi moduli.
:::

![Modulo del content part Email form generator (old)](/img/manual/it/email-form-old/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Subject | Oggetto dell'email. |
| Recipient | Indirizzo del destinatario memorizzato. L'email viene sempre consegnata al destinatario globale dei moduli impostato dall'amministratore. |
| Button text | Testo sul pulsante di invio. Il valore predefinito è **Send**. |
| Send as | Formato dell'email: **Testo** o **HTML**. |
| Form fields | Definizioni dei campi, un campo per riga, nel formato `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Codici di campo {/* #field-codes */}

| Codice | Significato |
| --- | --- |
| `IT` | Campo di testo su una riga. |
| `IN` | Campo di testo su una riga che accetta solo numeri. |
| `IP` | Campo password. |
| `IH` | Campo nascosto. |
| `TA` | Area di testo su più righe. |
| `SM` | Menu di selezione. Separa le opzioni con `#` come coppie `value%text`. |
| `SL` | Elenco di selezione a scelta multipla. |
| `IC` | Gruppo di caselle di controllo. |
| `IR` | Gruppo di pulsanti di opzione. |
| `SC` | Menu di selezione del paese. |
| `CA` | Codice captcha con immagine. Sempre obbligatorio. |

## Note {/* #notes */}

:::note
Un valore `required` pari a `1` contrassegna il campo come obbligatorio. Il campo captcha è sempre obbligatorio.
:::

:::note
Le righe che non iniziano con un codice di campo noto vengono ignorate.
:::

:::note
Il content part usa un layout fisso senza template. Non ha messaggi di errore per campo, memorizzazione dei risultati né double opt-in.
:::

:::note
L'email del modulo viene inviata come tabella di testo semplice al destinatario globale dei moduli configurato dall'amministratore.
:::

:::note
Il modulo controlla il referrer, limita il numero di invii al minuto dallo stesso indirizzo e risponde ai controlli falliti con una pagina di errore tradotta.
:::

:::note
I campi nascosti che aggiungi manualmente possono impostare lingua del modulo, set di caratteri, nome del destinatario, etichette di errore e destinazioni di reindirizzamento.
:::

:::tip
Usa invece il content part attuale [Modulo](25-form.md). Offre template, controlli dei campi, memorizzazione dei risultati, caricamenti e opt-in alla newsletter.
:::

## Vedi anche {/* #see-also */}

- [Modulo](25-form.md)
- [Newsletter](27-newsletter-cp.md)
- [Libro degli ospiti/commenti](28-guestbook.md)
