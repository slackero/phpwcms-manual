---
title: Téléverser des fichiers
description: Téléverser un seul fichier avec son titre, sa description, son copyright, son texte alternatif, ses tags et ses paramètres de statut.
sidebar_position: 2
---

# Téléverser des fichiers

Utilisez le formulaire de téléversement pour ajouter un seul fichier dans un dossier du centre de fichiers et le décrire directement. Le fichier stocké reçoit une entrée dans la liste des fichiers avec toutes les métadonnées que vous saisissez ici.

## Avant de commencer {/* #before-you-start */}
- Vous êtes connecté au backend avec accès à **Fichiers** dans le menu principal. Voir [Se connecter au backend](../../getting-started/02-login.md).

![Formulaire de téléversement avec le répertoire, la sélection de fichier, les champs de métadonnées et les interrupteurs de statut](/img/manual/fr/upload-files/01-upload-form.webp)

1. Ouvrez **Fichiers** dans le menu principal et choisissez **Centre de fichiers**.
2. Cliquez sur le bouton de téléversement de la barre d'outils de **Fichiers privés** pour téléverser à la racine, ou ouvrez le menu d'action d'un dossier et choisissez **Charger le fichier**.
3. Choisissez la cible dans **Répertoire** et sélectionnez le fichier dans **Charger**.
4. Remplissez les métadonnées, vérifiez les interrupteurs de statut et cliquez sur **Charger les fichiers**.
5. Cliquez sur **Fermer** pour revenir à la liste des fichiers sans téléverser.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Directory | Dossier cible du téléversement. **Répertoire racine** est le niveau de base de vos fichiers privés. |
| Upload | Le fichier à téléverser. Vous téléversez un fichier par soumission. |
| IPTC data | La case **Utiliser pour la légende, le copyright, etc. si non défini** remplit le titre, la description, le copyright et le texte alternatif à partir des données IPTC d'une image, mais uniquement pour les champs encore vides. |
| Title (attribute) | Titre du fichier et attribut title pour les fichiers affichés dans les parties de contenu. |
| Description | Description plus longue du fichier. |
| Copyright | Mention de copyright du fichier. |
| Alternative text | Texte alternatif pour les images. |
| Keywords | Catégories de mots-clés prédéfinies. Une catégorie marquée **Obligatoire (vous devez sélectionner au moins un fichier)** nécessite une valeur sélectionnée. |
| Additional | Courte ligne d'information supplémentaire pour le fichier. |
| Tags | Tags libres pour le fichier. Saisissez un terme et confirmez avec la touche tabulation ; les tags existants sont suggérés. |
| Sorting | Valeur de tri à l'intérieur du dossier. Les fichiers ayant la même valeur se trient par nom. |
| Status | Interrupteurs **Actif**, **Téléchargement autorisé**, **Public** et **Téléchargement de galerie**. |
| Replace eponymous files | Lorsqu'un fichier actif portant le même nom existe dans le dossier cible, le téléversement remplace son contenu et conserve l'ID du fichier et le lien. |

Les interrupteurs fonctionnent comme suit :

- **Actif** rend le fichier visible dans les listes. Les fichiers inactifs restent dans le centre de fichiers mais ne sont pas proposés.
- **Public** affiche le fichier dans la liste des fichiers publics et le rend disponible aux autres utilisateurs du backend.
- **Téléchargement autorisé** restreint les téléchargements frontend aux visiteurs connectés.
- **Téléchargement de galerie** marque le fichier pour la gestion des téléchargements dans les galeries.
- **Remplacer les fichiers éponymes** remplace le contenu d'un fichier du même nom au lieu d'ajouter un second fichier. L'ancien téléversement est marqué comme fichier remplacé et n'apparaît pas dans la corbeille. Un super administrateur retire les fichiers remplacés avec **Système** → **Supprimer les fichiers effacés**. Les vignettes en cache du fichier remplacé sont effacées.

## Mots-clés et tags {/* #keywords-versus-tags */}
Le formulaire comporte deux champs qui se ressemblent mais fonctionnent différemment :

| Champ | Type | Source |
| --- | --- | --- |
| **Mots clés** | Catégories prédéfinies, un sélecteur par catégorie avec des clés fixes | Définies par un administrateur dans **Administration → Catégories de fichiers** |
| **Mots-clés / Tags** | Termes libres séparés par des virgules | Saisis par fichier, avec des suggestions issues des tags existants |

**Mots-clés / Tags** propose des suggestions issues du pool partagé des catégories : tous les noms de tags stockés sauf les entrées `module_shop`, de sorte que les mots-clés d'articles, les tags de fichiers, les tags de news et les tags de calendrier peuvent apparaître comme suggestions. Chaque élément stocke néanmoins sa propre liste : les tags de fichiers sont enregistrés comme catégories de type `file`, les mots-clés d'articles comme type `article`. La **Rechercher** du centre de fichiers correspond aux noms de fichiers, à **Additionnel**, à la **Description** et aux **Mots clés**. Les **Mots-clés / Tags** libres ne sont pas recherchés.

Les **Mots clés** sont des métadonnées structurées : une catégorie marquée **Requis** refuse l'enregistrement tant qu'une clé n'est pas choisie. Elles sont définies dans **Administration → Catégories de fichiers**. Voir [Catégories de fichiers](../../administrator/file-categories/01-file-categories.md).

L'interrupteur **Téléchargement autorisé** masque les fichiers aux visiteurs anonymes ; voir [Protéger du contenu avec la connexion frontend](../protect-content/01-protect-content.md).

Lorsque le site autorise plus d'une langue, les champs de métadonnées affichent un onglet par langue. L'onglet **Par défaut** contient la langue par défaut, et les autres onglets contiennent les traductions du titre, de la description, du copyright et du texte alternatif.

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
Si un fichier du même nom existe dans le dossier cible et que **Remplacer les fichiers éponymes** est désactivé, le téléversement est refusé avec un message qui nomme le fichier existant.
:::

## Étapes suivantes {/* #next-steps */}
- Organiser les fichiers et dossiers : [Centre de fichiers](01-file-center.md).
- Téléverser plusieurs fichiers à la fois : [Téléversement multiple](03-multiple-upload.md).
- Utiliser des images dans un article : [Images](../content-parts/09-images.md).
- Définir des catégories de mots-clés : [Catégories de fichiers](../../administrator/file-categories/01-file-categories.md).
- Masquer des fichiers aux visiteurs anonymes : [Protéger du contenu avec la connexion frontend](../protect-content/01-protect-content.md).
