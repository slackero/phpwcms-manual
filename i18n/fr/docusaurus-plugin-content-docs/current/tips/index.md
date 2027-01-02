---
title: "Conseils et astuces"
description: "Recettes pratiques, pièges et dépannage recueillis auprès de la communauté phpwcms et mis à jour pour phpwcms 2.x."
sidebar_position: 0
---

# Conseils et astuces

Cette section rassemble des recettes pratiques qui vont au-delà des pages de référence. Le matériel provient de l'ancien wiki de la communauté phpwcms, du site de documentation restauré et des réponses récurrentes du forum d'assistance, réécrits et vérifiés par rapport à phpwcms 2.x.

:::note[À propos de cette section]

Le matériel communautaire plus ancien a été écrit pour phpwcms 1.x : les chemins tels que `content/tmp` ou `include/inc_conf`, les scripts MooTools et le PHP en ligne sont obsolètes. Tout ici utilise l'organisation des fichiers 2.x, TinyMCE 8, les jeux de modèles et le répertoire de stockage privé. Le [tableau de migration](migrating-from-1x.md) associe les anciens emplacements et fonctionnalités à leurs équivalents actuels.

:::

## Trouver la bonne page {/* #find-the-right-page */}

| Page | Pour | Questions typiques |
| --- | --- | --- |
| [Conseils pour l'éditeur](editor-tips.md) | Éditeurs | Liens profonds vers les parties de contenu, pagination et regroupement de contenu, images du centre de fichiers, formulaires, contenu multilingue |
| [Conseils pour l'administrateur](administrator-tips.md) | Administrateurs | Comptes bloqués, redirections et pages 404, cache, e-mail et SMTP, maintenance des images, robots et sitemap |
| [Conseils pour l'intégrateur](integrator-tips.md) | Intégrateurs et constructeurs de modèles | Sections conditionnelles de mise en page, sections de modèle basées sur des fichiers, entrées d'en-tête, contrôle des meta, balises personnalisées, navigation et langues |
| [Recettes de scripts frontend](frontend-scripts.md) | Intégrateurs | Utiliser les scripts fournis dans `disabled/`, écrire des balises personnalisées et des déclencheurs de parties de contenu |
| [Dépannage](troubleshooting.md) | Tout le monde | Pages blanches, erreurs headers-already-sent, erreurs de mémoire, problèmes de mise à jour, images manquantes, boucles de connexion |
| [Passer de phpwcms 1.x](migrating-from-1x.md) | Utilisateurs en mise à niveau | Anciens chemins et fonctionnalités associés à 2.x, balises obsolètes, PHP en ligne, changements d'éditeur |

## Comment les astuces sont organisées {/* #how-the-tips-are-organized */}

- Chaque recette nomme l'endroit du backend ou le fichier qu'elle touche.
- Les extraits de code sont complets pour phpwcms 2.x : PHP 8.5, garde `PHPWCMS_ROOT` et échappement de la sortie.
- Lorsqu'une page de référence explique déjà un mécanisme en détail, l'astuce y renvoie au lieu de le répéter.

## Étapes suivantes {/* #next-steps */}

- [Conseils pour l'éditeur](editor-tips.md)
- [Conseils pour l'administrateur](administrator-tips.md)
- [Conseils pour l'intégrateur](integrator-tips.md)
- [Dépannage](troubleshooting.md)
