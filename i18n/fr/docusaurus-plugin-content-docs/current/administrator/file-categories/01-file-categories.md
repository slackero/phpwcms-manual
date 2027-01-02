---
title: Catégories de fichiers
description: Définissez des catégories de mots-clés et des clés sélectionnables pour les fichiers dans le menu Admin, puis attribuez-les lors du téléversement ou de la reprise de fichiers.
sidebar_position: 1
---

# Catégories de fichiers

**Administration → Catégories de fichiers** définit les catégories de mots-clés et les clés qui apparaissent comme sélecteurs **Mots clés** dans le formulaire de téléversement de fichiers, le formulaire de modification de fichier et le formulaire de reprise FTP. Chaque catégorie contient un nombre quelconque de clés ; les éditeurs choisissent une clé par catégorie pour un fichier.

![La page File categories avec l'arborescence des catégories et un formulaire de catégorie](/img/manual/fr/file-categories/01-file-categories.webp)

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté avec un compte disposant de l'autorisation **Catégories de fichiers**. Voir [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md).
- Vous ne travaillez pas avec les **Mots-clés / Tags**. Les tags libres sont saisis par fichier et partagent leur pool avec les mots-clés des articles. Voir [Téléverser des fichiers](../../editor/files-images/02-upload-files.md#keywords-versus-tags).

## Créer une catégorie {/* #create-a-category */}
1. Ouvrez **Administration → Catégories de fichiers**.
2. Cliquez sur **Créer une nouvelle catégorie de fichier**.
3. Remplissez les champs :

   | Champ | Rôle |
   | --- | --- |
   | Category name | Nom affiché comme libellé du sélecteur **Mots clés** dans les formulaires de fichiers. Obligatoire |
   | Sorting | Valeur de tri de la catégorie dans la liste |
   | Active | Les catégories et clés inactives ne sont pas proposées à la sélection |
   | Needed | Rend la catégorie obligatoire : un formulaire de fichier refuse l'enregistrement tant qu'une clé de cette catégorie n'est pas sélectionnée |

4. Cliquez sur **Valider les modifications** ou **Créer le bloc de contenu**.

## Ajouter une clé à une catégorie {/* #add-a-key-to-a-category */}
1. Dans la vue d'ensemble des catégories, cliquez sur le bouton clé de la ligne de la catégorie. Les boutons affichent une infobulle avec l'action.
2. Choisissez **Catégorie de fichier** lorsque le formulaire de clé s'ouvre pour une nouvelle clé.
3. Saisissez le **Nom de clé fichier** et une valeur **Classifier** facultative.
4. Laissez **Actif** activé pour proposer la clé à la sélection.
5. Cliquez sur **Valider les modifications** ou **Créer le bloc de contenu**.

Les clés apparaissent en retrait sous leur catégorie avec un badge de tri. Utilisez le bouton œil pour basculer l'état actif d'une catégorie ou d'une clé, et le bouton corbeille pour en supprimer une après confirmation.

## Actions de l'arborescence des catégories {/* #category-tree-actions */}
| Action | Effet |
| --- | --- |
| Expand triangle | Affiche ou masque les clés d'une catégorie |
| Key button | Ajoute une clé à cette catégorie |
| Pencil button | Modifie le nom, la valeur de tri et les interrupteurs de la catégorie |
| Eye button | Bascule l'état actif |
| Trash button | Supprime la catégorie |
| **Créer une nouvelle catégorie de fichier** | Ouvre le formulaire de catégorie vide |

:::note
Supprimer une catégorie ou une clé la retire des listes de sélection. Les fichiers qui stockent déjà la clé conservent leur valeur enregistrée.
:::

:::warning
Un formulaire de fichier avec une catégorie **Requis** refuse le téléversement ou l'enregistrement lorsqu'aucune clé de cette catégorie n'est sélectionnée. Gardez la catégorie active avec au moins une clé active, ou désactivez **Requis**, avant que les éditeurs téléversent des fichiers.
:::

## Où apparaissent les mots-clés {/* #where-keywords-appear */}
Les catégories et clés définies ici apparaissent dans ces formulaires :

- **Charger le fichier** et **Éditer l’info fichier** dans le centre de fichiers (ligne `Keywords`, un sélecteur par catégorie active). Voir [Téléverser des fichiers](../../editor/files-images/02-upload-files.md).
- **Transfert depuis ftp** dans **Fichiers → Téléversement multiple de fichiers**, où la ligne **Mots clés** propose les mêmes catégories pour chaque fichier marqué. Voir [Téléversement multiple](../../editor/files-images/03-multiple-upload.md).

Les éditeurs choisissent une clé par catégorie. Le nom de la catégorie libelle le sélecteur et les noms de clés apparaissent comme libellés d'option, choisissez donc des noms de clés explicites.

## Voir aussi {/* #see-also */}
- [Téléverser des fichiers](../../editor/files-images/02-upload-files.md)
- [Téléversement multiple](../../editor/files-images/03-multiple-upload.md)
- [Centre de fichiers](../../editor/files-images/01-file-center.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
