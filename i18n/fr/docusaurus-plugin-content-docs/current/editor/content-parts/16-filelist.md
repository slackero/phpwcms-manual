---
title: Liste de fichiers
description: Publier des fichiers sélectionnés du centre de fichiers sous forme de liste de téléchargement avec texte facultatif.
sidebar_position: 16
---

# Liste de fichiers

Utilisez la partie de contenu **Liste fichiers** pour publier des fichiers du centre de fichiers sous forme de liste ordonnée de téléchargement. Vous choisissez les fichiers, définissez leur nom d'affichage, titre, cible, taille de vignette et ligne de copyright, et ajoutez un texte d'introduction au-dessus de la liste.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu File list avec le modèle, la sélection de fichiers et le champ de description](/img/manual/fr/filelist/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle pour la liste de téléchargement. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Download | Activez **Direct** pour lier directement le fichier au lieu d'utiliser le gestionnaire de téléchargement. Cette option est désactivée lorsque l'archive de fichiers bloque l'accès direct. |
| Files | Sélectionnez les fichiers dans le centre de fichiers. Utilisez les boutons fléchés pour changer l'ordre et le bouton de retrait pour supprimer un fichier. |
| Description | Saisissez une ligne par fichier. Séparez les parties par une barre verticale : `description \| display name \| title \| target \| imagesize \| copyright \| custom URL`. |
| Text | Ajoutez un texte qui apparaît au-dessus de la liste de fichiers. |

## Remarques {/* #notes */}
:::note
La ligne **Description** appartient au fichier situé à la même position dans la liste **Fichiers**. L'indication sous le champ liste les colonnes dans l'ordre.
:::

:::note
Dans la partie **Cible**, saisissez `_blank`, `_parent` ou `_self`. Si elle est vide, le lien s'ouvre dans une nouvelle fenêtre. Toute autre valeur est traitée comme une URL de lien personnalisée, et le mot suivant est sa cible.
:::

:::note
Définissez la partie **imagesize** pour les fichiers d'image afin d'afficher une vignette de cette taille. Laissez-la vide pour afficher l'icône de fichier à la place.
:::

:::note
Le jeu de modèles propose des variantes telles que des grilles de cartes et des listes compactes sur une ligne. Sélectionnez la variante dans le champ **Gabarit**.
:::

:::note
La partie **display name** remplace le vrai nom de fichier dans la liste. Laissez-la vide pour afficher le vrai nom de fichier.
:::

:::note
La partie **Titre** apparaît comme titre du lien. Laissez-la vide pour n'afficher aucun titre.
:::

:::note
La partie **Copyright** apparaît à côté de l'entrée du fichier là où le modèle la place.
:::

:::note
La partie **custom URL** fait pointer le nom de fichier vers cette adresse au lieu du téléchargement. Ajoutez une cible après l'URL si nécessaire.
:::

:::note
Chaque entrée de fichier affiche son extension, sa taille, sa date et son compteur de téléchargements là où le modèle les place. Le compteur de téléchargements de chaque fichier compte les clics sur le lien de téléchargement.
:::

:::note
L'ordre de la liste **Fichiers** est l'ordre sur le site web. Utilisez les boutons fléchés pour déplacer un fichier vers le haut ou vers le bas.
:::

:::tip
La ligne **Description** reste avec le fichier situé à la même position. Réordonnez les fichiers et vérifiez que les lignes correspondent toujours.
:::

:::tip
Le champ **Texte brut** est affiché au-dessus de la liste de téléchargement. Utilisez-le pour expliquer les fichiers.
:::

:::tip
Rendez le fichier public et actif dans le centre de fichiers avant de le sélectionner ici.
:::

:::warning
Seuls les fichiers publics, actifs et situés dans une catégorie publique apparaissent dans la boîte de sélection de fichiers. Les fichiers nécessitant une connexion frontend ne sont pas listés dans la boîte de sélection. Vérifiez d'abord l'accès du fichier dans le centre de fichiers.
:::

:::warning
Avec **Direct** activé, le lien pointe vers le fichier dans l'archive de fichiers. Cela ne fonctionne que lorsque l'archive de fichiers autorise l'accès direct.
:::

:::warning
Si la liste de fichiers est vide, la partie de contenu n'affiche rien.
:::

## Voir aussi {/* #see-also */}
- [Liste de liens](08-linklist.md) pour lister des liens au lieu de fichiers
- [Centre de fichiers](../files-images/01-file-center.md)
- [Téléverser des fichiers](../files-images/02-upload-files.md)
