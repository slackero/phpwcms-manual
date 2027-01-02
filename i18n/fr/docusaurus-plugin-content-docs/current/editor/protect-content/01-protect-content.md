---
title: Protéger du contenu avec la connexion frontend
description: Restreindre des niveaux de structure, des parties de contenu isolées et des téléchargements de fichiers aux visiteurs connectés comme utilisateurs du frontend.
sidebar_position: 1
---

# Protéger du contenu avec la connexion frontend

phpwcms peut masquer des parties du site web aux visiteurs anonymes. La protection utilise les comptes d'**utilisateurs du frontend** décrits dans [Utilisateurs et groupes d'utilisateurs](../../administrator/users-usergroups/01-users-and-usergroups.md) et la partie de contenu **Connexion frontend** décrite dans [Connexion frontend](../content-parts/34-frontend-login.md). Cette page explique les trois interrupteurs qui décident de ce qui est protégé et comment les visiteurs atteignent le formulaire de connexion.

## Avant de commencer {/* #before-you-start */}
- Un niveau de structure contient la partie de contenu **Connexion frontend**, pour que les visiteurs puissent se connecter et s'inscrire.
- Vous savez quels niveaux, parties de contenu ou fichiers ont besoin d'une protection. La protection s'applique uniquement lorsqu'un utilisateur du frontend est connecté ou non ; les comptes du backend sont distincts, sauf si la partie de contenu de connexion les accepte.

## Les trois interrupteurs de protection {/* #the-three-protection-switches */}
| Interrupteur | Où | Protège |
| --- | --- | --- |
| **Visible uniquement pour les utilisateurs enregistrés** | Formulaire du niveau de structure, **État du menu 'frontend'** | Le niveau et chaque niveau en dessous |
| **Autorisé pour les utilisateurs frontaux** | Formulaire de la partie de contenu, ligne **État** | Cette seule partie de contenu |
| **Téléchargement autorisé** | Formulaire de téléversement et de modification de fichier, ligne **État** | Les téléchargements et recherches de fichiers de ce fichier |

Les trois interrupteurs sont désactivés par défaut. Les visiteurs anonymes ignorent le contenu protégé ; les utilisateurs connectés du frontend le voient.

![Formulaire de partie de contenu avec l'interrupteur Only visible for logged-in frontend users](/img/manual/fr/protect-content/01-content-part-switch.webp)

## Protéger un niveau de structure et ses enfants {/* #protect-a-structure-level-and-its-children */}
1. Ouvrez **Articles** dans le menu principal et choisissez le niveau de structure.
2. Modifiez le niveau dans le formulaire de niveau.
3. Activez **Visible uniquement pour les utilisateurs enregistrés** dans la section **État du menu 'frontend'**.
4. Cliquez sur **Valider les modifications** (nouveau niveau : **Créer le bloc de contenu**) pour rester sur le formulaire, ou sur **Enregistrer & fermer** pour revenir à l'arborescence de structure.

L'indicateur verrouille le niveau et chaque niveau en dessous. Lorsqu'un visiteur anonyme demande une page protégée :

1. phpwcms stocke l'URL demandée dans la session.
2. Le visiteur est redirigé avec HTTP 401 vers l'URL du formulaire de connexion.
3. Après une connexion frontend réussie, le visiteur revient à l'URL stockée.

L'URL du formulaire de connexion provient du champ **URL de connexion FE** du modèle de mise en page. Lorsque ce champ est vide, l'URL par défaut du modèle du formulaire de connexion est utilisée.

:::warning
La protection est héritée : un niveau protégé protège tous ses enfants. Retirez l'indicateur du niveau protégé pour ouvrir à nouveau tout le sous-arbre.
:::

:::note
Les niveaux protégés sont ignorés dans le sitemap. Voir [Partie de contenu Sitemap](../content-parts/21-sitemap.md).
:::

## Protéger une seule partie de contenu {/* #protect-a-single-content-part */}
1. Ouvrez l'article dans l'éditeur d'article (voir [Modifier et publier un article](../articles/02-edit-and-publish.md)).
2. Cliquez sur la partie de contenu pour la modifier.
3. Dans la ligne **État**, activez **Autorisé pour les utilisateurs frontaux**.
4. Cliquez sur **Enregistrer & fermer**.

La partie de contenu reste dans le backend et dans l'article, mais les visiteurs anonymes ne la voient pas sur la page. Les utilisateurs connectés du frontend la voient normalement. Utilisez cet interrupteur pour un bloc réservé aux membres à l'intérieur d'un article par ailleurs public, par exemple un lien de téléchargement ou un avis aux membres.

:::note
Les listes de parties de contenu et la partie de contenu show-content respectent le même indicateur pour les parties de contenu. Une partie de contenu protégée n'y est pas affichée non plus aux visiteurs anonymes.
:::

## Protéger les téléchargements de fichiers {/* #protect-file-downloads */}
1. Téléversez le fichier ou ouvrez son formulaire **Éditer l’info fichier** dans le centre de fichiers. Voir [Téléverser des fichiers](../files-images/02-upload-files.md).
2. Dans la ligne **État**, activez **Téléchargement autorisé**.
3. Laissez **Actif** et **Public** activés lorsque le fichier doit être proposé sur le site web.
4. Enregistrez.

Les fichiers marqués **Téléchargement autorisé** sont exclus des recherches de fichiers du frontend pour les visiteurs anonymes. Les utilisateurs connectés du frontend reçoivent le fichier normalement. Les parties de contenu qui intègrent le fichier, par exemple les listes de téléchargement et les galeries, ne reçoivent aucune donnée de fichier pour les visiteurs anonymes. Ce que voit alors le visiteur dépend du modèle de la partie de contenu.

:::note
L'interrupteur ne fonctionne qu'avec la partie de contenu **Connexion frontend**. Lorsqu'aucun utilisateur du frontend ne peut se connecter, personne ne peut atteindre le fichier protégé.
:::

## Connexion, déconnexion et retour {/* #login-logout-and-the-way-back */}
- Les visiteurs se connectent via la partie de contenu **Connexion frontend**. **Remember** maintient la connexion pendant la durée de vie du cookie configurée.
- Les liens de rappel de mot de passe et d'inscription apparaissent dans cette partie de contenu lorsque vous les activez dans ses paramètres.
- La déconnexion passe par une URL de page avec le paramètre `feLogout`. La déconnexion met fin à la session frontend pour tout le site et efface une connexion Remember enregistrée pour ce navigateur.
- Les sections de modèle telles que `LOGGED_IN` et `LOGGED_OUT` affichent un balisage différent pour les visiteurs connectés et anonymes. Voir [Fonctions de connexion](../../integrator/replacement-tags/09-login-functions.md).

## Accès par groupe (expérimental) {/* #group-access-experimental */}
Le fichier de configuration contient l'interrupteur expérimental `usergroup_support`. Il est désactivé par défaut. Une fois activé, le formulaire du niveau de structure affiche un sélecteur supplémentaire **Accès (Groupe & d’utlisateurs)** où vous déplacez les groupes de membres vers la liste d'accès du niveau.

:::warning
Dans phpwcms 2.x, le sélecteur stocke les groupes choisis avec le niveau, mais le frontend n'évalue pas encore l'appartenance aux groupes. Utilisez **Visible uniquement pour les utilisateurs enregistrés** pour une protection réellement appliquée. Considérez l'accès par groupe comme une préparation à une fonctionnalité future, pas comme une frontière de sécurité.
:::

## Voir aussi {/* #see-also */}
- [Partie de contenu Connexion frontend](../content-parts/34-frontend-login.md)
- [Fonctions de connexion](../../integrator/replacement-tags/09-login-functions.md)
- [Utilisateurs et groupes d'utilisateurs](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Arborescence de structure](../structure/01-structure-tree.md)
