---
title: Recipe
description: Display a structured recipe with ingredients, preparation time, nutrition, and difficulty.
sidebar_position: 32
---

# Recipe

Use the **Recipe** content part to store one recipe with ingredients, times, nutrition, difficulty, and preparation steps. Use the keywords and fields to filter or list recipes.

![Recipe settings in the article editor](/img/manual/recipe/01-editor.webp)

## Add this content part

1. Open **Articles** in the main menu and choose **Article center**.
2. Expand the level and click the pencil button on the article row.
3. Choose the content type in the drop-down list and click **Add new content part**.
4. Fill in the form and click **Save & close**.

## Fields

| Field | Purpose |
| --- | --- |
| Keywords | Comma-separated keywords for categories and filters. Reuse keywords from earlier recipes with the keyword picker. |
| Template | Layout of the recipe. |
| Zutaten (Ingredients) | Ingredient lines. A line starting with `*` starts a group heading. A `\|` separates amount and ingredient. |
| Zuber.Zeit (Preparation time) | Preparation time in minutes, plus optional **Addition** text. |
| Nährwert (Nutritional value) | Energy value in kJ, plus optional **Addition** text. |
| Schwierigkeit (Difficulty) | Difficulty from 1 to 5. |
| Zubereitung (Preparation) | Step-by-step instructions in the rich-text editor. |

Example ingredient lines:

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Notes

:::note
A line without `|` shows the whole line without an amount.
:::

:::note
Write one ingredient per line. The amount and ingredient split at the first `|`.
:::

:::note
Start a new ingredient group with `*` followed by the heading text on the same line, for example `* Dough`. A bare `*` produces an empty heading.
:::

:::note
The difficulty value is passed to the layout as a number from 1 to 5.
:::

:::note
The content part title and subtitle appear only when the selected layout prints them.
:::

:::note
Energy is stored in kJ. The layout can also show the value in kcal.
:::

:::note
Keywords help filters and lists find recipes. Separate multiple keywords with commas.
:::

:::note
Some recipe fields use German labels in the form. The labels in the table above match the form text.
:::

## See also

- [FAQ](33-faq.md)
- [Custom CP](36-custom-cp.md)
- [Teaser/link article](17-teaser-link-article.md)
