---
title: Utilisateurs et groupes d'utilisateurs
description: Gérez les comptes utilisateur du backend et du frontend, les groupes d'utilisateurs et les permissions d'administration dans phpwcms.
sidebar_position: 1
---

# Utilisateurs et groupes d'utilisateurs

Un compte utilisateur contient des identifiants de connexion et appartient au frontend, au backend ou aux deux. Les groupes d'utilisateurs rassemblent des utilisateurs pour les listes de membres et pour les permissions d'administration.

Ouvrez **Admin → User administration** pour gérer les comptes et **Admin → User groups** pour gérer les groupes.

![Vue d'ensemble des utilisateurs listant les comptes backend et frontend](/img/manual/fr/users-and-usergroups/01-users.webp)

![Page User groups avec la liste de vue d'ensemble des groupes](/img/manual/fr/users-and-usergroups/02-usergroups.webp)

## Utilisateurs backend et frontend {/* #backend-and-frontend-users */}
Utilisez **Login section** dans le formulaire utilisateur pour choisir où le compte peut se connecter :

| Option | Effet |
| --- | --- |
| Frontend | Le compte se connecte uniquement aux pages protégées du frontend. |
| Backend | Le compte se connecte uniquement au backend de phpwcms. |
| Frontend and backend | Le compte peut se connecter aux deux zones. |

La **Login section** décide où un compte peut se connecter : seuls les comptes avec **Backend** ou **Frontend and backend** peuvent accéder au backend. L'interrupteur **User is admin** accorde les droits du panneau d'administration ; il ne contrôle pas l'accès au backend. Un compte avec **Frontend and backend** et l'interrupteur administrateur voit le backend et peut aussi entrer dans les niveaux protégés du frontend.

## Créer un utilisateur {/* #create-a-user */}
1. Ouvrez **Admin → User administration**.
2. Cliquez sur **Create new user**.
3. Saisissez **Username**, **Password**, **Email** et **Real name**.
4. Sélectionnez la **Login section**. Choisissez **Backend** ou **Frontend and backend** pour l'accès au backend.
5. Activez **Set user active** pour que le compte puisse se connecter.
6. Activez **User is admin** lorsque le compte a besoin des droits du panneau d'administration.
7. Activez éventuellement **Send an email to new user with the account information**.
8. Cliquez sur **Send user data**.

## Modifier un utilisateur {/* #edit-a-user */}
1. Ouvrez **Admin → User administration**.
2. Utilisez le champ de filtre pour trouver le compte.
3. Cliquez sur **Edit user** sur la ligne de l'utilisateur.
4. Modifiez les champs. Laissez le champ mot de passe vide pour conserver le mot de passe actuel.
5. Ouvrez éventuellement l'onglet **Select content parts** pour restreindre les types de parties de contenu que cet utilisateur peut insérer. Tous les types sont autorisés lorsque toutes les cases sont cochées.
6. Cliquez sur **Update user data**.

Sur le formulaire de modification, vous pouvez aussi réinitialiser ou désactiver l'authentification à deux facteurs du compte.

### Onglets du formulaire de modification {/* #edit-form-tabs */}
Le formulaire de modification d'un utilisateur existant comporte quatre onglets. Le formulaire de création ne comporte que les onglets **Send user data** et **Select content parts**.

| Onglet | Contenu |
| --- | --- |
| Send user data | Données de connexion, données de contact, section de connexion, état actif, interrupteur administrateur et réinitialisation 2FA |
| Select content parts | Grille de cases à cocher qui limite les types de parties de contenu que cet utilisateur peut insérer |
| User groups | Un badge par groupe actif. Vert signifie que l'utilisateur est membre, rouge signifie qu'il ne l'est pas. Cliquez sur un badge vert pour ouvrir l'éditeur de groupe (lorsque vous êtes membre de ce groupe) |
| Users online | Les 30 dernières connexions de ce compte, de la plus récente à la plus ancienne |

![Formulaire de modification d'utilisateur avec l'onglet User groups affichant des badges d'appartenance verts](/img/manual/fr/users-and-usergroups/03-edit-user-groups-tab.webp)

![Formulaire de modification d'utilisateur avec l'onglet Users online listant les connexions récentes](/img/manual/fr/users-and-usergroups/04-edit-user-log-tab.webp)

L'onglet **User groups** est une vue d'ensemble rapide ; vous ajoutez ou retirez des membres dans **Admin → User groups** comme décrit ci-dessous.

## Champs utilisateur {/* #user-fields */}
| Champ | Rôle |
| --- | --- |
| Username | Nom de connexion unique. |
| Password | Mot de passe de connexion. Dans le formulaire de modification, un champ vide conserve le mot de passe actuel. |
| Email | Adresse pour les e-mails de compte et les messages de réinitialisation du mot de passe. |
| Real name | Nom d'affichage de l'utilisateur. |
| Login section | Frontend, Backend ou Frontend and backend. |
| Set user active | Les comptes inactifs ne peuvent pas se connecter mais restent dans la liste. |
| User is admin | Accorde les droits du panneau d'administration. L'accès au backend est contrôlé par la Login section. |
| Verification | Envoie les données du compte au nouvel utilisateur par e-mail. |
| Select content parts | Limite les types de parties de contenu que l'utilisateur peut insérer. |

Supprimer un utilisateur retire le compte de la circulation. Le compte n'apparaît plus dans les listes de connexion.

## Gérer les groupes {/* #manage-groups */}
1. Ouvrez **Admin → User groups**.
2. Cliquez sur **Add group**.
3. Saisissez **Name** et **Description**.
4. Utilisez les listes **Selection** pour déplacer des utilisateurs dans le groupe.
5. Activez le compte avec **Active**.
6. Cliquez sur **Update** ou **Create**.

La vue d'ensemble liste chaque groupe avec son nombre de membres. Utilisez **Edit permissions** pour modifier un groupe, l'icône œil pour basculer l'état actif, ou l'icône corbeille pour supprimer le groupe. Désactiver ou supprimer un groupe ne touche pas à ses comptes utilisateur.

## Permissions {/* #permissions */}
Les groupes contrôlent l'accès de deux manières :

- Les **Member groups** contiennent une liste d'utilisateurs. Les niveaux de structure protégés du frontend référencent ces groupes pour décider qui peut voir le niveau.
- Les **Permission groups** accordent l'accès aux pages d'administration du backend. Les noms des groupes sont fixes et ne peuvent pas être modifiés dans l'éditeur de groupes. Seuls les super administrateurs peuvent modifier les groupes système ou de modules.

Les super administrateurs ont en plus accès à System Update, Security Check, Configuration et phpinfo().

Les permissions d'éditeur s'accordent via le même éditeur de groupes. Les clés de permission sont des noms internes ; l'éditeur de groupes affiche les badges correspondants tels que **Articles - News** ou **Files - File center** :

| Fonctionnalité | Clé de permission |
| --- | --- |
| Niveaux de structure | `artstruc` |
| Centre des articles | `artcent` |
| Créer des articles | `artnew` |
| Page **News** du menu Articles | `artnews` |
| Centre des fichiers | `filecent` |
| Téléversement de fichiers | `fileupload` |
| Actions sur les fichiers | `fileaction` |
| Suppression de fichiers et nettoyage final | `filedelete` |
| Menu Modules | Appartenance au groupe du module |

## Référence du panneau d'administration {/* #admin-panel-reference */}
La visibilité des pages d'administration suit ces permissions :

| Page | Permission |
| --- | --- |
| Email Templates | Permission Email templates |
| User administration | Permission User administration |
| User groups | Permission Usergroup |
| Pictures Alias | Permission Image alias |
| File categories | Permission File category |
| Alias | Permission Alias |
| Link & Redirect | Permission Link and redirect |
| Page layout | Permission Page layout |
| Templates | Permission Template |
| Template Translations | Permission Template |
| Custom Content Parts | Permission Custom content part |
| phpinfo() | Super administrateur uniquement |
| System Update | Super administrateur uniquement |
| Security Check | Super administrateur uniquement |
| Configuration | Super administrateur uniquement |

Le menu **System** n'est rendu que pour les super administrateurs. Les autres administrateurs peuvent tout de même exécuter directement les deux actions de maintenance lorsqu'ils disposent de la permission correspondante : **Flush image cache** nécessite la permission admin (`adm`) et **Remove delete files** nécessite la permission admin (`adm`) ou file delete (`filedelete`).

:::warning
Les administrateurs contournent la propriété des articles. Les comptes sans droits d'administrateur ne peuvent modifier que les articles dont ils sont propriétaires, sauf s'ils appartiennent à la permission article-all.
:::

:::note
- Chaque module installé ajoute son propre groupe à la première visite de la page des groupes. La visibilité du menu du module suit l'appartenance à ce groupe.
- L'authentification à deux facteurs est configurée par chaque utilisateur dans son propre profil. Les administrateurs peuvent la réinitialiser depuis le formulaire de modification de l'utilisateur.
- Les mots de passe doivent contenir au moins cinq caractères.
:::

## Voir aussi {/* #see-also */}
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
- [Connexion](../../getting-started/02-login.md)
- [Profil](../../editor/profile/01-profile.md)
