---
title: Newsletter
description: Consenti ai visitatori di iscriversi agli elenchi della newsletter con una mail di conferma double opt-in.
sidebar_position: 27
---

# Newsletter

Usa il content part **Invio newsletter** per aggiungere un modulo di iscrizione. I visitatori inseriscono il proprio indirizzo email e un nome facoltativo, scelgono uno o più elenchi e confermano l'iscrizione tramite una mail di verifica; il modulo newsletter usa gli indirizzi confermati per l'invio.

![Impostazioni del modulo di iscrizione alla newsletter nell'editor degli articoli](/img/manual/it/newsletter-cp/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Subscription | Elenchi offerti nel modulo. Sposta gli elenchi dalla colonna di destra a quella di sinistra. Seleziona **Tutte le iscrizioni** per offrire ogni elenco. |
| Label email | Etichetta per il campo di input dell'email. |
| Table align | Allineamento del modulo: **Standard**, **Sinistra**, **Centro** o **Destra**. |
| Label name | Etichetta per il campo di input del nome facoltativo. |
| Button text | Testo sul pulsante di invio. |
| Label subscr. | Legenda sopra le caselle di controllo degli elenchi. |
| All subscr. | Etichetta della casella di controllo di tutte le iscrizioni. |
| Info text | Paragrafo sopra il modulo. |
| Success text | Messaggio mostrato dopo un invio valido. `{NEWSLETTER_EMAIL}` viene sostituito con l'indirizzo dell'iscritto. |
| URL 1 | Pagina da aprire dopo che l'iscritto conferma l'indirizzo. |
| URL 2 | Pagina da aprire dopo che l'iscritto elimina l'indirizzo. |
| ReCAPTCHA | Protezione anti-bot: **Disattivato**, **ReCAPTCHA invisibile** o **ReCAPTCHA v2**. |
| Settings | Site key, secret key e opzioni di visualizzazione per il tipo di reCAPTCHA selezionato. |
| Regist.email | Mail di verifica per i nuovi iscritti. |
| Logoff.email | Mail per gli iscritti esistenti che aggiornano il proprio indirizzo. |
| Change.email | Mail di verifica per gli indirizzi modificati. Usa la mail di registrazione quando è vuota. |

## Note {/* #notes */}

:::note
I testi delle mail accettano `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}` e `{DATE:m/d/Y}`. Usa `[SUBJECT]...[/SUBJECT]` per impostare l'oggetto della mail.
:::

:::note
Lascia vuoto un campo mail per usare il messaggio di verifica integrato.
:::

:::note
Testo dell'etichetta e del pulsante accettano i tag di lingua `@@...@@`. Ad esempio, `@@Subscribe@@` usa la traduzione per la lingua del visitatore.
:::

:::note
Quando offri esattamente un elenco, i visitatori non vedono alcuna casella di controllo. Il modulo li iscrive a quell'elenco.
:::

:::note
I visitatori devono confermare l'indirizzo tramite la mail prima che l'indirizzo risulti verificato.
:::

:::note
Se **URL 1** o **URL 2** è vuoto, l'iscritto resta nella pagina di conferma dopo l'azione.
:::

:::note
Gli stili del modulo seguono il template attivo del sito. L'opzione di allineamento si applica dove il template la supporta.
:::

:::warning
Un iscritto che modifica un indirizzo esistente deve confermare di nuovo gli elenchi.
:::

## Vedi anche {/* #see-also */}

- [Iscrizioni alla newsletter](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Lingue](../languages/01-languages.md)
- [Modulo Newsletter](../modules/06-newsletter.md)
