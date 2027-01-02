---
title: Images spéciales
description: Afficher une galerie où chaque image a sa propre vignette, image de zoom, légende, texte d'information et URL.
sidebar_position: 11
---

# Images spéciales

Utilisez la partie de contenu **Images spéciales** pour afficher une galerie où chaque image est une entrée avec ses propres paramètres. Chaque entrée peut avoir une vignette et une image de zoom distinctes, une légende, un texte d'information, une URL et des champs personnalisés, ce qui permet d'afficher un fichier comme petit aperçu et un autre fichier comme vue agrandie.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Images special avec les options globales et les entrées d'image](/img/manual/fr/images-special/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle de galerie. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Image alignment | Centrez les images horizontalement, verticalement ou les deux. L'option n'est disponible que lorsque la taille de vignette est définie. |
| Column | Définissez le nombre d'images par ligne. |
| Image space | Définissez la valeur d'espacement que le modèle utilise entre les images. |
| Thumbnail Width | Définissez la largeur de la petite vue en pixels. |
| Thumbnail Height | Définissez la hauteur de la petite vue en pixels. |
| Thumbnail Crop | Recadrez la vignette à la taille donnée au lieu de la mettre à l'échelle proportionnellement. |
| Zoom Width | Définissez la largeur de la vue agrandie en pixels. |
| Zoom Height | Définissez la hauteur de la vue agrandie en pixels. |
| Zoom Crop image | Recadrez la vue agrandie à la taille donnée au lieu de la mettre à l'échelle proportionnellement. |
| Click enlarge | Liez chaque vignette à sa vue agrandie. |
| Gallery image | Regroupez les images pour la lightbox. Cette option active aussi **Clicker pour agrandir**. |
| Hide caption for thumbnails | N'affichez pas de légendes pour les vignettes. |
| Effect 1 | Active le premier bloc d'effet facultatif du modèle. |
| Effect 2 | Active le deuxième bloc d'effet facultatif du modèle. |
| Effect 3 | Active le troisième bloc d'effet facultatif du modèle. |
| Thumbnail | Sélectionnez l'image affichée comme petite vue. Une entrée sans vignette n'est pas affichée. |
| Zoomed view | Sélectionnez l'image affichée comme vue agrandie. Si vous laissez vide, le fichier de la vignette est utilisé. |
| Caption | Saisissez la ligne de légende avec des parties séparées par une barre verticale : `caption \| alt \| link target \| title \| copyright`. Les parties vides utilisent les valeurs du centre de fichiers de l'image de vignette. |
| Info text | Ajoutez un texte pour cette image. Il apparaît sous ou à côté de l'image là où le modèle le place. |
| URL | Saisissez une adresse web pour cette image. Ajoutez une cible comme deuxième mot pour définir où le lien s'ouvre. |
| Custom fields | Remplissez les champs que le modèle de mise en page d'article définit pour le modèle sélectionné. |
| Active | Désactivez une entrée pour la masquer sans la supprimer. |
| HTML editor | Ajoutez un texte qui remplit la zone de texte principale du modèle. |

## Remarques {/* #notes */}
:::note
La vignette et la vue agrandie sont des fichiers indépendants. Vous pouvez afficher un petit aperçu et un autre fichier, plus grand, au clic.
:::

:::note
Les trois interrupteurs d'effet ne fonctionnent que lorsque le modèle sélectionné contient un bloc d'effet correspondant.
:::

:::tip
Pour rendre l'image cliquable, définissez la cible du lien dans la ligne **Texte de remlacement**. Le champ **Site web (URL)** est disponible pour le modèle comme lien et n'enveloppe pas l'image elle-même.
:::

:::warning
Une entrée dont **Actif** est désactivé reste dans le backend mais n'est pas affichée sur le site web.
:::

:::warning
La galerie n'est pas rendue lorsqu'aucun modèle n'est trouvé.
:::

## Voir aussi {/* #see-also */}
- [Images `<div>`](10-images-div.md) pour une galerie standard
- [Images](09-images.md) pour la galerie classique en tableau
- [Centre de fichiers](../files-images/01-file-center.md)
