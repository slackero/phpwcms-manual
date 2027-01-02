---
title: "Créer votre première page"
description: "Créez un niveau de structure, un article et du contenu, puis prévisualisez et publiez la page."
sidebar_position: 5
---

# Créer votre première page

Ce tutoriel vous guide dans le parcours complet de l'éditeur à partir d'un petit exemple : vous ajoutez une nouvelle section au site, rédigez un article, le publiez et vérifiez le résultat dans le frontend.

## Ce que vous allez faire {/* #what-you-will-do */}
- Créer un niveau de structure nommé **Actualités**.
- Créer un article à l'intérieur.
- Ajouter une partie de contenu avec du texte.
- Prévisualiser la page et la publier.

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté au backend avec un compte utilisateur autorisé à modifier des articles. Voir [Se connecter au backend](02-login.md).
- Le compte dispose des permissions pour les articles et les niveaux de structure.

## 1. Créer un niveau de structure {/* #1-create-a-structure-level */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Cliquez sur **Actions** sur la ligne **Home** et choisissez **Insérer la branche**.
3. Renseignez **Titre de catégorie** avec `News`.
4. Cliquez sur **Enregistrer & fermer**.

Le nouveau niveau apparaît dans l'arborescence de structure sous la page d'accueil.

![Arborescence de structure avec le nouveau niveau News sous Home](/img/manual/fr/structure-tree/01-structure-tree.webp)

## 2. Créer un article {/* #2-create-an-article */}
1. Cliquez sur **Actions** sur la ligne **Actualités** et choisissez **Créer un nouvel article**.
2. Le formulaire **Information de base de l’article** s'ouvre sur l'onglet **Contenu**.
3. Renseignez **Titre de l’article** avec `Welcome to our news`.
4. Facultatif : renseignez **Sous-titre** et **Alias d’URL de l’article**.
5. Cliquez sur **Créer le bloc de contenu** pour enregistrer l'article et rester sur le formulaire.

![Formulaire de nouvel article sur l'onglet Content avec le niveau News présélectionné](/img/manual/fr/create-article/01-article-basis.webp)

## 3. Ajouter du contenu {/* #3-add-content */}
1. Fermez le formulaire de l'article avec **Enregistrer & fermer**, puis rouvrez l'article depuis le **Centre d’articles** avec le bouton crayon de sa ligne.
2. À la section **Ajouter un nouvel élément de contenu**, choisissez un type de contenu dans la liste déroulante, par exemple **Texte brut** ou **Texte +image**, puis cliquez sur **Ajouter un nouvel élément de contenu**.
3. Saisissez votre texte dans le formulaire de la partie de contenu.
4. Cliquez sur **Enregistrer & fermer**.

La partie de contenu apparaît maintenant dans la pile de parties de contenu de l'article.

![Article avec une partie de contenu dans le bloc Main column](/img/manual/fr/edit-and-publish/01-article-stack.webp)

## 4. Prévisualiser et publier {/* #4-preview-and-publish */}
1. Cliquez sur **Prévisualisation** dans l'en-tête de l'article pour ouvrir l'article dans le frontend.
2. Pour publier, cliquez sur le bouton crayon à côté du titre de l'article pour rouvrir les informations de base.
3. Passez à l'onglet **Paramètres** et vérifiez que **Actif** est activé.
4. Facultatif : définissez une date **De** pour planifier le début ou une date **Fin** pour masquer l'article plus tard.
5. Cliquez sur **Enregistrer & fermer**.

La page est maintenant visible par les visiteurs sous le niveau **Actualités**.

:::tip
Rouvrez l'arborescence de structure et cliquez sur le nom du niveau pour vérifier le niveau dans le frontend. Le niveau et ses articles apparaissent dès que le niveau est actif.
:::

## Ce que vous avez appris {/* #what-you-learned */}
- Les niveaux de structure organisent le site et contiennent les articles.
- Un article possède des informations de base, des images, des métadonnées et des paramètres, ainsi qu'une pile de parties de contenu.
- L'interrupteur **Actif** dans les paramètres de l'article détermine si les visiteurs voient l'article.
- **Prévisualisation** affiche le résultat sans quitter le backend.

## Étapes suivantes {/* #next-steps */}
- Approfondissez les termes : [Comment fonctionne phpwcms](04-concepts.md).
- Ajoutez des images et des fichiers : [Téléverser des fichiers](../editor/files-images/02-upload-files.md).
- Explorez tous les types de parties de contenu : [Parties de contenu](../editor/content-parts/index.md).
- Modifiez, déplacez et triez les articles : [Modifier et publier un article](../editor/articles/02-edit-and-publish.md), [Déplacer et trier](../editor/articles/03-move-and-sort.md).
