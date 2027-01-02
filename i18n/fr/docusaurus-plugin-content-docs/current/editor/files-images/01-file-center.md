---
title: Centre de fichiers
description: Parcourir, organiser et gérer vos fichiers téléversés depuis le centre de fichiers du backend.
sidebar_position: 1
---

# Centre de fichiers

Le centre de fichiers contient chaque fichier et dossier téléversé sur votre site web. Ouvrez **Fichiers** dans le menu principal et choisissez **Centre de fichiers** pour travailler avec vos fichiers privés, la liste des fichiers publics, la recherche de fichiers et la corbeille.

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté au backend avec accès à **Fichiers** dans le menu principal. Voir [Se connecter au backend](../../getting-started/02-login.md).

![Centre de fichiers avec les onglets Private files, Public files, Search et Trash can](/img/manual/fr/file-center/01-file-center.webp)

## Onglets {/* #tabs */}
| Onglet | Rôle |
| --- | --- |
| Private files | Votre propre arborescence de dossiers et vos fichiers. Un utilisateur disposant de tous les droits d'administration voit les fichiers de tous les utilisateurs. |
| Public files | Liste en lecture seule des fichiers marqués comme publics. Les fichiers sont regroupés par utilisateur. |
| Search | Recherche dans les noms de fichiers, les informations **Additionnel**, la **Description** et les **Mots clés** prédéfinis. Sélectionnez **Et** ou **Ou**, sélectionnez **Tous**, **Privés** ou **Public**, saisissez votre terme dans **Chercher** et cliquez sur **Lancer la recherche**. |
| Trash can | Fichiers que vous avez déplacés vers la corbeille. Restaurez un fichier avec **Restaurer (annuler la mise à la corbeille)** ou supprimez-le avec **Effacer définitivement**. |

La barre d'outils à droite de la rangée d'onglets est propre à l'onglet ouvert. Dans **Fichiers privés**, elle propose un bouton pour téléverser un fichier à la racine et un bouton pour créer un nouveau dossier à la racine. Les deux onglets proposent **Ouvrir tous les répertoires** et **Fermer tous les répertoires**, un interrupteur de vignettes et la boîte d'aide des fichiers qui explique chaque icône.

## Lignes de dossiers et de fichiers {/* #folder-and-file-rows */}
- Une ligne de dossier commence par une icône de dossier. Cliquez sur le petit triangle ou sur le dossier pour ouvrir ou fermer le dossier.
- Une ligne de fichier affiche le nom du fichier et une vignette lorsque les vignettes de liste sont activées.
- Cliquez sur le bouton crayon d'un fichier pour ouvrir ses métadonnées avec **Éditer l’info fichier**. Sur un dossier, le même bouton ouvre **Éditer le répertoire** pour le nom et la description du dossier.
- Cliquez sur l'icône œil pour basculer une ligne entre active et inactive.
- Cliquez sur l'icône cadenas pour basculer une ligne entre public et privé.
- Le menu d'action d'un fichier propose **Couper**, **Télécharger le fichier** et **Mettre à la corbeille**. Un fichier utilisé ne peut pas être mis à la corbeille.
- Le menu d'action d'un dossier propose de téléverser un fichier dans le dossier, de créer un sous-dossier et **Supprimer le répertoire** lorsque le dossier est vide.

## Point d'utilisation {/* #usage-dot */}
Chaque ligne de fichier affiche un point coloré qui indique si le fichier est utilisé :

| Point | Signification |
| --- | --- |
| Rouge | Une partie de contenu ou un module utilise actuellement le fichier. Vous ne pouvez pas le supprimer. |
| Jaune | Le fichier a été téléversé il y a moins de 24 heures et n'est pas encore utilisé. |
| Vert | Le fichier n'est pas utilisé et a plus de 24 heures. |
| Noir | Le fichier a été utilisé auparavant mais n'est plus référencé. |

## Couper et coller {/* #cut-and-paste */}
1. Ouvrez le menu d'action d'un fichier et choisissez **Couper** pour placer le fichier dans le presse-papiers.
2. Trouvez la ligne du dossier cible. Dans son menu d'action, **Coller le fichier** remplace **Créer un nouveau répertoire**.
3. Cliquez sur **Coller le fichier** pour déplacer le fichier dans le dossier.
4. Pour remettre le fichier au niveau de base, cliquez sur le bouton de barre d'outils **Coller le contenu du presse papiers dans le répertoire racine**. Il remplace le bouton de nouveau dossier dans la barre d'outils tant qu'un fichier est dans le presse-papiers.

## Corbeille {/* #trash-can */}
Les fichiers de la corbeille restent sur le serveur jusqu'à ce qu'un utilisateur disposant de la permission de suppression de fichiers exécute le nettoyage final. Ouvrez **Corbeille** pour restaurer un fichier avec **Restaurer (annuler la mise à la corbeille)** ou le retirer avec **Effacer définitivement**. **Éffacer tous les fichiers dans la corbeille** retire chaque fichier de la liste de la corbeille, et **Afficher les fichiers privés** revient à l'onglet privé.

:::note
Seul le propriétaire d'un fichier ou un utilisateur disposant de tous les droits d'administration peut déplacer le fichier vers la corbeille.
:::

:::note
Un dossier ne peut pas être supprimé tant qu'il contient des fichiers ou des sous-dossiers.
:::

:::note
Les fichiers remplacés par un nouveau téléversement du même nom sont conservés comme fichiers remplacés et sont retirés par le même nettoyage final.
:::

## Étapes suivantes {/* #next-steps */}
- Téléverser un seul fichier : [Téléverser des fichiers](02-upload-files.md).
- Téléverser plusieurs fichiers à la fois : [Téléversement multiple](03-multiple-upload.md).
- Utiliser des images dans un article : [Images](../content-parts/09-images.md).
