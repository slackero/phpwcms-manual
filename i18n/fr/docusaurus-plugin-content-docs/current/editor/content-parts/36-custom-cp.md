---
title: Custom CP
description: Afficher des lignes de données structurées à l'aide des champs et mises en page définis dans Custom Content Parts.
sidebar_position: 36
---

# Custom CP

Utilisez la partie de contenu **Custom CP** pour afficher des enregistrements de données basés sur une définition de la zone d'administration **Custom Content Parts**. Un administrateur définit les champs, le mode et la mise en page ; les éditeurs saisissent les valeurs pour chaque article.

![Paramètres de Custom CP dans l'éditeur d'article](/img/manual/fr/custom-cp/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page pour cette partie de contenu personnalisée. Les modèles de la même définition apparaissent en premier. |
| Item | Un enregistrement de données. En mode **Élément unique**, le formulaire affiche un enregistrement. En mode **Répéteur (Liste)**, cliquez sur **Ajouter un bloc de contenu** pour créer d'autres enregistrements, faites glisser la poignée pour les réordonner et utilisez le bouton corbeille pour supprimer un enregistrement. |
| Definition fields | Les champs définis par l'administrateur. Chaque libellé, type de champ et instruction provient de la définition. |

### Types de champs {/* #field-types */}
| Champ | Rôle |
| --- | --- |
| Text (Single line) | Texte sur une ligne. |
| Textarea | Texte multiligne, rendu éventuellement en HTML ou Markdown. |
| WYSIWYG Editor | Contenu de texte enrichi dans l'éditeur. |
| Dropdown (Select) | Sélectionne une option dans un menu. |
| Radio (Option) | Sélectionne une option parmi des boutons radio. |
| Checkbox / Toggle | Interrupteur activé ou désactivé. |
| Integer Number | Nombre entier. |
| Decimal / Float | Nombre avec décimales. |
| Color Picker | Valeur de couleur. |
| Date | Valeur de date. |
| File Download | Fichier sélectionné dans le centre de fichiers. |
| Image Picker | Image sélectionnée dans le centre de fichiers. |
| URL / Link | Adresse web ou lien. |

## Remarques {/* #notes */}
:::note
Les définitions sont créées et modifiées dans **Design → Custom Content Parts**. Les administrateurs y construisent les champs et les modes et conçoivent le modèle de sortie. Voir [Créer et concevoir des parties de contenu personnalisées](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Élément unique** affiche un enregistrement avec tous les champs. **Répéteur (Liste)** affiche un ou plusieurs enregistrements dans une liste triable.
:::

:::note
Le formulaire n'affiche que les champs définis pour la partie de contenu personnalisée sélectionnée. Les libellés et instructions des champs proviennent de la définition.
:::

:::note
Les champs de texte peuvent être rendus en texte brut, HTML, Markdown ou WYSIWYG selon la définition du champ. Utilisez le champ tel que configuré par l'administrateur.
:::

:::note
Les valeurs acceptent les balises de langue `@@...@@`. phpwcms remplace chaque balise par la traduction pour la langue du visiteur.
:::

:::note
Sélectionnez **Gabarit** pour utiliser une mise en page préparée pour cette définition. La mise en page par défaut s'applique lorsqu'aucun modèle n'est sélectionné.
:::

:::warning
Les modifications d'une définition affectent toutes les parties de contenu qui l'utilisent.
:::

## Voir aussi {/* #see-also */}
- [Créer et concevoir des parties de contenu personnalisées](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Recette](32-recipe.md)
- [Onglets](35-tabs.md)
- [Langues](../languages/01-languages.md)
