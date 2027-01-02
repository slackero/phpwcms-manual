---
title: "Images <div>"
description: "Afficher une galerie d'images en grille ou en curseur avec un texte d'introduction facultatif et des champs personnalisés."
sidebar_position: 10
---

# Images &lt;div&gt;

Utilisez la partie de contenu **Images `<div>`** pour afficher une galerie d'images construite à partir de sections de modèle structurées. Vous pouvez choisir un modèle de grille ou de curseur, ajouter un texte d'introduction au-dessus de la galerie et remplir les champs personnalisés définis par le modèle ; la partie de contenu n'a pas de sélecteur de position, c'est donc le modèle qui contrôle le placement.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Images div avec les options de galerie et la liste d'images](/img/manual/fr/images-div/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle de galerie, par exemple un modèle de grille, de grille de cartes ou de curseur. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Image alignment | Centrez les images horizontalement, verticalement ou les deux. L'option n'est disponible que lorsque **Largeur max.** et **Hauteur max.** sont tous deux définis. |
| Max width | Définissez la largeur maximale des vignettes en pixels. |
| Max height | Définissez la hauteur maximale des vignettes en pixels. |
| Crop thumbnail | Recadrez les vignettes à la taille donnée au lieu de les mettre à l'échelle proportionnellement. L'option n'est disponible que lorsque les deux tailles sont définies. |
| Images max. | Limitez le nombre d'images affichées. Laissez le champ vide pour afficher toutes les images. |
| Select images randomly | Mélangez les images avant leur affichage. |
| Column | Définissez le nombre d'images par ligne. |
| Image space | Définissez la valeur d'espacement que le modèle utilise entre les images. |
| Click enlarge | Liez chaque image à une version plus grande. |
| Gallery image | Regroupez les images pour la lightbox. Cette option active aussi **Clicker pour agrandir**. |
| Hide caption for thumbnails | N'affichez pas de légendes pour les images. |
| Images | Sélectionnez les images dans le centre de fichiers. Utilisez les boutons fléchés pour changer l'ordre et le bouton de retrait pour supprimer une image. |
| Caption | Saisissez une ligne par image. Le numéro de ligne correspond au numéro de l'image. Séparez les parties par une barre verticale : `caption \| alt \| link target \| title \| copyright`. |
| Custom fields | Remplissez les champs que le modèle de mise en page d'article définit pour le modèle sélectionné. |
| Text | Ajoutez un texte d'introduction. Il apparaît là où le modèle le place, généralement au-dessus de la galerie. |

## Remarques {/* #notes */}
:::note
Une ligne de légende peut définir le texte alternatif, la cible du lien, le titre et le copyright. Les parties vides utilisent les valeurs stockées pour l'image dans le centre de fichiers.
:::

:::note
Lorsqu'une image n'a pas de texte de légende, le modèle peut afficher un bloc de repli à la place.
:::

:::note
Les modèles de curseur utilisent les valeurs **Colonnes** et **Espacement des images** pour construire leurs diapositives et indicateurs.
:::

:::note
Les champs personnalisés appartiennent au modèle sélectionné. Changez de modèle pour voir les champs qu'il fournit.
:::

:::note
Le champ **Texte brut** apparaît là où le modèle sélectionné le place. Les modèles de grille l'affichent au-dessus de la galerie.
:::

:::warning
La galerie n'est pas rendue lorsqu'aucun modèle n'est trouvé. Assurez-vous qu'un modèle est disponible pour le jeu de modèles sélectionné.
:::

:::tip
**Alignement de l’image** et **Recadrer** nécessitent les deux champs de taille. Remplissez d'abord **Largeur max.** et **Hauteur max.**.
:::

## Voir aussi {/* #see-also */}
- [Images](09-images.md) pour une galerie simple en tableau
- [Images spéciales](11-images-special.md) pour des onglets d'information par image
- [Centre de fichiers](../files-images/01-file-center.md)
