---
title: "Texte avec image"
description: "Insérer du texte enrichi avec une image et choisir sa position, sa taille, sa légende et son comportement de zoom."
sidebar_position: 1
---

# Texte avec image

Utilisez la partie de contenu **Texte +image** pour associer un bloc de texte enrichi à une image du centre de fichiers. Vous choisissez la position de l'image par rapport au texte, sa taille et le comportement de la légende ; sans image, la partie de contenu affiche uniquement le texte.

![Le formulaire de la partie de contenu Text w/image avec l'éditeur de texte, le sélecteur d'image et les options de position](/img/manual/fr/text-with-image/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| HTML text | Saisissez le texte principal. Le champ utilise l'éditeur de texte enrichi que vous avez configuré pour votre compte, ou son mode source. |
| Image | Choisissez une image du centre de fichiers avec le navigateur d'images, ou retirez l'image actuelle. |
| Position | Sélectionnez l'un des dix placements : en haut à gauche, en haut au centre, en haut à droite, en bas à gauche, en bas au centre, en bas à droite, flottant à gauche, flottant à droite, colonne à gauche ou colonne à droite. |
| Max width | Saisissez la largeur maximale de l'image en pixels. Laissez vide pour utiliser la largeur de contenu par défaut. |
| Max height | Saisissez la hauteur maximale de l'image en pixels. Laissez les deux champs de taille à 0 pour une mise à l'échelle proportionnelle. |
| Crop thumbnail | Activez pour recadrer l'image à la taille donnée au lieu de la mettre à l'échelle proportionnellement. |
| Click enlarge | Activez pour lier l'image au fichier original. Nécessite une lightbox sur la page. |
| Gallery image | Activez pour forcer le script de lightbox pour cette image. Cette option active aussi **Clicker pour agrandir**. |
| Hide caption for thumbnails | Activez pour masquer la légende de cette image. |
| Title | Saisissez la première ligne de la légende, dans la section **Texte de remlacement**. |
| Description | Saisissez le texte alternatif de l'image. Il s'affiche aussi comme deuxième ligne de légende. |
| Link | Saisissez une URL à appliquer autour de la légende. |
| Target | Choisissez où s'ouvre le lien de la légende : dans une nouvelle fenêtre, dans le cadre parent, dans la même fenêtre sans cadres, ou dans le même cadre ou la même fenêtre. Laissez vide pour la valeur par défaut. |

## Positions de l'image {/* #image-positions */}
- Les placements **Haut** placent l'image au-dessus du texte.
- Les placements **Bas de page** placent l'image en dessous du texte.
- Les placements **Float** font habiller l'image par le texte à gauche ou à droite.
- Les placements **Colonnes** placent l'image et le texte côte à côte en deux colonnes.

## Remarques {/* #notes */}
:::note
Les dix positions correspondent à des classes CSS définies par votre modèle. Seul le bloc de position choisi est affiché.
:::

:::note
Sans image sélectionnée, la partie de contenu affiche le texte enrichi seul.
:::

:::note
Les placements flottants utilisent une largeur maximale plus étroite pour que le texte qui habille l'image reste lisible.
:::

:::note
La valeur de **Description** sert aussi de texte alternatif pour l'accessibilité de l'image.
:::

:::note
**Cible** s'applique à la valeur **Liens** autour de la légende, pas à l'image elle-même.
:::

:::tip
**Image de galerie** implique **Clicker pour agrandir**, vous n'avez donc pas besoin d'activer les deux.
:::

:::tip
Si vous définissez une largeur et une hauteur maximales toutes deux à 0, l'image est mise à l'échelle proportionnellement pour s'adapter.
:::

:::warning
Une image agrandie ne s'ouvre dans une lightbox que si la page dispose d'un script de lightbox activé.
:::

:::warning
**Masquer la légende pour les vignettes** supprime toute sortie de légende, y compris le texte **Description**.
:::

## Voir aussi {/* #see-also */}
- [Images](09-images.md), [Images `<div>`](10-images-div.md) et [Images spéciales](11-images-special.md) pour les parties de contenu contenant uniquement des images
- [Lien et e-mail](07-link-email.md) pour du texte brut avec un seul lien
- [Centre de fichiers](../files-images/01-file-center.md)
