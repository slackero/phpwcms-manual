---
title: Traitement des images
description: Configurez le moteur graphique, la qualité des images, la sortie WebP et les extensions multimédias dans phpwcms.
sidebar_position: 1
---

# Traitement des images

phpwcms génère à la demande des images redimensionnées et recadrées à partir des originaux téléversés. Le moteur graphique et la qualité de sortie sont des paramètres de configuration. Modifiez-les dans **Système → Configuration**, dans le groupe **Images et médias**.

![Le groupe de paramètres Images & media sur la page Configuration](/img/manual/fr/image-processing/01-images-media.webp)

## Paramètres principaux {/* #core-settings */}
Ouvrez **Système → Configuration** et développez **Images et médias** :

| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `image_library` | `GD2` | Moteur graphique. Sélectionnez-le dans la liste d'options. |
| `library_path` | vide | Répertoire des binaires pour les moteurs en ligne de commande tels qu'ImageMagick, GraphicsMagick ou NetPBM. Inutile pour GD2 ou Imagick. |
| `jpg_quality` | `85` | Qualité de sortie JPEG de 25 à 100. |
| `webp_enable` | `1` | Diffuse les images redimensionnées en WebP lorsque le navigateur le prend en charge. Le fichier original reste inchangé. |
| `webp_quality` | `85` | Qualité de sortie WebP. |
| `resize_animated_gif` | `true` | Redimensionne les images des GIF animés. Cela peut augmenter la taille des fichiers. |
| `sharpen_level` | `1` | Netteté de 0 (désactivée) à 5 (très nette). S'applique uniquement à ImageMagick, GraphicsMagick et Imagick. GD2 l'ignore. |
| `imgext_disabled` | vide | Types d'images séparés par des virgules à exclure du traitement, par exemple `pdf,ps`. |
| `multimedia_ext` | liste | Extensions de fichiers séparées par des virgules que le navigateur de fichiers traite comme des entrées multimédias. |

Modifiez les valeurs et cliquez sur **Enregistrer les valeurs**.

## Moteurs graphiques {/* #graphics-engines */}
| Moteur | Prérequis | Remarques |
| --- | --- | --- |
| `GD2` | Extension PHP GD | Par défaut. Gère JPG, GIF, PNG, WebP et AVIF lorsque GD prend en charge AVIF. Sans netteté. Ne peut pas lire les sources TIFF, PSD, PDF, EPS ou AI. |
| `Imagick` | Extension PHP Imagick | Recommandé lorsqu'elle est installée. Gère tous les formats courants. |
| `ImageMagick` | Outil en ligne de commande ImageMagick | Définissez `library_path` sur le répertoire des binaires. |
| `GraphicsMagick` ou `GM` | Outil en ligne de commande GraphicsMagick | Définissez `library_path` sur le répertoire des binaires. |
| `NetPBM` | Outils en ligne de commande NetPBM | Définissez `library_path` sur le répertoire des binaires. |

Imagick bénéficie de la recommandation la plus élevée, suivi d'ImageMagick, de GraphicsMagick et de GD2.

## Prise en charge des formats sources {/* #source-format-support */}
| Source | GD2 | ImageMagick, GraphicsMagick, Imagick |
| --- | --- | --- |
| JPG, PNG, GIF, WebP, AVIF, SVG | Pris en charge | Pris en charge |
| TIFF, PSD, BMP, TGA, ICO et similaires | Non pris en charge | Converti en JPG |
| EPS, PS, AI, PDF | Non pris en charge | Rendu en PNG. Nécessite Ghostscript et une politique autorisant l'accès en lecture. |

Ajoutez une extension à `imgext_disabled` lorsque ces types sources ne doivent pas être traités comme des images.

## Appliquer de nouveaux paramètres d'image {/* #apply-new-image-settings */}
1. Ouvrez **Système → Configuration** et modifiez les valeurs sous **Images et médias**.
2. Cliquez sur **Enregistrer les valeurs**.
3. Ouvrez **Système → Vider le cache des images**.
4. Confirmez la boîte de dialogue.

Le vidage supprime uniquement les fichiers redimensionnés et recadrés générés. Les originaux téléversés restent dans le stockage de fichiers. Les nouvelles tailles sont générées à la requête suivante.

## Alias d'images {/* #image-aliases */}
**Administration → Alias d’images** liste les fichiers d'image sans alias. Utilisez-le pour générer des alias par lots à partir des noms de fichier, éventuellement avec un préfixe. Les alias restent modifiables par fichier dans le centre de fichiers.

:::note
- La limite de mémoire PHP influe sur le redimensionnement GD2. Augmentez-la lorsque de grandes images ne sont pas traitées.
- `imgext_disabled` est une liste d'extensions de fichiers. Séparez les valeurs par des virgules sans ajouter d'espaces.
- Les moteurs en ligne de commande nécessitent que `library_path` configuré pointe vers le répertoire contenant les binaires.
:::

:::tip
- Si les couleurs paraissent incorrectes avec les moteurs basés sur ImageMagick, essayez de passer l'espace colorimétrique de l'image à SRGB.
- Le cache d'images stocke un fichier par combinaison de taille, de recadrage, de qualité, de netteté et d'espace colorimétrique. Modifier une valeur ne met pas à jour les fichiers déjà en cache tant que vous ne videz pas le cache.
:::

## Voir aussi {/* #see-also */}
- [Stockage des fichiers](../file-storage/01-file-storage.md)
- [Cache et performances](../cache-performance/01-cache-performance.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
