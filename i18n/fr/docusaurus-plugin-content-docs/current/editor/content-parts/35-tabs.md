---
title: Onglets
description: Afficher des onglets ou sections d'accordéon titrés dans une partie de contenu, ou regrouper plusieurs parties de contenu.
sidebar_position: 35
---

# Onglets

Utilisez la partie de contenu **Onglets** pour afficher plusieurs sections titrées qui changent sans recharger la page, pour des détails de produit, des instructions ou des questions. Vous pouvez aussi regrouper des parties de contenu distinctes dans un bloc d'onglets ou d'accordéon.

![Paramètres de la partie de contenu Tabs dans l'éditeur d'article](/img/manual/fr/tabs/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page du bloc d'onglets, par exemple des onglets ou un accordéon. |
| Disable WYSIWYG editor | Utilise un champ de texte brut pour le corps des onglets au lieu de l'éditeur de texte enrichi. |
| Add tab | Ajoute un nouvel onglet à la liste. Faites glisser la poignée pour réordonner les onglets. Utilisez le bouton corbeille pour supprimer un onglet. |
| Tab | Titre affiché sur l'onglet ou l'en-tête d'accordéon. |
| Headline | Titre facultatif au-dessus du corps de l'onglet. |
| Link | Lien read-more facultatif pour l'onglet. |
| Text (multi-line) | Corps de l'onglet. Le libellé est **WYSIWYG html** lorsque **Désactiver l'éditeur WYSIWYG** est coché, et **Texte (multi-lignes)** lorsque l'éditeur est activé. |
| Eye button | Affiche ou masque l'onglet dans le frontend. Un onglet masqué conserve son contenu. |
| Custom fields | Des champs supplémentaires définis par le modèle sélectionné apparaissent pour chaque onglet. |

## Remarques {/* #notes */}
:::note
Le texte des onglets est inclus dans la recherche des articles.
:::

:::note
Le bouton œil actif affiche l'onglet. Un œil barré masque l'onglet sans supprimer son contenu.
:::

:::note
Ajoutez un **En-tête** lorsque le corps de l'onglet a besoin de son propre titre. Ce titre est distinct du titre de l'onglet.
:::

:::note
Un **Liens** ajoute un lien read-more à l'onglet. Il ne remplace pas le corps de l'onglet.
:::

:::note
Les champs personnalisés n'apparaissent que lorsque le modèle sélectionné les définit. Les libellés des champs proviennent de la définition du modèle.
:::

:::note
Les titres d'onglets et les textes personnalisés acceptent les balises de langue `@@...@@`. phpwcms les remplace par la traduction pour la langue du visiteur.
:::

## Regrouper des parties de contenu avec Subsection {/* #group-content-parts-with-subsection */}
Utilisez le paramètre **Sous-section** des paramètres communs de partie de contenu pour combiner plusieurs parties de contenu en un bloc d'onglets ou d'accordéon.

1. Définissez **Montrer** de chaque partie de contenu sur la même zone, généralement **Colonne principale**.
2. Définissez **Sous-section** sur **Onglets** ou **Accordéon**.
3. Saisissez le même **Numéro** pour toutes les parties de contenu qui vont ensemble.
4. Saisissez un **Titre de la sous-section** lorsque le bloc a besoin d'un titre.
5. Enregistrez les parties de contenu. Elles apparaissent ensemble dans un seul bloc dans l'ordre de l'article.

Les parties de contenu avec des valeurs **Numéro** différentes forment des blocs d'onglets ou d'accordéon séparés.

## Voir aussi {/* #see-also */}
- [FAQ](33-faq.md)
- [Langues](../languages/01-languages.md)
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
