---
title: Carte
description: Afficher une carte de localisation sur une image graphique téléversée avec des marqueurs cliquables et des entrées d'information.
sidebar_position: 15
---

# Carte

Utilisez la partie de contenu **Plan** pour afficher une carte de localisation sur une image de carte statique fournie par le modèle, chaque lieu étant placé comme un point sur cette image. Les visiteurs voient des marqueurs et peuvent cliquer sur l'un d'eux pour lire le titre, le code postal, la ville et le texte d'information du lieu ; la partie de contenu est basée sur des fichiers et ne se connecte pas à Google Maps ni à OpenStreetMap.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Map avec le sélecteur d'image de carte et la liste de lieux](/img/manual/fr/map/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un fichier de modèle de carte dans la liste, par exemple `default_map.html`. La liste affiche les fichiers de modèle de carte disponibles dans le jeu de modèles et ne propose pas d'option par défaut. |
| Map | Sélectionnez l'image de carte parmi les images JPG, GIF et PNG disponibles. Les lieux ne peuvent être ajoutés qu'après avoir sélectionné une image. |
| X | Définissez la position horizontale en pixels du nouveau lieu sur l'image de carte. |
| Y | Définissez la position verticale en pixels du nouveau lieu sur l'image de carte. |
| Location title | Saisissez le nom du lieu. Ce champ est obligatoire. |
| Zip, postal code | Saisissez le code postal du lieu. |
| City | Saisissez la ville du lieu. |
| Entry/info | Ajoutez la description du lieu. |
| Location list | Affiche les lieux existants avec leurs positions X et Y et leur titre. Utilisez le bouton de modification ou de suppression pour modifier un lieu. |
| Text | Ajoutez un texte d'introduction qui apparaît avec la carte. |

## Remarques {/* #notes */}
:::note
Cliquez sur **open map** à côté des champs **X** et **Y** pour choisir la position d'un clic sur l'image de carte. Les deux champs sont alors remplis.
:::

:::note
La **Liste d’endroits** s'enregistre avec le bouton **Sauvegarder** de la partie de contenu. Cliquez sur **Enregistrer & fermer** après avoir ajouté ou modifié des lieux.
:::

:::note
Chaque marqueur de lieu sur la carte est cliquable. Il ouvre l'entrée d'information de ce lieu.
:::

:::note
La liste des lieux est triée par code postal et par ville.
:::

:::note
Utilisez le champ **Texte brut** pour une introduction au-dessus ou à côté de la carte, selon le modèle.
:::

:::note
Les valeurs **X** et **Y** sont des positions en pixels sur l'image de carte. La position 0 est le coin supérieur gauche de l'image.
:::

:::note
La carte et ses marqueurs sont dessinés à partir de l'image sélectionnée et des coordonnées stockées. Le marqueur est dessiné comme un petit rectangle centré sur la position que vous définissez. L'image de carte elle-même reste inchangée.
:::

:::note
Un marqueur ouvre l'entrée d'information de son lieu sur la même page. La page affiche le titre, le code postal, la ville et le texte **Entrée/info** de ce lieu.
:::

:::note
Cliquez à nouveau sur un marqueur pour afficher un autre lieu. La carte conserve le lieu sélectionné dans l'adresse de la page.
:::

:::note
Le paramètre **Gabarit** contrôle le cadre et la boîte d'information autour de la carte. La liste affiche les fichiers de modèle de carte disponibles dans le jeu de modèles.
:::

:::note
Si le jeu de modèles n'a pas de modèle de carte, la partie de contenu utilise sa mise en page intégrée.
:::

:::tip
Les images de carte se trouvent dans le dossier map du modèle. Demandez à l'administrateur d'ajouter l'image de carte au modèle avant de créer la partie de contenu.
:::

:::warning
Vous devez sélectionner une image **Plan** avant de pouvoir ajouter des lieux.
:::

:::warning
Saisissez un **Titre de l’endroit**. L'enregistrement d'un lieu sans titre échoue avec une erreur.
:::

:::warning
**Effacer** dans la liste des lieux retire un lieu de la carte. Le lieu n'est plus affiché sur le site web par la suite.
:::

## Voir aussi {/* #see-also */}
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
- [Créer un article](../articles/01-create-article.md)
- [Parties de contenu](index.md)
