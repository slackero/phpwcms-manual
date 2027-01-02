---
title: Modulo
description: Costruisci un modulo da campi configurabili e invia via email o memorizza i valori inviati.
sidebar_position: 25
---

# Modulo

Usa il content part **Modulo** per costruire un modulo da campi configurabili. phpwcms controlla l'input, invia i valori via email a uno o più destinatari e può memorizzare ogni invio per il download.

![Modulo del content part Form](/img/manual/it/form/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

Il modulo ha cinque schede.

### Recipient & New message {/* #recipient--new-message */}

| Campo | Scopo |
| --- | --- |
| Subject | Oggetto dell'email. Aggiungi un campo del modulo per inserire il suo valore nell'oggetto. Lascia vuoto per usare l'oggetto predefinito. |
| Recipient | Indirizzo o indirizzi email, separati da `;`, oppure un campo del modulo Email il cui valore diventa il destinatario. |
| From email | Indirizzo usato come mittente: un indirizzo, l'indirizzo di sistema o un campo del modulo Email. |
| From name | Nome usato come mittente: il tuo testo, il nome di sistema o un campo del modulo. |
| Copy to | Invia anche una copia. Scegli un campo del modulo che riceve la copia oppure inserisci indirizzi fissi separati da `;`. Un campo **Casella di controllo (copia email attiva/disattiva)** consente al visitatore di rinunciare alla copia. |
| Email of recipient must be different from sender | Rifiuta l'invio quando l'indirizzo della copia coincide con un indirizzo del destinatario. |

### Texts {/* #texts */}

| Campo | Scopo |
| --- | --- |
| Startup text (Default) | Testo mostrato sopra il modulo fino all'invio. Scegli Text o HTML. |
| On success | Messaggio mostrato dopo un invio valido oppure una destinazione di reindirizzamento. Scegli Text, HTML o Redirect. |
| On error | Messaggio mostrato dopo un controllo fallito oppure una destinazione di reindirizzamento. Scegli Text, HTML o Redirect. |

### Form {/* #form */}

| Campo | Scopo |
| --- | --- |
| Alignment | Layout delle etichette: etichette a sinistra in righe di tabella, etichette sopra i campi, il layout moderno oppure un layout HTML personalizzato. |
| Form class | Classe CSS facoltativa per il modulo. |
| Label wrap | Caratteri che racchiudono il testo dell'etichetta. |
| Required mark | Carattere mostrato accanto ai campi obbligatori. |
| Error class | Classe CSS per i messaggi di errore dei campi. |
| Novalidate | Disattiva i controlli integrati del browser sul modulo. |
| PHP validation | Nome di una funzione di validazione personalizzata. |
| Form fields | I tuoi campi. Usa **Aggiungi campo** per aggiungere una scheda di campo e **Espandi tutto** o **Comprimi tutto** per aprire o chiudere tutte le schede. |

Ogni scheda di campo ha **Tipo**, **Nome**, **Etichetta**, impostazioni di dimensione e massimo, **Richiesto**, **Elimina**, **Valore**, **Segnaposto**, **Testo di errore**, **Classe CSS**, **Stile CSS** e una maniglia di ordinamento.

I tipi di campo disponibili sono **Testo (singola riga)**, **Email**, **Telefono**, **URL (indirizzo web)**, **Numero**, **Data**, **Ora**, **Selettore colore**, **Cursore**, **Testo (multi-riga)**, **Testo (speciale)**, **Nascosto**, **Password**, **Menu email a discesa**, **Menu a discesa**, **Menu selezione paese**, **Menu elenco**, **Invio newsletter**, **Casella di controllo**, **Casella di controllo (copia email attiva/disattiva)**, **Pulsante di opzione**, **File**, **ReCAPTCHA**, **ReCAPTCHA invisibile**, **Codice captcha**, **Immagine captcha**, **Protezione spam matematico**, **Pulsante di invio**, **Pulsante di ripristino**, **Interruzione** e **Testo di interruzione**.

Per i campi menu, casella di controllo, pulsante di opzione ed elenco, inserisci un'opzione per riga come `label-|-value`. Il valore è facoltativo e per impostazione predefinita coincide con l'etichetta.

### Template {/* #template */}

| Campo | Scopo |
| --- | --- |
| Custom HTML | Layout completo per la modalità di allineamento **Personalizzato**. Il menu dei segnaposto inserisce i tag `{Field}`, `{ERROR:Field}` e `{LABEL:Field}`. |
| Recipient template | Corpo dell'email al destinatario. Scegli Text o HTML. |
| Copy template | Corpo dell'email di copia. Seleziona la casella per riutilizzare l'email del destinatario. |

### Result {/* #result */}

| Campo | Scopo |
| --- | --- |
| Save form results | Memorizza ogni invio riuscito così puoi scaricarlo. |
| Save user profile data | Mostra il selettore **Salva nel campo** sui campi e salva i valori nei profili utente del frontend. |
| Disable form tracking | Omette il token di tracciamento del modulo. Consigliato per i moduli send-a-friend. |
| Download | Scarica tutti gli invii memorizzati di questo modulo. Il pulsante mostra il numero di righe memorizzate. |
| Delete all results of this form | Elimina tutti gli invii memorizzati. Solo amministratori. |
| Allow download / API key | Consente un link di download pubblico con la chiave API. |

## Note {/* #notes */}

:::note
I campi obbligatori mostrano il contrassegno di obbligatorietà e devono essere compilati. Gli indirizzi email non validi vengono rifiutati.
:::

:::note
I campi di caricamento accettano file fino alla dimensione indicata e li memorizzano in modo privato. L'email collega il file invece di allegarlo, a meno che tu non scelga di allegarlo.
:::

:::note
I campi Captcha, **Protezione spam matematico** e i campi reCAPTCHA sono consentiti una sola volta per modulo.
:::

:::note
Nel testo **In caso di successo** puoi inserire il valore di qualsiasi campo del modulo con `{Field}`, l'indirizzo anonimizzato del visitatore con `{REMOTE_IP}` e un blocco di indirizzi di copia con `[EMAIL_COPY]…[/EMAIL_COPY]`. I segnaposto sconosciuti vengono rimossi. Il testo **In caso di errore** non sostituisce i valori dei campi del modulo.
:::

:::note
Nei corpi email **Recipient template** e **Copia modello** puoi inserire il valore di qualsiasi campo del modulo con `{Field}`, l'indirizzo anonimizzato del visitatore con `{REMOTE_IP}`, l'indirizzo della pagina con `{FORM_URL}` e la data con `{DATE:format}`. I segnaposto sconosciuti vengono rimossi.
:::

:::note
Nel layout HTML personalizzato, i tag `{Field}`, `{LABEL:Field}` e `{ERROR:Field}` inseriscono un controllo di campo, la sua etichetta e il suo testo di errore. I blocchi tra `[IF_ERROR:Field]` e `[/IF_ERROR]` compaiono solo quando quel campo non supera il controllo; usa `[ELSE_ERROR:Field]` e `[/ELSE_ERROR]` per il caso positivo.
:::

:::tip
Aggiungi un campo **Pulsante di invio** alla fine del modulo in modo che i visitatori possano inviarlo.
:::

:::tip
Con **Salva i risultati del modulo** attivo, usa **Scarica** nella scheda **Risultato** per esportare gli invii memorizzati.
:::

:::tip
**Consenti download** crea un link pubblico con la chiave API. Usa **Reimposta** per creare una nuova chiave, poi copia il link.
:::

## Vedi anche {/* #see-also */}

- [Generatore di moduli email [vecchio]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [E-card](24-ecard.md)
