---
title: Ricetta
description: Mostra una ricetta strutturata con ingredienti, tempo di preparazione, valori nutrizionali e difficoltà.
sidebar_position: 32
---

# Ricetta

Usa il content part **Ricetta** per memorizzare una ricetta con ingredienti, tempi, valori nutrizionali, difficoltà e passaggi di preparazione. Usa le parole chiave e i campi per filtrare o elencare ricette.

![Impostazioni Recipe nell'editor degli articoli](/img/manual/it/recipe/01-editor.webp)

## Aggiungere questo content part {/* #add-this-content-part */}

1. Apri **Articoli** nel menu principale e scegli **Amministrazione articoli**.
2. Espandi il livello e fai clic sul pulsante matita nella riga dell'articolo.
3. Scegli il tipo di contenuto nell'elenco a discesa e fai clic su **Aggiungi nuova parte di contenuto**.
4. Compila il modulo e fai clic su **Salva & chiudi**.

## Campi {/* #fields */}

| Campo | Scopo |
| --- | --- |
| Keywords | Parole chiave separate da virgole per categorie e filtri. Riutilizza le parole chiave delle ricette precedenti con il selettore di parole chiave. |
| Template | Layout della ricetta. |
| Zutaten (Ingredients) | Righe degli ingredienti. Una riga che inizia con `*` avvia un titolo di gruppo. Un `\|` separa quantità e ingrediente. |
| Zuber.Zeit (Preparation time) | Tempo di preparazione in minuti, più un testo **Aggiunta** facoltativo. |
| Nährwert (Nutritional value) | Valore energetico in kJ, più un testo **Aggiunta** facoltativo. |
| Schwierigkeit (Difficulty) | Difficoltà da 1 a 5. |
| Zubereitung (Preparation) | Istruzioni passo per passo nell'editor di testo formattato. |

Esempio di righe di ingredienti:

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Note {/* #notes */}

:::note
Una riga senza `|` mostra l'intera riga senza quantità.
:::

:::note
Scrivi un ingrediente per riga. Quantità e ingrediente si separano in corrispondenza del primo `|`.
:::

:::note
Avvia un nuovo gruppo di ingredienti con `*` seguito dal testo del titolo sulla stessa riga, ad esempio `* Dough`. Un `*` da solo produce un titolo vuoto.
:::

:::note
Il valore di difficoltà viene passato al layout come numero da 1 a 5.
:::

:::note
Titolo e sottotitolo del content part compaiono solo quando il layout selezionato li stampa.
:::

:::note
L'energia è memorizzata in kJ. Il layout può anche mostrare il valore in kcal.
:::

:::note
Le parole chiave aiutano filtri ed elenchi a trovare le ricette. Separa più parole chiave con virgole.
:::

:::note
Alcuni campi della ricetta usano etichette tedesche nel modulo. Le etichette nella tabella sopra corrispondono al testo del modulo.
:::

## Vedi anche {/* #see-also */}

- [FAQ](33-faq.md)
- [CP personalizzato](36-custom-cp.md)
- [Teaser/link articolo](17-teaser-link-article.md)
