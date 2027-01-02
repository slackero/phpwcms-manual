---
title: "Flux vers article"
description: "Importer les éléments d'un flux RSS ou Atom sous forme d'articles dans un niveau de structure."
sidebar_position: 1
---

# Flux vers article

Le module Flux vers article importe les éléments d'un flux RSS ou Atom sous forme d'articles. Vous créez une source de flux, choisissez le niveau de structure cible et les modèles, puis lancez les imports en demandant l'URL de déclenchement de l'import. Le module ne planifie pas lui-même les imports.

![Liste du module Feed to article (résultat de recherche vide)](/img/manual/fr/feedimport/01-feedimport.webp)

## Avant de commencer {/* #before-you-start */}
- Une URL de flux RSS ou Atom valide et joignable.
- Un niveau de structure cible, des modèles pour les articles importés et un dossier de fichiers pour les images jointes.

## Créer une source de flux {/* #create-a-feed-source */}
1. Ouvrez **Modules** dans le menu principal et choisissez **Flux vers articles**.
2. Cliquez sur **Ajouter une source de flux**.
3. Saisissez un **Titre** pour la source de flux et l'**URL de la source de flux**.
4. Sélectionnez la **Catégorie** où arrivent les articles importés.
5. Sélectionnez les modèles **Afficher tout l’article** et **Liste d’articles**, le dossier d'images et l'auteur.
6. Définissez l'intervalle de mise à jour et les options d'import.
7. Cliquez sur **Créer le bloc de contenu** pour enregistrer et continuer la modification, ou sur **Enregistrer & fermer** pour revenir à la liste. Les sources de flux existantes affichent **Valider les modifications** au lieu de **Créer le bloc de contenu**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Title | Nom de la source de flux dans la liste. |
| Feed source URL | Adresse du flux RSS ou Atom. L'URL doit être valide et joignable. |
| Category | Niveau de structure où les articles importés sont créés. |
| Article detail | Modèle de détail pour les articles importés. **Par défaut** utilise le modèle du jeu de modèles actif. |
| Article listing | Modèle de liste pour les articles importés. **Par défaut** utilise le modèle du jeu de modèles actif. |
| Import image to folder | Dossier de fichiers où sont stockées les images des pièces jointes du flux. |
| Image-URL replace search string | Paire de recherche et remplacement sous la forme `search>replace` pour les URL d'images jointes. |
| Enable custom update intervals | Active la vérification d'intervalle pour cette source de flux. |
| Update interval | Temps entre deux imports. Vous pouvez choisir de 1 Minute à 1 Month. La valeur par défaut est 4 Hours. |
| Set new articles visible by default | Affiche immédiatement les articles importés sur le frontend. Laissez désactivé pour les importer masqués. |
| Article owner | Utilisateur du backend défini comme propriétaire des articles importés. |
| Fallback Author | Nom d'auteur utilisé lorsqu'un élément de flux n'a pas d'auteur. Le propriétaire de l'article est défini séparément. |
| Add feed item source link | Ajoute au texte de l'article un lien vers l'élément de flux d'origine. |
| Source link text | Libellé du lien source. Le texte par défaut est `@@Source@@`. |
| Import status email | Adresse e-mail qui reçoit le journal d'import après chaque exécution. |
| Activate | Fait participer la source de flux aux imports. |
| Import trigger URL | URL en lecture seule qui lance l'import. Elle apparaît après l'enregistrement de la source de flux. |

## Lancer un import {/* #run-an-import */}
1. Ouvrez la source de flux et copiez l'**URL de déclenchement d’importation**.
2. Demandez l'URL dans un navigateur, ou faites pointer un planificateur externe dessus à intervalles réguliers.
3. L'import ne s'exécute que si l'intervalle de mise à jour est écoulé depuis le dernier import.
4. Ajoutez `-now` à la fin de l'URL de déclenchement pour exécuter l'import immédiatement et ignorer l'intervalle.
5. Vérifiez l'article dans la **Catégorie** sélectionnée, ou lisez le journal à l'adresse e-mail définie dans **E-mail de statut d’importation**.

## Gérer les sources de flux {/* #manage-feed-sources */}
- Cliquez sur le nom du flux ou sur le bouton crayon pour modifier une source de flux.
- Cliquez sur le bouton œil pour activer ou désactiver **Activer**.
- Cliquez sur le bouton corbeille pour supprimer une source de flux. Confirmez le message pour la supprimer.
- La liste affiche le **Nom**, le **Source Host** et les actions disponibles.

:::note
- L'URL de la source de flux est vérifiée lors de l'enregistrement du formulaire. Les URL invalides ou injoignables affichent une erreur.
- Chaque import ignore les éléments déjà importés. L'URL du flux, le titre de l'élément et la date de l'élément identifient un élément.
- La date de l'élément devient la date de début de l'article, et le résumé de l'élément devient le résumé de l'article.
- Le corps nettoyé de l'élément est stocké dans la première partie de contenu du nouvel article.
- Les images jointes sont téléchargées dans le dossier défini dans **Importer l’image dans le dossier**.
- L'intervalle de mise à jour s'applique uniquement lorsque **Activer des intervalles de mise à jour personnalisés** est activé. Sinon, les imports s'exécutent à chaque requête sur l'URL de déclenchement.
- L'accès au module suit les paramètres du groupe de modules de l'éditeur de groupes d'utilisateurs.
:::

:::warning
Les sources de flux inactives ne sont pas importées et leurs URL de déclenchement n'ont aucun effet.
:::

## Voir aussi {/* #see-also */}
- [SEO Log](02-seolog.md)
- [Statistiques](03-statistic.md)
- [Partie de contenu Flux RSS](../../editor/content-parts/22-rss-feed.md)
