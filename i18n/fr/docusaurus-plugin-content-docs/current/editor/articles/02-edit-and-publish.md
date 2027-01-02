---
title: Modifier et publier un article
description: Ajoutez des parties de contenu à un article, modifiez ses informations et activez-le sur le site web.
sidebar_position: 2
---

# Modifier et publier un article

Un article comporte deux parties : ses informations de base et une pile de parties de contenu. Les parties de contenu contiennent ce que les visiteurs voient sur la page.

## Avant de commencer {/* #before-you-start */}
- L'article existe dans l'arborescence de structure. Voir [Créer un article](01-create-article.md).

## Ouvrir l'article {/* #open-the-article */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau qui contient l'article.
3. Cliquez sur le bouton crayon de la ligne de l'article pour ouvrir **Éditer l’article**. Le lien du titre de l'article ouvre, lui, l'aperçu dans le frontend.
   Dans l'en-tête **Éditer l’article**, cliquez sur le titre de l'article ou sur le bouton crayon pour ouvrir les informations de base.

![Article avec une partie de contenu en texte brut](/img/manual/fr/edit-and-publish/01-article-stack.webp)

La page **Éditer l’article** affiche en haut les informations de l'article : alias, catégorie, badges de statut, auteur, dates, valeur de tri et priorisation.

## Ajouter une partie de contenu {/* #add-a-content-part */}
1. Sous les informations de l'article, choisissez un type de contenu dans la liste déroulante, par exemple **Texte brut**.
2. Cliquez sur **Ajouter un nouvel élément de contenu**.
3. Renseignez le formulaire de la partie de contenu et cliquez sur **Enregistrer & fermer**.

La partie de contenu apparaît dans la liste des blocs, par exemple sous **Colonne principale** `{CONTENT}`. Chaque ligne dispose d'une poignée pour la faire glisser vers une nouvelle position, de boutons fléchés pour la déplacer vers le haut ou le bas, et de boutons pour la modifier, l'afficher ou la masquer et la supprimer. Un bouton d'aperçu **Prévisualisation** ouvre l'article dans le frontend.

## Modifier les informations de base {/* #edit-the-basic-details */}
Cliquez sur le titre de l'article ou sur le bouton crayon voisin pour rouvrir les informations de base. Utilisez les quatre onglets :

- **Contenu** : catégorie, titre, sous-titre, alias et résumé.
- **Galerie d’images** : une image pour la page de l'article et une image pour les listes d'articles.
- **Métadonnées** : titre de la page, titre de menu, mots-clés, description, auteur et interrupteurs pour les moteurs de recherche.
- **Paramètres** : visibilité et planification.

Le champ **Mots clés** de l'onglet **Métadonnées** est une liste séparée par des virgules, avec suggestions. Les tags existants du pool des catégories (articles, fichiers, actualités, calendrier) sont proposés pendant la saisie ; validez chaque terme avec la touche tabulation. Les mots-clés d'un article alimentent le filtre de tags de la partie de contenu **Lien articles**. Voir [Teaser/link article](../content-parts/17-teaser-link-article.md) et [Téléverser des fichiers](../files-images/02-upload-files.md#keywords-versus-tags).

![Onglet Settings d'un article](/img/manual/fr/edit-and-publish/02-settings-tab.webp)

Dans l'onglet **Paramètres** :

1. Activez ou désactivez **Actif**. Un article actif est publié sur le site web ; un article inactif est masqué aux visiteurs.
2. Facultatif : définissez une date **De** pour publier l'article plus tard, ou une date **Fin** pour le masquer après une certaine date.
3. Facultatif : modifiez **Valeur de tri** ou **Priorisation** pour influencer l'emplacement d'affichage de l'article.
4. Vérifiez les interrupteurs **État** : **Plan du site**, **Pas de recherche**, **Exclure du flux RSS**, **Support Open Graph** et **Afficher les archives**.
5. Cliquez sur **Enregistrer & fermer** pour appliquer vos modifications.

## Étapes suivantes {/* #next-steps */}
- Réorganiser ou déplacer l'article : [Déplacer et trier](03-move-and-sort.md).
- Ajouter un nouvel article : [Créer un article](01-create-article.md).
- Explorer tous les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
- Téléverser une image pour l'article : [Téléverser des fichiers](../files-images/02-upload-files.md).
