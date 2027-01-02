---
title: CP personalizzato
description: Mostra righe di dati strutturati usando campi e layout definiti in Custom Content Parts.
sidebar_position: 36
---

# CP personalizzato

Usa il content part **Custom CP** per mostrare record di dati basati su una definizione dell'area di amministrazione **Custom Content Parts**. Un amministratore imposta campi, modalità e layout; gli editori compilano i valori per ogni articolo.

![Impostazioni Custom CP nell'editor degli articoli](/img/manual/it/custom-cp/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Template | Layout per questo content part personalizzato. I template per la stessa definizione compaiono per primi. |
| Item | Un record di dati. In modalità **Elemento singolo**, il modulo mostra un record. In modalità **Ripetitore (Elenco)**, fai clic su **Aggiungi nuova parte contenuto** per creare altri record, trascina la maniglia per riordinarli e usa il pulsante cestino per eliminare un record. |
| Definition fields | I campi definiti dall'amministratore. Ogni etichetta, tipo di campo e istruzione proviene dalla definizione. |

### Tipi di campo {/* #field-types */}

| Campo | Scopo |
| --- | --- |
| Text (Single line) | Testo su una riga. |
| Textarea | Testo su più righe, facoltativamente renderizzato come HTML o Markdown. |
| WYSIWYG Editor | Contenuto di testo formattato nell'editor. |
| Dropdown (Select) | Seleziona un'opzione da un menu. |
| Radio (Option) | Seleziona un'opzione da pulsanti di opzione. |
| Checkbox / Toggle | Interruttore attivo o disattivato. |
| Integer Number | Numero intero. |
| Decimal / Float | Numero con decimali. |
| Color Picker | Valore di colore. |
| Date | Valore di data. |
| File Download | File selezionato dal file center. |
| Image Picker | Immagine selezionata dal file center. |
| URL / Link | Indirizzo web o link. |

## Note {/* #notes */}

:::note
Le definizioni vengono create e modificate in **Design → Custom Content Parts**. Gli amministratori costruiscono lì campi e modalità e progettano il template di output. Vedi [Creare e progettare content part personalizzati](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Elemento singolo** mostra un record con tutti i campi. **Ripetitore (Elenco)** mostra uno o più record in un elenco ordinabile.
:::

:::note
Il modulo mostra solo i campi definiti per il content part personalizzato selezionato. Etichette e istruzioni dei campi provengono dalla definizione.
:::

:::note
I campi di testo possono essere renderizzati come testo semplice, HTML, Markdown o WYSIWYG a seconda della definizione del campo. Usa il campo come configurato dall'amministratore.
:::

:::note
I valori possono usare i tag di lingua `@@...@@`. phpwcms sostituisce ogni tag con la traduzione per la lingua del visitatore.
:::

:::note
Seleziona **Modello** per usare un layout preparato per questa definizione. Il layout predefinito si applica quando non è selezionato alcun template.
:::

:::warning
Le modifiche a una definizione influiscono su tutti i content part che la usano.
:::

## Vedi anche {/* #see-also */}

- [Creare e progettare content part personalizzati](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Ricetta](32-recipe.md)
- [Schede](35-tabs.md)
- [Lingue](../languages/01-languages.md)
