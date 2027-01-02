---
title: Variabili PHP
description: Imposta valori personalizzati per un articolo che script del sito e tag di sostituzione possono leggere.
sidebar_position: 30
---

# Variabili PHP

Usa il content part **Variabili PHP** per memorizzare valori personalizzati per la pagina. Non mostra nulla nella pagina; script del sito e tag di sostituzione leggono i valori, così puoi impostare opzioni per ogni articolo senza cambiare codice.

![Blocco PHP variables nell'editor degli articoli](/img/manual/it/php-variables/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Variables | Valori personalizzati nel formato `key = value`, una coppia per riga. Metti i valori di testo tra virgolette. Sono accettati numeri e valori `true` o `false`. |

Esempio:

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Scrivere i valori {/* #writing-values */}

- Metti ogni coppia `key = value` sulla propria riga.
- Metti i valori di testo tra virgolette doppie, soprattutto il testo con spazi o punteggiatura.
- Scrivi i numeri senza virgolette e gli interruttori come `true` o `false`.
- Ometti una chiave quando l'articolo non deve fornire un valore per essa.

## Note {/* #notes */}

:::note
Il content part non ha output nel frontend. Unisce i suoi valori nell'array globale dei valori personalizzati per la pagina corrente.
:::

:::note
Un campo vuoto non aggiunge valori.
:::

:::note
I nomi delle chiavi dipendono dalla configurazione del sito.
:::

:::note
Riutilizza nomi di chiavi di altri articoli che funzionano con lo stesso script del sito.
:::

:::note
Il content part stesso non aggiunge titolo o contenuto visibile. Le impostazioni comuni **Space before** e **Space after** si applicano comunque.
:::

:::note
Se rimuovi il content part, i valori non sono più forniti per la pagina.
:::

:::note
I valori possono essere letti da script del sito e tag di sostituzione. Le modifiche al comportamento dello script si fanno fuori dall'editor degli articoli.
:::

:::tip
Chiedi all'integratore del sito quali chiavi sono disponibili.
:::

:::warning
Se due content part nella stessa pagina usano la stessa chiave, vince il content part che compare più avanti nella pagina.
:::

:::warning
I valori sono disponibili per l'intera pagina, non solo per l'articolo in cui compare questo content part.
:::

## Vedi anche {/* #see-also */}

- [Tag di sostituzione](../../integrator/replacement-tags/01-overview.md)
- [Script frontend](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Alias content part](29-contentpart-alias.md)
