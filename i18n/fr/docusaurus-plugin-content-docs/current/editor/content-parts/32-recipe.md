---
title: Recette
description: Afficher une recette structurée avec ingrédients, temps de préparation, valeurs nutritionnelles et difficulté.
sidebar_position: 32
---

# Recette

Utilisez la partie de contenu **Recette** pour stocker une recette avec ingrédients, temps, valeurs nutritionnelles, difficulté et étapes de préparation. Utilisez les mots-clés et les champs pour filtrer ou lister les recettes.

![Paramètres de recette dans l'éditeur d'article](/img/manual/fr/recipe/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Keywords | Mots-clés séparés par des virgules pour les catégories et les filtres. Réutilisez les mots-clés de recettes précédentes avec le sélecteur de mots-clés. |
| Template | Mise en page de la recette. |
| Zutaten (Ingredients) | Lignes d'ingrédients. Une ligne commençant par `*` commence un titre de groupe. Un `\|` sépare la quantité et l'ingrédient. |
| Zuber.Zeit (Preparation time) | Temps de préparation en minutes, plus un texte **Supplémentaire** facultatif. |
| Nährwert (Nutritional value) | Valeur énergétique en kJ, plus un texte **Supplémentaire** facultatif. |
| Schwierigkeit (Difficulty) | Difficulté de 1 à 5. |
| Zubereitung (Preparation) | Instructions étape par étape dans l'éditeur de texte enrichi. |

Exemple de lignes d'ingrédients :

```text
* Dough
250 g | Flour
2 | Eggs
Salt
```

## Remarques {/* #notes */}
:::note
Une ligne sans `|` affiche toute la ligne sans quantité.
:::

:::note
Écrivez un ingrédient par ligne. La quantité et l'ingrédient se séparent au premier `|`.
:::

:::note
Commencez un nouveau groupe d'ingrédients avec `*` suivi du texte du titre sur la même ligne, par exemple `* Dough`. Un `*` seul produit un titre vide.
:::

:::note
La valeur de difficulté est transmise à la mise en page sous forme de nombre de 1 à 5.
:::

:::note
Le titre et le sous-titre de la partie de contenu n'apparaissent que lorsque la mise en page sélectionnée les affiche.
:::

:::note
L'énergie est stockée en kJ. La mise en page peut aussi afficher la valeur en kcal.
:::

:::note
Les mots-clés aident les filtres et les listes à trouver les recettes. Séparez plusieurs mots-clés par des virgules.
:::

:::note
Certains champs de recette utilisent des libellés allemands dans le formulaire. Les libellés du tableau ci-dessus correspondent au texte du formulaire.
:::

## Voir aussi {/* #see-also */}
- [FAQ](33-faq.md)
- [Custom CP](36-custom-cp.md)
- [Article teaser/lien](17-teaser-link-article.md)
