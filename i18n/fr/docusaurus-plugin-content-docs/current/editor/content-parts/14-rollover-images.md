---
title: Images rollover
description: Afficher une grande image qui change lorsque le visiteur survole une rangée de vignettes.
sidebar_position: 14
---

# Images rollover

Utilisez la partie de contenu **Images rollover** pour afficher une grande image avec une rangée de petites vignettes. La première image de la liste est la vue grande ; lorsque le visiteur survole une vignette, la grande image devient celle de la vignette et la couche de légende est mise à jour.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Rollover images avec la liste d'images et les tailles d'image de référence](/img/manual/fr/rollover-images/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle pour la sortie. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Plain text | Ajoutez un texte qui apparaît à droite des images. Les sauts de ligne sont conservés. |
| Image | Sélectionnez les images dans le centre de fichiers. Utilisez les boutons fléchés pour changer l'ordre. La première image est la vue grande. |
| Caption | Saisissez une ligne par image. Le numéro de ligne correspond au numéro de l'image. La ligne est utilisée comme texte alternatif, titre et texte de la couche de légende. |
| Zoom | Ouvre l'image agrandie dans une fenêtre popup lorsque vous cliquez sur une vignette. |
| **Images de référence grandes** |  |
| Max width | Définissez la largeur maximale de la grande image en pixels. |
| Max height | Définissez la hauteur maximale de la grande image en pixels. |
| Border | Définissez la largeur de bordure de la grande image en pixels. |
| **Images de référence petites** |  |
| Alignment | Choisissez **Horizontal** pour placer toutes les vignettes sur une rangée, ou **Vertical** pour placer une vignette par ligne. |
| Cell position | Définissez l'alignement de chaque cellule de vignette. Choisissez une combinaison de left, center ou right avec top, middle ou bottom. |
| Block w | Définissez la largeur disponible pour la rangée de vignettes en pixels. |
| Block h | Définissez la hauteur disponible pour la rangée de vignettes en pixels. |
| Image space | Définissez l'espacement en pixels entre les vignettes. |
| Border | Définissez la largeur de bordure des vignettes en pixels. |

## Remarques {/* #notes */}
:::note
Chaque image, y compris la première, apparaît comme vignette. Survoler une vignette remplace la grande image.
:::

:::note
La taille des vignettes est calculée à partir des valeurs **Block w** et **Block h**, d'**Espacement des images** et du nombre de vignettes. Le résultat est d'au moins 10 pixels.
:::

:::note
La largeur de la grande image est limitée à la largeur de la zone de contenu.
:::

:::note
**Zoom** ouvre une fenêtre popup. Cette partie de contenu n'utilise pas de lightbox.
:::

:::note
La couche de légende n'affiche que la première ligne de légende.
:::

:::tip
La grande image est échangée avec la vignette affichée en grand. Pour une meilleure qualité, utilisez des images de taille similaire.
:::

:::tip
Le champ **Texte brut** apparaît à droite du bloc d'images. Gardez-le court pour que les images aient de la place.
:::

:::tip
Passez l'**Alignement** sur **Vertical** lorsque vous avez beaucoup de vignettes et qu'elles ne tiennent pas sur une seule rangée.
:::

:::warning
Il vous faut au moins deux images. Avec une seule image, la rangée de vignettes n'apparaît pas.
:::

## Voir aussi {/* #see-also */}
- [Images](09-images.md) et [Images `<div>`](10-images-div.md) pour des galeries avec lightbox et davantage d'options de mise en page
- [Images spéciales](11-images-special.md)
