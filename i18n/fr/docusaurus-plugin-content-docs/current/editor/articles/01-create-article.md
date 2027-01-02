---
title: Créer un article
description: Ajoutez un nouvel article à un niveau de structure et renseignez son titre et ses informations de base.
sidebar_position: 1
---

# Créer un article

Les articles contiennent le contenu d'une page. Chaque article appartient à un niveau de structure et se crée à partir de ce niveau.

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté au backend et avez accès à **Articles** dans le menu principal. Voir [Se connecter au backend](../../getting-started/02-login.md).
- Vous connaissez le niveau de structure auquel l'article doit appartenir. Voir [Arborescence de structure](../structure/01-structure-tree.md).

![Onglet Content du formulaire Article basis information pour un nouvel article](/img/manual/fr/create-article/01-article-basis.webp)

1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Cliquez sur **Actions** sur le niveau où l'article doit apparaître et choisissez **Créer un nouvel article**.
   Vous pouvez aussi utiliser **Ajouter un article** dans le menu principal, puis choisir le niveau dans le champ **Catégorie** du formulaire.
3. Le formulaire **Information de base de l’article** s'ouvre avec quatre onglets : **Contenu**, **Galerie d’images**, **Métadonnées** et **Paramètres**.
4. Dans l'onglet **Contenu**, **Catégorie** indique le niveau de structure de l'article. Modifiez-le pour déplacer l'article vers un autre niveau.
5. Renseignez au moins **Titre de l’article**. Ce champ est obligatoire.
6. Champs facultatifs du même onglet :
   - **Sous-titre** : une deuxième ligne sous le titre.
   - **Alias d’URL de l’article** : la partie de l'adresse web de cet article. Les boutons **Alias d’URL de l’article**, **Alias parent** et **Structure du site** proposent un alias à partir du titre, du niveau parent ou du chemin complet de la structure.
   - **Cacher** : masque le titre dans le frontend.
   - **Langue** : disponible lorsque votre installation utilise plusieurs langues. Utilisez le sélecteur pour relier l'article à son homologue dans la langue par défaut.
   - **ID alias** : l'ID d'un autre article dont cet article affiche le contenu et les métadonnées.
   - **Utiliser les données de l’entête de cet article** : conserve les données d'en-tête de cet article lorsque **ID alias** est défini.
   - L'éditeur situé sous les champs contient le texte de résumé de l'article.
7. Utilisez **Créer le bloc de contenu** pour enregistrer l'article et rester sur le formulaire, ou **Enregistrer & fermer** pour enregistrer et revenir à l'arborescence de structure. **Annuler** quitte sans enregistrer.

Après l'enregistrement, l'article apparaît sous son niveau dans l'arborescence de structure. L'étape suivante consiste à ajouter du contenu : voir [Modifier et publier un article](02-edit-and-publish.md).

## Étapes suivantes {/* #next-steps */}
- Déplacer l'article vers un autre niveau : [Déplacer et trier](03-move-and-sort.md).
- Modifier le niveau ou ses articles : [Actions de niveau](../structure/02-level-actions.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
