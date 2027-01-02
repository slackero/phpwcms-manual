---
title: Stockage des fichiers
description: Configurez les chemins de stockage des fichiers, les limites de téléversement et le traitement des fichiers sur la page Configuration de phpwcms.
sidebar_position: 1
---

# Stockage des fichiers

Tous les fichiers téléversés sont stockés dans un répertoire de stockage de fichiers sur le serveur. La base de données associe chaque fichier à son nom de stockage. Les valeurs du stockage des fichiers sont des paramètres de configuration. Modifiez-les dans **Système → Configuration**, dans les groupes **Chemins**, **Contenu**, **Valeurs par défaut du contenu** et **Images et médias**.

![Le groupe de paramètres Paths sur la page Configuration](/img/manual/fr/file-storage/01-paths.webp)

## Paramètres de stockage {/* #storage-settings */}
Ouvrez **Système → Configuration** et développez **Chemins** pour afficher ces paramètres :

| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `root` | vide | Sous-répertoire de la racine des documents lorsque le site tourne dans un sous-dossier. Laissez vide pour la racine web. |
| `file_path` | `filearchive` | Nom du répertoire de stockage des fichiers sous la racine des documents. |
| `templates` | `template` | Nom du répertoire des modèles sous la racine des documents. |
| `storage_path` | `../phpwcms-storage` | Répertoire de stockage privé en dehors de la racine des documents. Il contient les sauvegardes, les fichiers temporaires, les fichiers de cache et les journaux. |
| `ftp_path` | `upload` | Répertoire que lit la section **Fichiers disponibles** de **Fichiers → Téléversement multiple de fichiers**. N'insérez pas de barre oblique au début ni à la fin de la valeur. |

Ouvrez les groupes **Contenu**, **Valeurs par défaut du contenu** et **Images et médias** pour les paramètres de téléversement et de téléchargement :

| Paramètre | Valeur par défaut | Groupe | Effet |
| --- | --- | --- | --- |
| `file_maxsize` | `52428800` | Content | Taille maximale de téléversement par fichier en octets (50 Mo). |
| `allowed_upload_ext` | longue liste | Content defaults | Liste séparée par des virgules des extensions autorisées au téléversement. Les téléversements d'autres extensions sont refusés. |
| `multimedia_ext` | liste d'extensions audio et vidéo | Images & media | Extensions que le navigateur de fichiers traite comme des entrées multimédias. |
| `trash_delete_files` | `false` | Content defaults | Une fois activé, vider la corbeille de fichiers supprime le fichier stocké. Une fois désactivé, le fichier est déplacé vers le dossier de suppression. |
| `sanitize_dlname` | `0` | Content defaults | Réécrit les caractères spéciaux des noms de fichier de téléchargement lorsque le navigateur a des problèmes avec eux. |
| `inline_download` | `1` | Content defaults | Ouvre les fichiers pris en charge dans le navigateur au lieu de forcer le téléchargement. Les images, le PDF, le texte brut, le CSV, l'audio et la vidéo sont concernés. Les autres types sont toujours téléchargés. |

Modifiez la valeur et cliquez sur **Enregistrer les valeurs**. Certaines valeurs se trouvent dans `conf.inc.php` sur le serveur. Modifiez-les à cet endroit lorsque le paramètre n'apparaît pas sur la page Configuration.

## Valeurs au niveau du serveur {/* #server-level-values */}
L'administrateur du serveur définit ces valeurs directement dans `conf.inc.php` :

- Les valeurs de connexion à la base de données.
- Le compte administrateur et son mot de passe.
- Les paramètres marqués comme protégés dans la comparaison de configuration.

Ne modifiez pas les valeurs protégées depuis la page Configuration. La page bloque leurs modifications.

Après avoir modifié une valeur au niveau du serveur, demandez à votre hébergeur ou administrateur de confirmer que l'utilisateur du serveur web peut écrire dans les répertoires de stockage.

## Vérifications de téléversement {/* #upload-checks */}
Chaque téléversement passe ces vérifications dans l'ordre :

1. Le nom de fichier est nettoyé et l'extension est détectée.
2. La taille du fichier est comparée à `file_maxsize`.
3. Le dossier cible sous le stockage de fichiers est créé.
4. L'extension est comparée à `allowed_upload_ext`.
5. Pour les images, les données réelles de l'image doivent correspondre à un type d'image pris en charge.

Les limites PHP `upload_max_filesize` et `post_max_size` plafonnent aussi chaque téléversement. La limite effective est la plus petite entre `file_maxsize` et les limites PHP.

## Sélectionner des fichiers déjà téléversés {/* #select-previously-uploaded-files */}
1. Téléversez des fichiers par FTP dans le répertoire `ftp_path`.
2. Ouvrez **Fichiers → Téléversement multiple de fichiers** dans le backend et utilisez la section **Fichiers disponibles**.
3. Sélectionnez les fichiers à importer.
4. Choisissez un dossier de fichiers cible.
5. Soumettez le formulaire.

Chaque fichier importé reçoit un nom de stockage et une entrée dans la base de données. Chaque fichier importé passe encore les vérifications de téléversement.

## Organisation du stockage des fichiers {/* #file-storage-layout */}
| Entrée | Signification |
| --- | --- |
| Stored files | Originaux téléversés sous leur nom de stockage. |
| `can_be_deleted/` | Dossier de suppression des fichiers déplacés par **Supprimer les fichiers effacés**. Il n'est jamais vidé automatiquement. Supprimez son contenu manuellement. |
| Placeholder image | Affichée lorsqu'une image référencée est manquante. |
| Memory image | Affichée lorsque la mémoire PHP est trop faible pour redimensionner une image. |

Les téléchargements passent par le script de téléchargement de phpwcms avec prise en charge des plages et en-têtes ETag. Les liens directs vers des fichiers du répertoire de stockage ne constituent pas le chemin prévu.

:::note
- Il n'existe pas de quota de stockage. Les seules limites sont `file_maxsize` par fichier et l'espace disque de l'hébergeur.
- Le dossier de suppression n'est pas supprimé par les mises à jour. Vérifiez son contenu de temps en temps et supprimez manuellement les anciens fichiers.
:::

:::tip
- Après avoir modifié `trash_delete_files`, exécutez **Système → Supprimer les fichiers effacés** pour traiter les fichiers déjà marqués comme supprimés.
- Videz le cache d'images après avoir modifié les paramètres d'image. Voir [Traitement des images](../image-processing/01-image-processing.md).
:::

## Voir aussi {/* #see-also */}
- [Traitement des images](../image-processing/01-image-processing.md)
- [Cache et performances](../cache-performance/01-cache-performance.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
