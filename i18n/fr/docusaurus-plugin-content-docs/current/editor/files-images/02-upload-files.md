---
title: Téléverser des fichiers
description: Téléverser un seul fichier avec son titre, sa description, son copyright, son texte alternatif, ses tags et ses paramètres de statut.
sidebar_position: 2
---

# Téléverser des fichiers

Utilisez le formulaire de téléversement pour ajouter un seul fichier dans un dossier du centre de fichiers et le décrire directement. Le fichier stocké reçoit une entrée dans la liste des fichiers avec toutes les métadonnées que vous saisissez ici.

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté au backend avec accès à **Files** dans le menu principal. Voir [Se connecter au backend](../../getting-started/02-login.md).

![Formulaire de téléversement avec le répertoire, la sélection de fichier, les champs de métadonnées et les interrupteurs de statut](/img/manual/fr/upload-files/01-upload-form.webp)

1. Ouvrez **Files** dans le menu principal et choisissez **File center**.
2. Cliquez sur le bouton de téléversement de la barre d'outils de **Private files** pour téléverser à la racine, ou ouvrez le menu d'action d'un dossier et choisissez **Upload file**.
3. Choisissez la cible dans **Directory** et sélectionnez le fichier dans **Upload**.
4. Remplissez les métadonnées, vérifiez les interrupteurs de statut et cliquez sur **Upload files**.
5. Cliquez sur **Close** pour revenir à la liste des fichiers sans téléverser.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Directory | Dossier cible du téléversement. **Root directory** est le niveau de base de vos fichiers privés. |
| Upload | Le fichier à téléverser. Vous téléversez un fichier par soumission. |
| IPTC data | La case **Use for caption, copyright etc. as long yet unset** remplit le titre, la description, le copyright et le texte alternatif à partir des données IPTC d'une image, mais uniquement pour les champs encore vides. |
| Title (attribute) | Titre du fichier et attribut title pour les fichiers affichés dans les parties de contenu. |
| Description | Description plus longue du fichier. |
| Copyright | Mention de copyright du fichier. |
| Alternative text | Texte alternatif pour les images. |
| Keywords | Catégories de mots-clés prédéfinies. Une catégorie marquée **Required (select at least one file)** nécessite une valeur sélectionnée. |
| Additional | Courte ligne d'information supplémentaire pour le fichier. |
| Tags | Tags libres pour le fichier. Saisissez un terme et confirmez avec la touche tabulation ; les tags existants sont suggérés. |
| Sorting | Valeur de tri à l'intérieur du dossier. Les fichiers ayant la même valeur se trient par nom. |
| Status | Interrupteurs **Active**, **Secured frontend download only**, **Public** et **Allow download in gallery**. |
| Replace eponymous files | Lorsqu'un fichier actif portant le même nom existe dans le dossier cible, le téléversement remplace son contenu et conserve l'ID du fichier et le lien. |

Les interrupteurs fonctionnent comme suit :

- **Active** rend le fichier visible dans les listes. Les fichiers inactifs restent dans le centre de fichiers mais ne sont pas proposés.
- **Public** affiche le fichier dans la liste des fichiers publics et le rend disponible aux autres utilisateurs du backend.
- **Secured frontend download only** restreint les téléchargements frontend aux visiteurs connectés.
- **Allow download in gallery** marque le fichier pour la gestion des téléchargements dans les galeries.
- **Replace eponymous files** remplace le contenu d'un fichier du même nom au lieu d'ajouter un second fichier. L'ancien téléversement est marqué comme fichier remplacé et n'apparaît pas dans la corbeille. Un super administrateur retire les fichiers remplacés avec **System** → **Remove delete files**. Les vignettes en cache du fichier remplacé sont effacées.

## Mots-clés et tags {/* #keywords-versus-tags */}
Le formulaire comporte deux champs qui se ressemblent mais fonctionnent différemment :

| Champ | Type | Source |
| --- | --- | --- |
| **Keywords** | Catégories prédéfinies, un sélecteur par catégorie avec des clés fixes | Définies par un administrateur dans **Admin → File categories** |
| **Tags** | Termes libres séparés par des virgules | Saisis par fichier, avec des suggestions issues des tags existants |

**Tags** propose des suggestions issues du pool partagé des catégories : tous les noms de tags stockés sauf les entrées `module_shop`, de sorte que les mots-clés d'articles, les tags de fichiers, les tags de news et les tags de calendrier peuvent apparaître comme suggestions. Chaque élément stocke néanmoins sa propre liste : les tags de fichiers sont enregistrés comme catégories de type `file`, les mots-clés d'articles comme type `article`. La **Search** du centre de fichiers correspond aux noms de fichiers, à **Additional**, à la **Description** et aux **Keywords**. Les **Tags** libres ne sont pas recherchés.

Les **Keywords** sont des métadonnées structurées : une catégorie marquée **Required** refuse l'enregistrement tant qu'une clé n'est pas choisie. Elles sont définies dans **Admin → File categories**. Voir [Catégories de fichiers](../../administrator/file-categories/01-file-categories.md).

L'interrupteur **Secured frontend download only** masque les fichiers aux visiteurs anonymes ; voir [Protéger du contenu avec la connexion frontend](../protect-content/01-protect-content.md).

Lorsque le site autorise plus d'une langue, les champs de métadonnées affichent un onglet par langue. L'onglet **Default** contient la langue par défaut, et les autres onglets contiennent les traductions du titre, de la description, du copyright et du texte alternatif.

## Restrictions de téléversement {/* #upload-restrictions */}
:::note
Les fichiers nommés `.htaccess`, `web.config`, `lighttpd.conf` ou `nginx.conf`, et les noms qui commencent par un point, sont refusés pour des raisons de sécurité.
:::

:::note
Les fichiers sans extension et les fichiers dont l'extension est hors de la liste des téléversements autorisés sont refusés avec un message qui nomme les extensions autorisées.
:::

:::note
La taille de téléversement est limitée par la limite de téléversement du serveur et par la taille maximale de fichier configurée. Un fichier plus grand est refusé avec un message qui nomme la taille maximale autorisée.
:::

:::warning
Si un fichier du même nom existe dans le dossier cible et que **Replace eponymous files** est désactivé, le téléversement est refusé avec un message qui nomme le fichier existant.
:::

## Étapes suivantes {/* #next-steps */}
- Organiser les fichiers et dossiers : [Centre de fichiers](01-file-center.md).
- Téléverser plusieurs fichiers à la fois : [Téléversement multiple](03-multiple-upload.md).
- Utiliser des images dans un article : [Images](../content-parts/09-images.md).
- Définir des catégories de mots-clés : [Catégories de fichiers](../../administrator/file-categories/01-file-categories.md).
- Masquer des fichiers aux visiteurs anonymes : [Protéger du contenu avec la connexion frontend](../protect-content/01-protect-content.md).
