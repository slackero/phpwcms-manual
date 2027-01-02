---
title: Téléversement multiple
description: Téléverser plusieurs fichiers à la fois avec la zone de dépôt ou reprendre des fichiers téléversés sur le serveur par FTP.
sidebar_position: 3
---

# Téléversement multiple

La page de téléversement multiple amène plusieurs fichiers à la fois dans le centre de fichiers. Glissez-déposez des fichiers dans la zone de dépôt, ou copiez des fichiers sur le serveur par FTP. Marquez ensuite les fichiers dans la liste et reprenez-les dans le centre de fichiers.

![Page de téléversement multiple avec la zone de dépôt et la liste de reprise des fichiers FTP](/img/manual/fr/multiple-upload/01-multiple-upload.webp)

Ouvrez **Fichiers** dans le menu principal et choisissez **Téléversement multiple de fichiers**. La page contient deux cartes : **Téléversement multiple de fichiers** et **Fichiers disponibles**.

:::note
La page n'est disponible que pour les utilisateurs du backend disposant de la permission de téléversement multiple.
:::

## Téléversement par zone de dépôt {/* #dropzone-upload */}
1. Glissez-déposez un ou plusieurs fichiers de votre ordinateur dans la zone de dépôt, ou cliquez sur la zone de dépôt pour sélectionner des fichiers.
2. Le téléversement démarre immédiatement pour chaque fichier sélectionné. Utilisez **Annuler** sur un fichier pour arrêter son téléversement.
3. Les fichiers téléversés sont stockés dans le dossier FTP. Après chaque téléversement, la carte **Fichiers disponibles** se rafraîchit et liste les nouveaux fichiers. Les fichiers ne sont pas encore des lignes de fichier dans le centre de fichiers.
4. Vérifiez les messages sous la zone de dépôt lorsqu'un fichier a été refusé. Un fichier qui existe déjà dans le dossier FTP est signalé par un message qui le nomme.

## Reprise FTP {/* #ftp-takeover */}
1. Copiez les fichiers sur le serveur dans le dossier FTP configuré pour votre site.
2. Ouvrez **Téléversement multiple de fichiers**. La carte **Fichiers disponibles** liste tous les fichiers trouvés dans le dossier FTP avec les colonnes **Marquer**, **Fichiers disponibles** et **Taille**.
3. Marquez les fichiers que vous voulez reprendre. Utilisez la case à cocher de la ligne d'en-tête pour marquer **Tous** les fichiers.
4. Pour retirer les fichiers marqués du dossier FTP, cliquez sur **Supprimer les fichiers sélectionnés** et confirmez la question.
5. Remplissez le formulaire sous la liste. Les valeurs s'appliquent à chaque fichier marqué.
6. Cliquez sur **Valider**. Le message **Chaque fichier sélectionné a été récupéré !** confirme l'import.

:::note
Lorsque le dossier FTP ne contient aucun fichier, la liste affiche **Aucun fichier disponible – veuillez charger vos fichiers par ftp au préalable**
:::

:::note
Le bouton **Valider** reste désactivé tant qu'au moins un fichier n'est pas marqué.
:::

## Champs de reprise {/* #takeover-fields */}
| Champ | Rôle |
| --- | --- |
| Directory | Dossier cible dans le centre de fichiers. **Répertoire racine** est le niveau de base. |
| Create folder | Crée un nouveau dossier de ce nom à la racine et importe dedans. |
| IPTC data | La case **Utiliser pour la légende, le copyright, etc. si non défini** remplit les champs de métadonnées vides à partir des données IPTC des images. |
| Title (attribute), Description, Copyright, Alternative text | Métadonnées pour les fichiers repris. Un jeu par langue activée ; **Par défaut** est l'onglet de la langue par défaut. |
| Keywords | Catégories de mots-clés prédéfinies. Une catégorie obligatoire nécessite une valeur sélectionnée. |
| Additional | Courte ligne d'information supplémentaire pour les fichiers. |
| Tags | Tags libres. Saisissez un terme et confirmez avec la touche tabulation. |
| Status | Interrupteurs **Actif**, **Public** et **Remplacer les fichiers éponymes** pour tous les fichiers marqués. |

:::note
**Remplacer les fichiers éponymes** remplace les fichiers actifs du même nom dans le dossier cible et conserve leur ID de fichier et leur lien, comme le formulaire de téléversement d'un seul fichier.
:::

:::note
La zone de dépôt refuse un fichier qui existe déjà dans le dossier FTP avec un message qui le nomme.
:::

:::warning
Les fichiers téléversés par FTP ou avec la zone de dépôt ne sont pas visibles dans le centre de fichiers tant que vous ne les avez pas repris. Après la reprise, ils deviennent des lignes de fichier normales avec le statut défini dans le formulaire de reprise.
:::

## Étapes suivantes {/* #next-steps */}
- Parcourir et organiser les fichiers : [Centre de fichiers](01-file-center.md).
- Téléverser un seul fichier : [Téléverser des fichiers](02-upload-files.md).
- Utiliser des images dans un article : [Images](../content-parts/09-images.md).
