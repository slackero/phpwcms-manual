---
title: Images
description: Placer une galerie d'images du centre de fichiers en colonnes avec légendes, zoom et lightbox.
sidebar_position: 9
---

# Images

Utilisez la partie de contenu **Galerie d’images** pour afficher une galerie d'images du centre de fichiers. Vous choisissez les images, les disposez en colonnes, ajoutez une ligne de légende par image, et pouvez agrandir les images au clic dans une popup ou une lightbox et recadrer les vignettes à une taille fixe.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Images avec la liste d'images et les options de galerie](/img/manual/fr/images/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle de galerie. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Images | Sélectionnez les images dans le centre de fichiers. Utilisez les boutons fléchés pour changer l'ordre et le bouton de retrait pour supprimer une image. L'ordre de la liste est l'ordre d'affichage. |
| Position | Placez la galerie en haut à gauche, en haut au centre, en haut à droite, en bas à gauche, en bas au centre, en bas à droite, flottant à gauche ou flottant à droite du flux de l'article. |
| Table | Affichez les images dans un tableau HTML au lieu de conteneurs `div`. Activez cette option lorsque vous avez besoin d'une mise en page en tableau. |
| Max width | Définissez la largeur maximale des vignettes en pixels. |
| Max height | Définissez la hauteur maximale des vignettes en pixels. |
| Crop thumbnail | Recadrez les vignettes à la taille donnée au lieu de les mettre à l'échelle proportionnellement. |
| Images max. | Affichez uniquement les premières images de la liste. Choisissez **Tous** pour afficher toutes les images. |
| Select images randomly | Mélangez les images avant leur affichage. Combinez avec **Limiter les images de la liste** pour un teaser aléatoire. |
| Column | Définissez le nombre d'images par ligne. |
| Image space | Définissez l'espacement en pixels entre les colonnes d'images en mode tableau. |
| Click enlarge | Liez chaque vignette à une version plus grande de l'image. |
| Gallery image | Regroupez les images pour la lightbox. Cette option active aussi **Clicker pour agrandir**. |
| Hide caption for thumbnails | N'affichez pas les légendes sous les vignettes. |
| Caption | Saisissez une ligne par image. Le numéro de ligne correspond au numéro de l'image. Séparez les parties par une barre verticale : `caption \| alt \| link target \| title \| copyright`. |

## Remarques {/* #notes */}
:::note
Les images apparaissent dans le même ordre que dans la liste **Galerie d’images**.
:::

:::note
Lorsque **Image de galerie** est activé, toutes les images de la partie de contenu s'ouvrent dans un même groupe de lightbox.
:::

:::note
**Largeur max.** et **Hauteur max.** définissent la taille des vignettes. L'image originale reste inchangée dans le centre de fichiers.
:::

:::note
**Clicker pour agrandir** sans **Image de galerie** ouvre l'image agrandie dans une fenêtre popup.
:::

:::note
**Image de galerie** ouvre l'image agrandie dans une lightbox et permet aux visiteurs de passer d'une image à l'autre dans toute la galerie.
:::

:::tip
**Limiter les images de la liste** et **Image aléatoire** fonctionnent ensemble. Par exemple, sélectionnez 20 images, activez **Image aléatoire** et définissez **Limiter les images de la liste** sur 3 pour afficher 3 images aléatoires.
:::

:::tip
**Espacement des images** n'affecte l'espacement que lorsque **Tableau** est activé. Sans **Tableau**, le modèle contrôle l'espacement.
:::

:::warning
Si une ligne de légende contient une cible de lien, cliquer sur l'image ouvre ce lien au lieu de l'image agrandie.
:::

:::warning
**Image aléatoire** s'exécute à chaque chargement de la page. L'ordre peut changer entre les visites.
:::

## Voir aussi {/* #see-also */}
- [Images `<div>`](10-images-div.md) et [Images spéciales](11-images-special.md) pour des galeries avec davantage d'options de mise en page
- [Images rollover](14-rollover-images.md)
- [Centre de fichiers](../files-images/01-file-center.md)
